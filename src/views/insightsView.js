import { appState, ROLES } from '../state.js';
import { INSIGHT_TOPICS, INTERVIEW_EXCERPTS } from '../data/interview-excerpts.js';
import { renderUiIcon } from '../components/icons.js';

const ROLE_TO_COHORT = {
  importer: ['EU Operator / Importer', 'Customs & Freight Forwarder'],
  exporter: ['Industrial Exporter / Concession-Mill', 'Customs & Freight Forwarder'],
  mill: ['Sawmill / Veneer / Plywood Mill', 'Industrial Exporter / Concession-Mill'],
  concession: ['Industrial Exporter / Concession-Mill', 'GIS & Satellite Auditor'],
  producer: ['Community Forest / Smallholder', 'Legal & Governance Auditor'],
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
          <span class="ed-eyebrow">${isFr ? 'Retours du terrain • 27 extraits' : 'Field Insights • 27 Interviews'}</span>
          <div class="title-with-icon">
            ${renderUiIcon('quote', 'header-svg')}
            <h1>${isFr ? 'Ce que disent les acteurs du Bassin du Congo' : 'Insights from Congo Basin Timber Operators & Auditors'}</h1>
          </div>
          <p>${isFr
            ? 'Extraits anonymisés de nos entretiens filière, traduits en recommandations pratiques.'
            : 'Anonymized excerpts from industry interviews, organized by topic with actionable takeaways.'}</p>
        </div>
      </div>

      <!-- Role Spotlight Quote -->
      <section class="ins-spotlight mb-md">
        <div class="ed-eyebrow">${isFr ? `À la une pour votre rôle : ${activeRole.fr}` : `Spotlight for Your Role: ${activeRole.en}`}</div>
        <blockquote class="ed-pull-quote">${spotlight[appState.lang].quote}</blockquote>
        <div class="ins-spotlight-foot">
          <span><strong>${isFr ? spotlight.cohortFr : spotlight.cohortEn}</strong> · #${spotlight.id}</span>
          <span><strong>${isFr ? 'À retenir :' : 'Takeaway:'}</strong> ${spotlight[appState.lang].takeaway}</span>
        </div>
      </section>

      <div class="card mb-md">
        <div class="ins-toolbar">
          <input type="text" id="ins-search" value="${query}" placeholder="${isFr ? 'Rechercher (ex. CITES, Nkok, GeoJSON, FPIC)...' : 'Search (e.g. CITES, Nkok, GeoJSON, FPIC)...'}" />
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
              <span class="muted">${isFr ? ex.cohortFr : ex.cohortEn}</span>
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
