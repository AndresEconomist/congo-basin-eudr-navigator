import { appState, ROLES } from '../state.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from '../data/countries-legality.js';
import { INTERVIEW_EXCERPTS } from '../data/interview-excerpts.js';
import { renderUiIcon } from '../components/icons.js';

const SCENARIOS = [
  {
    id: 'integrated',
    en: {
      title: 'Integrated Concession + Mill',
      flow: 'Own Forest Plot (UFA/CFAD) → Own Sawmill → Port → EU Importer',
      geoRule: 'Simplest case: 1-to-1 link between the annual cutting block (AAC) polygon and each container.',
      docs: 'AAC Permit, Management Plan, Carnet de chantier, Waybill (SIGIF II/SIVL), Mill entry/exit log, Export Declaration.',
    },
    fr: {
      title: 'Concession intégrée + Scierie',
      flow: 'Propre parcelle (UFA/CFAD) → Propre scierie → Port → Importateur UE',
      geoRule: 'Cas le plus simple : lien direct 1 pour 1 entre le polygone de l’AAC et chaque conteneur.',
      docs: 'Autorisation AAC, plan d’aménagement, carnet de chantier, lettre de voiture (SIGIF II/SIVL), registre entrée/sortie usine, déclaration douanière.',
    },
  },
  {
    id: 'multisource',
    en: {
      title: 'Multi-Source Sawmill',
      flow: 'Concessions A, B & C → Independent Sawmill → Exporter → EU Importer',
      geoRule: 'Logs from A, B, C must either be physically separated by batch OR all plots A+B+C must be declared in the DDS ("declaration in excess").',
      docs: 'Every supplier’s valid GeoJSON + legality pack BEFORE logs enter the mill yard, plus mill batch segregation log.',
    },
    fr: {
      title: 'Scierie multi-fournisseurs',
      flow: 'Concessions A, B & C → Scierie indépendante → Exportateur → Importateur UE',
      geoRule: 'Les grumes de A, B, C doivent être physiquement séparées par lot OU toutes les parcelles A+B+C doivent être déclarées (« déclaration par excès »).',
      docs: 'GeoJSON valide + dossier de légalité de CHAQUE fournisseur AVANT l’entrée en parc, plus registre de lot en scierie.',
    },
  },
  {
    id: 'plywood',
    en: {
      title: 'Veneer / Plywood Mill',
      flow: 'Face Veneer (Plot 1) + Core Veneer (Plots 2–5) → Plywood Press → EU',
      geoRule: 'Because veneers are glued together, declare ALL contributing plots (1 through 5) in the DDS—100% of them must be deforestation-free and legal.',
      docs: 'Production shift log linking glue/press batch IDs to all input log batches + GeoJSON for all plots + CITES check on face species.',
    },
    fr: {
      title: 'Usine de placage / contreplaqué',
      flow: 'Face (Parcelle 1) + Âme (Parcelles 2–5) → Presse contreplaqué → UE',
      geoRule: 'Les placages étant collés ensemble, déclarez TOUTES les parcelles contributrices (1 à 5) dans la DDR — 100 % doivent être conformes.',
      docs: 'Registre d’équipe liant le lot de presse aux lots de grumes + GeoJSON de toutes les parcelles + vérification CITES sur l’essence de face.',
    },
  },
  {
    id: 'sez',
    en: {
      title: 'Special Economic Zone (Nkok)',
      flow: 'Multiple CFADs → SEZ Yard (TRACER Nkok) → Processing Mill → Port',
      geoRule: 'SEZ processing does NOT erase plot origin. Maintain physical yard tags or TRACER batch links from concession to container.',
      docs: 'TRACER / SNTBG gate-entry receipts, concession AAC & GeoJSON, SEZ transformation certificate, Gabon raw-log-ban compliance.',
    },
    fr: {
      title: 'Zone Économique Spéciale (Nkok)',
      flow: 'Plusieurs CFAD → Parc ZES (TRACER Nkok) → Usine → Port',
      geoRule: 'La transformation en ZES n’efface pas l’origine : conservez le marquage physique ou les liens de lot TRACER jusqu’au conteneur.',
      docs: 'Bons d’entrée TRACER / SNTBG, AAC & GeoJSON des concessions, certificat de transformation ZES, conformité interdiction grumes.',
    },
  },
  {
    id: 'hub',
    en: {
      title: 'Third-Country Hub',
      flow: 'Congo Basin Forest → Transit/Factory (China, Vietnam, Turkey) → EU',
      geoRule: 'Processing outside the EU does NOT reset EUDR obligations. The EU furniture/plywood buyer still needs the original Congo Basin plot GeoJSON.',
      docs: 'Full upstream Congo Basin GeoJSON + national legality pack + chain-of-custody records through the third-country factory.',
    },
    fr: {
      title: 'Pays tiers de transit / transformation',
      flow: 'Forêt Bassin du Congo → Usine/Transit (Chine, Vietnam, Turquie) → UE',
      geoRule: 'La transformation hors UE ne lève pas les obligations du RDUE. L’acheteur européen final exigera les polygones d’origine du Bassin du Congo.',
      docs: 'GeoJSON d’origine Bassin du Congo, dossier de légalité national et chaîne de contrôle complète à travers l’usine tierce.',
    },
  },
];

export function renderProcessView(navigate) {
  const isFr = appState.lang === 'fr';
  const country = CONGO_BASIN_COUNTRIES.find((c) => c.code === appState.country) || CONGO_BASIN_COUNTRIES[0];
  const activeRole = ROLES.find((r) => r.id === appState.role) || ROLES[1];
  const isStd = country.riskTier === 'standard';
  let activeScenario = appState.role === 'mill' ? 'multisource' : SCENARIOS[0].id;
  let activeMixing = 'segregation';

  const roleStage =
    appState.role === 'importer'
      ? 'border'
      : appState.role === 'exporter' || appState.role === 'mill'
      ? 'mill'
      : 'plot';

  const el = document.createElement('div');
  el.className = 'view-process';

  const render = () => {
    const sc = SCENARIOS.find((s) => s.id === activeScenario) || SCENARIOS[0];
    const exProcess = INTERVIEW_EXCERPTS.filter((e) => e.uses.includes('process')).slice(0, 2);

    el.innerHTML = `
      <div class="ed-page-head">
        <div>
          <span class="ed-eyebrow">${isFr ? 'Parcours inversé • Douane → Parcelle' : 'Backward Walkthrough • Border → Plot'}</span>
          <div class="title-with-icon">
            ${renderUiIcon('compass', 'header-svg')}
            <h1>${isFr ? 'Comment fonctionne le RDUE : de la douane UE à la parcelle' : 'How EUDR Works: Backward from EU Border to Forest Plot'}</h1>
          </div>
          <p>${isFr
            ? `Adapté pour ${COUNTRY_FLAGS[country.code] || ''} <strong>${country.fr.name}</strong> (${isStd ? 'Risque standard' : 'Risque faible'}) · <strong>${activeRole.fr}</strong>`
            : `Tailored for ${COUNTRY_FLAGS[country.code] || ''} <strong>${country.en.name}</strong> (${isStd ? 'Standard Risk' : 'Low Risk'}) · <strong>${activeRole.en}</strong>`}</p>
        </div>
      </div>

      <!-- Horizontal Backward Stepper -->
      <div class="ed-stepper mb-md">
        <a href="#proc-border" class="ed-stepper-item ${roleStage === 'border' ? 'active' : ''}">
          <span class="ed-stepper-num">01</span>
          <div>
            <strong>${isFr ? 'Douane UE' : 'EU Customs'}</strong>
            ${roleStage === 'border' ? `<small class="you-badge">${isFr ? 'Vous êtes ici' : 'You are here'}</small>` : ''}
          </div>
        </a>
        <span class="ed-stepper-arrow" aria-hidden="true">←</span>
        <a href="#proc-risk" class="ed-stepper-item">
          <span class="ed-stepper-num">02</span>
          <div><strong>${isStd ? (isFr ? 'Plan de risque' : 'Risk Plan') : (isFr ? 'Art. 13 Simplifié' : 'Art. 13 Simplified')}</strong></div>
        </a>
        <span class="ed-stepper-arrow" aria-hidden="true">←</span>
        <a href="#proc-mill" class="ed-stepper-item ${roleStage === 'mill' ? 'active' : ''}">
          <span class="ed-stepper-num">03</span>
          <div>
            <strong>${isFr ? 'Export et scierie' : 'Exporter & Mill'}</strong>
            ${roleStage === 'mill' ? `<small class="you-badge">${isFr ? 'Vous êtes ici' : 'You are here'}</small>` : ''}
          </div>
        </a>
        <span class="ed-stepper-arrow" aria-hidden="true">←</span>
        <a href="#proc-plot" class="ed-stepper-item ${roleStage === 'plot' ? 'active' : ''}">
          <span class="ed-stepper-num">04</span>
          <div>
            <strong>${isFr ? 'Parcelle GPS' : 'Forest Plot'}</strong>
            ${roleStage === 'plot' ? `<small class="you-badge">${isFr ? 'Vous êtes ici' : 'You are here'}</small>` : ''}
          </div>
        </a>
      </div>

      <!-- Stage A: Open 3-Column Hairline Strip -->
      <section id="proc-border" class="ed-proc-strip mb-md">
        <div class="ed-step-label">${renderUiIcon('shield', 'inline-icon')} ${isFr ? '01 · À la frontière de l’UE (Douane et autorité compétente)' : '01 · At the EU Border (Customs & Competent Authority)'}</div>
        <div class="ed-pillars-grid" style="padding-top:16px">
          <div class="ed-pillar-col">
            <h3>${isFr ? 'Référence DDR (case 44 du DAU)' : 'DDS Reference (SAD Box 44)'}</h3>
            <p>${isFr
              ? 'L’importateur UE soumet une déclaration de diligence raisonnée (DDR) dans TRACES. Sans référence DDR valide, la douane bloque le conteneur.'
              : 'The EU Importer submits a Due Diligence Statement (DDS) in TRACES-NT. Without a valid DDS Reference Number, customs holds the container.'}</p>
          </div>
          <div class="ed-pillar-col">
            <h3>${isFr ? 'Responsabilité de l’opérateur UE' : 'EU Operator Liability'}</h3>
            <p>${isFr
              ? 'L’opérateur UE est juridiquement responsable (amendes maximales d’au moins 4 % du chiffre d’affaires annuel dans l’UE, confiscation et interdictions — art. 25). La mise en libre pratique ne vaut pas preuve de conformité (art. 26, par. 10).'
              : 'The EU Operator bears legal liability (maximum fines of at least 4% of EU annual turnover, plus confiscation & bans — Art. 25). Customs release is NOT proof of compliance (Art. 26(10)).'}</p>
          </div>
          <div class="ed-pillar-col">
            <h3>${isFr ? 'Contrôles et ports d’entrée UE' : 'Audits & EU Port Differences'}</h3>
            <p>${isFr
              ? `L’autorité compétente contrôle ${isStd ? 'au moins 3 % des opérateurs UE par an (risque standard, art. 16, par. 8)' : 'au moins 1 % des opérateurs UE par an (risque faible, art. 16, par. 10)'}, plus les permis CITES. Remarque : l’intensité des contrôles varie selon les ports et États membres (Entretien 1.1) — alignez votre dossier très tôt avec votre acheteur UE.`
              : `Authorities inspect ${isStd ? 'at least 3% of EU operators/yr (Standard Risk, Art. 16(8))' : 'at least 1% of EU operators/yr (Low Risk, Art. 16(10))'}, plus CITES permits. Note: inspection practices vary across EU ports of entry and Member States (Interview 1.1)—align early with your EU buyer.`}</p>
          </div>
        </div>
      </section>

      <!-- Stage B: Tinted Country Risk Band -->
      <section id="proc-risk" class="card mb-md ${isStd ? 'risk-banner-std' : 'risk-banner-low'}">
        <div class="ed-step-label">${renderUiIcon(isStd ? 'alert' : 'shield', 'inline-icon')} ${isStd
          ? (isFr ? `02 · Plan de gestion des risques (${country.fr.name} — risque standard)` : `02 · Risk Management Plan (${country.en.name} — Standard Risk)`)
          : (isFr ? `02 · Diligence simplifiée (${country.fr.name} — risque faible, art. 13)` : `02 · Simplified Due Diligence (${country.en.name} — Low Risk, Art. 13)`)}</div>
        ${isStd ? `
          <p class="mt-xs">${isFr
            ? `Comme ${country.fr.name} est classé en risque standard, l’opérateur UE doit toujours mener une évaluation des risques (art. 10) et, si un risque non négligeable apparaît, documenter des mesures d’atténuation (art. 11) avant le dépôt :`
            : `Because ${country.en.name} is Standard Risk, the EU Operator must always conduct an Art. 10 risk assessment and, where non-negligible risk is identified, document Art. 11 mitigation measures before filing:`}</p>
          <div class="stage-grid">
            <div class="mini-box"><strong>${isFr ? '1. Vérification satellite (hors conversion)' : '1. Satellite Screen (No Conversion)'}</strong><p>${isFr ? 'Vérifier l’absence de déforestation et de dégradation ; toute ouverture de canopée liée à l’exploitation sélective s’explique par le plan d’aménagement et l’AAC.' : 'Confirm no forest conversion/degradation; expected selective-harvest canopy openings are explained by the Management Plan & AAC.'}</p></div>
            <div class="mini-box"><strong>${isFr ? '2. Preuve sociale et CLIP' : '2. Independent FPIC Proof'}</strong><p>${isFr ? 'Procès-verbaux de consultation communautaire signés.' : 'Signed community consultation minutes.'}</p></div>
            <div class="mini-box"><strong>${isFr ? '3. Fiscalité et bilan matière' : '3. Tax & Volume Checks'}</strong><p>${isFr ? `Quitus fiscaux / ${country.socialSecurity || 'CNPS/CNSS/INSESO'} et bilans matière entrée/sortie en usine.` : `Tax / ${country.socialSecurity || 'CNPS/CNSS/INSESO'} receipts + mill input/output checks.`}</p></div>
          </div>
        ` : `
          <p class="mt-xs">${isFr
            ? `${country.fr.name} bénéficie de l’art. 13 (pas d’évaluation ni d’atténuation art. 10/11 en l’absence d’alerte). Attention (Orientations CE v3, 20 juil. 2026) : le classement à risque faible ne suffit jamais à lui seul — 100 % des coordonnées GPS et des 8 piliers de légalité (art. 2, point 40)) restent obligatoires (enjeux particulièrement sensibles en contexte fragile, ex. RCA). <em>Remarque (SWD(2025) 129) : le classement de mai 2025 n’intégrait pas encore la dégradation forestière et fait l’objet d’une révision (FAO FRA 2025).</em>`
            : `${country.en.name} qualifies for Art. 13 (no formal Art. 10/11 mitigation unless red flags appear). Caution (EC Guidance v3, 20 July 2026): low-risk benchmarking is never sufficient on its own—100% GPS coordinates and all 8 national legality pillars (Art. 2(40)) remain mandatory (particularly vital in fragile contexts such as CAR). <em>Note (SWD(2025) 129): the May 2025 tier list did not yet include forest degradation and is scheduled for Commission review (FAO FRA 2025).</em>`}</p>
        `}
      </section>

      <!-- Stage C: 50/50 Split (Scenarios vs Mixing Rules) -->
      <section id="proc-mill" class="ed-proc-split mb-md">
        <div class="card">
          <div class="ed-step-label">${renderUiIcon('truck', 'inline-icon')} ${isFr ? '03A · Scénarios d’approvisionnement' : '03A · Supply Chain Scenarios'}</div>
          <div class="tab-pills">
            ${SCENARIOS.map((s) => `
              <button class="pill-btn ${s.id === activeScenario ? 'active' : ''}" data-sc="${s.id}">${s[appState.lang].title}</button>
            `).join('')}
          </div>
          <div class="scenario-box">
            <div class="flow-line">${sc[appState.lang].flow}</div>
            <p><strong>${isFr ? 'Règle GPS :' : 'Geolocation Rule:'}</strong> ${sc[appState.lang].geoRule}</p>
            <p class="mb-0"><strong>${isFr ? 'Documents requis :' : 'Required Documents:'}</strong> ${sc[appState.lang].docs}</p>
          </div>
        </div>

        <div class="card">
          <div class="ed-step-label">${renderUiIcon('layers', 'inline-icon')} ${isFr ? '03B · Règles de mélange en scierie' : '03B · Mill Mixing & Traceability Rules'}</div>
          <div class="tab-pills">
            <button class="pill-btn ${activeMixing === 'segregation' ? 'active' : ''}" data-mix="segregation">${isFr ? '✓ Séparation physique' : '✓ Physical Segregation'}</button>
            <button class="pill-btn ${activeMixing === 'excess' ? 'active' : ''}" data-mix="excess">${isFr ? '✓ Déclaration par excès' : '✓ Declaration in Excess'}</button>
            <button class="pill-btn ${activeMixing === 'massbalance' ? 'active' : ''}" data-mix="massbalance">${isFr ? '✕ Bilan massique' : '✕ Mass Balance'}</button>
          </div>
          <div class="mixing-explain">
            ${activeMixing === 'segregation' ? (isFr
              ? '<p><strong>Séparation physique (recommandé) :</strong> séparez physiquement les grumes et les campagnes de sciage par parcelle ou par lot. Chaque conteneur renvoie exactement à ses parcelles d’origine.</p>'
              : '<p><strong>Physical Segregation (Recommended):</strong> Keep logs and mill runs physically separated by plot or batch. Each container links cleanly to its exact origin polygon(s).</p>')
            : activeMixing === 'excess' ? (isFr
              ? '<p><strong>Déclaration par excès et règle FIFO 200 % (FAQ 1.17–1.18) :</strong> si un parc à grumes ou une presse mélange des lots, déclarez <em>toutes</em> les parcelles contributrices (jusqu’à 200 % selon le principe FIFO pour les piles et silos continus) — à condition que 100 % soient tracées, légales et sans déforestation ni dégradation.</p>'
              : '<p><strong>Declaration in Excess & 200% FIFO Rule (FAQ 1.17–1.18):</strong> When a mill yard or veneer line mixes batches, declare <em>all</em> contributing plots (up to 200% of declared quantity on a FIFO basis for continuous stacks/silos)—provided 100% are traced, legal, and deforestation/degradation-free.</p>')
            : (isFr
              ? '<p class="text-danger"><strong>Bilan massique INTERDIT :</strong> il est illégal de mélanger du bois conforme avec du bois d’origine inconnue puis d’exporter une fraction « équivalente » vers l’UE.</p>'
              : '<p class="text-danger"><strong>Mass Balance BANNED:</strong> Mixing compliant timber with unknown-origin timber and claiming a percentage as "EUDR-compliant" is strictly illegal under EUDR.</p>')}
          </div>
        </div>
      </section>

      <!-- Stage D: Plot Level Visual Comparison -->
      <section id="proc-plot" class="card mb-md">
        <div class="ed-step-label">${renderUiIcon('mapPin', 'inline-icon')} ${isFr ? '04 · Jusqu’à la parcelle forestière (cartes GPS et permis)' : '04 · Back to the Forest Plot (Geo-Mapping & Permits)'}</div>
        <div class="stage-grid">
          <div class="mini-box">
            <strong>${isFr ? 'Parcelle ≤ 4 hectares → Point GPS' : 'Plot ≤ 4 hectares → GPS Point'}</strong>
            <p>${isFr ? 'Un seul point [longitude, latitude] à ≥ 6 décimales (WGS84 / EPSG:4326) suffit (art. 2, point 28)).' : 'A single [longitude, latitude] coordinate with ≥ 6 decimals (WGS84 / EPSG:4326) is sufficient (Art. 2(28)).'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? 'Parcelle > 4 hectares → Polygone fermé' : 'Plot > 4 hectares → Closed Polygon'}</strong>
            <p>${isFr ? 'Polygone fermé à ≥ 6 décimales (art. 2, point 28)), sans trous, sans croisement de contours, ≤ 25 Mo.' : 'Closed polygon with ≥ 6 decimals (Art. 2(28)), no holes/doughnuts, no crossing lines, ≤ 25 MB.'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? 'Permis et légalité (art. 2, point 40))' : 'Permits & Legality (Art. 2(40))'}</strong>
            <p>${isFr ? `Titre forestier, plan d’aménagement, AAC, EIES, impôts, ${country.socialSecurity || 'CNPS/CNSS/INSESO'}, CLIP et lettre de voiture.` : `Forest title, Management Plan, AAC, ESIA, tax & ${country.socialSecurity || 'CNPS/CNSS/INSESO'} receipts, FPIC, and waybill.`}</p>
          </div>
        </div>
        <div class="btn-row mt-md">
          <button class="btn btn-primary" id="btn-process-screener">${isFr ? 'Tester mon polygone sur la carte satellite →' : 'Test My Polygon on Satellite Map →'}</button>
          <button class="btn btn-secondary" id="btn-process-pack">${isFr ? 'Voir les exigences du dossier DDR →' : 'Explore DDS Dossier Requirements →'}</button>
        </div>
      </section>

      <details class="drawer-card">
        <summary>${renderUiIcon('quote', 'inline-icon')} ${isFr ? 'Réalité terrain (Entretiens filière)' : 'Field Reality (Industry Interviews)'}</summary>
        ${exProcess.map((ex) => `
          <div class="excerpt-mini">
            <p>${ex[appState.lang].quote}</p>
            <small><strong>${ex[appState.lang === 'fr' ? 'cohortFr' : 'cohortEn']}</strong>${isFr ? ' :' : ':'} ${ex[appState.lang].takeaway}</small>
          </div>
        `).join('')}
      </details>
    `;

    el.querySelectorAll('[data-sc]').forEach((b) => {
      b.addEventListener('click', () => {
        activeScenario = b.dataset.sc;
        render();
      });
    });
    el.querySelectorAll('[data-mix]').forEach((b) => {
      b.addEventListener('click', () => {
        activeMixing = b.dataset.mix;
        render();
      });
    });
    el.querySelector('#btn-process-screener')?.addEventListener('click', () => navigate('screener'));
    el.querySelector('#btn-process-pack')?.addEventListener('click', () => navigate('walkthrough'));
  };

  render();
  return el;
}
