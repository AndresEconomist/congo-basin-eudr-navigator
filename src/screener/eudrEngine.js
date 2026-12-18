import { fromUrl } from 'geotiff';
import * as turf from '@turf/turf';
import { COMMODITIES } from '../data/commodities.js';

const GFW_TCD2000_TILE_URL =
  '/proxy/gfw/umd_tree_cover_density_2000/v1.8/tcd_30/{z}/{x}/{y}.png';
const GFW_LOSS_PRE2021_URL =
  '/proxy/gfw/umd_tree_cover_loss/v1.13/dynamic/{z}/{x}/{y}.png?start_year=2001&end_year=2020&tcd=30';
const GFW_LOSS_POST2020_URL =
  '/proxy/gfw/umd_tree_cover_loss/v1.13/dynamic/{z}/{x}/{y}.png?start_year=2021&end_year=2025&tcd=30';

const EOX_2020_URL =
  '/proxy/eox/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg';
const EOX_2025_URL =
  '/proxy/eox/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg';

function lonLatToTile(lon, lat, z) {
  const n = Math.pow(2, z);
  const x = Math.floor(((lon + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  return { x, y };
}

function tileToLonLat(x, y, z) {
  const n = Math.pow(2, z);
  const lon = (x / n) * 360 - 180;
  const latRad = Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n)));
  const lat = (latRad * 180) / Math.PI;
  return { lon, lat };
}

function wgs84ToUtm(lon, lat, epsg) {
  const isNorth = epsg >= 32601 && epsg <= 32660;
  const isSouth = epsg >= 32701 && epsg <= 32760;
  if (!isNorth && !isSouth) return null;

  const zone = epsg % 100;
  const a = 6378137.0;
  const f = 1 / 298.257223563;
  const k0 = 0.9996;
  const e2 = 2 * f - f * f;
  const ep2 = e2 / (1 - e2);

  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lon * Math.PI) / 180;
  const lon0 = (((zone - 1) * 6 - 180 + 3) * Math.PI) / 180;

  const N = a / Math.sqrt(1 - e2 * Math.sin(latRad) ** 2);
  const T = Math.tan(latRad) ** 2;
  const C = ep2 * Math.cos(latRad) ** 2;
  const A = Math.cos(latRad) * (lonRad - lon0);

  const M =
    a *
    ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * latRad -
      ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * latRad) +
      ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * latRad) -
      ((35 * e2 ** 3) / 3072) * Math.sin(6 * latRad));

  const easting =
    k0 *
      N *
      (A +
        ((1 - T + C) * A ** 3) / 6 +
        ((5 - 18 * T + T ** 2 + 72 * C - 58 * ep2) * A ** 5) / 120) +
    500000.0;

  let northing =
    k0 *
    (M +
      N *
        Math.tan(latRad) *
        (A ** 2 / 2 +
          ((5 - T + 9 * C + 4 * C ** 2) * A ** 4) / 24 +
          ((61 - 58 * T + T ** 2 + 600 * C - 330 * ep2) * A ** 6) / 720));

  if (isSouth) northing += 10000000.0;
  return [easting, northing];
}

function loadSingleTile(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => reject(new Error('Tile timeout')), 7000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Tile load failed'));
    };
    img.src = url;
  });
}

async function loadTileImage(url) {
  try {
    return await loadSingleTile(url);
  } catch {
    if (url.startsWith('/proxy/gfw')) {
      return await loadSingleTile(url.replace('/proxy/gfw', 'https://tiles.globalforestwatch.org'));
    }
    if (url.startsWith('/proxy/eox')) {
      return await loadSingleTile(url.replace('/proxy/eox', 'https://tiles.maps.eox.at'));
    }
    throw new Error('Tile load failed');
  }
}

async function fetchTileGridData(urlTemplate, bbox, { minZoom = 11, maxZoom = 12, allowPartial = true } = {}) {
  const [minX, minY, maxX, maxY] = bbox;
  const span = Math.max(maxX - minX, maxY - minY);
  const z = span > 0.15 ? minZoom : maxZoom;

  const tl = lonLatToTile(minX, maxY, z);
  const br = lonLatToTile(maxX, minY, z);
  const tilesX = Math.max(1, Math.min(4, br.x - tl.x + 1));
  const tilesY = Math.max(1, Math.min(4, br.y - tl.y + 1));

  const canvas = document.createElement('canvas');
  canvas.width = tilesX * 256;
  canvas.height = tilesY * 256;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const jobs = [];
  let loadedCount = 0;
  for (let dx = 0; dx < tilesX; dx++) {
    for (let dy = 0; dy < tilesY; dy++) {
      const tx = tl.x + dx;
      const ty = tl.y + dy;
      const url = urlTemplate.replace('{z}', z).replace('{x}', tx).replace('{y}', ty);
      jobs.push(
        loadTileImage(url)
          .then((img) => {
            ctx.drawImage(img, dx * 256, dy * 256);
            loadedCount++;
          })
          .catch(() => {
            // GFW returns 404 for empty (0-loss) tiles; leave transparent if allowPartial
          })
      );
    }
  }
  await Promise.all(jobs);
  if (!allowPartial && loadedCount === 0) {
    throw new Error('No tiles loaded');
  }

  const nw = tileToLonLat(tl.x, tl.y, z);
  const se = tileToLonLat(tl.x + tilesX, tl.y + tilesY, z);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  return { width: canvas.width, height: canvas.height, nw, se, data, loadedCount };
}

function sampleGridAlpha(grid, lon, lat) {
  if (!grid || grid.loadedCount === 0) return 0;
  const px = Math.floor(((lon - grid.nw.lon) / (grid.se.lon - grid.nw.lon)) * grid.width);
  const py = Math.floor(((grid.nw.lat - lat) / (grid.nw.lat - grid.se.lat)) * grid.height);
  if (px < 0 || px >= grid.width || py < 0 || py >= grid.height) return 0;
  return grid.data[(py * grid.width + px) * 4 + 3];
}

/**
 * Multi-Evidence Pixel Fusion:
 * Fuses GFW Annual Tree Cover Loss (2021-2025, 30m) with Direct 10m Optical Canopy Conversion (EOX Sentinel-2 2020 -> 2025).
 */
async function sampleFusedForestAndLoss(feature, bbox, areaHa) {
  const [minX, minY, maxX, maxY] = bbox;
  const samplingPoly =
    feature.geometry.type === 'Point'
      ? turf.buffer(feature, Math.max(0.08, Math.sqrt((areaHa * 10000) / Math.PI) / 1000), {
          units: 'kilometers',
        })
      : feature;

  const [tcdRes, preRes, postRes, eox2020Res, eox2025Res] = await Promise.allSettled([
    fetchTileGridData(GFW_TCD2000_TILE_URL, bbox, { minZoom: 11, maxZoom: 12, allowPartial: false }),
    fetchTileGridData(GFW_LOSS_PRE2021_URL, bbox, { minZoom: 11, maxZoom: 12, allowPartial: true }),
    fetchTileGridData(GFW_LOSS_POST2020_URL, bbox, { minZoom: 11, maxZoom: 12, allowPartial: true }),
    fetchTileGridData(EOX_2020_URL, bbox, { minZoom: 13, maxZoom: 14, allowPartial: false }),
    fetchTileGridData(EOX_2025_URL, bbox, { minZoom: 13, maxZoom: 14, allowPartial: false }),
  ]);

  const tcd2000 = tcdRes.status === 'fulfilled' ? tcdRes.value : null;
  const preLoss = preRes.status === 'fulfilled' ? preRes.value : null;
  const postLoss = postRes.status === 'fulfilled' ? postRes.value : null;
  const eox2020 = eox2020Res.status === 'fulfilled' ? eox2020Res.value : null;
  const eox2025 = eox2025Res.status === 'fulfilled' ? eox2025Res.value : null;

  const gfwReachable = Boolean(tcd2000);
  const opticalReachable = Boolean(eox2020 && eox2025);

  if (!gfwReachable && !opticalReachable) {
    return { reachable: false, gfwReachable: false, opticalReachable: false };
  }

  // Use 10m EOX grid as primary sampling canvas when available, otherwise fall back to GFW grid
  const baseGrid = opticalReachable ? eox2020 : tcd2000;
  const { width, height, nw, se } = baseGrid;

  const pxLeft = Math.max(0, Math.floor(((minX - nw.lon) / (se.lon - nw.lon)) * width));
  const pxRight = Math.min(width - 1, Math.ceil(((maxX - nw.lon) / (se.lon - nw.lon)) * width));
  const pxTop = Math.max(0, Math.floor(((nw.lat - maxY) / (nw.lat - se.lat)) * height));
  const pxBottom = Math.min(height - 1, Math.ceil(((nw.lat - minY) / (nw.lat - se.lat)) * height));

  const ovW = Math.max(1, pxRight - pxLeft + 1);
  const ovH = Math.max(1, pxBottom - pxTop + 1);

  const forestCanvas = document.createElement('canvas');
  forestCanvas.width = ovW;
  forestCanvas.height = ovH;
  const forestCtx = forestCanvas.getContext('2d');
  const forestImg = forestCtx.createImageData(ovW, ovH);

  const lossCanvas = document.createElement('canvas');
  lossCanvas.width = ovW;
  lossCanvas.height = ovH;
  const lossCtx = lossCanvas.getContext('2d');
  const lossImg = lossCtx.createImageData(ovW, ovH);

  let insideCount = 0;
  let forest2020Count = 0;
  let gfwLossCount = 0;
  let opticalLossCount = 0;
  let fusedLossCount = 0;

  for (let py = pxTop; py <= pxBottom; py++) {
    const lat = nw.lat - ((py + 0.5) / height) * (nw.lat - se.lat);
    for (let px = pxLeft; px <= pxRight; px++) {
      const lon = nw.lon + ((px + 0.5) / width) * (se.lon - nw.lon);
      if (!turf.booleanPointInPolygon([lon, lat], samplingPoly)) continue;

      insideCount++;
      const i = (py * width + px) * 4;
      const oi = ((py - pxTop) * ovW + (px - pxLeft)) * 4;

      // 1. GFW 30m evidence
      let isGfwForest2020 = false;
      let isGfwLoss = false;
      if (gfwReachable) {
        const hasTree2000 = sampleGridAlpha(tcd2000, lon, lat) > 20;
        const lostPre2021 = sampleGridAlpha(preLoss, lon, lat) > 20;
        const lostPost2020 = sampleGridAlpha(postLoss, lon, lat) > 20;
        isGfwForest2020 = hasTree2000 && !lostPre2021;
        isGfwLoss = lostPost2020;
      }

      // 2. Direct 10m EOX Sentinel-2 Optical Canopy Conversion
      let isOpticalForest2020 = false;
      let isOpticalCleared = false;
      if (opticalReachable) {
        const r0 = eox2020.data[i];
        const g0 = eox2020.data[i + 1];
        const b0 = eox2020.data[i + 2];

        const r1 = eox2025.data[i];
        const g1 = eox2025.data[i + 1];
        const b1 = eox2025.data[i + 2];

        const exg0 = (2 * g0 - r0 - b0) / (r0 + g0 + b0 + 1);
        const ng0 = (g0 - r0) / (g0 + r0 + 1);
        const L0 = (r0 + g0 + b0) / 765;

        const exg1 = (2 * g1 - r1 - b1) / (r1 + g1 + b1 + 1);
        const ng1 = (g1 - r1) / (g1 + r1 + 1);
        const L1 = (r1 + g1 + b1) / 765;

        isOpticalForest2020 = exg0 > 0.18 && ng0 > 0.10 && L0 < 0.30;
        const isCloudFree2025 = !(L1 > 0.72 && b1 > 190 && Math.abs(r1 - b1) < 25);

        isOpticalCleared =
          isOpticalForest2020 &&
          isCloudFree2025 &&
          (ng1 < 0.05 || exg1 < 0.18) &&
          ((exg0 - exg1) > 0.25 || (L1 - L0) > 0.12);
      }

      const isForest2020 = isGfwForest2020 || isOpticalForest2020;
      const isFusedLoss = isGfwLoss || isOpticalCleared;

      if (isForest2020) {
        forest2020Count++;
        forestImg.data[oi] = 22;
        forestImg.data[oi + 1] = 163;
        forestImg.data[oi + 2] = 74;
        forestImg.data[oi + 3] = 140;
      }

      if (isGfwLoss) gfwLossCount++;
      if (isOpticalCleared) opticalLossCount++;
      if (isFusedLoss) {
        fusedLossCount++;
        lossImg.data[oi] = 220;
        lossImg.data[oi + 1] = 38;
        lossImg.data[oi + 2] = 38;
        lossImg.data[oi + 3] = 210;
      }
    }
  }

  forestCtx.putImageData(forestImg, 0, 0);
  lossCtx.putImageData(lossImg, 0, 0);

  const forestPct = insideCount > 0 ? (forest2020Count / insideCount) * 100 : 0;
  const forestHa = (areaHa * forestPct) / 100;
  const gfwLossPct = insideCount > 0 ? (gfwLossCount / insideCount) * 100 : 0;
  const opticalLossPct = insideCount > 0 ? (opticalLossCount / insideCount) * 100 : 0;
  const fusedLossPct = insideCount > 0 ? (fusedLossCount / insideCount) * 100 : 0;
  const fusedLossHa = (areaHa * fusedLossPct) / 100;

  return {
    reachable: true,
    gfwReachable,
    opticalReachable,
    forestPct,
    forestHa,
    forestOverlayUrl: forestCanvas.toDataURL('image/png'),
    gfwLossPct,
    opticalLossPct,
    lossPct: fusedLossPct,
    lossHa: fusedLossHa,
    lossOverlayUrl: lossCanvas.toDataURL('image/png'),
    bounds: [
      [minY, minX],
      [maxY, maxX],
    ],
  };
}

async function openCogWithFallback(url) {
  try {
    return await fromUrl(url);
  } catch {
    if (url.startsWith('/proxy/s2cogs')) {
      const direct = url.replace(
        '/proxy/s2cogs',
        'https://sentinel-cogs.s3.us-west-2.amazonaws.com'
      );
      return await fromUrl(direct);
    }
    throw new Error('COG load failed');
  }
}

async function computeSceneNdvi(scene, bbox) {
  if (!scene?.assets?.red || !scene?.assets?.nir) return null;

  const [redTiff, nirTiff] = await Promise.all([
    openCogWithFallback(scene.assets.red),
    openCogWithFallback(scene.assets.nir),
  ]);
  const [redImg, nirImg] = await Promise.all([redTiff.getImage(), nirTiff.getImage()]);
  const geoKeys = redImg.getGeoKeys();
  const epsg = geoKeys?.ProjectedCSTypeGeoKey;
  if (!epsg) return null;

  const sw = wgs84ToUtm(bbox[0], bbox[1], epsg);
  const ne = wgs84ToUtm(bbox[2], bbox[3], epsg);
  if (!sw || !ne) return null;

  const utmBbox = [
    Math.min(sw[0], ne[0]),
    Math.min(sw[1], ne[1]),
    Math.max(sw[0], ne[0]),
    Math.max(sw[1], ne[1]),
  ];

  const [redRas, nirRas] = await Promise.all([
    redImg.readRasters({ bbox: utmBbox, width: 32, height: 32, interleave: false }),
    nirImg.readRasters({ bbox: utmBbox, width: 32, height: 32, interleave: false }),
  ]);

  const r = redRas[0];
  const n = nirRas[0];
  let sum = 0;
  let cnt = 0;

  for (let i = 0; i < r.length; i++) {
    const rv = r[i];
    const nv = n[i];
    if (rv > 0 && nv > 0 && rv + nv > 0) {
      sum += (nv - rv) / (nv + rv);
      cnt++;
    }
  }

  return cnt > 0 ? sum / cnt : null;
}

function withTimeout(promise, ms = 6000) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve(null), ms)),
  ]);
}

export async function runEudrScreening({ feature, validation, commodityKey, scenes, lang = 'en' }) {
  const { bbox, areaHa } = validation;

  const [fusedRes, ndvi2020Res, ndviLatestRes] = await Promise.allSettled([
    withTimeout(sampleFusedForestAndLoss(feature, bbox, areaHa), 15000),
    scenes?.baseline2020 ? withTimeout(computeSceneNdvi(scenes.baseline2020, bbox), 6000) : Promise.resolve(null),
    scenes?.latest ? withTimeout(computeSceneNdvi(scenes.latest, bbox), 6000) : Promise.resolve(null),
  ]);

  const fused =
    fusedRes.status === 'fulfilled' && fusedRes.value
      ? fusedRes.value
      : { reachable: false, gfwReachable: false, opticalReachable: false };

  const jrc = {
    reachable: fused.reachable,
    forestPct: fused.forestPct ?? null,
    forestHa: fused.forestHa ?? null,
    overlayUrl: fused.forestOverlayUrl ?? null,
    overlayBounds: fused.bounds ?? null,
  };

  const gfw = {
    reachable: fused.reachable,
    gfwReachable: fused.gfwReachable,
    opticalReachable: fused.opticalReachable,
    gfwLossPct: fused.gfwLossPct ?? 0,
    opticalLossPct: fused.opticalLossPct ?? 0,
    lossPct: fused.lossPct ?? 0,
    lossHa: fused.lossHa ?? 0,
    overlayUrl: fused.lossOverlayUrl ?? null,
    overlayBounds: fused.bounds ?? null,
  };

  const ndvi2020 = ndvi2020Res.status === 'fulfilled' ? ndvi2020Res.value : null;
  const ndviLatest = ndviLatestRes.status === 'fulfilled' ? ndviLatestRes.value : null;
  const deltaNdvi = ndvi2020 !== null && ndviLatest !== null ? ndviLatest - ndvi2020 : null;

  const hasForest2020 = jrc.reachable ? jrc.forestPct >= 5 : true;
  const lossHa = gfw.reachable ? gfw.lossHa : 0;
  const lossPct = gfw.reachable ? gfw.lossPct : 0;

  let level = 'low';
  let likelihoodEn = 'Low Likelihood (< 5%)';
  let likelihoodFr = 'Probabilité faible (< 5 %)';
  let headlineEn = '';
  let headlineFr = '';
  let summaryEn = '';
  let summaryFr = '';

  if (!fused.reachable) {
    level = 'medium';
    likelihoodEn = 'Unverified (Visual Check Required)';
    likelihoodFr = 'Non vérifié (contrôle visuel requis)';
    headlineEn = 'Manual Visual Review Required (Satellite Layers Unreachable)';
    headlineFr = 'Vérification visuelle requise (couches satellites inaccessibles)';
    summaryEn =
      'Automated forest-cover layers could not be reached. Use the End-2020 vs. Latest swipe map to visually check the plot.';
    summaryFr =
      'Les couches automatiques de couvert forestier n’ont pas pu être chargées. Utilisez la comparaison Fin 2020 / Situation actuelle pour vérifier visuellement la parcelle.';
  } else if (
    (hasForest2020 && (lossHa >= 0.5 || lossPct >= 3.0)) ||
    (hasForest2020 && deltaNdvi !== null && deltaNdvi < -0.25)
  ) {
    level = 'high';
    likelihoodEn = `High Likelihood of Post-2020 Deforestation (${lossPct.toFixed(1)}% cleared)`;
    likelihoodFr = `Forte probabilité de déforestation post-2020 (${lossPct.toFixed(1)} % affecté)`;
    headlineEn = 'High Risk — Potential Post-2020 Deforestation';
    headlineFr = 'Risque élevé — Déforestation potentielle après 2020';
    summaryEn = `Detected ${lossHa.toFixed(2)} ha (${lossPct.toFixed(1)}%) of fused post-2020 clearing (GFW ${gfw.gfwLossPct.toFixed(1)}% · 10m Optical ${gfw.opticalLossPct.toFixed(1)}%)${
      deltaNdvi !== null ? ` and ΔNDVI ${deltaNdvi.toFixed(2)}` : ''
    } on land with ${jrc.forestPct.toFixed(1)}% End-2020 tree cover.`;
    summaryFr = `Détection de ${lossHa.toFixed(2)} ha (${lossPct.toFixed(1)} %) de défrichement post-2020 (GFW ${gfw.gfwLossPct.toFixed(1)} % · Optique 10 m ${gfw.opticalLossPct.toFixed(1)} %)${
      deltaNdvi !== null ? ` et ΔNDVI ${deltaNdvi.toFixed(2)}` : ''
    } sur une zone présentant ${jrc.forestPct.toFixed(1)} % de couvert arboré fin 2020.`;
  } else if (lossHa > 0 || (hasForest2020 && deltaNdvi !== null && deltaNdvi < -0.15)) {
    level = 'medium';
    likelihoodEn = `Moderate Likelihood — Manual Check Advised (${lossPct.toFixed(1)}%)`;
    likelihoodFr = `Probabilité modérée — contrôle visuel conseillé (${lossPct.toFixed(1)} %)`;
    headlineEn = 'Medium Risk — Manual Visual Check Advised';
    headlineFr = 'Risque moyen — Contrôle visuel conseillé';
    summaryEn =
      lossHa > 0
        ? `Minor post-2020 signal (${lossHa.toFixed(2)} ha / ${lossPct.toFixed(1)}% — GFW ${gfw.gfwLossPct.toFixed(1)}% · 10m ${gfw.opticalLossPct.toFixed(1)}%). Inspect the 2020 vs. Latest imagery.`
        : `Moderate vegetation decline (ΔNDVI ${deltaNdvi.toFixed(2)}) without confirmed clearing. Check seasonality on the map.`;
    summaryFr =
      lossHa > 0
        ? `Signal post-2020 limité (${lossHa.toFixed(2)} ha / ${lossPct.toFixed(1)} % — GFW ${gfw.gfwLossPct.toFixed(1)} % · 10 m ${gfw.opticalLossPct.toFixed(1)} %). Vérifiez sur l’imagerie satellite.`
        : `Baisse modérée du couvert végétal (ΔNDVI ${deltaNdvi.toFixed(2)}) sans défrichement confirmé. Vérifiez l’effet saisonnier sur la carte.`;
  } else if (jrc.forestPct < 5) {
    level = 'low';
    likelihoodEn = 'Low Satellite Deforestation Signal (Non-Forest in 2020)';
    likelihoodFr = 'Faible signal satellite de déforestation (zone non forestière en 2020)';
    headlineEn = 'Low Deforestation Signal — Illustrative Screen Only (Non-Forest in 2020)';
    headlineFr = 'Faible signal de déforestation — Indicatif uniquement (zone non forestière en 2020)';
    summaryEn = `Plot had minimal tree cover at End-2020 (${jrc.forestPct.toFixed(1)}%) with 0.00 ha post-2020 loss detected. Note: Satellite screening alone does not establish statutory EUDR "negligible risk" (Art. 2(26))—full legality and due diligence verification remain required.`;
    summaryFr = `La parcelle présentait un couvert arboré minimal fin 2020 (${jrc.forestPct.toFixed(1)} %) et 0,00 ha de perte post-2020 détectée. Remarque : un contrôle satellite ne suffit pas à établir un « risque négligeable » au sens de l’art. 2, point 26), du RDUE — la vérification de la légalité et la diligence raisonnée complète restent obligatoires.`;
  } else {
    level = 'low';
    likelihoodEn = 'Low Satellite Deforestation Signal (Canopy Appears Intact)';
    likelihoodFr = 'Faible signal satellite de déforestation (couvert apparemment intact)';
    headlineEn = 'Low Deforestation Signal — Illustrative Screen Only (Canopy Intact)';
    headlineFr = 'Faible signal de déforestation — Indicatif uniquement (couvert intact)';
    summaryEn = `Plot contained ${jrc.forestPct.toFixed(1)}% (${jrc.forestHa.toFixed(2)} ha) End-2020 tree cover with ${lossPct.toFixed(1)}% fused post-2020 change (GFW ${gfw.gfwLossPct.toFixed(1)}% · 10m ${gfw.opticalLossPct.toFixed(1)}%). Note: Satellite screening alone cannot detect subtle forest degradation (Art. 2(7)) or establish statutory EUDR "negligible risk" (Art. 2(26))—full legality & due diligence checks remain required.`;
    summaryFr = `La parcelle présentait ${jrc.forestPct.toFixed(1)} % (${jrc.forestHa.toFixed(2)} ha) de couvert arboré fin 2020 avec ${lossPct.toFixed(1)} % de changement post-2020 (GFW ${gfw.gfwLossPct.toFixed(1)} % · 10 m ${gfw.opticalLossPct.toFixed(1)} %). Remarque : un contrôle satellite seul ne détecte pas toute dégradation forestière (art. 2, point 7)) et n’établit pas un « risque négligeable » (art. 2, point 26)) — légalité et diligence raisonnée complète requises.`;
  }

  const commodityInfo = COMMODITIES.find((c) => c.key === commodityKey) || COMMODITIES[0];

  return {
    level,
    likelihood: lang === 'fr' ? likelihoodFr : likelihoodEn,
    headline: lang === 'fr' ? headlineFr : headlineEn,
    headlineEn,
    headlineFr,
    summary: lang === 'fr' ? summaryFr : summaryEn,
    summaryEn,
    summaryFr,
    jrc,
    gfw,
    ndvi2020,
    ndviLatest,
    deltaNdvi,
    commodityKey,
    commodityLabel: commodityInfo[lang]?.name || commodityInfo.en.name,
    timestamp: new Date().toISOString(),
  };
}
