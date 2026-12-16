/**
 * EUDR Lawyer's Plain-Language FAQ & Regulatory Cross-Reference
 * Sources: Reg. (EU) 2023/1115, Reg. (EU) 2025/2650, EU FAQ v5 (April 2026),
 * Benchmarking Annex C(2025) 3279 final, and TRACES-NT GeoJSON Spec (Aug 2026).
 */

export const LEGAL_FAQ_ITEMS = [
  {
    id: 'dates',
    article: 'Art. 38 (Reg. (EU) 2025/2650)',
    articleFr: 'Art. 38 (Règl. (UE) 2025/2650)',
    en: {
      q: 'When does EUDR enforcement start for Congo Basin wood exporters?',
      a: 'Under the 2025 amendment (Reg. (EU) 2025/2650), EU Operators and large/medium companies must comply from 30 December 2026. Micro and small enterprises have until 30 June 2027 (note: most EU importers buying industrial timber are large/medium, so they already require compliance for 2026 shipments).',
    },
    fr: {
      q: 'Quand l’EUDR entre-t-il en application pour le bois du Bassin du Congo ?',
      a: 'Selon la révision de 2025 (Règl. (UE) 2025/2650), les opérateurs UE et grandes/moyennes entreprises doivent se conformer dès le 30 décembre 2026. Les micro et petites entreprises ont jusqu’au 30 juin 2027 (attention : la plupart des importateurs UE exigent la conformité dès 2026).',
    },
  },
  {
    id: 'cutoff',
    article: 'Art. 2(13) & Art. 3(a)',
    en: {
      q: 'What is the deforestation cutoff date, and does selective logging count?',
      a: 'The cutoff date is 31 December 2020. Wood must come from land that was not deforested or subjected to forest degradation (converting primary/naturally regenerating forest into plantation forest or other wooded land) after 31 Dec 2020. Legal, sustainable selective timber harvesting under an approved management plan—where the forest regenerates without land-use conversion—is allowed.',
    },
    fr: {
      q: 'Quelle est la date butoir de déforestation et la coupe sélective est-elle autorisée ?',
      a: 'La date butoir est le 31 décembre 2020. Le bois doit provenir de terres n’ayant subi ni déforestation ni dégradation forestière (conversion de forêt primaire/naturelle en plantation ou autre terre boisée) après le 31 déc. 2020. L’exploitation sélective légale et durable sous plan d’aménagement, sans changement d’affectation des terres, reste autorisée.',
    },
  },
  {
    id: 'low-vs-standard',
    article: 'Art. 13 vs. Art. 10–11 & C(2025) 3279',
    en: {
      q: 'Which Congo Basin countries are Low Risk vs. Standard Risk, and what changes?',
      a: 'Low Risk (1% EU audit quota): Gabon, Republic of Congo, and Central African Republic. Standard Risk (3% EU audit quota): Cameroon, DR Congo, and Equatorial Guinea. IMPORTANT: Low Risk (Art. 13) ONLY skips the formal Art. 10 risk assessment and Art. 11 risk mitigation steps when no red flags exist. You STILL must collect 100% of Art. 9 geolocation (6 decimals) and 100% of Art. 2(40) national legality documents!',
    },
    fr: {
      q: 'Quels pays du Bassin du Congo sont à risque faible vs standard, et qu’est-ce qui change ?',
      a: 'Risque faible (1 % de contrôles UE) : Gabon, République du Congo, RCA. Risque standard (3 % de contrôles UE) : Cameroun, RDC, Guinée équatoriale. IMPORTANT : Le risque faible (art. 13) dispense uniquement de l’évaluation (art. 10) et de l’atténuation des risques (art. 11) en l’absence d’alerte. La géolocalisation (6 décimales) et les 8 piliers de légalité (art. 2(40)) restent 100 % obligatoires !',
    },
  },
  {
    id: 'geolocation',
    article: 'Art. 2(28), Art. 9(1)(d) & FAQ 1.17–1.18',
    en: {
      q: 'When can we use a single GPS point vs. a full polygon?',
      a: 'Plots strictly under 4 hectares may use a single GPS point [lon, lat]. Plots of 4 hectares or more MUST be mapped as a closed Polygon in WGS84 (EPSG:4326) with at least 6 decimal places, no holes/doughnuts, no crossing lines, and <= 25 MB file size.',
    },
    fr: {
      q: 'Quand peut-on utiliser un simple point GPS plutôt qu’un polygone ?',
      a: 'Les parcelles strictement inférieures à 4 hectares peuvent utiliser un point GPS unique [lon, lat]. Les parcelles de 4 hectares ou plus doivent être fournies sous forme de polygone fermé WGS84 (EPSG:4326) à 6 décimales minimum, sans trous, sans auto-intersection, et <= 25 Mo.',
    },
  },
  {
    id: 'mixing',
    article: 'Art. 9(1)(d) & FAQ 1.18 (Declaration in Excess)',
    articleFr: 'Art. 9(1)(d) & FAQ 1.18 (Déclaration par excès)',
    en: {
      q: 'What if a sawmill or plywood factory mixes logs from multiple plots?',
      a: 'Mass balance (mixing compliant and unknown-origin wood) is strictly forbidden. You have two legal options: (1) Physical segregation by batch/shift, or (2) "Declaration in excess" — listing ALL plots that fed the batch/silo/mill run in the DDS, provided 100% of those plots are traced, verified deforestation-free, and legal (the EU Operator assumes legal liability for every declared plot).',
    },
    fr: {
      q: 'Que faire si une scierie ou usine de contreplaqué mélange des grumes de plusieurs parcelles ?',
      a: 'Le bilan massique (mélanger du bois conforme et d’origine inconnue) est strictement interdit. Deux options légales existent : (1) Ségrégation physique par lot/équipe, ou (2) « Déclaration par excès » — déclarer TOUTES les parcelles ayant alimenté le lot, à condition que 100 % d’entre elles soient tracées, conformes et sans déforestation.',
    },
  },
  {
    id: 'cites',
    article: 'CITES Reg. (EC) 338/97 & EUDR Art. 9(1)(a)',
    en: {
      q: 'How do CITES timber rules interact with EUDR?',
      a: 'They are separate, cumulative checks. CITES Appendix II species (e.g., Afzelia/Doussié, Pterocarpus/Padouk, Khaya/Acajou, Pericopsis elata/Assamela under #17; Guibourtia/Kévazingo under #15) require BOTH an Origin CITES Export Permit AND an EU CITES Import Permit before customs clearance, IN ADDITION to the EUDR DDS. All wood products also require full scientific names.',
    },
    fr: {
      q: 'Comment les règles CITES s’articulent-elles avec l’EUDR ?',
      a: 'Ce sont deux obligations cumulatives. Les essences Annexe II CITES (ex. Doussié/Afzelia, Padouk/Pterocarpus, Acajou/Khaya, Assamela/Pericopsis elata sous #17 ; Kévazingo/Guibourtia sous #15) exigent un permis d’exportation CITES d’origine ET un permis d’importation CITES UE, EN PLUS de la DDR EUDR. Le nom scientifique exact est obligatoire pour tout bois.',
    },
  },
  {
    id: 'roles',
    article: 'Art. 4, Art. 4a, Art. 5 & Art. 7 (Reg. 2025/2650)',
    en: {
      q: 'Who files the DDS in TRACES-NT — the Congo Basin exporter or the EU buyer?',
      a: 'The EU Operator (typically the EU importer placing the product on the EU market for the first time, or a non-EU exporter with an EU EORI/establishment acting as importer) files the DDS in TRACES-NT. Note: Micro/Small Primary Operators (MSPO) simplified declarations (Art. 4a) ONLY apply to operators established in a Low-Risk country placing directly on the EU market—so Congo Basin exporters selling via EU importers do not qualify, and must supply full plot data up-chain. Downstream EU operators/traders only archive and pass on the DDS reference for 5 years (Art. 5).',
    },
    fr: {
      q: 'Qui dépose la DDR dans TRACES-NT : l’exportateur du Bassin du Congo ou l’acheteur UE ?',
      a: 'L’Opérateur UE (généralement l’importateur européen mettant le produit sur le marché de l’UE pour la première fois) dépose la DDR dans TRACES-NT. Note : la déclaration simplifiée MSPO (art. 4a) ne s’applique qu’aux petits producteurs établis dans un pays à risque faible mettant directement sur le marché UE. L’aval UE conserve simplement la référence 5 ans (art. 5).',
    },
  },
];
