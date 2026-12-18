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
        ? isWood
          ? 'Déforestation ou dégradation forestière après le 31 déc. 2020 : ce bois est INÉLIGIBLE au marché de l’UE (art. 3, point a), et art. 2, point 13) b)).'
          : 'Déforestation ou conversion forestière après le 31 déc. 2020 : ce lot est INÉLIGIBLE au marché de l’UE (art. 3, point a)).'
        : isWood
        ? 'Deforestation or harvesting-induced forest degradation after 31 Dec 2020: this timber is INELIGIBLE for the EU market (Art. 3(a) & Art. 2(13)(b)).'
        : 'Deforestation or forest conversion after 31 Dec 2020: this shipment is INELIGIBLE for the EU market (Art. 3(a)).'
    );
  }
  if (triage.areaType === 'protected_unclear') {
    blockers.push(
      isFr
        ? 'Zone protégée ou absence de titre légal valide : violation de la légalité nationale (art. 3, point b), et art. 2, point 40)). Exportation bloquée.'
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
  } else if (isWood && triage.productForm === 'logs') {
    caveats.push(
      isFr
        ? `Restrictions nationales sur les grumes (${country.fr.name}) : ${country.fr.exportRule}`
        : `National raw log export rules (${country.en.name}): ${country.en.exportRule}`
    );
  }

  const isFinishedFurniture = isWood && triage.productForm === 'furniture';
  const customCites = triage.customCites;
  const activeAppendix = customCites ? customCites.appendix : species.citesAppendix;
  const activeAnnotation = customCites ? customCites.annotation : species.annotation;
  const isAnnot17Only = Boolean(activeAnnotation && String(activeAnnotation).includes('#17'));
  let citesNeedsPermits = false;
  let citesUnverified = false;

  if (isWood && activeAppendix === 'I') {
    blockers.push(
      customCites
        ? customCites[lang]
        : isFr
        ? `BLOQUÉ (Annexe I CITES) : commerce international à des fins commerciales interdit.`
        : `BLOCKED (CITES Appendix I): Commercial international trade is generally prohibited.`
    );
  } else if (isWood && (activeAppendix === 'II' || activeAppendix === 'III')) {
    if (isFinishedFurniture && isAnnot17Only) {
      caveats.push(
        isFr
          ? `Annexe II CITES (#17) — Meubles finis en bois : l’annotation #17 couvre uniquement les grumes, sciages, placages, contreplaqués et bois profilés (SH 44.09) ; les meubles finis en bois sont exclus des permis CITES #17, mais restent 100 % soumis au RDUE et à l’indication du nom scientifique (art. 9, par. 1, point a)).`
          : `CITES Appendix II (#17) — Finished Wooden Furniture: Annotation #17 covers logs, sawnwood, veneer, plywood & HS 44.09 transformed wood only; finished wooden furniture is excluded from CITES #17 permits (though still 100% subject to EUDR & Art. 9(1)(a) scientific name).`
      );
    } else {
      citesNeedsPermits = true;
      caveats.push(
        customCites
          ? customCites[lang]
          : isFr
          ? `Annexe II CITES (${species.annotation}) : vous devez obtenir un permis d’exportation CITES du pays d’origine ET un permis d’importation CITES de l’UE avant le dédouanement.`
          : `CITES Appendix II (${species.annotation}): You MUST hold BOTH an Origin CITES Export Permit AND an EU CITES Import Permit before EU customs clearance.`
      );
    }
  } else if (isWood && (activeAppendix === 'Unverified' || activeAppendix === 'Check')) {
    citesUnverified = true;
    caveats.push(
      customCites
        ? customCites[lang]
        : isFr
        ? 'Essence non vérifiée : confirmez le nom botanique latin exact (art. 9, par. 1, point a)) et vérifiez les Annexes CITES sur Species+ (speciesplus.net).'
        : 'Unverified species: confirm the exact Latin botanical name (Art. 9(1)(a)) and verify CITES Appendices on Species+ (speciesplus.net).'
    );
  }

  if (triage.areaType === 'community') {
    caveats.push(
      isFr
        ? 'Forêt communautaire : attention à la superficie — les forêts communautaires du Bassin du Congo (ex. jusqu’à 5 000 ha au Cameroun ou 50 000 ha en RDC) dépassent presque toujours 4 ha et exigent un polygone fermé (art. 2, point 28)), et non un simple point.'
        : 'Community Forest: check plot size carefully—Congo Basin community forests (e.g., up to 5,000 ha in Cameroon or 50,000 ha in DRC) almost always exceed 4 ha and require a closed Polygon (Art. 2(28)), not a single GPS Point.'
    );
  }

  if (triage.deforested === 'unsure') {
    caveats.push(
      isFr
        ? 'Couvert forestier non vérifié : utilisez la carte satellite pour comparer l’imagerie fin 2020 / situation actuelle avant l’empotage.'
        : 'Forest cover unverified: use the Satellite Map to check End-2020 vs. Latest imagery before loading.'
    );
  }

  if (triage.hasGeo === 'no') {
    caveats.push(
      isFr
        ? 'Coordonnées GPS / GeoJSON manquantes : obligatoires pour la déclaration de diligence raisonnée (point GPS si ≤ 4 ha, polygone fermé si > 4 ha — art. 2, point 28)).'
        : 'Missing GPS / GeoJSON coordinates: mandatory for the EU Due Diligence Statement (GPS Point if ≤ 4 ha, closed Polygon if > 4 ha — Art. 2(28)).'
    );
  }

  if (country.riskTier === 'standard') {
    caveats.push(
      isFr
        ? `${country.fr.name} est classé en risque standard (≥ 3 % des opérateurs UE contrôlés par an) : l’importateur UE doit toujours réaliser une évaluation des risques (art. 10) et, si un risque non négligeable demeure, appliquer une atténuation (art. 11).`
        : `${country.en.name} is Standard Risk (≥ 3% of EU operators inspected/yr): the EU importer must conduct an Art. 10 risk assessment and apply Art. 11 mitigation if non-negligible risk remains.`
    );
  } else {
    caveats.push(
      isFr
        ? `${country.fr.name} est classé en risque faible (art. 13, ≥ 1 % des opérateurs UE contrôlés par an) : selon les Orientations CE v3 (20 juil. 2026), le classement seul ne suffit pas — géolocalisation et 8 piliers de légalité (art. 2, point 40)) restent 100 % obligatoires.`
        : `${country.en.name} is Low Risk (Art. 13, ≥ 1% of EU operators inspected/yr): per EC Guidance v3 (20 July 2026), benchmarking alone is never sufficient—100% geolocation and all 8 national legality pillars (Art. 2(40)) remain mandatory.`
    );
  }

  if (isWood) {
    caveats.push(
      isFr
        ? 'Certification ≠ voie verte : FSC, PEFC ou OLB facilitent la gestion des risques mais ne dispensent ni de la géolocalisation, ni des preuves de légalité, ni de la DDR.'
        : 'Certification ≠ “Green Lane”: FSC, PEFC, or OLB assist risk assessment, but never exempt a shipment from plot geolocation, legality proof, or DDS filing.'
    );
  }

  let status = 'yes';
  if (blockers.length > 0) status = 'no';
  else if (
    triage.deforested === 'unsure' ||
    triage.hasGeo === 'no' ||
    citesNeedsPermits ||
    citesUnverified
  ) {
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
    { id: 'community', en: 'Community Forest (check > 4 ha polygon)', fr: 'Forêt communautaire (vérifier polygone > 4 ha)' },
    { id: 'smallholder', en: 'Smallholder / Farm Plot (≤ 4 ha)', fr: 'Petit producteur / Parcelle (≤ 4 ha)' },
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
            <label>${isFr ? 'Essence (vérification CITES et nom scientifique)' : 'Timber Species (CITES & Scientific Name Check)'}</label>
            <div id="triage-species-lookup" class="mb-xs"></div>
            <small class="muted">${isFr
              ? 'Rappel (art. 9, par. 1, point a)) : même si l’essence n’est pas inscrite aux Annexes CITES, le nom scientifique complet (latin) doit figurer dans la DDR.'
              : 'Reminder (Art. 9(1)(a)): even when not CITES-listed, the full scientific (Latin) name must be included on the DDS.'}</small>
          </div>

          <div class="field-group">
            <label>${isFr ? 'Forme du produit exporté' : 'Export Product Form'}</label>
            <div class="seg-grid-3">
              <button type="button" class="seg-btn ${tr.productForm !== 'logs' && tr.productForm !== 'furniture' ? 'active' : ''}" data-triage-form="sawnwood">
                ${isFr ? 'Sciages, placages, contreplaqué (SH 44)' : 'Sawnwood, veneer, plywood (HS 44)'}
              </button>
              <button type="button" class="seg-btn ${tr.productForm === 'furniture' ? 'active' : ''}" data-triage-form="furniture">
                ${isFr ? 'Meubles finis en bois (SH 94)' : 'Finished wooden furniture (HS 94)'}
              </button>
              <button type="button" class="seg-btn ${tr.productForm === 'logs' ? 'active' : ''}" data-triage-form="logs">
                ${isFr ? 'Grumes brutes (SH 4403)' : 'Raw logs (HS 4403)'}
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
          <label>${isWood
            ? (isFr ? 'La zone a-t-elle subi déforestation ou dégradation forestière après le 31 déc. 2020 ?' : 'Was the forest deforested or degraded after 31 Dec 2020 (Art. 2(13)(b))?')
            : (isFr ? 'La zone a-t-elle été déboisée après le 31 déc. 2020 ?' : 'Was the area deforested after 31 Dec 2020?')}</label>
          <div class="seg-grid-3">
            <button type="button" class="seg-btn ${tr.deforested === 'no' ? 'active' : ''}" data-triage-def="no">${isFr ? 'Non (intacte / coupe durable)' : 'No (intact / sustainable harvest)'}</button>
            <button type="button" class="seg-btn ${tr.deforested === 'unsure' ? 'active' : ''}" data-triage-def="unsure">${isFr ? 'Incertain (à vérifier)' : 'Not sure (check map)'}</button>
            <button type="button" class="seg-btn ${tr.deforested === 'yes' ? 'active' : ''}" data-triage-def="yes">${isFr ? 'Oui (défrichée / dégradée après 2020)' : 'Yes (cleared / degraded >2020)'}</button>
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
            <strong>${isFr ? 'Précautions et obligations clés :' : 'Key Caveats & Next Requirements:'}</strong>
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
              <small><strong>${ex[appState.lang === 'fr' ? 'cohortFr' : 'cohortEn']}</strong>${isFr ? ' :' : ':'} ${ex[appState.lang].takeaway}</small>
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
