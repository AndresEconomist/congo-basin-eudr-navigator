import { normalizeToSixDecimals } from './validator.js';

export function buildTracesFeatureCollection({
  feature,
  plotId,
  countryCode,
  producerName,
  commodityKey,
  validation,
  result,
}) {
  const normalized = normalizeToSixDecimals(feature);

  normalized.properties = {
    ...(normalized.properties || {}),
    ProductionPlace: plotId || normalized.properties?.ProductionPlace || 'PLOT-001',
    ProducerCountry: countryCode || normalized.properties?.ProducerCountry || 'CM',
    ProducerName: producerName || normalized.properties?.ProducerName || 'Congo Basin Producer',
    Area: Number(validation.areaHa.toFixed(4)),
    eudr_commodity: commodityKey,
    eudr_risk_level: result?.level?.toUpperCase() || 'UNSCREENED',
    jrc_2020_forest_ha: result?.jrc?.reachable ? Number(result.jrc.forestHa.toFixed(4)) : null,
    post_2020_loss_ha: result?.gfw?.reachable ? Number(result.gfw.lossHa.toFixed(4)) : null,
    delta_ndvi:
      result?.deltaNdvi !== null && result?.deltaNdvi !== undefined
        ? Number(result.deltaNdvi.toFixed(4))
        : null,
    screened_at: result?.timestamp || new Date().toISOString(),
  };

  return {
    type: 'FeatureCollection',
    features: [normalized],
  };
}

export function downloadTracesGeoJSON(params) {
  const fc = buildTracesFeatureCollection(params);
  const blob = new Blob([JSON.stringify(fc, null, 2)], {
    type: 'application/geo+json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (params.plotId || 'eudr-plot').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  a.href = url;
  a.download = `${safeName}-eudr-traces.geojson`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function printScreeningReport(mapController) {
  const prevMode = mapController.mode;
  if (prevMode === 'swipe') {
    mapController.setMode('side');
  }
  setTimeout(() => {
    window.print();
    if (prevMode === 'swipe') {
      mapController.setMode('swipe');
    }
  }, 350);
}
