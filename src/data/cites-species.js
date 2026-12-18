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
      statusLabel: 'Non inscrite CITES',
      guidance: 'Aucun permis CITES requis. Le nom scientifique complet (Aucoumea klaineana) reste obligatoire dans la déclaration de diligence raisonnée (DDR), avec géolocalisation et preuve de légalité.',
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
      statusLabel: 'Non inscrite CITES (Vulnérable UICN)',
      guidance: 'Aucun permis CITES requis aujourd’hui, mais vérifiez strictement les diamètres minimums d’exploitabilité (DME) et les quotas annuels nationaux.',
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
      statusLabel: 'Non inscrite CITES',
      guidance: 'Aucun permis CITES requis. Fréquent dans les lots mixtes de scierie : assurez la séparation physique des lots ou déclarez toutes les parcelles d’origine.',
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
      statusLabel: 'Non inscrite CITES',
      guidance: 'Aucun permis CITES requis. Très utilisé pour les ouvrages maritimes et ferroviaires dans l’UE ; vérifiez le permis de coupe et la lettre de voiture.',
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
      statusLabel: 'Non inscrite CITES',
      guidance: 'Aucun permis CITES requis. Précisez l’espèce exacte (E. ivorense ou E. suaveolens) dans la DDR.',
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
      statusLabel: 'CITES Appendix II (Annotation #17 — African populations)',
      guidance: 'MANDATORY: Needs BOTH an Origin CITES Export Permit (with Non-Detriment Finding) AND an EU CITES Import Permit before customs clearance. Covers logs, sawnwood, veneer, plywood, and transformed wood (HS 44.09) under #17 — finished wooden furniture is excluded from CITES #17 (though still covered by EUDR).',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17 — populations africaines)',
      guidance: 'OBLIGATOIRE : exige à la fois un permis d’exportation CITES du pays d’origine (avec avis de commerce non préjudiciable — ACNP) ET un permis d’importation CITES de l’UE avant le dédouanement. Couvre les grumes, sciages, placages, contreplaqués et bois profilés (SH 44.09) — les meubles finis en bois sont exclus de CITES #17, mais restent soumis au RDUE.',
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
      statusLabel: 'CITES Appendix II (Annotation #17 — African populations)',
      guidance: 'MANDATORY: African populations of Pterocarpus spp. are CITES Appendix II (#17: logs, sawnwood, veneer, plywood, and HS 44.09 transformed wood; finished furniture excluded from CITES #17 but still under EUDR). Requires CITES Export Permit + EU Import Permit. Verify national export quotas.',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17 — populations africaines)',
      guidance: 'OBLIGATOIRE : les populations africaines de Pterocarpus spp. sont inscrites à l’Annexe II CITES (#17 : grumes, sciages, placages, contreplaqués et bois profilés SH 44.09 ; meubles finis exclus de CITES #17 mais soumis au RDUE). Permis d’exportation CITES et permis d’importation UE exigés ; vérifiez les quotas nationaux.',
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
      statusLabel: 'CITES Appendix II (Annotation #17 — African populations)',
      guidance: 'MANDATORY: African Khaya populations require CITES Export Permit + EU Import Permit. Covers logs, sawnwood, veneer, plywood, and transformed wood (HS 44.09) — finished wooden furniture is excluded from CITES #17 (still covered by EUDR).',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17 — populations africaines)',
      guidance: 'OBLIGATOIRE : les populations africaines de Khaya exigent un permis d’exportation CITES et un permis d’importation UE. Couvre les grumes, sciages, placages, contreplaqués et bois profilés (SH 44.09) — les meubles finis sont exclus de CITES #17, mais restent soumis au RDUE.',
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
      guidance: 'MANDATORY & HIGH RISK: Pericopsis elata has strict CITES quotas and zero-quota/suspension risks in several jurisdictions. Requires valid CITES Export Permit + EU Import Permit for logs, sawnwood, veneer, plywood, and HS 44.09 transformed wood (finished furniture excluded from CITES #17, still covered by EUDR).',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #17)',
      guidance: 'OBLIGATOIRE ET RISQUE ÉLEVÉ : Pericopsis elata est soumis à des quotas CITES stricts et à des risques de suspension dans plusieurs pays. Permis d’exportation CITES et permis d’importation UE indispensables pour les grumes, sciages, placages, contreplaqués et bois profilés SH 44.09 (meubles finis exclus de CITES #17, mais soumis au RDUE).',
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
      guidance: 'MANDATORY & STRICT BAN CHECK: Listed under CITES App II (#15 — covers virtually all parts & derivatives including finished products; the small finished-product exemption is max 10 kg per listed species per SHIPMENT, NOT per item, per CITES Interpretation §8). Note: Gabon and other states enforce strict national bans or CITES zero-export controls on Kévazingo—verify national legality first!',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #15)',
      guidance: 'OBLIGATOIRE — CONTRÔLE D’INTERDICTION : inscrit à l’Annexe II CITES (#15 — couvre la quasi-totalité des produits finis et dérivés ; l’exemption pour petits produits finis est plafonnée à 10 kg par espèce inscrite et par EXPÉDITION, et NON par article, selon le § 8 de l’interprétation CITES). Attention : le Gabon et d’autres États appliquent des moratoires nationaux stricts sur le Kévazingo.',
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
      statusLabel: 'Non inscrite CITES (En danger UICN)',
      guidance: 'Non inscrite aux Annexes CITES, mais classée En danger par l’UICN. Vigilance renforcée au titre de l’art. 10 en RDC et en République du Congo : vérifiez l’intégralité de la légalité forestière.',
    },
  },
  {
    id: 'prunus_africana',
    tradeName: 'Pygeum / African Cherry',
    scientificName: 'Prunus africana',
    citesAppendix: 'II',
    annotation: '#4',
    countries: ['CM', 'CD', 'GQ'],
    en: {
      statusLabel: 'CITES Appendix II (Annotation #4)',
      guidance: 'MANDATORY: Prunus africana (bark & wood derivatives) is listed under CITES Appendix II (#4) with strict national quotas in Cameroon and DRC. Requires CITES Export Permit + EU Import Permit.',
    },
    fr: {
      statusLabel: 'Annexe II CITES (Annotation #4)',
      guidance: 'OBLIGATOIRE : Prunus africana (écorce et dérivés bois) est inscrit à l’Annexe II CITES (#4), avec des quotas nationaux stricts au Cameroun et en RDC. Permis d’exportation CITES et permis d’importation UE requis.',
    },
  },
  {
    id: 'ebene',
    tradeName: 'Ébène d’Afrique / African Ebony (Mainland)',
    scientificName: 'Diospyros crassiflora',
    citesAppendix: 'None',
    annotation: null,
    countries: ['CM', 'GA', 'CG', 'GQ', 'CD'],
    en: {
      statusLabel: 'Not CITES-listed (Mainland Africa; Madagascar Diospyros is App. II #5)',
      guidance: 'Mainland Congo Basin Diospyros crassiflora is NOT CITES-listed (only Madagascar populations of Diospyros spp. are listed under CITES Appendix II #5). Declare full scientific name (Diospyros crassiflora) and country of origin clearly on the DDS.',
    },
    fr: {
      statusLabel: 'Non inscrite CITES (Afrique continentale ; Diospyros de Madagascar = Ann. II #5)',
      guidance: 'Diospyros crassiflora du Bassin du Congo n’est PAS inscrit aux Annexes CITES (seules les populations de Madagascar de Diospyros spp. relèvent de l’Annexe II #5). Indiquez clairement Diospyros crassiflora et le pays d’origine dans la DDR.',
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
      guidance: 'Never ship as "mixed tropical hardwood" without listing every species’ full scientific name (Art. 9(1)(a); for composite wood with variable inputs, list all potential species per Guidance §9) and checking each on Species+ (CITES Appendices I–III).',
    },
    fr: {
      statusLabel: 'Vérifier nom scientifique et CITES',
      guidance: 'N’expédiez jamais sous l’appellation « bois tropicaux divers » sans indiquer le nom scientifique complet de chaque essence (art. 9, par. 1, point a) ; pour les bois composites à mélange variable, énumérez toutes les essences potentielles selon les Orientations, § 9) et sans vérifier chaque essence sur Species+ (Annexes I–III CITES).',
    },
  },
];
