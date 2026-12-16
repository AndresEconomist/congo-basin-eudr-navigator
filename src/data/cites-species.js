/**
 * Congo Basin Commercial Timber Species & CITES Status
 * Source: CITES Appendices I, II & III (valid from 5 March 2026) & EUDR Art. 9(1)(a)
 * Note: Under EUDR Art. 9(1)(a) & FAQ 7.27, ALL wood products require full scientific names.
 */

export const CONGO_TIMBER_SPECIES = [
  {
    id: 'okoume',
    tradeName: 'Okoumé',
    scientificName: 'Aucoumea klaineana',
    citesAppendix: 'None',
    annotation: null,
    countries: ['GA', 'CG', 'GQ', 'CM'],
    en: {
      statusLabel: 'Not CITES-listed',
      guidance: 'No CITES permit needed. Still requires full scientific name (Aucoumea klaineana) on the EUDR Due Diligence Statement and 100% EUDR geolocation + legality proof.',
    },
    fr: {
      statusLabel: 'Non listé CITES',
      guidance: 'Aucun permis CITES requis. Le nom scientifique complet (Aucoumea klaineana) reste obligatoire dans la Déclaration de Diligence Raisonnée (DDR) avec géolocalisation et preuve de légalité.',
    },
  },
  {
    id: 'sapelli',
    tradeName: 'Sapelli',
    scientificName: 'Entandrophragma cylindricum',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CM', 'CG', 'CD', 'CF', 'GA', 'GQ'],
    en: {
      statusLabel: 'Not CITES-listed (IUCN Vulnerable)',
      guidance: 'No CITES permit needed today, but carefully verify national minimum felling diameters (DME) and annual allowable cut quotas.',
    },
    fr: {
      statusLabel: 'Non listé CITES (Vulnérable UICN)',
      guidance: 'Pas de permis CITES requis aujourd’hui, mais vérifiez strictement les diamètres minimums d’exploitabilité (DME) et les quotas annuels nationaux.',
    },
  },
  {
    id: 'ayous',
    tradeName: 'Ayous / Obeche / Samba',
    scientificName: 'Triplochiton scleroxylon',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CM', 'CG', 'CF', 'CD', 'GQ'],
    en: {
      statusLabel: 'Not CITES-listed',
      guidance: 'No CITES permit needed. Common in mixed sawmill batches—ensure physical segregation or full plot declaration for every lot.',
    },
    fr: {
      statusLabel: 'Non listé CITES',
      guidance: 'Aucun permis CITES requis. Fréquent dans les lots mixtes de scierie : assurez la ségrégation physique ou déclarez toutes les parcelles du lot.',
    },
  },
  {
    id: 'azobe',
    tradeName: 'Azobé / Bongossi',
    scientificName: 'Lophira alata',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CM', 'GA', 'CG', 'GQ', 'CD'],
    en: {
      statusLabel: 'Not CITES-listed',
      guidance: 'No CITES permit needed. Popular for marine/railway works in the EU; verify concession & transport waybill.',
    },
    fr: {
      statusLabel: 'Non listé CITES',
      guidance: 'Aucun permis CITES requis. Très utilisé pour les ouvrages maritimes/ferroviaires dans l’UE ; vérifiez le permis de coupe et la lettre de voiture.',
    },
  },
  {
    id: 'tali',
    tradeName: 'Tali',
    scientificName: 'Erythrophleum ivorense / suaveolens',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CM', 'GA', 'CG', 'GQ', 'CD', 'CF'],
    en: {
      statusLabel: 'Not CITES-listed',
      guidance: 'No CITES permit needed. Specify exact species (E. ivorense or E. suaveolens) for the DDS.',
    },
    fr: {
      statusLabel: 'Non listé CITES',
      guidance: 'Aucun permis CITES requis. Précisez l’espèce exacte (E. ivorense ou E. suaveolens) pour la DDR.',
    },
  },
  {
    id: 'doussie',
    tradeName: 'Doussié / Afzelia',
    scientificName: 'Afzelia spp. (A. africana, A. bipindensis, A. pachyloba)',
    citesAppendix: 'II',
    annotation: '#17',
    countries: ['CM', 'GA', 'CG', 'CD', 'CF', 'GQ'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #17)',
      guidance: 'MANDATORY: Needs BOTH an Origin CITES Export Permit (with Non-Detriment Finding) AND an EU CITES Import Permit before customs clearance. Covers logs, sawnwood, veneer, plywood, and transformed wood (#17).',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17)',
      guidance: 'OBLIGATOIRE : Exige à la fois un Permis d’Exportation CITES du pays d’origine (avec Avis de Commerce Non Préjudiciable) ET un Permis d’Importation CITES de l’UE avant dédouanement. Couvre grumes, sciages, placages, contreplaqués et bois transformés (#17).',
    },
  },
  {
    id: 'padouk',
    tradeName: 'Padouk / African Rosewood / Mukula',
    scientificName: 'Pterocarpus spp. (P. soyauxii, P. tinctorius, P. erinaceus)',
    citesAppendix: 'II',
    annotation: '#17',
    countries: ['CM', 'GA', 'CG', 'CD', 'CF', 'GQ'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #17)',
      guidance: 'MANDATORY: African populations of Pterocarpus spp. are CITES Appendix II. Requires CITES Export Permit + EU Import Permit. High customs scrutiny—verify national export quotas.',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17)',
      guidance: 'OBLIGATOIRE : Les populations africaines de Pterocarpus spp. sont inscrites à l’Annexe II CITES. Permis d’exportation CITES + permis d’importation UE exigés. Forte vigilance douanière : vérifiez les quotas nationaux.',
    },
  },
  {
    id: 'khaya',
    tradeName: 'Acajou d’Afrique / African Mahogany',
    scientificName: 'Khaya spp. (K. anthotheca, K. ivorensis, K. grandifoliola)',
    citesAppendix: 'II',
    annotation: '#17',
    countries: ['CM', 'GA', 'CG', 'CD', 'CF', 'GQ'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #17)',
      guidance: 'MANDATORY: African Khaya populations require CITES Export Permit + EU Import Permit. Covers logs, sawnwood, veneer, plywood, and transformed wood (#17).',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17)',
      guidance: 'OBLIGATOIRE : Les populations africaines de Khaya exigent un permis d’exportation CITES + un permis d’importation UE. Couvre grumes, sciages, placages, contreplaqués et bois transformés (#17).',
    },
  },
  {
    id: 'afrormosia',
    tradeName: 'Assamela / Afrormosia',
    scientificName: 'Pericopsis elata',
    citesAppendix: 'II',
    annotation: '#17',
    countries: ['CM', 'CG', 'CD', 'CF'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #17)',
      guidance: 'MANDATORY & HIGH RISK: Pericopsis elata has strict CITES quotas and zero-quota/suspension risks in several jurisdictions. Requires valid CITES Export Permit + EU Import Permit.',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17)',
      guidance: 'OBLIGATOIRE & RISQUE ÉLEVÉ : Pericopsis elata est soumis à des quotas CITES stricts et à des risques de suspension dans plusieurs pays. Permis d’exportation CITES + permis d’importation UE indispensables.',
    },
  },
  {
    id: 'kevazingo',
    tradeName: 'Kévazingo / Bubinga',
    scientificName: 'Guibourtia demeusei, G. pellegriniana, G. tessmannii',
    citesAppendix: 'II',
    annotation: '#15',
    countries: ['GA', 'CM', 'CG', 'GQ', 'CD'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #15)',
      guidance: 'MANDATORY & STRICT BAN CHECK: Listed under CITES App II (#15, covers almost all parts/derivatives including finished furniture up to 10 kg/item limit rules). Note: Gabon and others enforce strict national bans or CITES zero-export controls on Kévazingo—check national legality first!',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #15)',
      guidance: 'OBLIGATOIRE & CONTRÔLE D’INTERDICTION : Inscrit à l’Annexe II CITES (#15, couvre presque tous les produits dérivés). Attention : le Gabon et d’autres pays appliquent des moratoires ou interdictions nationales strictes sur le Kévazingo — vérifiez d’abord la légalité nationale !',
    },
  },
  {
    id: 'wenge',
    tradeName: 'Wengé',
    scientificName: 'Millettia laurentii',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CD', 'CG', 'CM', 'GA', 'GQ'],
    en: {
      statusLabel: 'Not CITES-listed (IUCN Endangered)',
      guidance: 'Not CITES-listed, but IUCN Endangered. High reputational & Art. 10 risk scrutiny in DRC and Republic of Congo—verify full concession legality.',
    },
    fr: {
      statusLabel: 'Non listé CITES (En danger UICN)',
      guidance: 'Non listé CITES, mais classé En danger par l’UICN. Forte vigilance au titre de l’art. 10 en RDC et au Congo : vérifiez l’intégralité de la légalité forestière.',
    },
  },
  {
    id: 'other_wood',
    tradeName: 'Other / Mixed Tropical Hardwood',
    scientificName: 'Specify exact species (Art. 9(1)(a))',
    citesAppendix: 'Check',
    annotation: null,
    countries: ['CM', 'GA', 'CG', 'CD', 'CF', 'GQ'],
    en: {
      statusLabel: 'Verify Scientific Name & CITES',
      guidance: 'Never ship as "mixed tropical hardwood" without listing every species’ scientific name (e.g. via EPPO) and checking each one against CITES Appendices I–III.',
    },
    fr: {
      statusLabel: 'Vérifier nom scientifique & CITES',
      guidance: 'N’expédiez jamais sous l’appellation « bois tropicaux divers » sans indiquer le nom scientifique de chaque essence (base OEPP/EPPO) et vérifier les Annexes I–III CITES.',
    },
  },
];
