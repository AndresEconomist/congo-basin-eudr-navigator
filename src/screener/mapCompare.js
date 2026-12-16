import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '@geoman-io/leaflet-geoman-free';
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css';

export class MapCompareController {
  constructor({ primaryEl, secondaryEl, stageEl, dividerEl, onPolygonDrawn }) {
    this.primaryEl = primaryEl;
    this.secondaryEl = secondaryEl;
    this.stageEl = stageEl;
    this.dividerEl = dividerEl;
    this.onPolygonDrawn = onPolygonDrawn;

    this.mode = 'swipe';
    this.splitRatio = 0.5;
    this.showForest = true;
    this.showLoss = true;
    this.currentFeature = null;

    this._initMaps();
    this._initSwipeDivider();
  }

  _initMaps() {
    // Centered on Congo Basin
    this.mapPrimary = L.map(this.primaryEl, {
      center: [1.6, 11.5],
      zoom: 6,
      zoomControl: true,
    });

    this.latestPane = this.mapPrimary.createPane('latestImageryPane');
    this.latestPane.style.zIndex = 210;

    this.dataPane = this.mapPrimary.createPane('eudrDataPane');
    this.dataPane.style.zIndex = 350;

    this.mapSecondary = L.map(this.secondaryEl, {
      center: [1.6, 11.5],
      zoom: 6,
      zoomControl: false,
    });
    this.dataPaneSec = this.mapSecondary.createPane('eudrDataPane');
    this.dataPaneSec.style.zIndex = 350;

    let syncing = false;
    const sync = (src, dst) => {
      if (syncing || this.mode !== 'side') return;
      syncing = true;
      dst.setView(src.getCenter(), src.getZoom(), { animate: false });
      syncing = false;
    };
    this.mapPrimary.on('move zoom', () => {
      sync(this.mapPrimary, this.mapSecondary);
      this._applyClip();
    });
    this.mapSecondary.on('move zoom', () => sync(this.mapSecondary, this.mapPrimary));

    this.mapPrimary.pm.setGlobalOptions({
      allowSelfIntersection: false,
      snappable: true,
      templineStyle: { color: '#f59e0b', weight: 2 },
      hintlineStyle: { color: '#f59e0b', dashArray: [5, 5] },
      pathOptions: { color: '#f59e0b', weight: 2.5, fillOpacity: 0.15 },
    });

    this.mapPrimary.on('pm:create', (e) => {
      const layer = e.layer;
      const geojson = layer.toGeoJSON();
      this.mapPrimary.removeLayer(layer);
      if (this.onPolygonDrawn) this.onPolygonDrawn(geojson);
    });
  }

  _initSwipeDivider() {
    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = this.stageEl.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.min(0.96, Math.max(0.04, (clientX - rect.left) / rect.width));
      this.splitRatio = ratio;
      this.dividerEl.style.left = `${ratio * 100}%`;
      this.dividerEl.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      this._applyClip();
    };

    this.dividerEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      this.dividerEl.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    this.dividerEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    this.dividerEl.addEventListener('pointerup', (e) => {
      dragging = false;
      try {
        this.dividerEl.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    });

    this.dividerEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        this.splitRatio = Math.max(0.05, this.splitRatio - 0.03);
        this.dividerEl.style.left = `${this.splitRatio * 100}%`;
        this._applyClip();
      } else if (e.key === 'ArrowRight') {
        this.splitRatio = Math.min(0.95, this.splitRatio + 0.03);
        this.dividerEl.style.left = `${this.splitRatio * 100}%`;
        this._applyClip();
      }
    });

    window.addEventListener('resize', () => this._applyClip());
  }

  _applyClip() {
    if (!this.latestPane) return;
    if (this.mode !== 'swipe') {
      this.latestPane.style.clip = 'auto';
      return;
    }

    const size = this.mapPrimary.getSize();
    const nw = this.mapPrimary.containerPointToLayerPoint([0, 0]);
    const se = this.mapPrimary.containerPointToLayerPoint(size);
    const clipX = nw.x + size.x * this.splitRatio;
    this.latestPane.style.clip = `rect(${nw.y}px, ${se.x}px, ${se.y}px, ${clipX}px)`;
  }

  invalidateSize() {
    setTimeout(() => {
      this.mapPrimary.invalidateSize();
      this.mapSecondary.invalidateSize();
      this._applyClip();
    }, 60);
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'side') {
      this.secondaryEl.classList.remove('hidden');
      this.stageEl.classList.add('side-by-side');
      this.dividerEl.classList.add('hidden');
      if (this.layerLatestSwipe && this.mapPrimary.hasLayer(this.layerLatestSwipe)) {
        this.mapPrimary.removeLayer(this.layerLatestSwipe);
      }
      this.mapSecondary.setView(this.mapPrimary.getCenter(), this.mapPrimary.getZoom(), {
        animate: false,
      });
    } else {
      this.secondaryEl.classList.add('hidden');
      this.stageEl.classList.remove('side-by-side');
      this.dividerEl.classList.remove('hidden');
      if (this.layerLatestSwipe && !this.mapPrimary.hasLayer(this.layerLatestSwipe)) {
        this.layerLatestSwipe.addTo(this.mapPrimary);
      }
    }
    this.invalidateSize();
  }

  setImageryLayers(baseline2020, latest) {
    if (this.layer2020) this.mapPrimary.removeLayer(this.layer2020);
    if (this.layerLatestSwipe) this.mapPrimary.removeLayer(this.layerLatestSwipe);
    if (this.layerLatestSide) this.mapSecondary.removeLayer(this.layerLatestSide);

    this.layer2020 = L.tileLayer(baseline2020.url, {
      attribution: baseline2020.attribution,
      maxZoom: 18,
      maxNativeZoom: baseline2020.maxNativeZoom || 18,
    }).addTo(this.mapPrimary);

    this.layerLatestSwipe = L.tileLayer(latest.url, {
      attribution: latest.attribution,
      maxZoom: 18,
      maxNativeZoom: latest.maxNativeZoom || 18,
      pane: 'latestImageryPane',
    });
    if (this.mode === 'swipe') {
      this.layerLatestSwipe.addTo(this.mapPrimary);
    }

    this.layerLatestSide = L.tileLayer(latest.url, {
      attribution: latest.attribution,
      maxZoom: 18,
      maxNativeZoom: latest.maxNativeZoom || 18,
    }).addTo(this.mapSecondary);

    this._applyClip();
  }

  startDrawPolygon() {
    this.mapPrimary.pm.enableDraw('Polygon', { snappable: true, finishOn: 'dblclick' });
  }

  stopDrawPolygon() {
    this.mapPrimary.pm.disableDraw('Polygon');
  }

  setPlotFeature(feature) {
    this.currentFeature = feature;
    if (this.plotLayerPrimary) this.mapPrimary.removeLayer(this.plotLayerPrimary);
    if (this.plotLayerSecondary) this.mapSecondary.removeLayer(this.plotLayerSecondary);
    this.clearAnalysisOverlays();

    if (!feature) return;

    const style = {
      color: '#f59e0b',
      weight: 2.5,
      fillColor: '#f59e0b',
      fillOpacity: 0.14,
    };

    const pointToLayer = (_, latlng) =>
      L.circleMarker(latlng, {
        radius: 8,
        color: '#f59e0b',
        weight: 2.5,
        fillColor: '#fbbf24',
        fillOpacity: 0.7,
        pane: 'eudrDataPane',
      });

    this.plotLayerPrimary = L.geoJSON(feature, { style, pointToLayer, pane: 'eudrDataPane' }).addTo(
      this.mapPrimary
    );
    this.plotLayerSecondary = L.geoJSON(feature, { style, pointToLayer, pane: 'eudrDataPane' }).addTo(
      this.mapSecondary
    );

    if (feature.geometry.type === 'Point') {
      const [lon, lat] = feature.geometry.coordinates;
      this.mapPrimary.setView([lat, lon], 14);
      this.mapSecondary.setView([lat, lon], 14);
    } else {
      const bounds = this.plotLayerPrimary.getBounds();
      if (bounds.isValid()) {
        this.mapPrimary.fitBounds(bounds, { padding: [48, 48], maxZoom: 15 });
        this.mapSecondary.fitBounds(bounds, { padding: [48, 48], maxZoom: 15 });
      }
    }
  }

  clearAnalysisOverlays() {
    ['forestOverlayP', 'forestOverlayS', 'lossOverlayP', 'lossOverlayS'].forEach((k) => {
      if (this[k]) {
        this.mapPrimary.removeLayer(this[k]);
        this.mapSecondary.removeLayer(this[k]);
        this[k] = null;
      }
    });
  }

  setAnalysisOverlays({ forestUrl, forestBounds, lossUrl, lossBounds }) {
    this.clearAnalysisOverlays();

    if (forestUrl && forestBounds) {
      this.forestOverlayP = L.imageOverlay(forestUrl, forestBounds, {
        opacity: 0.75,
        pane: 'eudrDataPane',
      });
      this.forestOverlayS = L.imageOverlay(forestUrl, forestBounds, {
        opacity: 0.75,
        pane: 'eudrDataPane',
      });
      if (this.showForest) {
        this.forestOverlayP.addTo(this.mapPrimary);
        this.forestOverlayS.addTo(this.mapSecondary);
      }
    }

    if (lossUrl && lossBounds) {
      this.lossOverlayP = L.imageOverlay(lossUrl, lossBounds, {
        opacity: 0.85,
        pane: 'eudrDataPane',
      });
      this.lossOverlayS = L.imageOverlay(lossUrl, lossBounds, {
        opacity: 0.85,
        pane: 'eudrDataPane',
      });
      if (this.showLoss) {
        this.lossOverlayP.addTo(this.mapPrimary);
        this.lossOverlayS.addTo(this.mapSecondary);
      }
    }
  }

  setOverlayVisibility({ showForest, showLoss }) {
    this.showForest = showForest;
    this.showLoss = showLoss;

    if (this.forestOverlayP && this.forestOverlayS) {
      if (showForest) {
        this.forestOverlayP.addTo(this.mapPrimary);
        this.forestOverlayS.addTo(this.mapSecondary);
      } else {
        this.mapPrimary.removeLayer(this.forestOverlayP);
        this.mapSecondary.removeLayer(this.forestOverlayS);
      }
    }

    if (this.lossOverlayP && this.lossOverlayS) {
      if (showLoss) {
        this.lossOverlayP.addTo(this.mapPrimary);
        this.lossOverlayS.addTo(this.mapSecondary);
      } else {
        this.mapPrimary.removeLayer(this.lossOverlayP);
        this.mapSecondary.removeLayer(this.lossOverlayS);
      }
    }
  }

  async searchLocation(query) {
    const trimmed = query.trim();
    if (!trimmed) return;

    const coordMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
    if (coordMatch) {
      const lat = parseFloat(coordMatch[1]);
      const lon = parseFloat(coordMatch[2]);
      if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
        this.mapPrimary.setView([lat, lon], 14);
        this.mapSecondary.setView([lat, lon], 14);
        return;
      }
    }

    const url = `/proxy/nominatim/search?format=json&limit=1&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error('Location search failed');
    const results = await res.json();
    if (results.length > 0) {
      const { lat, lon } = results[0];
      this.mapPrimary.setView([parseFloat(lat), parseFloat(lon)], 13);
      this.mapSecondary.setView([parseFloat(lat), parseFloat(lon)], 13);
    } else {
      throw new Error('Location not found');
    }
  }
}
