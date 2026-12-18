import './style.css';
import { appState, ROLES, subscribe, updateState } from './state.js';
import { LAST_UPDATED_STAMP, LEGAL_DISCLAIMER } from './data/legal-disclaimer.js';
import { COMMODITIES } from './data/commodities.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from './data/countries-legality.js';
import { renderHomeView } from './views/homeView.js';
import { renderRoleView } from './views/roleView.js';
import { renderTriageView } from './views/triageView.js';
import { renderProcessView } from './views/processView.js';
import { renderScreenerView } from './views/screenerView.js';
import { renderWalkthroughView } from './views/walkthroughView.js';
import { renderInsightsView } from './views/insightsView.js';
import { renderFaqView } from './views/faqView.js';
import { renderTeamView } from './views/teamView.js';
import { renderUiIcon } from './components/icons.js';

const NAV_ITEMS = [
  { id: 'home', en: 'Home', fr: 'Accueil' },
  { id: 'role', en: 'My Role', fr: 'Mon rôle' },
  { id: 'triage', en: 'Quick Check', fr: 'Test rapide' },
  { id: 'process', en: 'How EUDR Works', fr: 'Comment ça marche' },
  { id: 'screener', en: 'Satellite Map', fr: 'Carte satellite' },
  { id: 'walkthrough', en: 'DDS Dossier', fr: 'Dossier DDR' },
  { id: 'insights', en: 'Field Insights', fr: 'Terrain' },
  { id: 'faq', en: 'Legal FAQ', fr: 'Lois et FAQ' },
];

const root = document.getElementById('app');

function navigate(tabId) {
  updateState({ activeTab: tabId });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderApp() {
  const isFr = appState.lang === 'fr';
  document.documentElement.lang = appState.lang;
  const activeCountry = CONGO_BASIN_COUNTRIES.find((c) => c.code === appState.country) || CONGO_BASIN_COUNTRIES[0];
  const activeRole = ROLES.find((r) => r.id === appState.role) || ROLES[1];
  const activeCommodity = COMMODITIES.find((c) => c.key === (appState.commodity || 'wood')) || COMMODITIES[0];

  root.innerHTML = `
    <header class="topbar no-print">
      <div class="topbar-inner">
        <button class="brand" id="brand-home">
          ${renderUiIcon('brandLogo', 'brand-mark-svg')}
          <div>
            <strong>${isFr ? 'Bassin du Congo · RDUE' : 'Congo Basin EUDR'}</strong>
            <small>${isFr ? 'Guide exportation bois' : 'Timber Export Navigator'}</small>
          </div>
        </button>

        <nav class="main-nav" aria-label="Primary Navigation">
          ${NAV_ITEMS.map((item) => `
            <button class="nav-link ${appState.activeTab === item.id ? 'active' : ''}" data-tab="${item.id}">
              ${isFr ? item.fr : item.en}
            </button>
          `).join('')}
        </nav>

        <div class="topbar-controls">
          <div class="lang-toggle" role="group" aria-label="Language">
            <button class="lang-btn ${appState.lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button class="lang-btn ${appState.lang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
          </div>
        </div>
      </div>
    </header>

    ${appState.activeTab !== 'home' ? `
      <div class="context-bar no-print">
        <div class="context-bar-inner">
          <div class="context-pills">
            <span class="ctx-label">${isFr ? 'Profil actif :' : 'Active lens:'}</span>
            <span class="ctx-chip">
              <span>${COUNTRY_FLAGS[activeCountry.code] || ''}</span>
              <strong>${activeCountry[appState.lang].name}</strong>
              <i class="risk-dot ${activeCountry.riskTier === 'low' ? 'low' : 'std'}" title="${activeCountry[appState.lang].riskLabel}"></i>
            </span>
            <span class="ctx-chip"><strong>${activeRole[appState.lang]}</strong></span>
            <span class="ctx-chip">${activeCommodity[appState.lang].name}</span>
          </div>
          <button class="btn-link" id="btn-change-context">${isFr ? '⇄ Changer de pays / rôle' : '⇄ Change setup'}</button>
        </div>
      </div>
    ` : ''}

    <main id="main-content" class="container"></main>

    <footer class="site-footer no-print">
      <div class="container footer-inner">
        <div class="footer-credit">
          <strong>${isFr
            ? 'Préparé par une équipe du Groupe de la Banque mondiale · Financé par l’Umbrella Facility for Trade Trust Fund'
            : 'Prepared by a team from the World Bank Group · Financed by the Umbrella Facility for Trade Trust Fund'}</strong>
          <div class="footer-credit-actions">
            <span class="footer-updated">${isFr ? LAST_UPDATED_STAMP.fr : LAST_UPDATED_STAMP.en}</span>
            <button class="btn-ed-link" id="btn-open-team">${isFr ? 'L’équipe du projet →' : 'Meet the Team →'}</button>
          </div>
        </div>
        <div class="footer-disclaimer">
          <span>${isFr ? LEGAL_DISCLAIMER.shortFr : LEGAL_DISCLAIMER.shortEn}</span>
          <button type="button" class="btn-ed-link footer-disclaimer-btn" id="btn-open-disclaimer">
            ${isFr ? 'Lire l’avertissement juridique complet →' : 'Read Full Legal Disclaimer →'}
          </button>
        </div>
      </div>
    </footer>

    <div class="disclaimer-modal-backdrop hidden" id="disclaimer-modal" role="dialog" aria-modal="true" aria-labelledby="disclaimer-modal-title">
      <div class="disclaimer-modal card">
        <div class="disclaimer-modal-head">
          <h2 id="disclaimer-modal-title">${isFr ? LEGAL_DISCLAIMER.titleFr : LEGAL_DISCLAIMER.titleEn}</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-close-disclaimer" aria-label="${isFr ? 'Fermer' : 'Close'}">✕</button>
        </div>
        <div class="disclaimer-modal-body">
          ${(isFr ? LEGAL_DISCLAIMER.paragraphsFr : LEGAL_DISCLAIMER.paragraphsEn)
            .map((p) => `<p>${p}</p>`)
            .join('')}
        </div>
        <div class="disclaimer-modal-foot">
          <span class="muted">${isFr ? LAST_UPDATED_STAMP.fr : LAST_UPDATED_STAMP.en}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-ack-disclaimer">${isFr ? 'J’ai compris' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  root.querySelector('#brand-home').addEventListener('click', () => navigate('home'));
  root.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.tab));
  });
  root.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => updateState({ lang: btn.dataset.lang }));
  });
  root.querySelector('#btn-change-context')?.addEventListener('click', () => {
    navigate('home');
    setTimeout(() => {
      document.getElementById('personalizer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  });
  root.querySelector('#btn-open-team')?.addEventListener('click', () => navigate('team'));

  const modal = root.querySelector('#disclaimer-modal');
  const closeModal = () => modal?.classList.add('hidden');
  root.querySelector('#btn-open-disclaimer')?.addEventListener('click', () => modal?.classList.remove('hidden'));
  root.querySelector('#btn-close-disclaimer')?.addEventListener('click', closeModal);
  root.querySelector('#btn-ack-disclaimer')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  const main = root.querySelector('#main-content');
  let viewEl;
  switch (appState.activeTab) {
    case 'role':
      viewEl = renderRoleView(navigate);
      break;
    case 'triage':
      viewEl = renderTriageView(navigate);
      break;
    case 'process':
      viewEl = renderProcessView(navigate);
      break;
    case 'screener':
      viewEl = renderScreenerView(navigate);
      break;
    case 'walkthrough':
      viewEl = renderWalkthroughView(navigate);
      break;
    case 'insights':
      viewEl = renderInsightsView();
      break;
    case 'faq':
      viewEl = renderFaqView();
      break;
    case 'team':
      viewEl = renderTeamView(navigate);
      break;
    default:
      viewEl = renderHomeView(navigate);
  }
  main.appendChild(viewEl);
}

subscribe(renderApp);
renderApp();
