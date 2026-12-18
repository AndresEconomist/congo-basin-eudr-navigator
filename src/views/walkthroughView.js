import { appState, ROLES, updateState } from '../state.js';
import { COMMODITIES } from '../data/commodities.js';
import { CONGO_TIMBER_SPECIES } from '../data/cites-species.js';
import {
  CONGO_BASIN_COUNTRIES,
  COUNTRY_FLAGS,
  LEGAL_PILLAR_LABELS,
  PRACTICAL_DOC_LABELS,
} from '../data/countries-legality.js';
import { renderUiIcon } from '../components/icons.js';
import { mountSpeciesLookup } from '../components/speciesLookup.js';

const getMitigationActions = (country) => [
  {
    id: 'sat_check',
    en: 'Satellite screening confirms no forest conversion/degradation (selective-harvest disturbance explained by Management Plan & AAC)',
    fr: 'Analyse satellite confirmant l’absence de conversion ou de dégradation (ouvertures de coupe sélective justifiées par le plan d’aménagement et l’AAC)',
  },
  { id: 'fpic_audit', en: 'Independent FPIC / community consultation minutes verified', fr: 'PV de consultation CLIP (FPIC) vérifiés de manière indépendante' },
  {
    id: 'tax_cnps',
    en: `Quarterly tax clearance & ${country.socialSecurity || 'CNPS/CNSS/INSESO'} social security verified`,
    fr: `Quitus fiscal et sécurité sociale (${country.socialSecurity || 'CNPS/CNSS/INSESO'}) vérifiés`,
  },
  { id: 'coc_recon', en: 'Mill input/output volume & batch segregation reconciled', fr: 'Bilan matière (volumes entrée/sortie) et séparation des lots en scierie vérifiés' },
];

export function computeWalkthroughGaps(state) {
  const isFr = state.lang === 'fr';
  const wt = state.walkthrough;
  const country = CONGO_BASIN_COUNTRIES.find((c) => c.code === state.country) || CONGO_BASIN_COUNTRIES[0];
  const species = CONGO_TIMBER_SPECIES.find((s) => s.id === wt.speciesId) || CONGO_TIMBER_SPECIES[0];
  const gaps = [];

  if (!wt.hasGeoJson && state.screenedPlots.length === 0) {
    gaps.push({
      owner: isFr ? 'Producteur / Concession' : 'Producer / Concession',
      item: isFr ? 'Coordonnées GPS / GeoJSON de parcelle manquantes' : 'Missing plot GPS / GeoJSON coordinates',
    });
  }
  const isWood = (state.commodity || 'wood') === 'wood';
  if (isWood && wt.customCites) {
    if (wt.customCites.appendix === 'I') {
      gaps.push({
        owner: isFr ? 'Bloqué (CITES Annexe I)' : 'Blocked (CITES Appendix I)',
        item: wt.customCites[state.lang || 'en'] || wt.customCites.en,
      });
    } else if (wt.customCites.appendix === 'II' || wt.customCites.appendix === 'III') {
      gaps.push({
        owner: isFr ? 'Exportateur et importateur UE' : 'Exporter & EU Importer',
        item: isFr
          ? `Permis d’exportation CITES et permis d’importation UE obligatoires pour ${wt.customCites.scientificName}`
          : `Mandatory Origin CITES Export Permit + EU Import Permit for ${wt.customCites.scientificName}`,
      });
    } else if (wt.customCites.status === 'unverified') {
      gaps.push({
        owner: isFr ? 'Exportateur et importateur UE' : 'Exporter & EU Importer',
        item: isFr
          ? `Vérifier le nom scientifique exact et le statut CITES de « ${wt.customCites.scientificName} » sur Species+`
          : `Verify exact scientific name and CITES status for “${wt.customCites.scientificName}” on Species+`,
      });
    }
  } else if (isWood && species.citesAppendix === 'II') {
    gaps.push({
      owner: isFr ? 'Exportateur et importateur UE' : 'Exporter & EU Importer',
      item: isFr
        ? `Permis d’exportation CITES et permis d’importation UE obligatoires pour ${species.tradeName} (${species.scientificName})`
        : `Mandatory Origin CITES Export Permit + EU Import Permit for ${species.tradeName} (${species.scientificName})`,
    });
  }

  const countryChecked = wt.checkedPillars[country.code] || {};
  LEGAL_PILLAR_LABELS.forEach((p) => {
    if (!countryChecked[p.id]) {
      const docTitle = PRACTICAL_DOC_LABELS[p.id][isFr ? 'fr' : 'en'];
      gaps.push({
        owner: isFr ? 'Concession / Scierie' : 'Concession / Mill',
        item: docTitle,
      });
    }
  });

  const mitigationActions = getMitigationActions(country);
  if (country.riskTier === 'standard') {
    const mit = wt.mitigationChecked[country.code] || {};
    mitigationActions.forEach((m) => {
      if (!mit[m.id]) {
        gaps.push({
          owner: isFr ? 'Importateur UE (art. 10 et 11)' : 'EU Importer (Art. 10/11)',
          item: isFr ? m.fr : m.en,
        });
      }
    });
  }

  const totalChecks =
    1 +
    LEGAL_PILLAR_LABELS.length +
    (country.riskTier === 'standard' ? mitigationActions.length : 0);
  const completedChecks = Math.max(0, totalChecks - gaps.filter((g) => !g.item.includes('CITES')).length);
  const readinessPct = Math.round((completedChecks / totalChecks) * 100);

  return { gaps, readinessPct, country, species };
}

export function renderWalkthroughView(navigate) {
  const isFr = appState.lang === 'fr';
  const el = document.createElement('div');
  el.className = 'view-walkthrough';

  const render = () => {
    const wt = appState.walkthrough;
    const commodityKey = appState.commodity || 'wood';
    const isWood = commodityKey === 'wood';
    const activeCommodity = COMMODITIES.find((c) => c.key === commodityKey) || COMMODITIES[0];
    const { gaps, readinessPct, country, species } = computeWalkthroughGaps(appState);
    const activeRole = ROLES.find((r) => r.id === appState.role) || ROLES[1];
    const countryChecked = wt.checkedPillars[country.code] || {};
    const mitChecked = wt.mitigationChecked[country.code] || {};

    const docsDone = LEGAL_PILLAR_LABELS.filter((p) => countryChecked[p.id]).length;
    const mitigationActions = getMitigationActions(country);
    const mitDone = mitigationActions.filter((m) => mitChecked[m.id]).length;

    el.innerHTML = `
      <div class="ed-page-head wt-head-flex">
        <div>
          <span class="ed-eyebrow">${COUNTRY_FLAGS[country.code] || ''} ${country[appState.lang].name} · ${activeRole[appState.lang]}</span>
          <div class="title-with-icon">
            ${renderUiIcon('clipboard', 'header-svg')}
            <h1>${isFr ? 'Exigences du dossier DDR (diligence raisonnée)' : 'DDS Dossier Requirements'}</h1>
          </div>
          <p>${isFr
            ? 'Cet outil ne dépose pas de déclaration officielle dans TRACES : il présente les éléments probables qu’un dossier de diligence raisonnée doit réunir pour votre pays et votre rôle.'
            : 'This page does not file an official TRACES-NT statement—it shows the likely elements and supporting paperwork a Due Diligence Statement (DDS) dossier should include.'}</p>
        </div>
        <div class="wt-readiness-box">
          <div class="wt-readiness-top">
            <span>${isFr ? 'Couverture indicative' : 'Illustrative Coverage'}</span>
            <strong>${readinessPct}%</strong>
          </div>
          <div class="wt-progress-track">
            <div class="wt-progress-fill" style="width:${readinessPct}%"></div>
          </div>
        </div>
      </div>

      <!-- Intro: What EUDR Requires vs. Matching Paperwork -->
      <section class="card mb-md">
        <div class="ed-step-label">${renderUiIcon('book', 'inline-icon')} ${isFr ? 'Ce que le RDUE exige en général → Pièces justificatives correspondantes' : 'What EUDR Requires in General → Matching Paperwork'}</div>
        <div class="wt-intro-grid mt-xs">
          <div class="mini-box">
            <strong>${isFr ? '1. Zéro déforestation ni dégradation (art. 3, point a), et 2, point 13) b))' : '1. Zero Deforestation & Degradation (Art. 3(a) & 2(13)(b))'}</strong>
            <p>${isFr ? 'Preuves typiques : synthèse d’analyse satellite fin 2020 / situation actuelle et registres de séparation physique des lots en usine.' : 'Likely paperwork: 2020 vs. Latest satellite screening summary and mill batch segregation records.'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? '2. Légalité nationale (art. 3, point b), et 2, point 40))' : '2. National Legality (Art. 3(b) & 2(40))'}</strong>
            <p>${isFr ? 'Preuves typiques : titres forestiers, permis annuels (AAC), EIES, quitus fiscaux et sociaux, CLIP (FPIC) et lettres de voiture.' : 'Likely paperwork: forest titles, cutting permits (AAC), ESIA, tax/social receipts, FPIC minutes, and waybills.'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? '3. Géolocalisation et produit (art. 9)' : '3. Geolocation & Product Info (Art. 9)'}</strong>
            <p>${isFr ? 'Preuves typiques : GeoJSON WGS84 à ≥ 6 décimales (point ≤ 4 ha, polygone > 4 ha), noms scientifiques, période de récolte et permis CITES si l’essence est inscrite.' : 'Likely paperwork: ≥ 6-decimal WGS84 GeoJSON (point ≤ 4 ha, polygon > 4 ha), scientific names, harvest date/range, and CITES permits if listed.'}</p>
          </div>
        </div>
      </section>

      <div class="wt-layout">
        <div class="wt-main-col">
          <!-- Accordion A -->
          <details class="card wt-accordion mb-md" open>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon('fileText', 'inline-icon')} ${isWood
                ? (isFr ? 'A. Produit, essence et vérification CITES' : 'A. Product, Species & CITES Check')
                : (isFr ? `A. Produit (${activeCommodity.fr.name})` : `A. Commodity Scope (${activeCommodity.en.name})`)}</span>
              <span class="wt-acc-count">${isWood ? (wt.customCites?.scientificName || species.tradeName.split('/')[0].trim()) : activeCommodity[appState.lang].name}</span>
            </summary>
            <div class="wt-acc-body">
              ${isWood ? `
                <div class="field-group mb-sm">
                  <label>${isFr ? 'Rechercher une essence (vérification CITES et nom scientifique)' : 'Search Timber Species (CITES & Scientific Name Check)'}</label>
                  <div id="wt-species-lookup"></div>
                  <small class="muted">${isFr
                    ? 'Le nom scientifique complet (latin) doit obligatoirement figurer dans la DDR (art. 9, par. 1, point a), du RDUE), même pour les essences non inscrites aux Annexes CITES.'
                    : 'The full scientific (Latin) name must be included on the DDS (EUDR Art. 9(1)(a)), even for species not listed under CITES.'}</small>
                </div>
                <div class="info-banner mt-sm">
                  <strong>${isFr ? 'Comment déclarer le produit et le poids dans TRACES (art. 9, par. 1, points a)–b), et annexe II)' : 'How to Declare Products & Weight in TRACES-NT (Art. 9(1)(a)–(b) & Annex II)'}</strong>
                  <p class="mt-xs" style="margin-bottom:0.45rem;">${isFr
                    ? 'Indiquez le <strong>code SH à 6 chiffres</strong> ou le <strong>code NC UE à 8 chiffres</strong> correspondant à la déclaration en douane, accompagné d’une description libre (nom commercial) et du <strong>nom scientifique complet</strong>. Pour la quantité, déclarez toujours la <strong>masse nette en kilogrammes (kg)</strong> et, lorsqu’elle s’applique (ex. sciages ou grumes), l’<strong>unité supplémentaire en m³</strong>.'
                    : 'Enter the <strong>6-digit HS</strong> or <strong>8-digit EU CN code</strong> matching the customs declaration, along with a free-text product description (trade name) and the <strong>full scientific name</strong>. For quantity, always declare <strong>net mass in kilograms (kg)</strong> plus the <strong>supplementary unit in m³</strong> where applicable (e.g., logs or sawnwood).'}</p>
                  <div class="mini-box" style="margin-top:0.5rem;">
                    <strong>${isFr ? 'Exemple (bois scié du Bassin du Congo) :' : 'Example (Congo Basin sawnwood):'}</strong>
                    <div class="muted mt-xs">${isFr
                      ? 'Code SH / NC : <code>4407 27 99</code> (sous-position dédiée Sapelli <code>4407 27</code>) · Description : <em>Avivés de Sapelli séchés au séchoir (KD)</em> · Nom scientifique : <em>Entandrophragma cylindricum</em> · Quantité : <strong>18 500 kg</strong> (masse nette) · <strong>25,0 m³</strong> (unité supplémentaire)'
                      : 'HS / CN Code: <code>4407 27 99</code> (dedicated Sapelli subheading <code>4407 27</code>) · Description: <em>Kiln-dried Sapelli sawnwood planks</em> · Scientific name: <em>Entandrophragma cylindricum</em> · Quantity: <strong>18,500 kg</strong> (net mass) · <strong>25.0 m³</strong> (supplementary unit)'}</div>
                  </div>
                </div>
                <blockquote class="quote-callout mt-sm">
                  <div class="quote-callout-head">
                    ${renderUiIcon('quote', 'quote-icon')}
                    <strong>${isFr ? 'Attention aux noms d’essences et aux délais CITES' : 'Watch Species Names & CITES Permit Delays'}</strong>
                  </div>
                  <p>${isFr
                    ? '« Un autre grand sujet d’inquiétude concerne les permis CITES : même avec un permis d’exportation du pays d’origine, il faut aussi un permis d’importation UE — les autorités refont l’étude et cela prend des semaines ou des mois jusqu’à l’expiration du permis d’exportation. »'
                    : '“Another big worry is the CITES license: even when you have an export license from the origin country, you also need an EU import permit—and national authorities repeat the study work, ask for additional information, and it takes weeks and months until the export license expires.”'}</p>
                  <cite>— ${isFr ? 'Fédération nationale européenne du bois (Entretien 4.4) · Déclarez toujours le nom botanique latin exact (art. 9, par. 1, point a)) pour éviter tout blocage douanier.' : 'European National Timber Association Representative (Interview 4.4) · Always declare the exact Latin botanical scientific name (Art. 9(1)(a)) to avoid customs holds.'}</cite>
                </blockquote>
              ` : `
                <div class="info-banner mb-sm">
                  <strong>${activeCommodity[appState.lang].name} (${activeCommodity.hsSummary}):</strong> ${activeCommodity[appState.lang].examples}.
                  <div class="muted mt-xs">${isFr ? 'Les contrôles CITES bois ne s’appliquent pas à cette matière première.' : 'CITES timber species checks are not applicable to this commodity.'}</div>
                </div>
                <div class="info-banner mt-xs">
                  <strong>${isFr ? 'Comment déclarer le produit et le poids dans TRACES (art. 9, par. 1, points a)–b), et annexe II)' : 'How to Declare Products & Weight in TRACES-NT (Art. 9(1)(a)–(b) & Annex II)'}</strong>
                  <p class="mt-xs" style="margin-bottom:0.45rem;">${isFr
                    ? 'Indiquez le <strong>code SH à 6 chiffres</strong> ou le <strong>code NC UE à 8 chiffres</strong> figurant sur la déclaration en douane, une description libre du produit (nom commercial) et la <strong>masse nette en kilogrammes (kg)</strong> (plus l’unité supplémentaire si prévue par l’Annexe I du règlement (CEE) n° 2658/87).'
                    : 'Enter the <strong>6-digit HS</strong> or <strong>8-digit EU CN code</strong> matching the customs declaration, a free-text product description (trade name), and <strong>net mass in kilograms (kg)</strong> (plus any supplementary unit defined in Annex I to Reg. (EEC) No 2658/87).'}</p>
                  <div class="mini-box" style="margin-top:0.5rem;">
                    <strong>${isFr ? 'Exemple :' : 'Example:'}</strong>
                    <div class="muted mt-xs">${isFr
                      ? `Code SH / NC : <code>${activeCommodity.hsSummary.split(',')[0].trim()}</code> · Description : <em>${activeCommodity.fr.examples.split(',')[0].trim()}</em> · Quantité : <strong>25 000 kg</strong> (masse nette)`
                      : `HS / CN Code: <code>${activeCommodity.hsSummary.split(',')[0].trim()}</code> · Description: <em>${activeCommodity.en.examples.split(',')[0].trim()}</em> · Quantity: <strong>25,000 kg</strong> (net mass)`}</div>
                  </div>
                </div>
              `}
            </div>
          </details>

          <!-- Accordion B (Practical Documents + Authority & 500 MB Quotes) -->
          <details class="card wt-accordion mb-md" open>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon('clipboard', 'inline-icon')} ${isFr ? `B. Documents probables selon le pays — ${country.fr.name}` : `B. Likely Country-Specific Documents — ${country.en.name}`}</span>
              <span class="wt-acc-count">${docsDone} / ${LEGAL_PILLAR_LABELS.length} ${isFr ? 'repérés' : 'checked'}</span>
            </summary>
            <div class="wt-acc-body">
              <blockquote class="quote-callout quote-authority mb-sm">
                <div class="quote-callout-head">
                  ${renderUiIcon('alert', 'quote-icon')}
                  <strong>${isFr ? 'Ce que disent les autorités : les entreprises veulent des listes, mais…' : 'What Authorities Say: Everyone Wants a Checklist, But…'}</strong>
                </div>
                <p>${isFr
                  ? '« Nous entendons cette inquiétude des entreprises qui se sentent dans le flou faute de liste fixe. <strong>Tout le monde veut une checklist. Le problème est que les situations sont si spécifiques qu’il est impossible d’établir une checklist universelle</strong> — c’est à l’opérateur de démontrer comment sa diligence raisonnée répond aux risques spécifiques. »'
                  : '“We have heard this concern from companies that they feel in limbo because they don’t have a fixed checklist. We try to clarify as much as possible, <strong>but everyone wants a checklist. The problem is that situations are so specific that we cannot come up with one universal checklist</strong>—it is up to the operator to demonstrate how their due diligence addresses the specific risks.”'}</p>
                <cite>— ${isFr ? 'Représentant d’une Autorité compétente d’un État membre de l’UE (Entretien 3.3)' : 'EU Member State Competent Authority Representative (Interview 3.3)'}</cite>
              </blockquote>

              <blockquote class="quote-callout mb-sm">
                <div class="quote-callout-head">
                  ${renderUiIcon('quote', 'quote-icon')}
                  <strong>${isFr ? 'Pourquoi un dossier ciblé plutôt qu’un envoi en vrac ?' : 'Why a Clean Summary Pack Beats Sending Everything'}</strong>
                </div>
                <p>${isFr
                  ? '« Les concessions ont toutes les informations, tous les documents et un système SIG. Mais très souvent elles ne savent pas ce qu’il faut fournir : on voit alors quelqu’un envoyer un fichier de <strong>500 mégaoctets et 100 documents</strong>, et les équipes de l’importateur européen sont submergées. »'
                  : '“Concessions have all the information, all the documents, and a GIS system. But very often they don’t know what they need to supply—so someone sends out a file with <strong>500 megabytes and 100 documents</strong>, and the employees at the European importer are overwhelmed.”'}</p>
                <cite>— ${isFr ? 'Fédération européenne du commerce du bois (Entretien 1.2)' : 'European Timber Trade Federation Representative (Interview 1.2)'}</cite>
              </blockquote>

              <div class="info-banner mb-sm">
                <strong>${country[appState.lang].authority}</strong> · ${country[appState.lang].traceability}
                <div class="link-row mt-xs">
                  ${country.links.map((l) => `<a class="doc-link ${l.local ? 'local-pdf' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${isFr ? l.labelFr : l.labelEn} ↗</a>`).join('')}
                </div>
              </div>

              <div class="pillar-list">
                ${LEGAL_PILLAR_LABELS.map((p) => {
                  const practicalTitle = PRACTICAL_DOC_LABELS[p.id][isFr ? 'fr' : 'en'];
                  const pillarName = isFr ? p.fr : p.en;
                  return `
                    <div class="pillar-item">
                      <input type="checkbox" id="pil-${p.id}" data-pillar="${p.id}" ${countryChecked[p.id] ? 'checked' : ''} />
                      <div class="pillar-body">
                        <div class="pillar-title-row">
                          <label for="pil-${p.id}" class="pillar-title-label">${practicalTitle}</label>
                          <span class="eudr-pillar-tip" tabindex="0" data-tip="${p.articleRef}: ${pillarName}">
                            ${renderUiIcon('info', 'tip-icon')} ${p.articleRef}
                          </span>
                        </div>
                        <p>${country[appState.lang].pillars[p.id]}</p>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </details>

          <!-- Accordion C -->
          <details class="card wt-accordion" ${country.riskTier === 'standard' ? 'open' : ''}>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon(country.riskTier === 'standard' ? 'alert' : 'shield', 'inline-icon')} ${country.riskTier === 'standard'
                ? (isFr ? 'C. Évaluation (art. 10) et atténuation des risques (art. 11 — risque standard)' : 'C. Art. 10 Risk Assessment & Art. 11 Mitigation (Standard Risk)')
                : (isFr ? 'C. Diligence simplifiée (pays à risque faible — art. 13)' : 'C. Simplified Due Diligence (Low Risk — Art. 13)')}</span>
              <span class="wt-acc-count">${country.riskTier === 'standard' ? `${mitDone} / ${mitigationActions.length} ${isFr ? 'prêts' : 'ready'}` : 'Art. 13'}</span>
            </summary>
            <div class="wt-acc-body">
              ${country.riskTier === 'standard' ? `
                <p class="muted" style="margin-top:0">${isFr
                  ? `${country.fr.name} est classé en risque standard : l’évaluation des risques au titre de l’art. 10 s’applique toujours ; si un risque non négligeable demeure, cochez les preuves d’atténuation de l’art. 11 réunies avant l’expédition.`
                  : `${country.en.name} is Standard Risk: Art. 10 risk assessment always applies; where non-negligible risk is identified, verify these Art. 11 mitigation evidences before shipment.`}</p>
                <div class="check-grid">
                  ${mitigationActions.map((m) => `
                    <label class="check-item">
                      <input type="checkbox" data-mit="${m.id}" ${mitChecked[m.id] ? 'checked' : ''} />
                      <span>${isFr ? m.fr : m.en}</span>
                    </label>
                  `).join('')}
                </div>
                <div class="info-banner mt-sm">
                  <strong>${isFr ? 'Opérateurs UE non-PME (art. 11, par. 2, et art. 12, par. 3) :' : 'Non-SME EU Operators (Art. 11(2) & Art. 12(3)):'}</strong>
                  ${isFr
                    ? 'Les opérateurs UE non-PME doivent en outre désigner un responsable de la conformité au niveau de la direction, mettre en place une fonction d’audit indépendante (art. 11, par. 2) et publier un rapport annuel sur leur système de diligence raisonnée (art. 12, par. 3).'
                    : 'Non-SME EU operators must additionally appoint a management-level compliance officer, maintain an independent audit function (Art. 11(2)), and publish an annual public report on their due diligence system (Art. 12(3)).'}
                </div>
              ` : `
                <div class="info-banner">
                  ${isFr
                    ? `${country.fr.name} est classé en risque faible (art. 13) : l’évaluation et l’atténuation (art. 10 et 11) ne sont dispensées qu’en l’absence de toute alerte de déforestation, de dégradation, CITES ou de contournement. Selon les Orientations CE v3 (20 juil. 2026), le classement seul ne suffit jamais : géolocalisation et documents légaux ci-dessus restent 100 % obligatoires (et les opérateurs UE non-PME restent soumis au rapport annuel au titre de l’art. 12, par. 3).`
                    : `${country.en.name} is Low Risk (Art. 13): Art. 10/11 mitigation is waived only when no red flags, degradation alerts, or circumvention risks exist. Per EC Guidance v3 (20 July 2026), benchmarking alone is never sufficient—100% geolocation and all legality documents above remain mandatory (and non-SME EU operators remain subject to Art. 12(3) annual public reporting).`}
                </div>
              `}
            </div>
          </details>
        </div>

        <!-- Sticky Right Sidebar -->
        <aside class="wt-sticky-side">
          <section class="card mb-md">
            <h3>${renderUiIcon('mapPin', 'inline-icon')} ${isFr ? 'Parcelles géolocalisées' : 'Geolocated Plots'}</h3>
            ${appState.screenedPlots.length > 0 ? `
              <ul class="plot-list">
                ${appState.screenedPlots.map((p) => `
                  <li>
                    <strong>${p.id}</strong> (${p.country}, ${p.areaHa} ha)
                    <span class="badge badge-${p.riskLevel === 'high' ? 'std' : 'low'}">${p.riskLevel.toUpperCase()}</span>
                  </li>
                `).join('')}
              </ul>
            ` : `<p class="muted">${isFr ? 'Aucune parcelle enregistrée depuis la carte satellite.' : 'No plots saved from the Satellite Map yet.'}</p>`}
            <label class="check-item mt-xs" style="margin-bottom:0.4rem;">
              <input type="checkbox" id="wt-has-geo" ${wt.hasGeoJson ? 'checked' : ''} />
              <span>${isFr ? 'J’ai déjà un fichier GeoJSON WGS84 (≥ 6 décimales) prêt' : 'I already have verified WGS84 GeoJSON (≥ 6 decimals) ready'}</span>
            </label>
            <button class="btn btn-secondary btn-sm mt-xs" id="wt-goto-screener">${isFr ? '+ Vérifier / Ajouter une parcelle' : '+ Screen / Add Plot'}</button>
          </section>

          <section class="card">
            <h3>${renderUiIcon('alert', 'inline-icon')} ${isFr ? `Éléments probables à réunir (${gaps.length})` : `Likely Elements Needed (${gaps.length})`}</h3>
            ${gaps.length === 0 ? `<div class="text-ok">✓ ${isFr ? 'Tous les éléments indicatifs sont couverts.' : 'All illustrative dossier elements covered.'}</div>` : `
              <ul class="gap-list">
                ${gaps.map((g) => `<li><span class="gap-owner">${g.owner}${isFr ? ' :' : ':'}</span> ${g.item}</li>`).join('')}
              </ul>
            `}
          </section>
        </aside>
      </div>
    `;

    el.querySelector('#wt-species')?.addEventListener('change', (e) =>
      updateState({ walkthrough: { ...wt, speciesId: e.target.value, customCites: null } })
    );

    const wtLookup = el.querySelector('#wt-species-lookup');
    if (wtLookup) {
      mountSpeciesLookup(wtLookup, {
        initialValue: wt.customCites?.scientificName || '',
        initialResult: wt.customCites || null,
        onResult: (res) => {
          updateState({
            walkthrough: {
              ...wt,
              speciesId: res.speciesId || 'other_wood',
              customCites: res,
            },
          });
        },
      });
    }
    el.querySelectorAll('[data-pillar]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const nextCountry = { ...(wt.checkedPillars[country.code] || {}), [cb.dataset.pillar]: cb.checked };
        updateState({
          walkthrough: {
            ...wt,
            checkedPillars: { ...wt.checkedPillars, [country.code]: nextCountry },
          },
        });
      });
    });

    el.querySelectorAll('[data-mit]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const nextMit = { ...(wt.mitigationChecked[country.code] || {}), [cb.dataset.mit]: cb.checked };
        updateState({
          walkthrough: {
            ...wt,
            mitigationChecked: { ...wt.mitigationChecked, [country.code]: nextMit },
          },
        });
      });
    });

    el.querySelector('#wt-has-geo')?.addEventListener('change', (e) => {
      updateState({ walkthrough: { ...wt, hasGeoJson: e.target.checked } });
    });

    el.querySelector('#wt-goto-screener').addEventListener('click', () => navigate('screener'));
  };

  render();
  return el;
}
