import { appState, updateState } from '../state.js';
import { COMMODITIES } from '../data/commodities.js';
import { CONGO_TIMBER_SPECIES } from '../data/cites-species.js';
import { CONGO_BASIN_COUNTRIES, COUNTRY_FLAGS } from '../data/countries-legality.js';
import { INTERVIEW_EXCERPTS } from '../data/interview-excerpts.js';
import { renderUiIcon } from '../components/icons.js';
import { mountSpeciesLookup } from '../components/speciesLookup.js';

const QUICK_SPECIES_IDS = ['okoume', 'sapelli', 'doussie', 'padouk', 'khaya', 'kevazingo'];

export function computeTriageVerdict(triage, countryCode, lang = 'en', commodityKey = 'wood') {
  const country = CONGO_BASIN_COUNTRIES.find((c) => c.code === countryCode) || CONGO_BASIN_COUNTRIES[0];
  const species = CONGO_TIMBER_SPECIES.find((s) => s.id === triage.speciesId) || CONGO_TIMBER_SPECIES[0];
  const isFr = lang === 'fr';
  const isWood = commodityKey === 'wood';

  const blockers = [];
  const caveats = [];

  if (triage.deforested === 'yes') {
    blockers.push(
      isFr
        ? 'Déforestation ou conversion forestière détectée après le 31 déc. 2020 : ce lot est INÉLIGIBLE au marché de l’UE (Art. 3(a)).'
        : 'Deforestation or forest conversion after 31 Dec 2020: this timber is INELIGIBLE for the EU market (Art. 3(a)).'
    );
  }
  if (triage.areaType === 'protected_unclear') {
    blockers.push(
      isFr
        ? 'Zone protégée ou sans titre légal valide : violation de la légalité nationale (Art. 3(b) & Art. 2(40)). Exportation bloquée.'
        : 'Protected area or missing legal land title: breaches national legality (Art. 3(b) & Art. 2(40)). Export blocked.'
    );
  }
  if (triage.areaType === 'domestic_only') {
    blockers.push(
      isFr
        ? 'Permis artisanal réservé au marché local : ne peut pas être exporté légalement vers l’UE.'
        : 'Artisanal/domestic-only permit: cannot be legally exported to the EU.'
    );
  }

  if (isWood && (countryCode === 'GA' || countryCode === 'GQ') && triage.productForm === 'logs') {
    blockers.push(
      isFr
        ? `${country.fr.name} interdit l’exportation de grumes brutes (bois transformés uniquement).`
        : `${country.en.name} prohibits raw log exports (processed timber only).`
    );
  }

  const customCites = triage.customCites;
  if (isWood && customCites) {
    if (customCites.appendix === 'I') {
      blockers.push(customCites[lang]);
    } else if (customCites.appendix === 'II' || customCites.appendix === 'III') {
      caveats.push(customCites[lang]);
    }
  } else if (isWood && species.citesAppendix === 'II') {
    caveats.push(
      isFr
        ? `CITES Annexe II (${species.annotation}) : Vous devez obtenir un Permis d’Exportation CITES du pays d’origine ET un Permis d’Importation CITES de l’UE avant le dédouanement.`
        : `CITES Appendix II (${species.annotation}): You MUST hold BOTH an Origin CITES Export Permit AND an EU CITES Import Permit before EU customs clearance.`
    );
  } else if (isWood && species.citesAppendix === 'Check') {
    caveats.push(
      isFr
        ? 'Essence non précisée : indiquez le nom scientifique exact de chaque espèce (Art. 9(1)(a)) et vérifiez les Annexes CITES.'
        : 'Unspecified species: list the exact scientific name of every species (Art. 9(1)(a)) and verify CITES Appendices.'
    );
  }

  if (triage.deforested === 'unsure') {
    caveats.push(
      isFr
        ? 'Couvert forestier non vérifié : utilisez la Carte Satellite pour vérifier l’image fin-2020 vs actuelle avant de charger.'
        : 'Forest cover unverified: use the Satellite Map to check End-2020 vs. Latest imagery before loading.'
    );
  }

  if (triage.hasGeo === 'no') {
    caveats.push(
      isFr
        ? 'Coordonnées GPS / GeoJSON manquantes : obligatoires pour la Déclaration de Diligence Raisonnée (point GPS si < 4 ha, polygone si ≥ 4 ha).'
        : 'Missing GPS / GeoJSON coordinates: mandatory for the EU Due Diligence Statement (GPS Point if < 4 ha, Polygon if ≥ 4 ha).'
    );
  }

  if (country.riskTier === 'standard') {
    caveats.push(
      isFr
        ? `${country.fr.name} est classé Risque Standard : l’importateur UE doit documenter une évaluation et atténuation des risques (Art. 10 & 11).`
        : `${country.en.name} is Standard Risk: the EU importer must document full Art. 10 & 11 risk assessment and mitigation.`
    );
  } else {
    caveats.push(
      isFr
        ? `${country.fr.name} est classé Risque Faible (Art. 13) : la géolocalisation et les 8 piliers de légalité restent 100 % obligatoires.`
        : `${country.en.name} is Low Risk (Art. 13): 100% geolocation and all 8 national legality pillars are still mandatory.`
    );
  }

  let status = 'yes';
  if (blockers.length > 0) status = 'no';
  else if (triage.deforested === 'unsure' || triage.hasGeo === 'no' || (isWood && species.citesAppendix === 'Check')) {
    status = 'conditional';
  }

  return { status, blockers, caveats, country, species };
}

export function renderTriageView(navigate) {
  const isFr = appState.lang === 'fr';
  const tr = appState.triage;
  const commodityKey = appState.commodity || 'wood';
  const isWood = commodityKey === 'wood';
  const activeCommodity = COMMODITIES.find((c) => c.key === commodityKey) || COMMODITIES[0];
  const verdict = computeTriageVerdict(tr, appState.country, appState.lang, commodityKey);
  const relevantExcerpts = INTERVIEW_EXCERPTS.filter((e) => e.uses.includes('triage')).slice(0, 2);
  const quickSpecies = QUICK_SPECIES_IDS.map((id) => CONGO_TIMBER_SPECIES.find((s) => s.id === id)).filter(Boolean);

  const statusLabels = {
    yes: isFr ? 'OUI — Éligible (sous réserve des documents)' : 'YES — Eligible (with Required Documents)',
    conditional: isFr ? 'CONDITIONNEL — Vérification requise avant expédition' : 'CONDITIONAL — Action Needed Before Shipping',
    no: isFr ? 'NON — Bloqué pour l’exportation vers l’UE' : 'NO — Blocked from EU Export',
  };

  const areaOptions = [
    { id: 'concession', en: 'Licensed Concession (UFA / CFAD / CCF)', fr: 'Concession aménagée (UFA / CFAD / CCF)' },
    { id: 'community', en: 'Community / Smallholder (< 4 ha)', fr: 'Forêt communautaire / < 4 ha' },
    { id: 'domestic_only', en: 'Domestic-Only Artisanal Permit', fr: 'Permis artisanal marché local' },
    { id: 'protected_unclear', en: 'Protected Area / No Legal Title', fr: 'Zone protégée / Sans titre légal' },
  ];

  const html = `
    <div class="ed-page-head">
      <div>
        <span class="ed-eyebrow">${isFr ? 'Test rapide • Moins d’1 minute' : 'Quick Check • Under 1 Minute'}</span>
        <div class="title-with-icon">
          ${renderUiIcon('checkFast', 'header-svg')}
          <h1>${isFr ? 'Puis-je exporter cet envoi vers l’Union européenne ?' : 'Can I Export This Shipment to the EU?'}</h1>
        </div>
        <p>${isFr
          ? 'Cliquez sur vos réponses ci-dessous pour obtenir un avis immédiat et les précautions juridiques.'
          : 'Tap your answers below for an instant Yes / Conditional / No verdict with required legal caveats.'}</p>
      </div>
    </div>

    <div class="ed-triage-layout">
      <div class="card form-card">
        <div class="field-group">
          <label>${isFr ? 'Pays d’origine' : 'Country of Harvest'}</label>
          <div class="seg-grid-3">
            ${CONGO_BASIN_COUNTRIES.map((c) => `
              <button type="button" class="seg-btn ${appState.country === c.code ? 'active' : ''}" data-triage-country="${c.code}">
                <span>${COUNTRY_FLAGS[c.code] || ''} ${c[appState.lang].name}</span>
              </button>
            `).join('')}
          </div>
        </div>

        ${isWood ? `
          <div class="field-group">
            <label>${isFr ? 'Essence principale (recherche CITES ou choix rapide)' : 'Timber Species (Live CITES Search or Quick Pick)'}</label>
            <div id="triage-species-lookup" class="mb-xs"></div>
            <div class="seg-wrap">
              ${quickSpecies.map((s) => `
                <button type="button" class="seg-btn ${!tr.customCites && tr.speciesId === s.id ? 'active' : ''}" data-quick-species="${s.id}">
                  <span>${s.tradeName.split('/')[0].trim()}</span>
                  ${s.citesAppendix === 'II' ? '<small class="cites-mini">CITES II</small>' : ''}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="field-group">
            <label>${isFr ? 'Forme du produit exporté' : 'Export Product Form'}</label>
            <div class="seg-grid-2">
              <button type="button" class="seg-btn ${tr.productForm !== 'logs' ? 'active' : ''}" data-triage-form="sawnwood">
                ${isFr ? 'Bois transformés (sciages, placages, meubles)' : 'Processed wood (sawnwood, veneer, furniture)'}
              </button>
              <button type="button" class="seg-btn ${tr.productForm === 'logs' ? 'active' : ''}" data-triage-form="logs">
                ${isFr ? 'Grumes brutes (non transformées)' : 'Raw logs (unprocessed roundwood)'}
              </button>
            </div>
          </div>
        ` : `
          <div class="info-banner mb-sm">
            <strong>${activeCommodity[appState.lang].name} (${activeCommodity.hsSummary}):</strong>
            ${isFr
              ? 'Les contrôles CITES s’appliquent uniquement au bois. Vérifiez ci-dessous la légalité et la date butoir 2020.'
              : 'CITES timber checks apply to Wood only. Verify land legality and the 2020 deforestation cutoff below.'}
          </div>
        `}

        <div class="field-group">
          <label>${isFr ? 'Statut de la parcelle / titre légal' : 'Forest Area & Legal Permit Type'}</label>
          <div class="seg-grid-2">
            ${areaOptions.map((a) => `
              <button type="button" class="seg-btn ${tr.areaType === a.id ? 'active' : ''}" data-triage-area="${a.id}">
                ${isFr ? a.fr : a.en}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="field-group">
          <label>${isFr ? 'La zone a-t-elle été déboisée après le 31 déc. 2020 ?' : 'Was the area deforested after 31 Dec 2020?'}</label>
          <div class="seg-grid-3">
            <button type="button" class="seg-btn ${tr.deforested === 'no' ? 'active' : ''}" data-triage-def="no">${isFr ? 'Non (intacte / coupe légale)' : 'No (intact / legal harvest)'}</button>
            <button type="button" class="seg-btn ${tr.deforested === 'unsure' ? 'active' : ''}" data-triage-def="unsure">${isFr ? 'Incertain (à vérifier)' : 'Not sure (check map)'}</button>
            <button type="button" class="seg-btn ${tr.deforested === 'yes' ? 'active' : ''}" data-triage-def="yes">${isFr ? 'Oui (défrichée >2020)' : 'Yes (cleared >2020)'}</button>
          </div>
        </div>

        <div class="field-group">
          <label>${isFr ? 'Avez-vous les coordonnées GPS / GeoJSON ?' : 'Do you have GPS / GeoJSON plot coordinates?'}</label>
          <div class="seg-grid-2">
            <button type="button" class="seg-btn ${tr.hasGeo === 'yes' ? 'active' : ''}" data-triage-geo="yes">${isFr ? 'Oui (6 décimales prêtes)' : 'Yes (6 decimals ready)'}</button>
            <button type="button" class="seg-btn ${tr.hasGeo === 'no' ? 'active' : ''}" data-triage-geo="no">${isFr ? 'Pas encore' : 'Not yet'}</button>
          </div>
        </div>
      </div>

      <div class="ed-sticky-col">
        <div class="verdict-card verdict-${verdict.status}">
          <div class="verdict-label">${statusLabels[verdict.status]}</div>
          ${verdict.blockers.length > 0 ? `
            <div class="verdict-section">
              <strong>${isFr ? 'Blocages critiques :' : 'Critical Blockers:'}</strong>
              <ul>${verdict.blockers.map((b) => `<li>${b}</li>`).join('')}</ul>
            </div>
          ` : ''}
          <div class="verdict-section">
            <strong>${isFr ? 'Précautions & obligations clés :' : 'Key Caveats & Next Requirements:'}</strong>
            <ul>${verdict.caveats.map((c) => `<li>${c}</li>`).join('')}</ul>
          </div>
          <div class="verdict-actions">
            <button class="btn btn-primary" data-goto="screener">${isFr ? 'Vérifier sur carte satellite →' : 'Check on Satellite Map →'}</button>
            <button class="btn btn-secondary" data-goto="walkthrough">${isFr ? 'Exigences du dossier DDR →' : 'DDS Dossier Requirements →'}</button>
          </div>
        </div>

        <details class="drawer-card">
          <summary>${renderUiIcon('quote', 'inline-icon')} ${isFr ? 'Réalité terrain (Entretiens filière)' : 'Field Reality (Industry Interviews)'}</summary>
          ${relevantExcerpts.map((ex) => `
            <div class="excerpt-mini">
              <p>${ex[appState.lang].quote}</p>
              <small><strong>${ex[appState.lang === 'fr' ? 'cohortFr' : 'cohortEn']}:</strong> ${ex[appState.lang].takeaway}</small>
            </div>
          `).join('')}
        </details>
      </div>
    </div>
  `;

  const el = document.createElement('div');
  el.className = 'view-triage';
  el.innerHTML = html;

  el.querySelectorAll('[data-triage-country]').forEach((b) =>
    b.addEventListener('click', () => updateState({ country: b.dataset.triageCountry }))
  );
  el.querySelectorAll('[data-quick-species]').forEach((b) =>
    b.addEventListener('click', () =>
      updateState({ triage: { ...appState.triage, speciesId: b.dataset.quickSpecies, customCites: null } })
    )
  );
  el.querySelectorAll('[data-triage-form]').forEach((b) =>
    b.addEventListener('click', () =>
      updateState({ triage: { ...appState.triage, productForm: b.dataset.triageForm } })
    )
  );
  el.querySelectorAll('[data-triage-area]').forEach((b) =>
    b.addEventListener('click', () =>
      updateState({ triage: { ...appState.triage, areaType: b.dataset.triageArea } })
    )
  );
  el.querySelectorAll('[data-triage-def]').forEach((b) =>
    b.addEventListener('click', () =>
      updateState({ triage: { ...appState.triage, deforested: b.dataset.triageDef } })
    )
  );
  el.querySelectorAll('[data-triage-geo]').forEach((b) =>
    b.addEventListener('click', () =>
      updateState({ triage: { ...appState.triage, hasGeo: b.dataset.triageGeo } })
    )
  );

  const lookupMount = el.querySelector('#triage-species-lookup');
  if (lookupMount) {
    mountSpeciesLookup(lookupMount, {
      initialValue: tr.customCites?.scientificName || '',
      initialResult: tr.customCites || null,
      onResult: (res) => {
        updateState({
          triage: {
            ...appState.triage,
            speciesId: res.speciesId || 'other_wood',
            customCites: res,
          },
        });
      },
    });
  }

  el.querySelectorAll('[data-goto]').forEach((b) => {
    b.addEventListener('click', () => navigate(b.dataset.goto));
  });

  return el;
}
