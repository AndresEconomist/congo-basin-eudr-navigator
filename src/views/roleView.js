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
        <span class="ed-eyebrow">${isFr ? 'Responsabilités et passation' : 'Role Responsibilities & Handover'}</span>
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
          ? (isFr ? 'Pays à risque standard : évaluation et gestion des risques requises' : 'Standard-Risk Country: Risk Mitigation Plan Required')
          : (isFr ? 'Pays à risque faible : diligence simplifiée (art. 13)' : 'Low-Risk Country: Simplified Due Diligence (Art. 13)')}</h2>
        <p class="muted">${country[appState.lang].exportRule}</p>
      </div>

      <div class="ed-risk-brief-right">
        <ul class="clean-list">
          ${isStd ? (isFr ? `
            <li><strong>Contrôles UE (art. 16, par. 8) :</strong> au moins <strong>3 % des opérateurs</strong> UE contrôlés chaque année (les quotas en volume ne s’appliquent qu’au risque élevé : ≥ 9 % des opérateurs et ≥ 9 % des quantités).</li>
            <li><strong>Évaluation (art. 10) et atténuation (art. 11) :</strong> l’évaluation des risques au titre de l’art. 10 est toujours obligatoire en risque standard ; les mesures d’atténuation de l’art. 11 s’appliquent si un risque non négligeable demeure (vérification satellite préalable hors conversion, preuve CLIP/FPIC, quitus fiscaux / ${country.socialSecurity || 'CNPS/CNSS/INSESO'} et bilan matière en usine).</li>
            <li><strong>Certification ≠ voie verte :</strong> FSC, PEFC ou OLB facilitent l’évaluation des risques mais ne dispensent jamais de la géolocalisation, de la légalité ni de la DDR.</li>
            <li><strong>Conseil :</strong> en tant que ${roleObj.fr}, préparez ces pièces avant l’empotage.</li>
          ` : `
            <li><strong>EU Audit Quota (Art. 16(8)):</strong> at least <strong>3% of EU operators</strong> inspected annually (volume quotas apply only to High-Risk origins: ≥ 9% operators & ≥ 9% quantity).</li>
            <li><strong>Art. 10 Assessment vs. Art. 11 Mitigation:</strong> Art. 10 risk assessment always applies to Standard-Risk origins; Art. 11 mitigation measures follow whenever non-negligible risk is identified (conversion-free satellite check, independent FPIC proof, current tax/${country.socialSecurity || 'CNPS/CNSS/INSESO'} receipts, and mill volume reconciliation).</li>
            <li><strong>Certification ≠ “Green Lane”:</strong> FSC, PEFC, or OLB help assess/mitigate risk, but never replace plot geolocation, national legality proof, or DDS filing.</li>
            <li><strong>Action:</strong> as ${roleObj.en}, preparing this up front prevents port holds.</li>
          `) : (isFr ? `
            <li><strong>Contrôles UE (art. 16, par. 10) :</strong> au moins <strong>1 % des opérateurs</strong> UE contrôlés par an (art. 13 simplifié).</li>
            <li><strong>Risque faible ≠ exonération (Orientations CE v3, 20 juil. 2026) :</strong> le classement seul ne suffit jamais — 100 % des coordonnées GPS et les 8 piliers de légalité (art. 2, point 40), incl. ${country.socialSecurity || 'CNSS'}) restent obligatoires, notamment dans les contextes fragiles (ex. RCA).</li>
            <li><strong>Certification ≠ voie verte :</strong> les labels volontaires (FSC/PEFC/OLB) ne remplacent ni la DDR ni la preuve de légalité.</li>
            <li><strong>Révision (SWD(2025) 129) :</strong> le classement de mai 2025 n’intégrait pas encore la dégradation forestière et fait l’objet d’une révision (FAO FRA 2025) ; toute alerte réactive intégralement les art. 10 et 11.</li>
          ` : `
            <li><strong>EU Audit Quota (Art. 16(10)):</strong> at least <strong>1% of EU operators</strong> inspected annually (Art. 13 simplified).</li>
            <li><strong>Benchmarking Is Not Enough (EC Guidance v3, 20 July 2026):</strong> low-risk status alone never suffices—100% plot GPS coordinates and all 8 national legality pillars (Art. 2(40), incl. ${country.socialSecurity || 'CNSS'}) remain mandatory, especially in fragile governance contexts (e.g., CAR).</li>
            <li><strong>Certification ≠ “Green Lane”:</strong> voluntary schemes (FSC/PEFC/OLB) do not exempt an operator from geolocation, legality proof, or DDS filing.</li>
            <li><strong>Review Note (SWD(2025) 129):</strong> the May 2025 tier list did not yet include forest degradation and is scheduled for Commission review (FAO FRA 2025); any red flag triggers full Art. 10 & 11 duties.</li>
          `)}
        </ul>
        <div class="btn-row mt-md">
          <button class="btn-ed-primary" data-goto="walkthrough">${isFr ? 'Voir les exigences du dossier DDR →' : 'Explore DDS Dossier Requirements →'}</button>
          <button class="btn-ed-ghost" data-goto="process">${isFr ? 'Voir le parcours RDUE →' : 'See How EUDR Works →'}</button>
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
