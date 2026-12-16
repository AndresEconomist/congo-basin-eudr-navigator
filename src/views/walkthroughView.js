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

const CERTIFICATIONS = [
  { id: 'fsc_eudr', en: 'FSC + EUDR Regulatory Module', fr: 'FSC + Module réglementaire EUDR' },
  { id: 'pefc_eudr', en: 'PEFC EUDR DDS Module', fr: 'Module DDR EUDR PEFC' },
  { id: 'olb', en: 'OLB (Origine et Légalité des Bois)', fr: 'OLB (Origine et Légalité des Bois)' },
  { id: 'legalsource', en: 'Preferred by Nature LegalSource', fr: 'Preferred by Nature LegalSource' },
];

const MITIGATION_ACTIONS = [
  { id: 'sat_check', en: 'Pre-shipment satellite deforestation screening (0 ha post-2020 loss)', fr: 'Pré-analyse satellite avant expédition (0 ha perte post-2020)' },
  { id: 'fpic_audit', en: 'Independent FPIC / community consultation minutes verified', fr: 'PV de consultation CLIP (FPIC) vérifiés indépendamment' },
  { id: 'tax_cnps', en: 'Quarterly tax clearance & CNPS/INSESO social security verified', fr: 'Quitus fiscal et sécurité sociale CNPS/INSESO vérifiés' },
  { id: 'coc_recon', en: 'Mill input/output volume & batch segregation reconciled', fr: 'Réconciliation des volumes entrée/sortie et lots en scierie' },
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
        owner: isFr ? 'Exportateur & Importateur UE' : 'Exporter & EU Importer',
        item: isFr
          ? `Permis Export CITES + Permis Import UE obligatoires pour ${wt.customCites.scientificName}`
          : `Mandatory Origin CITES Export Permit + EU Import Permit for ${wt.customCites.scientificName}`,
      });
    }
  } else if (isWood && species.citesAppendix === 'II') {
    gaps.push({
      owner: isFr ? 'Exportateur & Importateur UE' : 'Exporter & EU Importer',
      item: isFr
        ? `Permis Export CITES + Permis Import UE obligatoires pour ${species.tradeName} (${species.scientificName})`
        : `Mandatory Origin CITES Export Permit + EU Import Permit for ${species.tradeName} (${species.scientificName})`,
    });
  }
  if (isWood && (country.code === 'GA' || country.code === 'GQ') && wt.productForm === 'logs') {
    gaps.push({
      owner: isFr ? 'Exportateur' : 'Exporter',
      item: isFr
        ? `Interdiction nationale d’export de grumes brutes (${country.fr.name})`
        : `National raw log export ban (${country.en.name})`,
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

  if (country.riskTier === 'standard') {
    const mit = wt.mitigationChecked[country.code] || {};
    MITIGATION_ACTIONS.forEach((m) => {
      if (!mit[m.id]) {
        gaps.push({
          owner: isFr ? 'Importateur UE (Art. 10/11)' : 'EU Importer (Art. 10/11)',
          item: isFr ? m.fr : m.en,
        });
      }
    });
  }

  const totalChecks =
    1 +
    LEGAL_PILLAR_LABELS.length +
    (country.riskTier === 'standard' ? MITIGATION_ACTIONS.length : 0);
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
    const mitDone = MITIGATION_ACTIONS.filter((m) => mitChecked[m.id]).length;

    el.innerHTML = `
      <div class="ed-page-head wt-head-flex">
        <div>
          <span class="ed-eyebrow">${COUNTRY_FLAGS[country.code] || ''} ${country[appState.lang].name} · ${activeRole[appState.lang]}</span>
          <div class="title-with-icon">
            ${renderUiIcon('clipboard', 'header-svg')}
            <h1>${isFr ? 'Exigences du dossier DDR (DDS Dossier)' : 'DDS Dossier Requirements'}</h1>
          </div>
          <p>${isFr
            ? 'Cet outil ne génère pas de déclaration officielle TRACES-NT : il présente les éléments probables qu’un dossier de Diligence Raisonnée doit réunir pour votre pays et votre rôle.'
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
        <div class="ed-step-label">${renderUiIcon('book', 'inline-icon')} ${isFr ? 'Ce que l’EUDR exige en général → Pièces correspondantes' : 'What EUDR Requires in General → Matching Paperwork'}</div>
        <div class="wt-intro-grid mt-xs">
          <div class="mini-box">
            <strong>${isFr ? '1. Zéro déforestation (Art. 3(a))' : '1. Zero Deforestation (Art. 3(a))'}</strong>
            <p>${isFr ? 'Preuves typiques : synthèse d’analyse satellite fin-2020 vs actuel, et registres de ségrégation des lots en usine.' : 'Likely paperwork: 2020 vs. Latest satellite screening summary and mill batch segregation records.'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? '2. Légalité nationale (Art. 3(b) & 2(40))' : '2. National Legality (Art. 3(b) & 2(40))'}</strong>
            <p>${isFr ? 'Preuves typiques : titres forestiers, permis annuels (AAC), EIES, quitus fiscaux/sociaux, CLIP (FPIC) et lettres de voiture.' : 'Likely paperwork: forest titles, cutting permits (AAC), ESIA, tax/social receipts, FPIC minutes, and waybills.'}</p>
          </div>
          <div class="mini-box">
            <strong>${isFr ? '3. Géolocalisation & Produit (Art. 9)' : '3. Geolocation & Product Info (Art. 9)'}</strong>
            <p>${isFr ? 'Preuves typiques : GeoJSON WGS84 à 6 décimales (point < 4 ha, polygone ≥ 4 ha), noms scientifiques et permis CITES si listés.' : 'Likely paperwork: 6-decimal WGS84 GeoJSON (point < 4 ha, polygon ≥ 4 ha), scientific names, and CITES permits if listed.'}</p>
          </div>
        </div>
      </section>

      <div class="wt-layout">
        <div class="wt-main-col">
          <!-- Accordion A -->
          <details class="card wt-accordion mb-md" open>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon('fileText', 'inline-icon')} ${isWood
                ? (isFr ? 'A. Produit, Essence & Vérification CITES' : 'A. Product, Species & CITES Check')
                : (isFr ? `A. Produit (${activeCommodity.fr.name})` : `A. Commodity Scope (${activeCommodity.en.name})`)}</span>
              <span class="wt-acc-count">${isWood ? (wt.customCites?.scientificName || species.tradeName.split('/')[0].trim()) : activeCommodity[appState.lang].name}</span>
            </summary>
            <div class="wt-acc-body">
              ${isWood ? `
                <div class="field-group mb-sm">
                  <label>${isFr ? 'Rechercher n’importe quelle essence (vérification CITES en direct)' : 'Search Any Timber Species (Live CITES Check)'}</label>
                  <div id="wt-species-lookup"></div>
                </div>
                <div class="two-col-compact">
                  <div class="field-group">
                    <label>${isFr ? 'Essence (Nom scientifique requis)' : 'Species (Scientific Name Mandatory)'}</label>
                    <select id="wt-species">
                      ${CONGO_TIMBER_SPECIES.map((s) => `<option value="${s.id}" ${wt.speciesId === s.id ? 'selected' : ''}>${s.tradeName} (${s.scientificName})</option>`).join('')}
                    </select>
                  </div>
                  <div class="field-group">
                    <label>${isFr ? 'Produit / Code SH' : 'Product / HS Code'}</label>
                    <select id="wt-form">
                      <option value="sawnwood" ${wt.productForm === 'sawnwood' ? 'selected' : ''}>${isFr ? 'Bois sciés (SH 4407)' : 'Sawnwood (HS 4407)'}</option>
                      <option value="veneer" ${wt.productForm === 'veneer' ? 'selected' : ''}>${isFr ? 'Placages (SH 4408)' : 'Veneer sheets (HS 4408)'}</option>
                      <option value="plywood" ${wt.productForm === 'plywood' ? 'selected' : ''}>${isFr ? 'Contreplaqué (SH 4412)' : 'Plywood (HS 4412)'}</option>
                      <option value="logs" ${wt.productForm === 'logs' ? 'selected' : ''}>${isFr ? 'Grumes brutes (SH 4403)' : 'Raw logs (HS 4403)'}</option>
                      <option value="furniture" ${wt.productForm === 'furniture' ? 'selected' : ''}>${isFr ? 'Meubles en bois (SH 9401/9403)' : 'Wooden furniture (HS 9401/9403)'}</option>
                    </select>
                  </div>
                </div>
              ` : `
                <div class="info-banner mb-sm">
                  <strong>${activeCommodity[appState.lang].name} (${activeCommodity.hsSummary}):</strong> ${activeCommodity[appState.lang].examples}.
                  <div class="muted mt-xs">${isFr ? 'Les contrôles CITES bois ne s’appliquent pas à cette matière première.' : 'CITES timber species checks are not applicable to this commodity.'}</div>
                </div>
              `}
              <div class="field-group mt-xs">
                <label>${isFr ? 'Nom du fournisseur / exportateur' : 'Supplier / Exporter Name'}</label>
                <input type="text" id="wt-supplier" value="${wt.supplierName || ''}" placeholder="${isFr ? 'Ex. Coopérative / Entreprise' : 'e.g. Producer / Exporter Name'}" />
              </div>
              ${isWood ? `
                <div class="species-alert ${wt.customCites ? (wt.customCites.status === 'prohibited' ? 'alert-danger' : wt.customCites.status === 'permit_required' ? 'alert-warn' : 'alert-ok') : (species.citesAppendix === 'II' ? 'alert-warn' : 'alert-ok')} mt-sm">
                  ${wt.customCites
                    ? `<strong>${wt.customCites.scientificName}:</strong> ${wt.customCites[appState.lang]}`
                    : `<strong>${species[appState.lang].statusLabel}:</strong> ${species[appState.lang].guidance}`}
                </div>
              ` : ''}
            </div>
          </details>

          <!-- Accordion B -->
          <details class="card wt-accordion mb-md">
            <summary class="wt-acc-summary">
              <span>${renderUiIcon('shield', 'inline-icon')} ${isFr ? 'B. Certifications existantes (Accélérateur)' : 'B. Existing Certifications (Accelerator)'}</span>
              <span class="wt-acc-count">${wt.certifications.length} ${isFr ? 'sélectionnée(s)' : 'selected'}</span>
            </summary>
            <div class="wt-acc-body">
              <p class="muted" style="margin-top:0">${isFr
                ? 'Les certifications facilitent l’évaluation des risques, mais ne remplacent jamais le GeoJSON ni la DDR TRACES-NT.'
                : 'Certifications support Art. 10 risk assessment, but never replace GeoJSON coordinates or TRACES-NT submission.'}</p>
              <div class="check-grid">
                ${CERTIFICATIONS.map((c) => `
                  <label class="check-item">
                    <input type="checkbox" data-cert="${c.id}" ${wt.certifications.includes(c.id) ? 'checked' : ''} />
                    <span>${isFr ? c.fr : c.en}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </details>

          <!-- Accordion C (Practical Documents + Authority & 500 MB Quotes) -->
          <details class="card wt-accordion mb-md" open>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon('clipboard', 'inline-icon')} ${isFr ? `C. Documents probables selon le pays — ${country.fr.name}` : `C. Likely Country-Specific Documents — ${country.en.name}`}</span>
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

          <!-- Accordion D -->
          <details class="card wt-accordion" ${country.riskTier === 'standard' ? 'open' : ''}>
            <summary class="wt-acc-summary">
              <span>${renderUiIcon(country.riskTier === 'standard' ? 'alert' : 'shield', 'inline-icon')} ${country.riskTier === 'standard'
                ? (isFr ? 'D. Plan d’atténuation des risques (Risque Standard — Art. 10 & 11)' : 'D. Risk Mitigation Plan (Standard Risk — Art. 10 & 11)')
                : (isFr ? 'D. Diligence simplifiée (Pays Risque Faible — Art. 13)' : 'D. Simplified Due Diligence (Low Risk — Art. 13)')}</span>
              <span class="wt-acc-count">${country.riskTier === 'standard' ? `${mitDone} / ${MITIGATION_ACTIONS.length} ${isFr ? 'prêts' : 'ready'}` : 'Art. 13'}</span>
            </summary>
            <div class="wt-acc-body">
              ${country.riskTier === 'standard' ? `
                <p class="muted" style="margin-top:0">${isFr
                  ? `${country.fr.name} est classé Risque Standard : cochez les preuves d’atténuation réunies avant l’expédition.`
                  : `${country.en.name} is Standard Risk: verify these Art. 10/11 mitigation evidences before shipment.`}</p>
                <div class="check-grid">
                  ${MITIGATION_ACTIONS.map((m) => `
                    <label class="check-item">
                      <input type="checkbox" data-mit="${m.id}" ${mitChecked[m.id] ? 'checked' : ''} />
                      <span>${isFr ? m.fr : m.en}</span>
                    </label>
                  `).join('')}
                </div>
              ` : `
                <div class="info-banner">
                  ${isFr
                    ? `${country.fr.name} est classé Risque Faible (Art. 13) : l’atténuation Art. 10/11 est dispensée uniquement s’il n’y a aucune alerte de déforestation, CITES ou contournement. Géolocalisation et documents ci-dessus restent 100 % obligatoires.`
                    : `${country.en.name} is Low Risk (Art. 13): Art. 10/11 mitigation is waived only when no red flags or circumvention risks exist. 100% geolocation and the documents above remain mandatory.`}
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
            <button class="btn btn-secondary btn-sm mt-xs" id="wt-goto-screener">${isFr ? '+ Vérifier / Ajouter une parcelle' : '+ Screen / Add Plot'}</button>
          </section>

          <section class="card mb-md">
            <h3>${renderUiIcon('alert', 'inline-icon')} ${isFr ? `Éléments probables à réunir (${gaps.length})` : `Likely Elements Needed (${gaps.length})`}</h3>
            ${gaps.length === 0 ? `<div class="text-ok">✓ ${isFr ? 'Tous les éléments indicatifs sont couverts.' : 'All illustrative dossier elements covered.'}</div>` : `
              <ul class="gap-list">
                ${gaps.map((g) => `<li><span class="gap-owner">${g.owner}:</span> ${g.item}</li>`).join('')}
              </ul>
            `}
          </section>

          <section class="card">
            <h3>${isFr ? 'Exporter la synthèse indicative' : 'Export Illustrative Summary'}</h3>
            <p class="muted">${isFr
              ? 'Téléchargez cette synthèse JSON pour en discuter avec votre acheteur UE ou imprimez la fiche récapitulative PDF.'
              : 'Download this illustrative JSON summary to review with your EU buyer or print the reference sheet as a PDF.'}</p>
            <div class="btn-col mt-sm">
              <button class="btn btn-primary" id="wt-export-json">${isFr ? 'Télécharger la synthèse JSON' : 'Download Illustrative JSON'}</button>
              <button class="btn btn-secondary" id="wt-print-dossier">${isFr ? 'Imprimer / Enregistrer PDF' : 'Print / Save Summary PDF'}</button>
            </div>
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
    el.querySelector('#wt-form')?.addEventListener('change', (e) =>
      updateState({ walkthrough: { ...wt, productForm: e.target.value } })
    );
    el.querySelector('#wt-supplier').addEventListener('input', (e) =>
      updateState({ walkthrough: { ...wt, supplierName: e.target.value } })
    );

    el.querySelectorAll('[data-cert]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const next = cb.checked
          ? [...new Set([...wt.certifications, cb.dataset.cert])]
          : wt.certifications.filter((x) => x !== cb.dataset.cert);
        updateState({ walkthrough: { ...wt, certifications: next } });
      });
    });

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

    el.querySelector('#wt-goto-screener').addEventListener('click', () => navigate('screener'));
    el.querySelector('#wt-print-dossier').addEventListener('click', () => window.print());
    el.querySelector('#wt-export-json').addEventListener('click', () => {
      const payload = {
        generatedAt: new Date().toISOString(),
        role: appState.role,
        country: country.code,
        riskTier: country.riskTier,
        supplierName: wt.supplierName,
        species: { tradeName: species.tradeName, scientificName: species.scientificName, citesAppendix: species.citesAppendix },
        productForm: wt.productForm,
        certifications: wt.certifications,
        legalityPillarsChecked: countryChecked,
        mitigationChecked: country.riskTier === 'standard' ? mitChecked : 'art13_simplified',
        screenedPlots: appState.screenedPlots,
        openGaps: gaps,
        readinessPct,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `eudr-pack-${country.code.toLowerCase()}-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  };

  render();
  return el;
}
