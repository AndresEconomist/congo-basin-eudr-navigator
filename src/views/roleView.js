import { appState, ROLES, updateState } from '../state.js';
import { ROLE_RESPONSIBILITIES } from '../data/role-responsibilities.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from '../data/countries-legality.js';
import { renderRoleIcon, renderUiIcon } from '../components/icons.js';

export function renderRoleView(navigate) {
  const isFr = appState.lang === 'fr';
  const roleObj = ROLES.find((r) => r.id === appState.role) || ROLES[1];
  const roleData = (ROLE_RESPONSIBILITIES[appState.role] || ROLE_RESPONSIBILITIES.exporter)[appState.lang];
  const country = CONGO_BASIN_COUNTRIES.find((c) => c.code === appState.country) || CONGO_BASIN_COUNTRIES[0];
  const isStd = country.riskTier === 'standard';

  const el = document.createElement('div');
  el.className = 'view-role';

  el.innerHTML = `
    <div class="ed-page-head">
      <div>
        <span class="ed-eyebrow">${isFr ? 'Responsabilités & Passation' : 'Role Responsibilities & Handover'}</span>
        <div class="title-with-icon">
          ${renderRoleIcon(roleObj.id, 'header-role-svg')}
          <h1>${roleData.headline}</h1>
        </div>
        <p>${roleData.summary}</p>
      </div>
    </div>

    <!-- 5-Role Switcher Strip -->
    <div class="ed-role-switcher mb-md" role="tablist" aria-label="${isFr ? 'Comparer les rôles' : 'Compare roles'}">
      ${ROLES.map((r) => `
        <button class="ed-role-tab ${r.id === appState.role ? 'active' : ''}" data-switch-role="${r.id}">
          ${renderRoleIcon(r.id, 'ed-role-tab-svg')}
          <span>${r[appState.lang]}</span>
        </button>
      `).join('')}
    </div>

    <!-- 3-Stage Directional Handover Flow -->
    <div class="ed-handover-flow">
      <section class="card ed-handover-step">
        <div class="ed-step-num">01</div>
        <div class="handover-head">
          ${renderUiIcon('arrowDownLeft', 'handover-icon')}
          <h3>${isFr ? 'Collecter en amont' : 'Collect Upstream'}</h3>
        </div>
        <ul class="clean-list">
          ${roleData.collectUpstream.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>

      <section class="card ed-handover-step">
        <div class="ed-step-num">02</div>
        <div class="handover-head">
          ${renderUiIcon('shield', 'handover-icon')}
          <h3>${isFr ? 'Vérifier en interne' : 'Verify In-House'}</h3>
        </div>
        <ul class="clean-list">
          ${roleData.doInHouse.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>

      <section class="ed-handover-step ed-handover-dark">
        <div class="ed-step-num">03</div>
        <div class="handover-head">
          ${renderUiIcon('truck', 'handover-icon')}
          <h3>${isFr ? 'Transmettre en aval' : 'Hand Over Downstream'}</h3>
        </div>
        <ul class="clean-list">
          ${roleData.handoverDownstream.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>
    </div>

    <!-- Asymmetric 2-Column Country Risk Brief -->
    <section class="ed-risk-brief mt-md ${isStd ? 'std' : 'low'}">
      <div class="ed-risk-brief-left">
        <span class="ed-eyebrow">${COUNTRY_FLAGS[country.code] || ''} ${country[appState.lang].name}</span>
        <h2>${isStd
          ? (isFr ? 'Pays à Risque Standard : Plan de gestion des risques requis' : 'Standard-Risk Country: Risk Mitigation Plan Required')
          : (isFr ? 'Pays à Risque Faible : Diligence simplifiée (Art. 13)' : 'Low-Risk Country: Simplified Due Diligence (Art. 13)')}</h2>
        <p class="muted">${country[appState.lang].exportRule}</p>
      </div>

      <div class="ed-risk-brief-right">
        <ul class="clean-list">
          ${isStd ? (isFr ? `
            <li><strong>Contrôles UE :</strong> 3 % des volumes inspectés par les autorités.</li>
            <li><strong>Preuves Art. 10 & 11 :</strong> pré-contrôle satellite, preuve CLIP (FPIC), quitus fiscaux/CNPS et réconciliation usine.</li>
            <li><strong>Conseil :</strong> en tant que ${roleObj.fr}, préparez ces pièces avant l’embarquement.</li>
          ` : `
            <li><strong>EU Audit Rate:</strong> 3% of import volumes inspected by authorities.</li>
            <li><strong>Art. 10 & 11 Proof:</strong> satellite pre-screening, independent FPIC proof, current tax/social receipts, and volume reconciliation.</li>
            <li><strong>Action:</strong> as ${roleObj.en}, preparing this up front prevents port holds.</li>
          `) : (isFr ? `
            <li><strong>Contrôles UE :</strong> 1 % des volumes inspectés (Art. 13 simplifié).</li>
            <li><strong>Piège du Risque Faible :</strong> 100 % des coordonnées GPS et les 8 piliers de légalité restent obligatoires.</li>
            <li><strong>Vigilance :</strong> toute alerte rouge réactive l’atténuation complète.</li>
          ` : `
            <li><strong>EU Audit Rate:</strong> 1% of import volumes inspected (Art. 13 simplified).</li>
            <li><strong>Low-Risk Trap:</strong> 100% plot GPS coordinates and all 8 national legality pillars remain mandatory.</li>
            <li><strong>Alert Rule:</strong> any red flag triggers full Art. 10 & 11 checks.</li>
          `)}
        </ul>
        <div class="btn-row mt-md">
          <button class="btn-ed-primary" data-goto="walkthrough">${isFr ? 'Voir les exigences du dossier DDR →' : 'Explore DDS Dossier Requirements →'}</button>
          <button class="btn-ed-ghost" data-goto="process">${isFr ? 'Voir le parcours EUDR →' : 'See How EUDR Works →'}</button>
        </div>
      </div>
    </section>
  `;

  el.querySelectorAll('[data-switch-role]').forEach((b) => {
    b.addEventListener('click', () => updateState({ role: b.dataset.switchRole }));
  });
  el.querySelectorAll('[data-goto]').forEach((b) => {
    b.addEventListener('click', () => navigate(b.dataset.goto));
  });

  return el;
}
