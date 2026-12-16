const STAC_PROXY = '/proxy/stac/v1/search';
const STAC_DIRECT = 'https://earth-search.aws.element84.com/v1/search';

const WAYBACK_CFG_PROXY = '/proxy/wayback-cfg/waybackconfig.json';
const WAYBACK_CFG_DIRECT =
  'https://s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com/waybackconfig.json';

let useDirectFallback = false;

export async function probeProxyOrDirect() {
  try {
    const res = await fetch('/proxy/stac/v1', { signal: AbortSignal.timeout(3000) });
    useDirectFallback = !res.ok;
  } catch {
    useDirectFallback = true;
  }
  return useDirectFallback;
}

export function getEoxLayers() {
  const base = useDirectFallback ? 'https://tiles.maps.eox.at' : '/proxy/eox';
  return {
    baseline2020: {
      url: `${base}/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg`,
      label: 'End 2020 (Mosaic)',
      meta: 'EOX Sentinel-2 Cloudless 2020',
      attribution: 'Sentinel-2 cloudless 2020 by EOX',
      maxNativeZoom: 14,
    },
    latest: {
      url: `${base}/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg`,
      label: 'Latest Mosaic (2025)',
      meta: 'EOX Sentinel-2 Cloudless 2025',
      attribution: 'Sentinel-2 cloudless 2025 by EOX',
      maxNativeZoom: 14,
    },
  };
}

export const EOX_LAYERS = getEoxLayers();

let cachedWayback = null;

export async function getWaybackLayers() {
  if (cachedWayback) return cachedWayback;

  const wbBase = useDirectFallback ? 'https://wayback.maptiles.arcgis.com' : '/proxy/wayback';
  const esriBase = useDirectFallback ? 'https://server.arcgisonline.com' : '/proxy/esri';

  const fallback2020 = {
    url: `${wbBase}/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/27982/{z}/{y}/{x}`,
    label: '2020-10-14 (Wayback)',
    meta: 'Esri World Imagery Wayback',
    attribution: 'Esri World Imagery Wayback',
  };
  const fallbackLatest = {
    url: `${esriBase}/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`,
    label: 'Latest Available',
    meta: 'Esri World Imagery (Current)',
    attribution: 'Esri World Imagery',
  };

  try {
    let res = await fetch(useDirectFallback ? WAYBACK_CFG_DIRECT : WAYBACK_CFG_PROXY, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok && !useDirectFallback) {
      res = await fetch(WAYBACK_CFG_DIRECT, { signal: AbortSignal.timeout(6000) });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const config = await res.json();

    const entries = Object.entries(config).map(([releaseNum, info]) => {
      const match = (info.itemTitle || '').match(/(\d{4}-\d{2}-\d{2})/);
      return {
        releaseNum,
        dateStr: match ? match[1] : '1970-01-01',
        title: info.itemTitle || `Wayback ${releaseNum}`,
      };
    });

    const cutoff = '2020-12-31';
    const preCutoff = entries
      .filter((e) => e.dateStr <= cutoff)
      .sort((a, b) => b.dateStr.localeCompare(a.dateStr));

    const best2020 = preCutoff[0];
    const newest = entries.sort((a, b) => b.dateStr.localeCompare(a.dateStr))[0];

    cachedWayback = {
      baseline2020: best2020
        ? {
            url: `${wbBase}/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${best2020.releaseNum}/{z}/{y}/{x}`,
            label: `${best2020.dateStr} (Wayback)`,
            meta: best2020.title,
            attribution: 'Esri World Imagery Wayback',
          }
        : fallback2020,
      latest: newest
        ? {
            url: `${wbBase}/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${newest.releaseNum}/{z}/{y}/{x}`,
            label: `${newest.dateStr} (Latest)`,
            meta: newest.title,
            attribution: 'Esri World Imagery Wayback',
          }
        : fallbackLatest,
    };
    return cachedWayback;
  } catch {
    cachedWayback = { baseline2020: fallback2020, latest: fallbackLatest };
    return cachedWayback;
  }
}

function rewriteCogUrl(url) {
  if (!url || useDirectFallback) return url || null;
  return url.replace(
    'https://sentinel-cogs.s3.us-west-2.amazonaws.com',
    '/proxy/s2cogs'
  );
}

export async function findSentinel2Scenes(bbox) {
  const now = new Date();
  const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
  const latestRange = `${sixMonthsAgo.toISOString().slice(0, 10)}T00:00:00Z/${now.toISOString().slice(0, 10)}T23:59:59Z`;

  const searchWindow = async (datetime, preferLatest) => {
    const body = {
      collections: ['sentinel-2-l2a'],
      bbox,
      datetime,
      limit: 12,
      query: { 'eo:cloud_cover': { lt: 30 } },
    };
    const endpoint = useDirectFallback ? STAC_DIRECT : STAC_PROXY;
    let res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok && !useDirectFallback) {
      useDirectFallback = true;
      res = await fetch(STAC_DIRECT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      });
    }
    if (!res.ok) throw new Error(`STAC HTTP ${res.status}`);
    const data = await res.json();
    const items = data.features || [];
    if (items.length === 0) return null;

    items.sort((a, b) => {
      const ca = a.properties?.['eo:cloud_cover'] ?? 50;
      const cb = b.properties?.['eo:cloud_cover'] ?? 50;
      const da = new Date(a.properties?.datetime || 0).getTime();
      const db = new Date(b.properties?.datetime || 0).getTime();
      if (preferLatest) {
        return db - da + (ca - cb) * 86400000 * 0.5;
      }
      const target2020 = new Date('2020-12-31T23:59:59Z').getTime();
      return Math.abs(target2020 - da) - Math.abs(target2020 - db) + (ca - cb) * 86400000 * 0.5;
    });

    const best = items[0];
    return {
      id: best.id,
      date: (best.properties?.datetime || '').slice(0, 10),
      cloudCover: Math.round((best.properties?.['eo:cloud_cover'] ?? 0) * 10) / 10,
      assets: {
        red: rewriteCogUrl(best.assets?.red?.href),
        nir: rewriteCogUrl(best.assets?.nir?.href),
        visual: rewriteCogUrl(best.assets?.visual?.href),
      },
    };
  };

  const [baselineRes, latestRes] = await Promise.allSettled([
    searchWindow('2020-07-01T00:00:00Z/2020-12-31T23:59:59Z', false),
    searchWindow(latestRange, true),
  ]);

  return {
    baseline2020: baselineRes.status === 'fulfilled' ? baselineRes.value : null,
    latest: latestRes.status === 'fulfilled' ? latestRes.value : null,
    stacReachable:
      baselineRes.status === 'fulfilled' || latestRes.status === 'fulfilled',
  };
}
