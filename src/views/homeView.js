import { appState, ROLES, t, updateState } from '../state.js';
import { COMMODITIES } from '../data/commodities.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from '../data/countries-legality.js';
import { renderCommodityIcon, renderRoleIcon, renderUiIcon } from '../components/icons.js';

function getLiveInsight(country, roleId, commodityKey, isFr) {
  const isWood = commodityKey === 'wood';
  const hasLogBan = isWood && (country.code === 'GA' || country.code === 'GQ');
  const isStandard = country.riskTier === 'standard';

  if (hasLogBan) {
    return isFr
      ? `${country.fr.name} interdit l’exportation de grumes brutes (bois transformés uniquement). ${isStandard ? 'Risque standard : votre acheteur UE exigera une évaluation et, si besoin, une atténuation documentée des risques (art. 10 et 11).' : 'Risque faible (art. 13) : la géolocalisation et les preuves de légalité nationale restent 100 % obligatoires.'}`
      : `${country.en.name} prohibits raw log exports (processed timber only). ${isStandard ? 'Standard Risk: your EU buyer will require documented Art. 10/11 risk mitigation.' : 'Low Risk (Art. 13): 100% GPS coordinates and national legality proof remain mandatory.'}`;
  }

  if (isStandard) {
    return isFr
      ? `${country.fr.name} est classé en risque standard (≥ 3 % des opérateurs UE contrôlés par an, art. 16) : l’importateur UE doit toujours réaliser une évaluation des risques (art. 10) et, si un risque non négligeable est identifié, appliquer une atténuation documentée (art. 11).`
      : `${country.en.name} is Standard Risk (≥ 3% of EU operators inspected/yr, Art. 16): the EU importer must always conduct an Art. 10 risk assessment and, where non-negligible risk is found, apply documented Art. 11 mitigation.`;
  }

  if (roleId === 'importer') {
    return isFr
      ? `${country.fr.name} est classé en risque faible (art. 13) : l’évaluation et l’atténuation (art. 10 et 11) sont simplifiées en l’absence d’alerte, mais vous restez responsable de la géolocalisation et de la légalité dans TRACES.`
      : `${country.en.name} is Low Risk (Art. 13): Art. 10/11 mitigation is simplified when no red flags exist, but you remain legally liable for geolocation and legality in TRACES-NT.`;
  }

  return isFr
    ? `${country.fr.name} est classé en risque faible (art. 13) : attention au « piège du risque faible » — 100 % des coordonnées GPS et des 8 piliers de légalité nationale restent exigés par l’UE.`
    : `${country.en.name} is Low Risk (Art. 13): watch the "Low-Risk Trap"—100% of plot GPS coordinates and national legality documents are still mandatory for EU entry.`;
}

export function renderHomeView(navigate) {
  const isFr = appState.lang === 'fr';
  const activeCountry = CONGO_BASIN_COUNTRIES.find((c) => c.code === appState.country) || CONGO_BASIN_COUNTRIES[0];
  const activeRole = ROLES.find((r) => r.id === appState.role) || ROLES[1];
  const activeCommodity = COMMODITIES.find((c) => c.key === (appState.commodity || 'wood')) || COMMODITIES[0];
  const liveInsight = getLiveInsight(activeCountry, activeRole.id, activeCommodity.key, isFr);

  const baseUrl = import.meta.env.BASE_URL || './';

  const html = `
    <!-- Section 1: Editorial Hero + Explainer Video & Compact 3 EUDR Rules -->
    <section class="ed-hero">
      <div class="ed-hero-copy">
        <span class="ed-eyebrow">${isFr ? 'Bois du Bassin du Congo • Règlement (UE) 2023/1115' : 'Congo Basin Wood • EU Deforestation Regulation'}</span>
        <h1>${isFr
          ? 'Comprendre et préparer le RDUE (EUDR) — sans le labyrinthe juridique'
          : 'Understand & Prepare for EUDR—Without the Legal Maze'}</h1>
        <p class="ed-hero-lead">${isFr
          ? 'Un guide pratique pour les dirigeants et les équipes conformité de la filière bois : découvrez ce que l’UE exige, ce que votre maillon doit transmettre et comment éviter les blocages douaniers.'
          : 'A practical guide for general managers and compliance teams across the wood value chain—see what EU customs expects, what your role must hand over, and how to prepare clean packs.'}</p>
        <div class="ed-hero-actions">
          <button class="btn-ed-primary" id="btn-scroll-personalizer">
            ${isFr ? 'Personnaliser mon guide ↓' : 'Personalize My Guide ↓'}
          </button>
        </div>
        <p class="muted mt-xs" style="font-size:12.5px; max-width:520px;">
          ${isFr
            ? 'Prototype (travail en cours) — outil strictement informatif et pédagogique, ne pouvant servir à des décisions commerciales ou de conformité.'
            : 'Prototype (work in progress) — for informational and educational purposes only; must not be used for compliance or commercial decision-making.'}
        </p>
      </div>

      <aside class="ed-rules-card ed-video-card">
        <div class="ed-rules-eyebrow">${isFr ? 'Le RDUE (EUDR) en 2 minutes (vidéo explicative)' : 'EUDR Explained in 2 Minutes'}</div>
        <div class="ed-video-wrap">
          <video
            class="ed-video-player"
            controls
            playsinline
            preload="metadata"
            poster="${baseUrl}video/${isFr ? 'poster-fr.jpg' : 'poster.jpg'}"
          >
            <source src="${baseUrl}video/${isFr ? 'eudr-explainer-fr.webm' : 'eudr-explainer.webm'}" type="video/webm" />
            <source src="${baseUrl}video/${isFr ? 'eudr-explainer-fr.mp4' : 'eudr-explainer.mp4'}" type="video/mp4" />
            ${isFr ? '' : `<track kind="subtitles" srclang="en" label="English" src="${baseUrl}video/captions.vtt" />`}
          </video>
        </div>

        <div class="ed-rules-compact">
          <div class="ed-rules-eyebrow mt-sm">${isFr ? 'Les 3 règles pour chaque envoi' : 'The 3 Rules Every Shipment Must Prove'}</div>
          <div class="ed-rules-compact-grid">
            <div class="ed-rule-chip">
              <span class="ed-rule-num-sm">01</span>
              <div>
                <strong>${isFr ? 'Zéro déforestation ni dégradation' : 'No Deforestation or Forest Degradation'}</strong>
                <span>${isFr ? 'Après le 31 déc. 2020' : 'After 31 Dec 2020'}</span>
              </div>
            </div>
            <div class="ed-rule-chip">
              <span class="ed-rule-num-sm">02</span>
              <div>
                <strong>${isFr ? '100 % légal' : '100% Legal'}</strong>
                <span>${isFr ? 'Lois et permis du pays' : 'National laws & permits'}</span>
              </div>
            </div>
            <div class="ed-rule-chip">
              <span class="ed-rule-num-sm">03</span>
              <div>
                <strong>${isFr ? 'GPS des parcelles' : 'Plot GPS'}</strong>
                <span>${isFr ? 'GeoJSON dans TRACES' : 'GeoJSON in TRACES'}</span>
              </div>
            </div>
          </div>
          <div class="ed-deadline-bar">
            <strong>${isFr ? 'Calendrier UE (art. 38) :' : 'EU Enforcement (Art. 38):'}</strong>
            ${isFr
              ? '30 déc. 2026 (tous les bois couverts par l’ex-RBUE et grandes/moyennes entreprises) • 30 juin 2027 (micro et petites entreprises — produits hors ex-RBUE uniquement)'
              : '30 Dec 2026 (all EUTR-covered timber & Large/Medium operators) • 30 June 2027 (Micro/Small operators — non-EUTR products only)'}
          </div>
        </div>
      </aside>
    </section>

    <!-- Section 2: Guided 2-Step Personalizer -->
    <section id="personalizer" class="ed-personalizer-band">
      <div class="ed-band-head">
        <div>
          <span class="ed-eyebrow">${isFr ? 'Guide sur mesure' : 'Tailor Your Guide'}</span>
          <h2>${isFr ? 'Adaptez les règles à votre pays et à votre rôle' : 'Adapt EUDR Rules to Your Country & Role'}</h2>
        </div>
        <div class="ed-risk-legend">
          <span><i class="risk-dot low"></i> ${isFr ? 'Risque faible (GA, CG, CF)' : 'Low Risk (GA, CG, CF)'}</span>
          <span><i class="risk-dot std"></i> ${isFr ? 'Risque standard (CM, CD, GQ)' : 'Standard Risk (CM, CD, GQ)'}</span>
        </div>
      </div>

      <div class="ed-personalizer-grid">
        <div class="ed-selector-surface">
          <div>
            <div class="ed-step-label">${isFr ? 'Étape 1 · Pays de récolte' : 'Step 1 · Country of Harvest'}</div>
            <div class="ed-country-grid">
              ${CONGO_BASIN_COUNTRIES.map((c) => `
                <button class="ed-country-tile ${appState.country === c.code ? 'active' : ''}" data-country="${c.code}">
                  <span class="ed-flag" aria-hidden="true">${COUNTRY_FLAGS[c.code] || ''}</span>
                  <span class="ed-country-name">${c[appState.lang].name}</span>
                  <i class="risk-dot ${c.riskTier === 'low' ? 'low' : 'std'}" title="${c[appState.lang].riskLabel}"></i>
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="ed-step-label">${isFr ? 'Étape 2 · Votre rôle dans la filière bois' : 'Step 2 · Your Role in the Wood Chain'}</div>
            <div class="ed-role-list">
              ${ROLES.map((r) => `
                <button class="ed-role-row ${appState.role === r.id ? 'active' : ''}" data-role="${r.id}">
                  ${renderRoleIcon(r.id, 'ed-role-svg')}
                  <div class="ed-role-copy">
                    <strong>${t(r)}</strong>
                    <span>${isFr ? r.cueFr : r.cueEn}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ed-commodity-bar">
            <div class="ed-commodity-current">
              ${renderCommodityIcon(activeCommodity.icon, 'inline-commodity-svg')}
              <span>${isFr ? 'Produit actif :' : 'Active commodity:'} <strong>${activeCommodity[appState.lang].name}</strong></span>
            </div>
            <details class="ed-commodity-switcher">
              <summary>${isFr ? 'Changer de matière première' : 'Switch commodity'}</summary>
              <div class="commodity-pill-grid mt-xs">
                ${COMMODITIES.map((cm) => `
                  <button class="commodity-pill-btn ${activeCommodity.key === cm.key ? 'active' : ''}" data-commodity="${cm.key}">
                    ${renderCommodityIcon(cm.icon, 'commodity-pill-svg')}
                    <span>${cm[appState.lang].name}</span>
                  </button>
                `).join('')}
              </div>
            </details>
          </div>
        </div>

        <aside class="ed-start-card">
          <div class="ed-start-context">
            <span>${COUNTRY_FLAGS[activeCountry.code] || ''} ${activeCountry[appState.lang].name}</span>
            <span class="ed-dark-badge ${activeCountry.riskTier === 'low' ? 'low' : 'std'}">
              ${activeCountry.riskTier === 'low' ? (isFr ? 'Risque faible' : 'Low Risk') : (isFr ? 'Risque standard' : 'Standard Risk')}
            </span>
          </div>
          <h3 class="ed-start-role">${activeRole[appState.lang]}</h3>
          <div class="ed-insight-box">${liveInsight}</div>

          <button class="btn-ed-start" data-nav="role">
            <span>${isFr ? 'Commencer : mes responsabilités et ma passation' : 'Start Here: My Role & Handover'}</span>
            ${renderUiIcon('arrowRight', 'ed-arrow-svg')}
          </button>

          <div class="ed-secondary-links">
            <button class="ed-quiet-link" data-nav="process">
              ${renderUiIcon('compass', 'ed-quiet-svg')}
              <span>${isFr ? 'Comment fonctionne le RDUE (Douane → Parcelle)' : 'How EUDR Works (Border → Plot)'}</span>
              ${renderUiIcon('arrowRight', 'ed-arrow-sm')}
            </button>
            <button class="ed-quiet-link" data-nav="triage">
              ${renderUiIcon('checkFast', 'ed-quiet-svg')}
              <span>${isFr ? 'Test d’exportation rapide (< 1 min)' : 'Quick Export Check (< 1 min)'}</span>
              ${renderUiIcon('arrowRight', 'ed-arrow-sm')}
            </button>
            <button class="ed-quiet-link" data-nav="walkthrough">
              ${renderUiIcon('clipboard', 'ed-quiet-svg')}
              <span>${isFr ? 'Exigences probables d’un dossier DDR' : 'Explore DDS Dossier Requirements'}</span>
              ${renderUiIcon('arrowRight', 'ed-arrow-sm')}
            </button>
            <button class="ed-quiet-link" data-nav="screener">
              ${renderUiIcon('satellite', 'ed-quiet-svg')}
              <span>${isFr ? 'Vérifier une parcelle sur carte satellite' : 'Check a Plot on Satellite Maps'}</span>
              ${renderUiIcon('arrowRight', 'ed-arrow-sm')}
            </button>
          </div>
        </aside>
      </div>
    </section>

    <!-- Section 3: Open 3-Column Learning Journey -->
    <section class="ed-pillars">
      <div class="ed-pillars-grid">
        <article class="ed-pillar-col">
          <div class="ed-pillar-top">
            <span class="ed-pillar-num">01</span>
            ${renderUiIcon('compass', 'ed-pillar-icon')}
          </div>
          <h3>${isFr ? 'Comprendre sans jargon' : 'Learn in Plain Language'}</h3>
          <p>${isFr
            ? 'Suivez le parcours logique de la douane européenne jusqu’à la parcelle forestière et explorez les FAQ juridiques.'
            : 'Follow the step-by-step path from EU customs backward to the forest plot, backed by a plain-language legal FAQ.'}</p>
        </article>

        <article class="ed-pillar-col">
          <div class="ed-pillar-top">
            <span class="ed-pillar-num">02</span>
            ${renderUiIcon('satellite', 'ed-pillar-icon')}
          </div>
          <h3>${isFr ? 'Vérifier avant l’empotage' : 'Verify Before Loading'}</h3>
          <p>${isFr
            ? 'Vérifiez vos essences (CITES) en 60 secondes et comparez vos parcelles sur imagerie satellite (fin 2020 / situation actuelle).'
            : 'Screen timber species against CITES in 60 seconds and check GeoJSON boundaries on free 2020 vs. Latest satellite imagery.'}</p>
        </article>

        <article class="ed-pillar-col">
          <div class="ed-pillar-top">
            <span class="ed-pillar-num">03</span>
            ${renderUiIcon('fileText', 'ed-pillar-icon')}
          </div>
          <h3>${isFr ? 'Transmettre des dossiers propres' : 'Send Clean Packs, Not 500 MB Dumps'}</h3>
          <p>${isFr
            ? 'Remplacez les envois de 100 documents en vrac par un dossier structuré adapté à votre pays et aux lois forestières officielles.'
            : 'Replace overwhelming 100-document dumps with country-specific checklists and downloadable official forestry laws.'}</p>
        </article>
      </div>
    </section>

    <!-- Section 4: Executive Trust & Legal Reference Strip -->
    <section class="ed-trust-strip">
      <div class="ed-trust-quote">
        <blockquote class="ed-pull-quote">
          ${isFr
            ? '« Un colis de bois sans documentation n’a plus la même valeur pour un importateur qu’un colis appuyé par un dossier complet de récolte légale. Ce sont deux produits complètement différents sur le marché. »'
            : '“A parcel of wood without documentation no longer has the same value for an importer as a parcel backed by legal harvest proof. A parcel without documents and a parcel with a full dossier are two completely different products on the market.”'}
        </blockquote>
        <div class="ed-trust-meta">
          <span>${isFr ? '— Représentant des producteurs de bois tropicaux (Entretien 2.5)' : '— Tropical Timber Producer Representative (Industry Interview 2.5)'}</span>
          <button class="btn-ed-link" data-nav="insights">${isFr ? 'Lire les 20 retours terrain →' : 'Read all 20 Field Insights →'}</button>
        </div>
      </div>

      <div class="ed-trust-laws">
        <div class="ed-eyebrow">${isFr ? 'Référence juridique officielle' : 'Official Legal Reference'}</div>
        <h3>${isFr ? `Lois et traçabilité — ${activeCountry.fr.name}` : `National Laws — ${activeCountry.en.name}`}</h3>
        <p class="muted">${activeCountry[appState.lang].lawTitle}</p>
        <div class="link-row mt-xs">
          ${activeCountry.links.slice(0, 2).map((l) => `
            <a class="doc-link ${l.local ? 'local-pdf' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${isFr ? l.labelFr : l.labelEn} ↗</a>
          `).join('')}
        </div>
        <button class="btn-ed-link mt-sm" data-nav="faq">${isFr ? 'Ouvrir les FAQ juridiques et les 6 codes forestiers →' : 'Open Legal FAQ & 6-Country Law Library →'}</button>
      </div>
    </section>
  `;

  const container = document.createElement('div');
  container.className = 'view-home';
  container.innerHTML = html;

  container.querySelector('#btn-scroll-personalizer')?.addEventListener('click', () => {
    container.querySelector('#personalizer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  container.querySelectorAll('[data-country]').forEach((btn) => {
    btn.addEventListener('click', () => updateState({ country: btn.dataset.country }));
  });
  container.querySelectorAll('[data-role]').forEach((btn) => {
    btn.addEventListener('click', () => updateState({ role: btn.dataset.role }));
  });
  container.querySelectorAll('[data-commodity]').forEach((btn) => {
    btn.addEventListener('click', () => updateState({ commodity: btn.dataset.commodity }));
  });
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });

  return container;
}
