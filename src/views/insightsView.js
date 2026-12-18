import { appState, ROLES } from '../state.js';
import { INSIGHT_TOPICS, INTERVIEW_EXCERPTS } from '../data/interview-excerpts.js';
import { renderUiIcon } from '../components/icons.js';

const ROLE_TO_COHORT = {
  importer: ['EU Importers & Downstream Buyers', 'EU Competent Authorities'],
  exporter: ['Tropical Producers & Exporters', 'Industry & Trade Associations'],
  mill: ['Tropical Producers & Exporters', 'Certification & Audit Bodies'],
  concession: ['Tropical Producers & Exporters', 'Certification & Audit Bodies'],
  producer: ['Tropical Producers & Exporters', 'EU Competent Authorities'],
};

export function renderInsightsView() {
  const isFr = appState.lang === 'fr';
  const activeRole = ROLES.find((r) => r.id === appState.role) || ROLES[1];
  let activeTopic = 'all';
  let forMyRoleOnly = false;
  let query = '';

  const el = document.createElement('div');
  el.className = 'view-insights';

  const render = () => {
    const q = query.trim().toLowerCase();
    const roleCohorts = ROLE_TO_COHORT[appState.role] || [];
    const spotlight =
      INTERVIEW_EXCERPTS.find((e) => roleCohorts.includes(e.cohortEn)) || INTERVIEW_EXCERPTS[0];

    const filtered = INTERVIEW_EXCERPTS.filter((item) => {
      if (activeTopic !== 'all' && item.topic !== activeTopic) return false;
      if (forMyRoleOnly && !roleCohorts.includes(item.cohortEn)) return false;
      if (!q) return true;
      const text = `${item[appState.lang].quote} ${item[appState.lang].takeaway} ${item.cohortEn} ${item.cohortFr}`.toLowerCase();
      return text.includes(q);
    });

    el.innerHTML = `
      <div class="ed-page-head">
        <div>
          <span class="ed-eyebrow">${isFr ? `Retours du terrain • ${INTERVIEW_EXCERPTS.length} extraits clés (sur 42 entretiens)` : `Field Insights • ${INTERVIEW_EXCERPTS.length} Curated Excerpts (from 42-Interview Compendium)`}</span>
          <div class="title-with-icon">
            ${renderUiIcon('quote', 'header-svg')}
            <h1>${isFr ? 'Ce que disent les acteurs de la filière bois' : 'Insights from Timber Operators, Importers & EU Regulators'}</h1>
          </div>
          <p>${isFr
            ? 'Extraits strictement anonymisés (règle de Chatham House) de consultations filière et autorités (2024–2026), traduits en recommandations pratiques.'
            : 'Strictly anonymized excerpts (Chatham House non-attribution) from industry and regulatory consultations (2024–2026), organized by topic with actionable takeaways.'}</p>
        </div>
      </div>

      <!-- Role Spotlight Quote -->
      <section class="ins-spotlight mb-md">
        <div class="ed-eyebrow">${isFr ? `À la une pour votre rôle : ${activeRole.fr}` : `Spotlight for Your Role: ${activeRole.en}`}</div>
        <blockquote class="ed-pull-quote">${spotlight[appState.lang].quote}</blockquote>
        <div class="ins-spotlight-foot">
          <span><strong>${isFr ? spotlight.roleLabelFr : spotlight.roleLabelEn}</strong> · #${spotlight.id}</span>
          <span><strong>${isFr ? 'À retenir :' : 'Takeaway:'}</strong> ${spotlight[appState.lang].takeaway}</span>
        </div>
      </section>

      <div class="card mb-md">
        <div class="ins-toolbar">
          <input type="text" id="ins-search" value="${query}" placeholder="${isFr ? 'Rechercher (ex. CITES, risque faible, scierie, FLEGT, liste de contrôle)…' : 'Search (e.g. CITES, Low-Risk, sawmill, FLEGT, checklist)...'}" />
          <label class="ins-role-toggle">
            <input type="checkbox" id="ins-role-only" ${forMyRoleOnly ? 'checked' : ''} />
            <span>${isFr ? `Pour mon rôle (${activeRole.fr})` : `For my role (${activeRole.en})`}</span>
          </label>
          <span class="muted ins-count">${filtered.length} ${isFr ? 'résultat(s)' : 'shown'}</span>
        </div>
        <div class="tab-pills mt-xs" style="margin-bottom:0">
          ${INSIGHT_TOPICS.map((tp) => `
            <button class="pill-btn ${activeTopic === tp.id ? 'active' : ''}" data-topic="${tp.id}">${isFr ? tp.fr : tp.en}</button>
          `).join('')}
        </div>
      </div>

      <div class="ed-insights-feed">
        ${filtered.map((ex) => `
          <article class="ed-insight-item">
            <div class="insight-meta">
              <span class="badge badge-low">#${ex.id}</span>
              <span class="muted">${isFr ? ex.roleLabelFr : ex.roleLabelEn}</span>
            </div>
            <blockquote class="ed-quote-body">${ex[appState.lang].quote}</blockquote>
            <div class="ed-quote-takeaway">
              <strong>${isFr ? 'À retenir :' : 'Takeaway:'}</strong> ${ex[appState.lang].takeaway}
            </div>
          </article>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-topic]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTopic = b.dataset.topic;
        render();
      });
    });
    el.querySelector('#ins-role-only').addEventListener('change', (e) => {
      forMyRoleOnly = e.target.checked;
      render();
    });
    const input = el.querySelector('#ins-search');
    input.addEventListener('input', (e) => {
      query = e.target.value;
      render();
      const nextInput = el.querySelector('#ins-search');
      nextInput.focus();
      nextInput.setSelectionRange(query.length, query.length);
    });
  };

  render();
  return el;
}
