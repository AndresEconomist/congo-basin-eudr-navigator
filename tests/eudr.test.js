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

  it('accepts ≤4 ha Point geometry, rejects >4 ha, flags string Area & omitted Area default', () => {
    const smallPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'SM-01', ProducerCountry: 'CM', Area: 4 },
      geometry: { type: 'Point', coordinates: [13.421512, 3.184219] },
    };
    const bigPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'BG-01', ProducerCountry: 'CM', Area: 4.1 },
      geometry: { type: 'Point', coordinates: [13.421512, 3.184219] },
    };
    const stringAreaPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'STR-01', ProducerCountry: 'CM', Area: '3' },
      geometry: { type: 'Point', coordinates: [13.421512, 3.184219] },
    };
    const omittedAreaPt = {
      type: 'Feature',
      properties: { ProductionPlace: 'OM-01', ProducerCountry: 'CM' },
      geometry: { type: 'Point', coordinates: [13.421512, 3.184219] },
    };

    expect(validateEudrFeature(smallPt).valid).toBe(true);
    expect(validateEudrFeature(bigPt).valid).toBe(false);

    const strRes = validateEudrFeature(stringAreaPt);
    expect(strRes.valid).toBe(false);
    expect(strRes.issues.some((i) => i.en.includes('Error #14'))).toBe(true);

    const omRes = validateEudrFeature(omittedAreaPt);
    expect(omRes.valid).toBe(true);
    expect(omRes.areaHa).toBe(4);
    expect(omRes.warnings.some((w) => w.en.includes('defaults to 4 ha'))).toBe(true);
  });

  it('warns when ANY polygon vertex has fewer than 6 decimal digits (Art. 2(28))', () => {
    const mixedPrecisionPoly = {
      type: 'Feature',
      properties: { ProductionPlace: 'MP-01', ProducerCountry: 'CM' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [10.123456, 1.123456],
            [10.15, 1.12],
            [10.15, 1.15],
            [10.123456, 1.15],
            [10.123456, 1.123456],
          ],
        ],
      },
    };
    const res = validateEudrFeature(mixedPrecisionPoly);
    expect(res.warnings.some((w) => w.en.includes('fewer than 6 decimal'))).toBe(true);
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

  it('flags CITES Appendix II as CONDITIONAL for sawnwood but excludes #17 finished furniture (while keeping #15 conditional)', () => {
    const doussieSawn = computeTriageVerdict(
      { speciesId: 'doussie', productForm: 'sawnwood', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'CM',
      'en'
    );
    expect(doussieSawn.status).toBe('conditional');
    expect(doussieSawn.caveats.some((c) => c.includes('CITES Appendix II'))).toBe(true);

    const doussieFurniture = computeTriageVerdict(
      { speciesId: 'doussie', productForm: 'furniture', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'CM',
      'en'
    );
    expect(doussieFurniture.status).toBe('yes');
    expect(doussieFurniture.caveats.some((c) => c.includes('excluded from CITES #17'))).toBe(true);

    const kevazingoFurniture = computeTriageVerdict(
      { speciesId: 'kevazingo', productForm: 'furniture', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'CM',
      'en'
    );
    expect(kevazingoFurniture.status).toBe('conditional');
  });

  it('adds national log-export restriction caveats for CG/CD/CF/CM raw logs', () => {
    const cgLogs = computeTriageVerdict(
      { speciesId: 'okoume', productForm: 'logs', areaType: 'concession', deforested: 'no', hasGeo: 'yes' },
      'CG',
      'en'
    );
    expect(cgLogs.caveats.some((c) => c.includes('Law 33-2020'))).toBe(true);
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
import { INTERVIEW_EXCERPTS, getExcerptById } from '../src/data/interview-excerpts.js';
import { LEGAL_FAQ_ITEMS } from '../src/data/legal-faq.js';

describe('Editorial Homepage Role Cues', () => {
  it('provides concise EN and FR cues for all 5 value-chain roles', () => {
    expect(ROLES).toHaveLength(5);
    for (const r of ROLES) {
      expect(r.cueEn).toBeTruthy();
      expect(r.cueFr).toBeTruthy();
    }
  });
});

describe('EUDR Legal Compliance Regression Suite (2026 Audit)', () => {
  it('maps Art. 2(40)(f)-(h) to exact statutory letters: (f) Human Rights, (g) FPIC, (h) Tax/Trade/Customs', () => {
    const byRef = Object.fromEntries(LEGAL_PILLAR_LABELS.map((p) => [p.articleRef, p]));
    expect(byRef['EUDR Art. 2(40)(f)'].id).toBe('hr');
    expect(byRef['EUDR Art. 2(40)(g)'].id).toBe('fpic');
    expect(byRef['EUDR Art. 2(40)(h)'].id).toBe('tax_trade');
  });

  it('never returns green OK for an unrecognized/misspelled species in CITES lookup', async () => {
    const res = await checkCitesStatus('Xyznotarealspecies123');
    expect(res.status).toBe('unverified');
    expect(res.appendix).toBe('Unverified');

    const ebony = await checkCitesStatus('Diospyros crassiflora');
    expect(ebony.status).toBe('ok');
    expect(ebony.en).toContain('Madagascar');

    const pygeum = await checkCitesStatus('Prunus africana');
    expect(pygeum.status).toBe('permit_required');

    const bubinga = await checkCitesStatus('Guibourtia demeusei');
    expect(bubinga.status).toBe('permit_required');
    expect(bubinga.en).toContain('per SHIPMENT');
  });

  it('keeps interview-excerpts.js 100% anonymized, authentic, and aligned with cited IDs', () => {
    for (const requiredId of ['1.2', '2.5', '3.3', '4.4']) {
      expect(getExcerptById(requiredId)).toBeTruthy();
    }
    const serialized = JSON.stringify(INTERVIEW_EXCERPTS);
    expect(serialized).not.toMatch(/Nkok/i);
    expect(serialized).not.toMatch(/pass the DDS reference/i);
    expect(serialized).not.toMatch(/Verification Number/i);
    expect(serialized).not.toMatch(/80% of the legwork/i);
  });

  it('includes EUTR timber Art. 38(3) carve-out and Art. 7 EORI dual-operator rule in Legal FAQ', () => {
    const datesFaq = LEGAL_FAQ_ITEMS.find((f) => f.id === 'dates');
    expect(datesFaq.en.a).toContain('30 December 2026');
    expect(datesFaq.en.a).toContain('EUTR');
    const rolesFaq = LEGAL_FAQ_ITEMS.find((f) => f.id === 'roles');
    expect(rolesFaq.en.a).toContain('Art. 7');
    expect(rolesFaq.en.a).toContain('TARIC');
  });

  it('assigns exact CEMAC/DRC social security institutes and Cameroon VPA 30 Nov 2025 termination', () => {
    const byCode = Object.fromEntries(CONGO_BASIN_COUNTRIES.map((c) => [c.code, c]));
    expect(byCode.CM.socialSecurity).toBe('CNPS');
    expect(byCode.GA.socialSecurity).toBe('CNSS');
    expect(byCode.CG.socialSecurity).toBe('CNSS');
    expect(byCode.CD.socialSecurity).toBe('CNSS');
    expect(byCode.CF.socialSecurity).toBe('CNSS');
    expect(byCode.GQ.socialSecurity).toBe('INSESO');
    expect(byCode.CM.en.vpaStatus).toContain('30 Nov 2025');
    expect(byCode.CM.en.vpaStatus).toContain('2025/1976');
  });
});
