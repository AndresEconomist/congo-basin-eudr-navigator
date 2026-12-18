import { appState, updateState } from '../state.js';
import { COMMODITIES } from '../data/commodities.js';
import { DEMO_PRESETS } from '../screener/presets.js';
import {
  extractPolygonsFromGeoJSON,
  normalizeToSixDecimals,
  validateEudrFeature,
} from '../screener/validator.js';
import {
  findSentinel2Scenes,
  getEoxLayers,
  getWaybackLayers,
  probeProxyOrDirect,
} from '../screener/imagery.js';
import { runEudrScreening } from '../screener/eudrEngine.js';
import { MapCompareController } from '../screener/mapCompare.js';
import { downloadTracesGeoJSON, printScreeningReport } from '../screener/export.js';
import { renderUiIcon } from '../components/icons.js';

export function renderScreenerView(navigate) {
  const isFr = appState.lang === 'fr';
  const el = document.createElement('div');
  el.className = 'view-screener';

  const presetEntries = Object.entries(DEMO_PRESETS);
  const congoPresets = presetEntries.filter(([k]) => !k.startsWith('cg_pointenoire') && ['CM', 'GA', 'CG', 'CD', 'CF', 'GQ'].includes(DEMO_PRESETS[k].country));
  const plantationPresets = presetEntries.filter(([k]) => k === 'cg_pointenoire_plantation');
  const globalPresets = presetEntries.filter(([k]) => ['rondonia_loss', 'para_pasture', 'my_sarawak_palm'].includes(k));

  el.innerHTML = `
    <div class="ed-page-head">
      <div>
        <span class="ed-eyebrow">${isFr ? 'Vérification satellite • Fin 2020 / Situation actuelle' : 'Satellite Screener • End 2020 vs. Latest'}</span>
        <div class="title-with-icon">
          ${renderUiIcon('satellite', 'header-svg')}
          <h1>${isFr ? 'Vérifier le risque de déforestation d’une parcelle' : 'Check Polygon Deforestation Risk'}</h1>
        </div>
        <p>${isFr
          ? 'Comparez l’imagerie Sentinel-2 fin 2020 et actuelle avec la fusion optique 10 m + Global Forest Watch.'
          : 'Compare End-2020 vs. Latest Sentinel-2 imagery using fused 10 m optical + Global Forest Watch analysis.'}</p>
      </div>
    </div>

    <div class="screener-shell">
      <aside class="screener-sidebar card">
        <div class="sc-tabs" role="tablist">
          <button type="button" class="sc-tab active" data-sc-tab="presets">${isFr ? 'Exemples' : 'Presets'}</button>
          <button type="button" class="sc-tab" data-sc-tab="upload">${isFr ? 'Importer / Coller' : 'Upload / Paste'}</button>
          <button type="button" class="sc-tab" data-sc-tab="draw">${isFr ? 'Dessiner' : 'Draw'}</button>
        </div>

        <div class="sc-tab-pane" data-sc-pane="presets">
          <div class="field-group">
            <label>${isFr ? 'Choisir une parcelle d’exemple' : 'Select a Demo Plot'}</label>
            <select id="sc-preset" autocomplete="off">
              <option value="">${isFr ? '— Sélectionner —' : '— Select a demo plot —'}</option>
              <optgroup label="${isFr ? 'Concessions Bassin du Congo (6 pays)' : 'Congo Basin Concessions (6 Countries)'}">
                ${congoPresets.map(([k, p]) => `<option value="${k}">${isFr ? p.frLabel : p.enLabel}</option>`).join('')}
              </optgroup>
              <optgroup label="${isFr ? 'Plantation forestière' : 'Timber Plantation'}">
                ${plantationPresets.map(([k, p]) => `<option value="${k}">${isFr ? p.frLabel : p.enLabel}</option>`).join('')}
              </optgroup>
              <optgroup label="${isFr ? 'Déforestation et parcelles de référence' : 'Deforestation & Global Benchmarks'}">
                ${globalPresets.map(([k, p]) => `<option value="${k}">${isFr ? p.frLabel : p.enLabel}</option>`).join('')}
              </optgroup>
            </select>
          </div>
        </div>

        <div class="sc-tab-pane hidden" data-sc-pane="upload">
          <div class="field-group">
            <label>${isFr ? 'Importer un fichier .geojson / .json' : 'Upload .geojson / .json file'}</label>
            <input type="file" id="sc-file" accept=".geojson,.json" />
          </div>
          <div class="field-group">
            <label>${isFr ? 'Ou coller le GeoJSON ici' : 'Or paste GeoJSON here'}</label>
            <textarea id="sc-paste" rows="3" placeholder='{"type":"Feature",...}'></textarea>
            <button class="btn btn-secondary btn-sm mt-xs" id="sc-parse-btn">${isFr ? 'Charger GeoJSON' : 'Load GeoJSON'}</button>
          </div>
        </div>

        <div class="sc-tab-pane hidden" data-sc-pane="draw">
          <p class="muted" style="margin:0 0 8px">${isFr
            ? 'Zoomez sur votre zone puis tracez un polygone directement sur la carte (double-clic pour terminer).'
            : 'Zoom to your area, then click below to draw a polygon directly on the map (double-click to finish).'}</p>
          <button class="btn btn-secondary btn-sm" id="sc-draw-btn">${isFr ? 'Dessiner sur la carte' : 'Draw on Map'}</button>
        </div>

        <div class="two-col-compact mt-xs">
          <div class="field-group">
            <label>${isFr ? 'Matière première' : 'Commodity'}</label>
            <select id="sc-commodity">
              ${COMMODITIES.map((c) => `
                <option value="${c.key}" ${c.key === (appState.commodity || 'wood') ? 'selected' : ''}>${c[appState.lang].name}</option>
              `).join('')}
            </select>
          </div>
          <div class="field-group">
            <label>${isFr ? 'Identifiant de parcelle' : 'Plot ID'}</label>
            <input type="text" id="sc-plot-id" placeholder="${isFr ? 'ex. UFA-10047' : 'e.g. UFA-10047'}" />
          </div>
        </div>

        <div id="sc-validation" class="validation-box hidden"></div>

        <div class="btn-row mt-sm">
          <button class="btn btn-primary" id="sc-run-btn" disabled>${isFr ? 'Lancer l’analyse 2020 / Actuel' : 'Run 2020 vs. Latest Check'}</button>
          <button class="btn btn-secondary btn-sm hidden" id="sc-clean-btn">${isFr ? 'Arrondir à 6 décimales' : 'Auto-Clean 6 Decimals'}</button>
        </div>

        <div id="sc-result" class="result-box hidden"></div>

        <div id="sc-export-row" class="btn-row mt-sm hidden">
          <button class="btn btn-primary btn-sm" id="sc-save-walkthrough">${isFr ? '+ Ajouter au dossier DDR' : '+ Add to DDS Dossier'}</button>
          <button class="btn btn-secondary btn-sm" id="sc-download-geojson">${isFr ? 'GeoJSON TRACES' : 'TRACES GeoJSON'}</button>
          <button class="btn btn-secondary btn-sm" id="sc-print-map">${isFr ? 'Imprimer' : 'Print'}</button>
        </div>
      </aside>

      <section class="screener-map-panel card">
        <div class="map-toolbar">
          <div class="search-wrap">
            <input type="text" id="sc-search" placeholder="${isFr ? 'Lieu ou lat, lon (ex. 3.18, 13.42)' : 'Search place or lat, lon (e.g. 3.18, 13.42)'}" />
            <button class="btn btn-secondary btn-sm" id="sc-search-btn">${isFr ? 'Aller' : 'Go'}</button>
          </div>
          <div class="toolbar-controls">
            <select id="sc-imagery">
              <option value="eox">Sentinel-2 Cloudless (2020 vs 2025)</option>
              <option value="wayback">Esri Wayback (2020 vs Latest)</option>
            </select>
            <button class="btn btn-secondary btn-sm" id="sc-mode-btn">${isFr ? 'Côte à côte' : 'Side-by-Side'}</button>
          </div>
        </div>

        <div class="overlay-toggles">
          <label><input type="checkbox" id="sc-toggle-forest" checked /> ${isFr ? 'Couvert forestier fin 2020' : 'End-2020 Forest Cover'}</label>
          <label><input type="checkbox" id="sc-toggle-loss" checked /> ${isFr ? 'Pertes post-2020 (Fusion)' : 'Post-2020 Loss (Fused)'}</label>
        </div>

        <div id="sc-map-stage" class="map-stage">
          <div id="sc-map-primary" class="map-pane"></div>
          <div id="sc-map-secondary" class="map-pane hidden"></div>
          <div id="sc-swipe-divider" class="swipe-divider" role="slider" tabindex="0" aria-valuenow="50" aria-label="Compare 2020 and Latest imagery">
            <div class="swipe-handle">⇄</div>
          </div>
          <div class="map-badge map-badge-left">${isFr ? 'Fin 2020' : 'End 2020'}</div>
          <div class="map-badge map-badge-right">${isFr ? 'Actuel' : 'Latest'}</div>
        </div>

        <div class="screener-disclosure mt-xs" style="margin-bottom:0">
          <strong>${isFr ? 'Avertissement (art. 10, par. 2, et Orientations CE v3, 20 juil. 2026) :' : 'Disclosure (EUDR Art. 10(2) & EC Guidance v3, 20 July 2026):'}</strong>
          ${isFr
            ? 'Données satellites publiques gratuites (EOX Sentinel-2, Esri Wayback, GFW) à titre indicatif uniquement — en forêt naturelle, une coupe sélective légale (AAC) peut créer une ouverture ponctuelle du couvert qui s’explique par le plan d’aménagement sans constituer une conversion forestière. Une vérification terrain et juridique reste indispensable.'
            : 'Free public satellite data (EOX Sentinel-2, Esri Wayback, GFW) for illustration only—in natural forests, legal selective logging under an approved AAC creates localized canopy openings explained by the Management Plan rather than forest conversion. Qualified staff and legality verification remain mandatory.'}
        </div>
      </section>
    </div>
  `;

  // Tab switching inside sidebar
  el.querySelectorAll('[data-sc-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      el.querySelectorAll('[data-sc-tab]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      el.querySelectorAll('[data-sc-pane]').forEach((pane) => {
        pane.classList.toggle('hidden', pane.dataset.scPane !== tab.dataset.scTab);
      });
    });
  });

  // Wire up map & screener after DOM mount
  requestAnimationFrame(async () => {
    const primaryEl = el.querySelector('#sc-map-primary');
    const secondaryEl = el.querySelector('#sc-map-secondary');
    const stageEl = el.querySelector('#sc-map-stage');
    const dividerEl = el.querySelector('#sc-swipe-divider');
    if (!primaryEl) return;

    let currentFeature = null;
    let currentValidation = null;
    let currentResult = null;
    let drawing = false;

    const mapCtrl = new MapCompareController({
      primaryEl,
      secondaryEl,
      stageEl,
      dividerEl,
      onPolygonDrawn: (geojson) => {
        drawing = false;
        el.querySelector('#sc-draw-btn').textContent = isFr ? 'Dessiner sur la carte' : 'Draw on Map';
        loadFeature(geojson, 0);
      },
    });

    await probeProxyOrDirect();
    const eoxInit = getEoxLayers();
    mapCtrl.setImageryLayers(eoxInit.baseline2020, eoxInit.latest);
    mapCtrl.invalidateSize();

    const loadFeature = (feature, rawBytes = 0) => {
      currentFeature = feature;
      currentResult = null;
      currentValidation = validateEudrFeature(feature, rawBytes);
      mapCtrl.setPlotFeature(feature);

      const idInput = el.querySelector('#sc-plot-id');
      if (!idInput.value && feature.properties?.ProductionPlace) {
        idInput.value = feature.properties.ProductionPlace;
      }

      const valBox = el.querySelector('#sc-validation');
      valBox.classList.remove('hidden');
      const issuesHtml = currentValidation.issues.map((i) => `<li class="text-danger">✕ ${i[appState.lang]}</li>`).join('');
      const warnHtml = currentValidation.warnings.map((w) => `<li class="text-warn">! ${w[appState.lang]}</li>`).join('');
      valBox.innerHTML = `
        <div><strong>${isFr ? 'Surface :' : 'Area:'}</strong> ${currentValidation.areaHa.toFixed(2)} ha (${feature.geometry.type})</div>
        <ul>${issuesHtml}${warnHtml}</ul>
        ${currentValidation.valid && currentValidation.warnings.length === 0 ? `<div class="text-ok">✓ ${isFr ? 'GeoJSON conforme à TRACES' : 'TRACES-NT Geometry Valid'}</div>` : ''}
      `;

      el.querySelector('#sc-run-btn').disabled = !currentValidation.valid;
      el.querySelector('#sc-clean-btn').classList.toggle('hidden', false);
      el.querySelector('#sc-result').classList.add('hidden');
      el.querySelector('#sc-export-row').classList.add('hidden');
    };

    el.querySelector('#sc-preset').addEventListener('change', (e) => {
      const preset = DEMO_PRESETS[e.target.value];
      if (!preset) return;
      el.querySelector('#sc-commodity').value = preset.commodity;
      el.querySelector('#sc-plot-id').value = preset.feature.properties.ProductionPlace;
      loadFeature(preset.feature);
    });

    el.querySelector('#sc-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const text = await file.text();
      el.querySelector('#sc-paste').value = text;
      try {
        const feats = extractPolygonsFromGeoJSON(JSON.parse(text));
        loadFeature(feats[0], file.size);
      } catch (err) {
        alert(err.message);
      }
    });

    el.querySelector('#sc-parse-btn').addEventListener('click', () => {
      const rawText = el.querySelector('#sc-paste').value.trim();
      if (!rawText) return;
      try {
        const feats = extractPolygonsFromGeoJSON(JSON.parse(rawText));
        loadFeature(feats[0], new Blob([rawText]).size);
      } catch (err) {
        alert(err.message);
      }
    });

    el.querySelector('#sc-draw-btn').addEventListener('click', () => {
      drawing = !drawing;
      if (drawing) {
        mapCtrl.startDrawPolygon();
        el.querySelector('#sc-draw-btn').textContent = isFr ? 'Annuler dessin' : 'Cancel Draw';
      } else {
        mapCtrl.stopDrawPolygon();
        el.querySelector('#sc-draw-btn').textContent = isFr ? 'Dessiner sur la carte' : 'Draw on Map';
      }
    });

    el.querySelector('#sc-clean-btn').addEventListener('click', () => {
      if (!currentFeature) return;
      const cleaned = normalizeToSixDecimals(currentFeature);
      el.querySelector('#sc-paste').value = JSON.stringify(cleaned, null, 2);
      loadFeature(cleaned);
    });

    el.querySelector('#sc-imagery').addEventListener('change', async (e) => {
      if (e.target.value === 'wayback') {
        const wb = await getWaybackLayers();
        mapCtrl.setImageryLayers(wb.baseline2020, wb.latest);
      } else {
        const eox = getEoxLayers();
        mapCtrl.setImageryLayers(eox.baseline2020, eox.latest);
      }
    });

    el.querySelector('#sc-mode-btn').addEventListener('click', (e) => {
      const next = mapCtrl.mode === 'swipe' ? 'side' : 'swipe';
      mapCtrl.setMode(next);
      e.target.textContent = next === 'side' ? (isFr ? 'Mode rideau' : 'Swipe Mode') : (isFr ? 'Côte à côte' : 'Side-by-Side');
    });

    el.querySelector('#sc-toggle-forest').addEventListener('change', (e) => {
      mapCtrl.setOverlayVisibility({ showForest: e.target.checked, showLoss: el.querySelector('#sc-toggle-loss').checked });
    });
    el.querySelector('#sc-toggle-loss').addEventListener('change', (e) => {
      mapCtrl.setOverlayVisibility({ showForest: el.querySelector('#sc-toggle-forest').checked, showLoss: e.target.checked });
    });

    el.querySelector('#sc-search-btn').addEventListener('click', async () => {
      try {
        await mapCtrl.searchLocation(el.querySelector('#sc-search').value);
      } catch (err) {
        alert(err.message);
      }
    });

    el.querySelector('#sc-run-btn').addEventListener('click', async () => {
      if (!currentFeature || !currentValidation?.valid) return;
      const runBtn = el.querySelector('#sc-run-btn');
      runBtn.disabled = true;
      runBtn.textContent = isFr ? 'Analyse satellite en cours…' : 'Running satellite check...';

      try {
        const scenes = await findSentinel2Scenes(currentValidation.bbox).catch(() => null);
        const result = await runEudrScreening({
          feature: currentFeature,
          validation: currentValidation,
          commodityKey: el.querySelector('#sc-commodity').value,
          scenes,
          lang: appState.lang,
        });
        currentResult = result;

        mapCtrl.setAnalysisOverlays({
          forestUrl: result.jrc.overlayUrl,
          forestBounds: result.jrc.overlayBounds,
          lossUrl: result.gfw.overlayUrl,
          lossBounds: result.gfw.overlayBounds,
        });

        const resBox = el.querySelector('#sc-result');
        resBox.classList.remove('hidden');
        resBox.className = `result-box risk-${result.level}`;
        resBox.innerHTML = `
          <div class="result-head">${result.headline}</div>
          <div class="likelihood-tag"><strong>${isFr ? 'Probabilité :' : 'Likelihood:'}</strong> ${result.likelihood}</div>
          <p>${result.summary}</p>
          <div class="metrics-mini">
            <span><strong>${isFr ? 'Forêt 2020 :' : '2020 Forest:'}</strong> ${result.jrc.reachable ? `${result.jrc.forestPct.toFixed(1)}${isFr ? ' %' : '%'}` : 'N/A'}</span>
            <span><strong>${isFr ? 'Perte fusionnée :' : 'Fused Loss:'}</strong> ${result.gfw.reachable ? `${result.gfw.lossPct.toFixed(1)}${isFr ? ' %' : '%'} (${result.gfw.lossHa.toFixed(2)} ha)` : 'N/A'}</span>
            <span><strong>${isFr ? 'Détail :' : 'Breakdown:'}</strong> ${result.gfw.reachable ? `GFW ${result.gfw.gfwLossPct.toFixed(1)}${isFr ? ' %' : '%'} · 10 m ${result.gfw.opticalLossPct.toFixed(1)}${isFr ? ' %' : '%'}` : 'N/A'}</span>
            <span><strong>${isFr ? 'ΔNDVI :' : 'ΔNDVI:'}</strong> ${result.deltaNdvi !== null ? result.deltaNdvi.toFixed(2) : 'N/A'}</span>
          </div>
        `;
        el.querySelector('#sc-export-row').classList.remove('hidden');
      } catch (err) {
        const resBox = el.querySelector('#sc-result');
        resBox.classList.remove('hidden');
        resBox.className = 'result-box risk-medium';
        resBox.innerHTML = `<div class="result-head">${isFr ? 'Erreur d’analyse' : 'Screening Error'}</div><p>${err.message}</p>`;
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = isFr ? 'Lancer l’analyse 2020 / Actuel' : 'Run 2020 vs. Latest Check';
      }
    });

    el.querySelector('#sc-download-geojson').addEventListener('click', () => {
      if (!currentFeature) return;
      downloadTracesGeoJSON({
        feature: currentFeature,
        plotId: el.querySelector('#sc-plot-id').value || 'PLOT-001',
        countryCode: appState.country,
        commodityKey: el.querySelector('#sc-commodity').value,
        validation: currentValidation,
        result: currentResult,
      });
    });

    el.querySelector('#sc-print-map').addEventListener('click', () => printScreeningReport(mapCtrl));

    el.querySelector('#sc-save-walkthrough').addEventListener('click', () => {
      if (!currentFeature) return;
      const plotId = el.querySelector('#sc-plot-id').value || currentFeature.properties?.ProductionPlace || `PLOT-${appState.screenedPlots.length + 1}`;
      const entry = {
        id: plotId,
        country: appState.country,
        areaHa: Number(currentValidation.areaHa.toFixed(2)),
        riskLevel: currentResult?.level || 'unscreened',
        lossHa: currentResult?.gfw?.reachable ? Number(currentResult.gfw.lossHa.toFixed(2)) : null,
        feature: normalizeToSixDecimals(currentFeature),
      };
      updateState({
        screenedPlots: [...appState.screenedPlots.filter((p) => p.id !== plotId), entry],
        walkthrough: { ...appState.walkthrough, hasGeoJson: true, plotId },
      });
      navigate('walkthrough');
    });
  });

  return el;
}
