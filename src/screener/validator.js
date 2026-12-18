import * as turf from '@turf/turf';

const MAX_BYTES = 25 * 1024 * 1024; // 25 MB TRACES-NT GeoJSON limit

/**
 * Normalize parsed GeoJSON into an array of Polygon, MultiPolygon, or Point Features.
 */
export function extractPolygonsFromGeoJSON(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Input is not a valid JSON object.');
  }

  let features = [];
  if (raw.type === 'FeatureCollection' && Array.isArray(raw.features)) {
    features = raw.features;
  } else if (raw.type === 'Feature') {
    features = [raw];
  } else if (raw.type === 'Polygon' || raw.type === 'MultiPolygon' || raw.type === 'Point') {
    features = [{ type: 'Feature', properties: {}, geometry: raw }];
  } else {
    throw new Error(`Unsupported GeoJSON type: "${raw.type || 'unknown'}".`);
  }

  const supported = features.filter(
    (f) =>
      f &&
      f.geometry &&
      (f.geometry.type === 'Polygon' ||
        f.geometry.type === 'MultiPolygon' ||
        f.geometry.type === 'Point')
  );

  if (supported.length === 0) {
    throw new Error('No Polygon, MultiPolygon, or Point geometries found in GeoJSON.');
  }

  return supported;
}

function round6(num) {
  return Math.round(num * 1e6) / 1e6;
}

function stripZAndRound6(coords, geomType) {
  const cleanRing = (ring) => ring.map(([lon, lat]) => [round6(lon), round6(lat)]);
  if (geomType === 'Point') {
    return [round6(coords[0]), round6(coords[1])];
  }
  if (geomType === 'Polygon') {
    return coords.map(cleanRing);
  }
  if (geomType === 'MultiPolygon') {
    return coords.map((poly) => poly.map(cleanRing));
  }
  return coords;
}

function hasZCoordinates(coords, geomType) {
  if (geomType === 'Point') return Array.isArray(coords) && coords.length > 2;
  const ringHasZ = (ring) => ring.some((pt) => Array.isArray(pt) && pt.length > 2);
  if (geomType === 'Polygon') return coords.some(ringHasZ);
  if (geomType === 'MultiPolygon') return coords.some((poly) => poly.some(ringHasZ));
  return false;
}

function checkCoordBoundsAndPrecision(coords, geomType) {
  let outOfBounds = false;
  let minDecimals = Infinity;
  let maxDecimals = 0;
  let unclosedRing = false;
  let hasHoles = false;
  let truncationCollision = false;

  const inspectRing = (ring, ringIdx) => {
    if (ringIdx > 0) hasHoles = true;
    if (!ring || ring.length < 4) {
      unclosedRing = true;
      return;
    }
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      unclosedRing = true;
    }
    let prevRounded = null;
    for (let idx = 0; idx < ring.length; idx++) {
      const pt = ring[idx];
      const [lon, lat] = pt;
      if (typeof lon !== 'number' || typeof lat !== 'number' || Number.isNaN(lon) || Number.isNaN(lat)) {
        outOfBounds = true;
        continue;
      }
      if (lon < -180 || lon > 180 || lat < -90 || lat > 90) outOfBounds = true;
      const dLon = (String(lon).split('.')[1] || '').length;
      const dLat = (String(lat).split('.')[1] || '').length;
      minDecimals = Math.min(minDecimals, dLon, dLat);
      maxDecimals = Math.max(maxDecimals, dLon, dLat);

      const curRounded = `${round6(lon)},${round6(lat)}`;
      if (idx > 0 && idx < ring.length - 1 && curRounded === prevRounded) {
        truncationCollision = true;
      }
      prevRounded = curRounded;
    }
  };

  if (geomType === 'Point') {
    const [lon, lat] = coords;
    if (typeof lon !== 'number' || typeof lat !== 'number' || lon < -180 || lon > 180 || lat < -90 || lat > 90) {
      outOfBounds = true;
    } else {
      const dLon = (String(lon).split('.')[1] || '').length;
      const dLat = (String(lat).split('.')[1] || '').length;
      minDecimals = Math.min(dLon, dLat);
      maxDecimals = Math.max(dLon, dLat);
    }
  } else if (geomType === 'Polygon') {
    coords.forEach((ring, idx) => inspectRing(ring, idx));
  } else if (geomType === 'MultiPolygon') {
    coords.forEach((poly) => poly.forEach((ring, idx) => inspectRing(ring, idx)));
  }

  return {
    outOfBounds,
    minDecimals: minDecimals === Infinity ? 0 : minDecimals,
    maxDecimals,
    unclosedRing,
    hasHoles,
    truncationCollision,
  };
}

/**
 * Validate a GeoJSON Feature against TRACES-NT EUDR specifications (Aug 2026 spec + FAQ 1.17-1.18).
 */
export function validateEudrFeature(feature, rawByteLength = 0) {
  const issues = [];
  const warnings = [];
  const props = feature.properties || {};
  const geom = feature.geometry;

  if (!geom || !geom.coordinates) {
    issues.push({
      en: 'Feature has missing geometry or coordinates.',
      fr: 'La géométrie ou les coordonnées de l’entité sont manquantes.',
    });
    return { valid: false, issues, warnings, areaHa: 0, bbox: null, pointMode: false };
  }

  if (rawByteLength > MAX_BYTES) {
    issues.push({
      en: `GeoJSON exceeds TRACES-NT 25 MB file size limit (${(rawByteLength / 1048576).toFixed(1)} MB).`,
      fr: `Le fichier GeoJSON dépasse la limite de 25 Mo du Système d’information RDUE (${(rawByteLength / 1048576).toFixed(1)} Mo).`,
    });
  }

  const isPoint = geom.type === 'Point';
  const { outOfBounds, minDecimals, maxDecimals, unclosedRing, hasHoles, truncationCollision } =
    checkCoordBoundsAndPrecision(geom.coordinates, geom.type);

  if (outOfBounds) {
    issues.push({
      en: 'Coordinates out of WGS84 bounds (lon -180..180, lat -90..90). Possibly projected UTM instead of EPSG:4326.',
      fr: 'Coordonnées hors limites WGS84 (lon -180..180, lat -90..90). Il s’agit probablement d’un système projeté (UTM) au lieu du WGS84 (EPSG:4326).',
    });
  }

  if (unclosedRing) {
    issues.push({
      en: 'Polygon ring is not closed (first and last coordinate must match).',
      fr: 'Le polygone n’est pas fermé (le premier et le dernier point doivent être identiques).',
    });
  }

  if (hasHoles) {
    issues.push({
      en: 'TRACES-NT forbids polygon holes (doughnuts / interior rings). Split or remove inner rings.',
      fr: 'TRACES interdit les polygones troués (anneaux intérieurs). Découpez le polygone ou supprimez les trous.',
    });
  }

  if (truncationCollision) {
    warnings.push({
      en: 'Some adjacent vertices collapse to identical points at 6 decimals—auto-clean recommended.',
      fr: 'Certains sommets adjacents fusionnent à 6 décimales : un nettoyage automatique est recommandé.',
    });
  }

  if (!isPoint) {
    try {
      const kinks = turf.kinks(feature);
      if (kinks.features.length > 0) {
        issues.push({
          en: `Self-intersecting polygon detected (${kinks.features.length} crossing edge(s)). TRACES-NT rejects crossing lines.`,
          fr: `Auto-intersection détectée (${kinks.features.length} croisement(s)). TRACES rejette les contours qui se croisent.`,
        });
      }
    } catch {
      // ignore if malformed ring
    }
  }

  if (hasZCoordinates(geom.coordinates, geom.type)) {
    warnings.push({
      en: '3D Z/elevation values detected; TRACES-NT requires 2D [lon, lat] only (auto-stripped on export).',
      fr: 'Valeurs d’altitude Z détectées ; TRACES exige des coordonnées 2D [lon, lat] uniquement (supprimées automatiquement à l’export).',
    });
  }

  if (minDecimals < 6) {
    warnings.push({
      en: `At least one coordinate has fewer than 6 decimal digits (min detected: ${minDecimals}). EUDR Art. 2(28) requires at least 6 decimal digits (~0.11 m precision); TRACES-NT truncates > 6 decimals and pads < 6 with zeroes (note: trailing zeros may be omitted by JSON numeric parsing).`,
      fr: `Au moins une coordonnée comporte moins de 6 décimales (min. détecté : ${minDecimals}). L’art. 2, point 28), du RDUE exige au moins 6 décimales (~0,11 m) ; TRACES tronque au-delà de 6 décimales et complète par des zéros en deçà.`,
    });
  }

  // Area calculation
  let areaHa = 0;
  let bbox = null;

  if (isPoint) {
    const hasAreaProp = props.Area !== undefined && props.Area !== null && props.Area !== '';
    if (hasAreaProp && typeof props.Area === 'string') {
      issues.push({
        en: `Point "Area" property is encoded as text ("${props.Area}"). TRACES-NT parses string Area as 0 ha and rejects the upload (Error #14)—use a JSON number (e.g. ${Number(props.Area) || 2}).`,
        fr: `La propriété « Area » du point est encodée en texte ("${props.Area}"). TRACES l’interprète comme 0 ha et rejette le fichier (erreur #14) : utilisez un nombre JSON (ex. ${Number(props.Area) || 2}).`,
      });
    }
    const propArea = Number(props.Area);
    if (!hasAreaProp) {
      areaHa = 4; // Matches TRACES-NT GeoJSON Specification (Aug 2026, p. 3) default for Point without Area
      warnings.push({
        en: 'Point omits the numeric "Area" property. Per TRACES-NT GeoJSON Specification (Aug 2026), omitted Area defaults to 4 ha—add numeric Area (≤ 4 ha) if the plot is smaller.',
        fr: 'Le point omet la propriété numérique « Area ». Selon la spécification GeoJSON du Système d’information RDUE (août 2026), une surface omise vaut 4 ha par défaut : ajoutez une valeur numérique (≤ 4 ha) si la parcelle est plus petite.',
      });
    } else {
      areaHa = Number.isFinite(propArea) && propArea > 0 ? propArea : 4;
    }
    const [lon, lat] = geom.coordinates;
    const d = 0.0025; // ~275m preview box around point for imagery sampling
    bbox = [lon - d, lat - d, lon + d, lat + d];
    if (areaHa > 4) {
      issues.push({
        en: `Declared Area is ${areaHa} ha (> 4 ha). EUDR Art. 2(28) requires a closed Polygon for plots of more than 4 hectares, not a single Point.`,
        fr: `La surface déclarée est de ${areaHa} ha (> 4 ha). L’art. 2, point 28), du RDUE exige un polygone fermé pour toute parcelle de plus de 4 hectares, et non un point unique.`,
      });
    } else {
      warnings.push({
        en: 'Point geometry (≤ 4 ha smallholder rule, Art. 2(28)). For any plot of more than 4 hectares (> 4 ha), use a closed Polygon.',
        fr: 'Géométrie ponctuelle (règle ≤ 4 ha, art. 2, point 28)). Pour toute parcelle de plus de 4 hectares (> 4 ha), utilisez un polygone fermé.',
      });
    }
  } else {
    try {
      areaHa = turf.area(feature) / 10000;
      bbox = turf.bbox(feature);
    } catch {
      issues.push({
        en: 'Could not compute area or bounding box.',
        fr: 'Impossible de calculer la surface ou l’emprise.',
      });
    }
    if (areaHa < 0.01 && issues.length === 0) {
      warnings.push({
        en: `Very small polygon (${areaHa.toFixed(4)} ha). Plots under 4 ha may use a single Point.`,
        fr: `Très petit polygone (${areaHa.toFixed(4)} ha). Les parcelles d’au plus 4 ha (≤ 4 ha) peuvent être déclarées par un point unique.`,
      });
    }
    if (areaHa > 50000) {
      warnings.push({
        en: `Large area (${Math.round(areaHa).toLocaleString()} ha). Split very large concessions by annual cutting block (AAC) for faster satellite screening.`,
        fr: `Grande surface (${Math.round(areaHa).toLocaleString()} ha). Découpez par assiette annuelle de coupe (AAC) pour accélérer l’analyse satellite.`,
      });
    }
  }

  // TRACES-NT metadata check (warnings rather than hard geometry blocks so users can enrich)
  const missingMeta = [];
  if (!props.ProductionPlace && !props.name && !props.plotId) missingMeta.push('ProductionPlace');
  if (!props.ProducerCountry && !props.country) missingMeta.push('ProducerCountry');
  if (missingMeta.length > 0) {
    warnings.push({
      en: `Missing TRACES-NT properties (${missingMeta.join(', ')}) — added automatically on export.`,
      fr: `Propriétés TRACES manquantes (${missingMeta.join(', ')}) — ajoutées automatiquement à l’export.`,
    });
  }

  return {
    valid: issues.length === 0,
    issues,
    warnings,
    areaHa,
    bbox,
    pointMode: isPoint,
  };
}

/**
 * Clean a Feature to strict 2D WGS84 6-decimal TRACES-NT geometry.
 */
export function normalizeToSixDecimals(feature) {
  const clone = structuredClone(feature);
  clone.geometry.coordinates = stripZAndRound6(
    clone.geometry.coordinates,
    clone.geometry.type
  );
  return clone;
}
