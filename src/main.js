import './style.css';
import { appState, ROLES, subscribe, updateState } from './state.js';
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
  { id: 'walkthrough', en: 'Compliance Pack', fr: 'Dossier EUDR' },
  { id: 'insights', en: 'Field Insights', fr: 'Terrain' },
  { id: 'faq', en: 'Legal FAQ', fr: 'Lois & FAQ' },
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
            <strong>${isFr ? 'Bassin du Congo EUDR' : 'Congo Basin EUDR'}</strong>
            <small>${isFr ? 'Guide Exportateur Bois' : 'Timber Export Navigator'}</small>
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
            <span class="ctx-label">${isFr ? 'Contexte actif :' : 'Active lens:'}</span>
            <span class="ctx-chip">
              <span>${COUNTRY_FLAGS[activeCountry.code] || ''}</span>
              <strong>${activeCountry[appState.lang].name}</strong>
              <i class="risk-dot ${activeCountry.riskTier === 'low' ? 'low' : 'std'}" title="${activeCountry[appState.lang].riskLabel}"></i>
            </span>
            <span class="ctx-chip"><strong>${activeRole[appState.lang]}</strong></span>
            <span class="ctx-chip">${activeCommodity[appState.lang].name}</span>
          </div>
          <button class="btn-link" id="btn-change-context">${isFr ? '⇄ Modifier pays / rôle' : '⇄ Change setup'}</button>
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
          <button class="btn-ed-link" id="btn-open-team">${isFr ? 'Équipe du projet →' : 'Meet the Team →'}</button>
        </div>
        <span class="footer-scope">${isFr
          ? 'Navigation EUDR Bassin du Congo • Règlement (UE) 2023/1115 & 2025/2650 • Cameroun, Gabon, Rép. du Congo, RDC, RCA, Guinée équatoriale'
          : 'Congo Basin EUDR Timber Navigator • Reg. (EU) 2023/1115 & 2025/2650 • Cameroon, Gabon, Rep. of Congo, DRC, CAR, Equatorial Guinea'}</span>
      </div>
    </footer>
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
