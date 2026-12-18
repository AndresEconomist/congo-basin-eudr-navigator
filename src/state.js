/**
 * Reactive Application State (persisted to localStorage)
 * Holds: lang ('en'|'fr'), role, country, activeTab, screenedPlots, triageData, walkthroughState.
 */

const STORAGE_KEY = 'congo_eudr_app_state_v1';

export const ROLES = [
  {
    id: 'importer',
    en: 'EU Operator / Importer',
    fr: 'Opérateur / Importateur UE',
    cueEn: 'File DDS in TRACES-NT & hold legal liability',
    cueFr: 'Déposer la DDR sur TRACES et assumer la responsabilité juridique',
  },
  {
    id: 'exporter',
    en: 'Congo Basin Exporter',
    fr: 'Exportateur Bassin du Congo',
    cueEn: 'Package verified plots & legality before loading',
    cueFr: 'Constituer le dossier parcelles et légalité avant l’empotage',
  },
  {
    id: 'mill',
    en: 'Sawmill / Veneer / Plywood Mill',
    fr: 'Scierie / Placage / Contreplaqué',
    cueEn: 'Segregate batches & link outputs to forest plots',
    cueFr: 'Séparer physiquement les lots et relier les produits aux parcelles',
  },
  {
    id: 'concession',
    en: 'Forest Concessionaire',
    fr: 'Concessionnaire forestier',
    cueEn: 'Map cutting blocks (AAC) & maintain 8-pillar proof',
    cueFr: 'Cartographier les AAC et réunir les preuves des 8 piliers légaux',
  },
  {
    id: 'producer',
    en: 'Independent / Community Producer',
    fr: 'Producteur indépendant / Forêt communautaire',
    cueEn: 'Share plot GPS (< 4 ha point) & export-valid permit',
    cueFr: 'Fournir les coordonnées GPS (point si ≤ 4 ha) et un titre valide à l’export',
  },
];

const defaultState = {
  lang: 'en',
  role: 'exporter',
  country: 'CM',
  commodity: 'wood',
  activeTab: 'home',
  triage: {
    commodity: 'wood',
    speciesId: 'okoume',
    areaType: 'concession',
    deforested: 'no',
    hasGeo: 'yes',
  },
  screenedPlots: [], // Plots saved from Use 3 Screener into Use 4 Walkthrough
  walkthrough: {
    speciesId: 'okoume',
    productForm: 'sawnwood',
    hsCode: '4407',
    volumeM3: '45',
    certifications: [],
    checkedPillars: {},
    mitigationChecked: {},
    mixingMode: 'segregated',
    hasGeoJson: false,
    plotId: '',
    supplierName: '',
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      triage: { ...defaultState.triage, ...(parsed.triage || {}) },
      walkthrough: { ...defaultState.walkthrough, ...(parsed.walkthrough || {}) },
    };
  } catch {
    return structuredClone(defaultState);
  }
}

export const appState = loadState();

const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function updateState(patch) {
  Object.assign(appState, patch);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // ignore storage quota
  }
  listeners.forEach((fn) => fn(appState));
}

export function t(objOrEn, frFallback) {
  if (objOrEn && typeof objOrEn === 'object') {
    return objOrEn[appState.lang] ?? objOrEn.en ?? '';
  }
  return appState.lang === 'fr' && frFallback !== undefined ? frFallback : objOrEn;
}
