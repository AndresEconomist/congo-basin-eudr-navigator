import { appState } from '../state.js';
import {
  checkCitesStatus,
  getSavedCitesToken,
  saveCitesToken,
  suggestSpecies,
} from '../services/citesApi.js';

/**
 * Mounts an interactive Species Fuzzy Autocomplete + CITES API Checker inside `containerEl`.
 * Calls `onResult(result)` whenever a species is verified.
 */
export function mountSpeciesLookup(containerEl, { initialValue = '', initialResult = null, onResult } = {}) {
  const isFr = appState.lang === 'fr';
  let debounceTimer = null;

  containerEl.innerHTML = `
    <div class="species-lookup-box">
      <div class="species-input-row">
        <div class="species-ac-wrap">
          <input
            type="text"
            class="species-ac-input"
            value="${initialValue}"
            autocomplete="off"
            placeholder="${isFr
              ? 'Saisissez une essence (ex. Doussié, Afzelia, Sapelli, Pericopsis…)'
              : 'Type any species (e.g. Doussié, Afzelia, Sapelli, Pericopsis...)'}"
          />
          <ul class="species-ac-list hidden" role="listbox"></ul>
        </div>
        <button type="button" class="btn btn-primary btn-sm species-check-btn">
          ${isFr ? 'Vérifier CITES' : 'Check CITES'}
        </button>
      </div>

      <div class="species-api-result hidden"></div>

      <details class="species-token-drawer mt-xs">
        <summary>${isFr ? 'Clé API Species+ / CITES (facultatif)' : 'Optional Species+ / CITES API Token'}</summary>
        <div class="species-token-row mt-xs">
          <input
            type="password"
            class="species-token-input"
            value="${getSavedCitesToken()}"
            placeholder="${isFr ? 'Collez votre X-Authentication-Token Species+' : 'Paste Species+ X-Authentication-Token (optional)'}"
          />
          <button type="button" class="btn btn-secondary btn-sm species-token-save">
            ${isFr ? 'Enregistrer' : 'Save'}
          </button>
        </div>
        <small class="muted">${isFr
          ? 'Sans clé, l’outil interroge l’API publique GBIF et les Annexes CITES 2026 intégrées.'
          : 'Without a token, the app uses the free live GBIF Taxonomy API + built-in CITES 2026 Appendices.'}</small>
      </details>
    </div>
  `;

  const input = containerEl.querySelector('.species-ac-input');
  const listEl = containerEl.querySelector('.species-ac-list');
  const checkBtn = containerEl.querySelector('.species-check-btn');
  const resultEl = containerEl.querySelector('.species-api-result');
  const tokenInput = containerEl.querySelector('.species-token-input');
  const tokenSaveBtn = containerEl.querySelector('.species-token-save');

  const renderResultBox = (res) => {
    if (!res) return;
    resultEl.classList.remove('hidden');
    const cls =
      res.status === 'prohibited'
        ? 'alert-danger'
        : res.status === 'permit_required' || res.status === 'unverified'
        ? 'alert-warn'
        : 'alert-ok';
    resultEl.className = `species-api-result species-alert ${cls} mt-xs`;
    resultEl.innerHTML = `
      <div><strong>${res[appState.lang]}</strong></div>
      <div class="muted mt-xs" style="font-size:11.5px">
        ${isFr ? 'Source :' : 'Source:'} ${res.source}
        ${res.status === 'unverified' ? ` · <a href="https://speciesplus.net/" target="_blank" rel="noopener noreferrer">${isFr ? 'Vérifier sur Species+ ↗' : 'Check on Species+ ↗'}</a>` : ''}
      </div>
    `;
  };

  if (initialResult) {
    renderResultBox(initialResult);
  }

  const renderSuggestions = (items) => {
    if (!items || items.length === 0) {
      listEl.classList.add('hidden');
      listEl.innerHTML = '';
      return;
    }
    listEl.innerHTML = items
      .map(
        (it, idx) => `
      <li class="species-ac-item" data-idx="${idx}" role="option">
        <div>
          <strong>${it.scientificName}</strong>
          <small class="muted"> — ${it.tradeName}</small>
        </div>
        <span class="badge ${it.citesAppendix === 'II' || it.citesAppendix === 'I' ? 'badge-std' : 'badge-low'}">
          ${it.citesAppendix === 'None'
            ? isFr ? 'Non inscrite CITES' : 'Not CITES'
            : it.citesAppendix === 'Check'
            ? 'GBIF'
            : `CITES ${it.citesAppendix}`}
        </span>
      </li>
    `
      )
      .join('');
    listEl.classList.remove('hidden');

    listEl.querySelectorAll('.species-ac-item').forEach((li) => {
      li.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const picked = items[Number(li.dataset.idx)];
        input.value = picked.scientificName;
        listEl.classList.add('hidden');
        runCheck(picked.scientificName);
      });
    });
  };

  const runCheck = async (valOverride) => {
    const query = (valOverride !== undefined ? valOverride : input.value).trim();
    if (!query) return;
    checkBtn.disabled = true;
    checkBtn.textContent = isFr ? 'Vérification…' : 'Checking...';
    try {
      const res = await checkCitesStatus(query);
      if (!res) return;
      renderResultBox(res);
      if (onResult) onResult(res);
    } finally {
      checkBtn.disabled = false;
      checkBtn.textContent = isFr ? 'Vérifier CITES' : 'Check CITES';
    }
  };

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    const val = input.value.trim();
    if (val.length < 2) {
      listEl.classList.add('hidden');
      return;
    }
    debounceTimer = setTimeout(async () => {
      const items = await suggestSpecies(val);
      renderSuggestions(items);
    }, 180);
  });

  input.addEventListener('blur', () => {
    setTimeout(() => listEl.classList.add('hidden'), 180);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      listEl.classList.add('hidden');
      runCheck();
    }
  });

  checkBtn.addEventListener('click', () => {
    listEl.classList.add('hidden');
    runCheck();
  });

  tokenSaveBtn.addEventListener('click', () => {
    saveCitesToken(tokenInput.value);
    tokenSaveBtn.textContent = isFr ? 'Enregistré ✓' : 'Saved ✓';
    setTimeout(() => {
      tokenSaveBtn.textContent = isFr ? 'Enregistrer' : 'Save';
    }, 1500);
  });
}
