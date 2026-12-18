import { appState } from '../state.js';
import { LAST_UPDATED_STAMP } from '../data/legal-disclaimer.js';
import { LEGAL_FAQ_ITEMS } from '../data/legal-faq.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from '../data/countries-legality.js';
import { renderUiIcon } from '../components/icons.js';

export function renderFaqView() {
  const isFr = appState.lang === 'fr';
  const activeCountry = CONGO_BASIN_COUNTRIES.find((c) => c.code === appState.country) || CONGO_BASIN_COUNTRIES[0];
  const otherCountries = CONGO_BASIN_COUNTRIES.filter((c) => c.code !== activeCountry.code);
  let query = '';

  const el = document.createElement('div');
  el.className = 'view-faq';

  const render = () => {
    const q = query.trim().toLowerCase();
    const filteredFaq = LEGAL_FAQ_ITEMS.filter((item) => {
      if (!q) return true;
      const txt = `${item[appState.lang].q} ${item[appState.lang].a} ${item.article}`.toLowerCase();
      return txt.includes(q);
    });

    el.innerHTML = `
      <div class="ed-page-head">
        <div>
          <span class="ed-eyebrow">${isFr ? 'Base juridique et codes forestiers' : 'Legal Basis & Forestry Codes'}</span>
          <div class="title-with-icon">
            ${renderUiIcon('book', 'header-svg')}
            <h1>${isFr ? 'Le RDUE (EUDR) expliqué simplement — Références juridiques' : 'EUDR Explained Simply (Lawyer’s Legal Reference)'}</h1>
          </div>
          <p>${isFr
            ? `Synthèse claire du règlement (UE) 2023/1115 (modifié par le règlement (UE) 2025/2650), des Orientations CE v3 (20 juil. 2026), de la FAQ de mai 2026, du règlement d’exécution (UE) 2026/1565 (Système d’information RDUE) et des codes forestiers des 6 pays. · <strong>${LAST_UPDATED_STAMP.fr}</strong>`
            : `Plain-language summary of Regulation (EU) 2023/1115 (as amended by 2025/2650), EC Guidance v3 (20 July 2026), May 2026 FAQ, Implementing Reg. (EU) 2026/1565 (EUDR Information System), and all 6 national laws. · <strong>${LAST_UPDATED_STAMP.en}</strong>`}</p>
        </div>
      </div>

      <div class="faq-split">
        <div class="faq-main-col">
          <div class="field-group mb-sm">
            <input type="text" id="faq-search" value="${query}" placeholder="${isFr ? 'Filtrer la FAQ (ex. CITES, 4 ha, art. 13, mélange)…' : 'Filter FAQs (e.g. CITES, 4 ha, Art. 13, mixing)...'}" />
          </div>
          <section class="faq-list">
            ${filteredFaq.map((item, idx) => `
              <details class="card faq-item" ${idx < 2 ? 'open' : ''}>
                <summary>
                  <span>${item[appState.lang].q}</span>
                  <span class="article-tag">${isFr && item.articleFr ? item.articleFr : item.article}</span>
                </summary>
                <p class="faq-answer">${item[appState.lang].a}</p>
              </details>
            `).join('')}
          </section>
        </div>

        <aside class="faq-sticky-side">
          <section class="card law-spotlight mb-md">
            <div class="ed-eyebrow">${isFr ? 'Votre pays sélectionné' : 'Active Country Law'}</div>
            <div class="country-chip-top">
              <strong style="font-size:17px">${COUNTRY_FLAGS[activeCountry.code] || ''} ${activeCountry[appState.lang].name}</strong>
              <span class="badge ${activeCountry.riskTier === 'low' ? 'badge-low' : 'badge-std'}">
                ${activeCountry.riskTier === 'low' ? (isFr ? 'Risque faible' : 'Low Risk') : (isFr ? 'Risque standard' : 'Standard Risk')}
              </span>
            </div>
            <p class="mt-xs" style="font-size:14px"><strong>${activeCountry[appState.lang].lawTitle}</strong></p>
            <p class="muted" style="font-size:12.5px">${activeCountry[appState.lang].authority} · ${activeCountry[appState.lang].vpaStatus}</p>
            <div class="link-row mt-sm">
              ${activeCountry.links.map((l) => `<a class="doc-link ${l.local ? 'local-pdf' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${isFr ? l.labelFr : l.labelEn} ↗</a>`).join('')}
            </div>
          </section>

          <details class="card" open>
            <summary style="font-weight:700;cursor:pointer">${isFr ? 'Autres pays du Bassin du Congo (5)' : 'Other Congo Basin Countries (5)'}</summary>
            <div class="other-laws-list mt-sm">
              ${otherCountries.map((c) => `
                <div class="other-law-row">
                  <div class="country-chip-top">
                    <strong>${COUNTRY_FLAGS[c.code] || ''} ${c[appState.lang].name}</strong>
                    <span class="badge ${c.riskTier === 'low' ? 'badge-low' : 'badge-std'}">
                      ${c.riskTier === 'low' ? (isFr ? 'Faible' : 'Low') : 'Standard'}
                    </span>
                  </div>
                  <small class="muted">${c[appState.lang].lawTitle}</small>
                  <div class="link-row mt-xs">
                    ${c.links.slice(0, 2).map((l) => `<a class="doc-link ${l.local ? 'local-pdf' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${isFr ? l.labelFr : l.labelEn} ↗</a>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </details>
        </aside>
      </div>
    `;

    const input = el.querySelector('#faq-search');
    input.addEventListener('input', (e) => {
      query = e.target.value;
      render();
      const next = el.querySelector('#faq-search');
      next.focus();
      next.setSelectionRange(query.length, query.length);
    });
  };

  render();
  return el;
}
