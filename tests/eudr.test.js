import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateEudrFeature, normalizeToSixDecimals } from '../src/screener/validator.js';
import { DEMO_PRESETS } from '../src/screener/presets.js';
import { computeTriageVerdict } from '../src/views/triageView.js';
import { computeWalkthroughGaps } from '../src/views/walkthroughView.js';
import { CONGO_BASIN_COUNTRIES, LEGAL_PILLAR_LABELS } from '../src/data/countries-legality.js';

describe('TRACES-NT GeoJSON Validator', () => {
  it('accepts valid Congo Basin polygon presets', () => {
    const res = validateEudrFeature(DEMO_PRESETS.cm_dja_concession.feature);
    expect(res.valid).toBe(true);
    expect(res.issues).toHaveLength(0);
    expect(res.areaHa).toBeGreaterThan(4);
  });

  it('accepts <4 ha Point geometry and rejects >=4 ha Point geometry', () => {
    const smallPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'SM-01', ProducerCountry: 'CM', Area: 2.5 },
      geometry: { type: 'Point', coordinates: [13.4215, 3.1842] },
    };
    const bigPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'BG-01', ProducerCountry: 'CM', Area: 5.0 },
      geometry: { type: 'Point', coordinates: [13.4215, 3.1842] },
    };
    expect(validateEudrFeature(smallPt).valid).toBe(true);
    expect(validateEudrFeature(bigPt).valid).toBe(false);
  });

  it('rejects polygon with holes (inner ring)', () => {
    const holed = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [10.0, 1.0],
            [10.1, 1.0],
            [10.1, 1.1],
            [10.0, 1.1],
            [10.0, 1.0],
          ],
          [
            [10.02, 1.02],
            [10.04, 1.02],
            [10.04, 1.04],
            [10.02, 1.04],
            [10.02, 1.02],
          ],
        ],
      },
    };
    const res = validateEudrFeature(holed);
    expect(res.valid).toBe(false);
    expect(res.issues.some((i) => i.en.includes('holes'))).toBe(true);
  });

  it('strips Z values and rounds to 6 decimals', () => {
    const feat3d = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Point',
        coordinates: [10.123456789, 1.987654321, 450],
      },
    };
    const cleaned = normalizeToSixDecimals(feat3d);
    expect(cleaned.geometry.coordinates).toEqual([10.123457, 1.987654]);
  });
});

describe('Use 1 Triage Verdict Logic', () => {
  it('blocks Equatorial Guinea & Gabon raw log exports', () => {
    const gqLogs = computeTriageVerdict(
      { speciesId: 'okoume', productForm: 'logs', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'GQ',
      'en'
    );
    expect(gqLogs.status).toBe('no');

    const gaLogs = computeTriageVerdict(
      { speciesId: 'okoume', productForm: 'logs', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'GA',
      'fr'
    );
    expect(gaLogs.status).toBe('no');
  });

  it('flags CITES Appendix II caveat for Doussié / Afzelia', () => {
    const res = computeTriageVerdict(
      { speciesId: 'doussie', productForm: 'sawnwood', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'CM',
      'en'
    );
    expect(res.status).toBe('yes');
    expect(res.caveats.some((c) => c.includes('CITES Appendix II'))).toBe(true);
  });
});

describe('Use 4 Walkthrough & 6-Country Legal Data', () => {
  it('includes all 6 Congo Basin countries with 8 legality pillars & local PDFs', () => {
    expect(CONGO_BASIN_COUNTRIES.map((c) => c.code)).toEqual(['CM', 'GA', 'CG', 'CD', 'CF', 'GQ']);
    for (const c of CONGO_BASIN_COUNTRIES) {
      for (const p of LEGAL_PILLAR_LABELS) {
        expect(c.en.pillars[p.id]).toBeTruthy();
        expect(c.fr.pillars[p.id]).toBeTruthy();
      }
      const localLink = c.links.find((l) => l.local);
      expect(localLink).toBeTruthy();
      const pdfPath = resolve(process.cwd(), 'public', localLink.url.replace(/^\.?\//, ''));
      expect(existsSync(pdfPath)).toBe(true);
    }
  });

  it('adds Art. 10/11 mitigation gaps for Standard-Risk GQ but not Low-Risk GA', () => {
    const baseState = {
      lang: 'en',
      country: 'GQ',
      screenedPlots: [],
      walkthrough: {
        speciesId: 'okoume',
        productForm: 'sawnwood',
        checkedPillars: {},
        mitigationChecked: {},
        hasGeoJson: false,
      },
    };
    const gq = computeWalkthroughGaps(baseState);
    const ga = computeWalkthroughGaps({ ...baseState, country: 'GA' });
    expect(gq.gaps.length).toBeGreaterThan(ga.gaps.length);
  });
});

import { PRACTICAL_DOC_LABELS } from '../src/data/countries-legality.js';
import { ROLE_RESPONSIBILITIES } from '../src/data/role-responsibilities.js';

describe('Practical Documents & Role Responsibilities', () => {
  it('maps every EUDR Art. 2(40) pillar to a practical EN & FR document label', () => {
    for (const p of LEGAL_PILLAR_LABELS) {
      expect(p.articleRef).toContain('EUDR Art. 2(40)');
      expect(PRACTICAL_DOC_LABELS[p.id].en).toBeTruthy();
      expect(PRACTICAL_DOC_LABELS[p.id].fr).toBeTruthy();
    }
  });

  it('provides EN & FR handover checklists for all 5 roles', () => {
    for (const roleId of ['importer', 'exporter', 'mill', 'concession', 'producer']) {
      expect(ROLE_RESPONSIBILITIES[roleId].en.collectUpstream.length).toBeGreaterThan(0);
      expect(ROLE_RESPONSIBILITIES[roleId].fr.handoverDownstream.length).toBeGreaterThan(0);
    }
  });
});

import { searchLocalSpecies, matchLocalCitesRule, checkCitesStatus } from '../src/services/citesApi.js';

describe('Fuzzy Species Autocomplete & CITES Lookup', () => {
  it('fuzzy-matches misspelled trade and scientific names', () => {
    const doussieHits = searchLocalSpecies('Dousie');
    expect(doussieHits.length).toBeGreaterThan(0);
    expect(doussieHits[0].citesAppendix).toBe('II');

    const afzeliaHits = searchLocalSpecies('Afzela');
    expect(afzeliaHits.some((h) => h.scientificName.includes('Afzelia'))).toBe(true);

    const pericopsisHits = searchLocalSpecies('Pericopss');
    expect(pericopsisHits.some((h) => h.scientificName.includes('Pericopsis'))).toBe(true);
  });

  it('classifies Appendix I, II, and non-CITES timber species accurately', async () => {
    expect(matchLocalCitesRule('Dalbergia nigra').appendix).toBe('I');
    expect(matchLocalCitesRule('Khaya ivorensis').appendix).toBe('II');
    expect(matchLocalCitesRule('Aucoumea klaineana')).toBeNull();

    const okRes = await checkCitesStatus('Aucoumea klaineana');
    expect(okRes.status).toBe('ok');

    const appIRes = await checkCitesStatus('Dalbergia nigra');
    expect(appIRes.status).toBe('prohibited');
  });
});

  it('skips CITES checks and raw-log bans for non-wood commodities', () => {
    const cocoaTriage = computeTriageVerdict(
      { speciesId: 'doussie', productForm: 'logs', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'GQ',
      'en',
      'cocoa'
    );
    expect(cocoaTriage.status).toBe('yes');
    expect(cocoaTriage.blockers).toHaveLength(0);
    expect(cocoaTriage.caveats.some((c) => c.includes('CITES'))).toBe(false);

    const cocoaGaps = computeWalkthroughGaps({
      lang: 'en',
      country: 'GA',
      commodity: 'cocoa',
      screenedPlots: [],
      walkthrough: { speciesId: 'doussie', productForm: 'logs', checkedPillars: {}, mitigationChecked: {}, hasGeoJson: true },
    });
    expect(cocoaGaps.gaps.some((g) => g.item.includes('CITES'))).toBe(false);
  });

import { ROLES } from '../src/state.js';

describe('Editorial Homepage Role Cues', () => {
  it('provides concise EN and FR cues for all 5 value-chain roles', () => {
    expect(ROLES).toHaveLength(5);
    for (const r of ROLES) {
      expect(r.cueEn).toBeTruthy();
      expect(r.cueFr).toBeTruthy();
    }
  });
});
