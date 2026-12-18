/**
 * CITES & Botanical Species Lookup Service
 * Combines:
 * 1. Fuzzy local matching (Levenshtein + substring) over Congo Basin & global CITES timber species
 * 2. Live GBIF Species Suggest & Match API (token-free, real-time taxonomy)
 * 3. Optional Live Species+ / CITES Checklist API (when X-Authentication-Token is provided)
 */

import { CONGO_TIMBER_SPECIES } from '../data/cites-species.js';

const CITES_TOKEN_STORAGE = 'congo_eudr_cites_token';

/**
 * Extended CITES Timber Reference (valid from 5 March 2026)
 */
const CITES_TIMBER_RULES = [
  { genus: 'afzelia', appendix: 'II', annotation: '#17 (African populations only)', trade: 'Doussié / Afzelia' },
  { scientific: 'pterocarpus santalinus', genus: 'pterocarpus', appendix: 'II', annotation: '#7 (Red Sanders)', trade: 'Red Sanders' },
  { genus: 'pterocarpus', appendix: 'II', annotation: '#17 (African populations only)', trade: 'Padouk / African Rosewood / Mukula' },
  { genus: 'khaya', appendix: 'II', annotation: '#17 (African populations only)', trade: 'Acajou d’Afrique / African Mahogany' },
  { scientific: 'pericopsis elata', genus: 'pericopsis', appendix: 'II', annotation: '#17', trade: 'Assamela / Afrormosia' },
  { scientific: 'guibourtia demeusei', genus: 'guibourtia', appendix: 'II', annotation: '#15 (10 kg/species/shipment cap)', trade: 'Kévazingo / Bubinga' },
  { scientific: 'guibourtia pellegriniana', genus: 'guibourtia', appendix: 'II', annotation: '#15 (10 kg/species/shipment cap)', trade: 'Kévazingo / Bubinga' },
  { scientific: 'guibourtia tessmannii', genus: 'guibourtia', appendix: 'II', annotation: '#15 (10 kg/species/shipment cap)', trade: 'Kévazingo / Bubinga' },
  { scientific: 'dalbergia nigra', genus: 'dalbergia', appendix: 'I', annotation: 'Appendix I (Commercial trade prohibited)', trade: 'Brazilian Rosewood' },
  { genus: 'dalbergia', appendix: 'II', annotation: '#15 (10 kg/species/shipment cap)', trade: 'Rosewood / Palissandre' },
  { scientific: 'prunus africana', genus: 'prunus', appendix: 'II', annotation: '#4', trade: 'African Cherry / Pygeum' },
  { scientific: 'diospyros crassiflora', genus: 'diospyros', appendix: 'None', annotation: 'Mainland Africa — NOT CITES-listed (only Madagascar Diospyros spp. are App. II #5)', trade: 'Ébène d’Afrique / African Ebony' },
  { genus: 'swietenia', appendix: 'II', annotation: '#4 / #6', trade: 'American Mahogany' },
  { genus: 'cedrela', appendix: 'II', annotation: '#6', trade: 'Spanish Cedar' },
  { genus: 'dipteryx', appendix: 'II', annotation: '#17', trade: 'Cumaru / Tonka' },
  { genus: 'handroanthus', appendix: 'II', annotation: '#17', trade: 'Ipê / Lapacho' },
  { genus: 'tabebuia', appendix: 'II', annotation: '#17', trade: 'Ipê / White Cedar' },
  { genus: 'paubrasilia echinata', genus: 'paubrasilia', appendix: 'II', annotation: '#10', trade: 'Pernambuco / Brazilwood' },
  { genus: 'fitzroya cupressoides', genus: 'fitzroya', appendix: 'I', annotation: 'Appendix I', trade: 'Alerce' },
  { genus: 'araucaria araucana', genus: 'araucaria', appendix: 'I', annotation: 'Appendix I', trade: 'Monkey Puzzle' },
  { genus: 'gonystylus', appendix: 'II', annotation: '#4', trade: 'Ramin' },
  { genus: 'aquilaria', appendix: 'II', annotation: '#14', trade: 'Agarwood' },
];

export function getSavedCitesToken() {
  try {
    return (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CITES_API_TOKEN) ||
      localStorage.getItem(CITES_TOKEN_STORAGE) ||
      '';
  } catch {
    return '';
  }
}

export function saveCitesToken(token) {
  try {
    if (token && token.trim()) localStorage.setItem(CITES_TOKEN_STORAGE, token.trim());
    else localStorage.removeItem(CITES_TOKEN_STORAGE);
  } catch {
    // ignore
  }
}

export function levenshtein(a, b) {
  const s = a.toLowerCase();
  const t = b.toLowerCase();
  const dp = Array.from({ length: s.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= t.length; j++) dp[0][j] = j;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 1; j <= t.length; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[s.length][t.length];
}

export function fuzzyScore(query, candidate) {
  const q = query.trim().toLowerCase();
  const c = candidate.toLowerCase();
  if (!q) return 0;
  if (c === q) return 100;
  if (c.startsWith(q)) return 92;
  if (c.includes(q)) return 82;

  // Compare against each word in candidate for partial/typo matches
  const words = c.split(/[\s/,()-]+/).filter((w) => w.length >= 3);
  let best = 0;
  for (const w of words) {
    const dist = levenshtein(q, w.slice(0, Math.max(q.length, w.length)));
    const maxLen = Math.max(q.length, w.length);
    const sim = Math.round(((maxLen - dist) / maxLen) * 100);
    if (sim > best) best = sim;
  }
  return best;
}

/**
 * Local fuzzy search across Congo Basin species + CITES Timber rules.
 */
export function searchLocalSpecies(query) {
  const q = query.trim();
  if (!q) return [];

  const pool = [
    ...CONGO_TIMBER_SPECIES.filter((s) => s.id !== 'other_wood').map((s) => ({
      id: s.id,
      tradeName: s.tradeName,
      scientificName: s.scientificName.split('(')[0].trim(),
      citesAppendix: s.citesAppendix,
      annotation: s.annotation,
      source: 'local',
    })),
    ...CITES_TIMBER_RULES.map((r) => ({
      id: null,
      tradeName: r.trade,
      scientificName: r.scientific
        ? r.scientific.charAt(0).toUpperCase() + r.scientific.slice(1)
        : `${r.genus.charAt(0).toUpperCase() + r.genus.slice(1)} spp.`,
      citesAppendix: r.appendix,
      annotation: r.annotation,
      source: 'cites_ref',
    })),
  ];

  const scored = [];
  const seen = new Set();
  for (const item of pool) {
    const score = Math.max(fuzzyScore(q, item.tradeName), fuzzyScore(q, item.scientificName));
    if (score >= 52) {
      const key = item.scientificName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        scored.push({ ...item, score });
      }
    }
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 6);
}

/**
 * Fetch botanical suggestions from GBIF API (proxy-first, direct fallback).
 */
async function fetchGbifSuggestions(query) {
  const encoded = encodeURIComponent(query.trim());
  const urls = [
    `/proxy/gbif/v1/species/suggest?q=${encoded}&kingdom=Plantae&limit=6`,
    `https://api.gbif.org/v1/species/suggest?q=${encoded}&kingdom=Plantae&limit=6`,
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3500) });
      if (!res.ok) continue;
      const data = await res.json();
      if (!Array.isArray(data)) continue;
      return data
        .filter((d) => d.canonicalName && (!d.kingdom || d.kingdom === 'Plantae'))
        .map((d) => ({
          id: null,
          tradeName: d.family ? `${d.family} (${d.rank || 'Taxon'})` : 'Botanical match',
          scientificName: d.canonicalName,
          citesAppendix: matchLocalCitesRule(d.canonicalName)?.appendix || 'Check',
          annotation: matchLocalCitesRule(d.canonicalName)?.annotation || null,
          source: 'gbif',
          score: fuzzyScore(query, d.canonicalName),
        }));
    } catch {
      // try next URL
    }
  }
  return [];
}

export function matchLocalCitesRule(scientificName) {
  const clean = (scientificName || '').toLowerCase().trim();
  if (!clean) return null;
  const exact = CITES_TIMBER_RULES.find((r) => r.scientific && clean.startsWith(r.scientific));
  if (exact) return exact;
  const genus = clean.split(/\s+/)[0];
  return CITES_TIMBER_RULES.find((r) => !r.scientific && r.genus === genus) || null;
}

/**
 * Combined fuzzy + live GBIF species suggestions as user types.
 */
export async function suggestSpecies(query) {
  const q = query.trim();
  if (q.length < 2) return [];

  const local = searchLocalSpecies(q);
  const gbif = await fetchGbifSuggestions(q);

  const merged = [...local];
  const seen = new Set(local.map((x) => x.scientificName.toLowerCase()));
  for (const g of gbif) {
    const key = g.scientificName.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(g);
    }
  }
  return merged.slice(0, 8);
}

/**
 * Query Live Species+ CITES API (if token provided) or Live GBIF + CITES 2026 Appendix Engine.
 */
export async function checkCitesStatus(inputText, { token } = {}) {
  const raw = (inputText || '').trim();
  if (!raw) return null;

  const activeToken = (token !== undefined ? token : getSavedCitesToken()).trim();

  // 1. Try matching local Congo/CITES list first for trade names (e.g. "Doussié", "Sapelli")
  const localHits = searchLocalSpecies(raw);
  let targetScientific = raw;
  let matchedTrade = null;
  if (localHits.length > 0 && localHits[0].score >= 75) {
    targetScientific = localHits[0].scientificName.replace(/\s+spp\.$/i, '');
    matchedTrade = localHits[0].tradeName;
  }

  // 2. If Species+ API token is available, query official CITES API directly
  if (activeToken) {
    try {
      const url = `/proxy/cites/api/v1/taxon_concepts?name=${encodeURIComponent(targetScientific)}`;
      const res = await fetch(url, {
        headers: { 'X-Authentication-Token': activeToken },
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = await res.json();
        const concepts = data.taxon_concepts || [];
        if (concepts.length > 0) {
          const best = concepts[0];
          const listing = best.cites_listing || 'NC';
          return formatCitesResult({
            scientificName: best.full_name || targetScientific,
            tradeName: matchedTrade,
            appendix: listing === 'NC' ? 'None' : listing,
            annotation: best.cites_listings?.[0]?.annotation || null,
            source: 'Species+ Live CITES API',
          });
        }
      }
    } catch {
      // fall through to GBIF + CITES 2026 engine
    }
  }

  // 3. Live GBIF Match API to resolve typos / synonyms -> canonical scientific name
  let resolvedName = targetScientific;
  let gbifMatched = false;
  let apiSource = 'Offline CITES 2026 Database';
  const matchUrls = [
    `/proxy/gbif/v1/species/match?name=${encodeURIComponent(targetScientific)}&kingdom=Plantae`,
    `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(targetScientific)}&kingdom=Plantae`,
  ];
  for (const url of matchUrls) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
      if (!res.ok) continue;
      const m = await res.json();
      const validRank = ['GENUS', 'SPECIES', 'SUBSPECIES', 'VARIETY'].includes(m?.rank);
      if (m && (m.matchType === 'EXACT' || m.matchType === 'FUZZY') && validRank && m.canonicalName) {
        resolvedName = m.canonicalName;
        gbifMatched = true;
        apiSource = 'Live GBIF Taxonomy API + CITES 2026 Rules';
        break;
      }
    } catch {
      // try fallback
    }
  }

  const rule = matchLocalCitesRule(resolvedName) || matchLocalCitesRule(targetScientific);
  const congoMatch = CONGO_TIMBER_SPECIES.find(
    (s) =>
      s.id !== 'other_wood' &&
      (s.scientificName.toLowerCase().includes(resolvedName.toLowerCase()) ||
        (matchedTrade && s.tradeName === matchedTrade))
  );

  // Critical Safety Guard: Never return green "OK" for an unresolved / misspelled species name!
  const isTaxonResolved = Boolean(congoMatch || rule || gbifMatched);
  if (!isTaxonResolved) {
    return formatCitesResult({
      scientificName: raw,
      tradeName: null,
      appendix: 'Unverified',
      annotation: null,
      speciesId: null,
      source: 'Unresolved taxon — verify on Species+ (speciesplus.net)',
    });
  }

  // Ambiguous genus-only Diospyros warning (Madagascar pops = App II #5; mainland D. crassiflora = not listed)
  if (resolvedName.toLowerCase().trim() === 'diospyros') {
    return formatCitesResult({
      scientificName: 'Diospyros spp.',
      tradeName: 'Ebony / Ébène',
      appendix: 'Unverified',
      annotation: 'Specify species & origin: Madagascar Diospyros spp. = App. II (#5); Congo Basin D. crassiflora = not listed',
      speciesId: null,
      source: apiSource,
    });
  }

  return formatCitesResult({
    scientificName: congoMatch ? congoMatch.scientificName : resolvedName,
    tradeName: congoMatch ? congoMatch.tradeName : matchedTrade || rule?.trade || null,
    appendix: rule ? rule.appendix : congoMatch ? congoMatch.citesAppendix : 'None',
    annotation: rule ? rule.annotation : congoMatch?.annotation || null,
    speciesId: congoMatch?.id || null,
    source: apiSource,
  });
}

function formatCitesResult({ scientificName, tradeName, appendix, annotation, speciesId = null, source }) {
  const isAppI = appendix === 'I';
  const isAppII = appendix === 'II';
  const isAppIII = appendix === 'III';
  const isUnverified = appendix === 'Unverified' || appendix === 'Check';
  const hasAnnot17 = Boolean(annotation && annotation.includes('#17'));
  const hasAnnot15 = Boolean(annotation && annotation.includes('#15'));

  const status = isAppI
    ? 'prohibited'
    : isAppII || isAppIII
    ? 'permit_required'
    : isUnverified
    ? 'unverified'
    : 'ok';

  return {
    status,
    appendix,
    annotation,
    scientificName,
    tradeName,
    speciesId,
    source,
    en: isAppI
      ? `BLOCKED (CITES Appendix I): Commercial international trade in ${scientificName} is generally prohibited.`
      : isAppII
      ? `CITES PERMITS REQUIRED (Appendix II ${annotation || ''}): ${scientificName} needs BOTH an Origin CITES Export Permit AND an EU CITES Import Permit before customs clearance.${hasAnnot17 ? ' Note: Annotation #17 covers logs, sawnwood, veneer, plywood & HS 44.09 transformed wood (finished wooden furniture is excluded from CITES #17, though still in EUDR).' : hasAnnot15 ? ' Note: Annotation #15 small finished-product exemption is max 10 kg per species per SHIPMENT (not per item).' : ''}`
      : isAppIII
      ? `CITES Appendix III (${annotation || ''}): ${scientificName} requires a CITES Export Permit or Certificate of Origin depending on exporting country.`
      : isUnverified
      ? `UNVERIFIED SPECIES — DO NOT ASSUME CITES CLEARANCE: “${scientificName}” could not be conclusively matched.${annotation ? ` ${annotation}.` : ' Confirm the exact Latin botanical name and check official CITES Appendices on Species+ (speciesplus.net) before exporting.'}`
      : `Not CITES-listed (2026 Appendices): ${scientificName} does not require CITES permits.${annotation ? ` (${annotation}).` : ''} Still include the full scientific name on your EUDR DDS (Art. 9(1)(a)).`,
    fr: isAppI
      ? `BLOQUÉ (Annexe I CITES) : le commerce international à des fins commerciales de ${scientificName} est généralement interdit.`
      : isAppII
      ? `PERMIS CITES OBLIGATOIRES (Annexe II ${annotation || ''}) : ${scientificName} exige à la fois un permis d’exportation CITES du pays d’origine ET un permis d’importation CITES de l’UE avant le dédouanement.${hasAnnot17 ? ' Remarque : l’annotation #17 couvre les grumes, sciages, placages, contreplaqués et bois profilés (SH 44.09) ; les meubles finis en bois en sont exclus, mais restent soumis au RDUE.' : hasAnnot15 ? ' Remarque : l’exemption de l’annotation #15 pour les petits produits finis est plafonnée à 10 kg par espèce et par EXPÉDITION (et non par article).' : ''}`
      : isAppIII
      ? `Annexe III CITES (${annotation || ''}) : ${scientificName} exige un permis d’exportation ou un certificat d’origine CITES selon le pays exportateur.`
      : isUnverified
      ? `ESSENCE NON VÉRIFIÉE — NE PAS PRÉSUMER LA CONFORMITÉ CITES : « ${scientificName} » n’a pas pu être identifiée avec certitude.${annotation ? ` ${annotation}.` : ' Vérifiez le nom botanique latin exact sur Species+ (speciesplus.net) avant toute exportation.'}`
      : `Non inscrite aux Annexes CITES (2026) : ${scientificName} ne nécessite pas de permis CITES.${annotation ? ` (${annotation}).` : ''} Indiquez néanmoins le nom scientifique complet dans votre DDR au titre du RDUE (art. 9, par. 1, point a)).`,
  };
}
