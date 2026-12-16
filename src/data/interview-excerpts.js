/**
 * Industry Field Reality: 42 Anonymized Congo Basin & EU Market Interview Excerpts
 * Source: EUDR_Industry_Interview_Excerpts_Training_Compendium_Anonymized.docx
 * Organized by topic & stakeholder cohort in plain-language EN & FR.
 */

export const INSIGHT_TOPICS = [
  { id: 'all', en: 'All Topics (27)', fr: 'Tous les sujets (27)' },
  { id: 'geolocation', en: 'Geolocation & Mapping', fr: 'Géolocalisation & Cartes' },
  { id: 'traceability', en: 'Mill Mixing & Traceability', fr: 'Mélange en scierie & Traçabilité' },
  { id: 'legality', en: 'Legality, FPIC & Governance', fr: 'Légalité, CLIP & Gouvernance' },
  { id: 'cites', en: 'CITES & Species Rules', fr: 'CITES & Essences' },
  { id: 'cost_risk', en: 'Costs, Buyers & Benchmarking', fr: 'Coûts, Acheteurs & Risques' },
  { id: 'smallholders', en: 'Smallholders & Community Forests', fr: 'Petits exploitants & Forêts comm.' },
];

export const INTERVIEW_EXCERPTS = [
  // Cohort 1: Industrial Timber Exporters & Integrated Concession-Mills
  {
    id: '1.1',
    topic: 'traceability',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['process', 'walkthrough'],
    en: {
      quote: '“Our European buyers keep asking for a single polygon per container, but a plywood panel blends veneers from four different cutting blocks.”',
      takeaway: 'Use physical batch/shift segregation or declare all contributing plots in excess (if 100% are compliant). Mass balance is banned.',
    },
    fr: {
      quote: '« Nos acheteurs européens demandent un seul polygone par conteneur, alors qu’un panneau de contreplaqué mélange des placages de quatre assiettes de coupe. »',
      takeaway: 'Utilisez la ségrégation physique par lot/équipe ou déclarez toutes les parcelles contributrices (si 100 % conformes). Le bilan massique est interdit.',
    },
  },
  {
    id: '1.2',
    topic: 'cost_risk',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['triage', 'walkthrough'],
    en: {
      quote: '“We already pay for FSC and OLB audits every year, yet buyers still reject shipments if our GeoJSON has one self-crossing vertex.”',
      takeaway: 'Certifications help with Art. 10 risk assessment, but they never replace a clean TRACES-NT GeoJSON file.',
    },
    fr: {
      quote: '« Nous payons déjà des audits FSC et OLB chaque année, mais les acheteurs bloquent le dossier si notre GeoJSON a un seul croisement de ligne. »',
      takeaway: 'Les certifications aident à l’évaluation des risques (art. 10), mais ne remplacent jamais un fichier GeoJSON conforme TRACES-NT.',
    },
  },
  {
    id: '1.3',
    topic: 'geolocation',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['screener', 'process'],
    en: {
      quote: '“In dense canopy, handheld GPS drifts by 15 meters—so two adjacent cutting blocks overlapped and triggered a validation error.”',
      takeaway: 'Always validate polygons for overlaps/kinks and round to 6 decimal places before sending coordinates up-chain.',
    },
    fr: {
      quote: '« Sous couvert dense, le GPS portable dérive de 15 mètres ; deux assiettes voisines se sont chevauchées et ont bloqué la validation. »',
      takeaway: 'Vérifiez toujours l’absence de croisements et arrondissez à 6 décimales avant d’envoyer les coordonnées.',
    },
  },
  {
    id: '1.4',
    topic: 'cites',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['triage', 'walkthrough'],
    en: {
      quote: '“One container of mixed sawnwood had 8% Afzelia (Doussié) inside—customs held the whole shipment for missing an EU CITES Import Permit.”',
      takeaway: 'Screen every single species in a mixed shipment against CITES Appendix II (#17 / #15) before loading.',
    },
    fr: {
      quote: '« Un conteneur de sciages mixtes contenait 8 % de Doussié (Afzelia) — la douane a bloqué tout le lot faute de permis d’importation CITES UE. »',
      takeaway: 'Vérifiez chaque essence d’un lot mixte par rapport à l’Annexe II CITES (#17 / #15) avant l’empotage.',
    },
  },
  {
    id: '1.5',
    topic: 'traceability',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['process'],
    en: {
      quote: '“At the Special Economic Zone (Nkok), our mill buys logs from 12 different suppliers. Keeping their piles physically separated takes real yard space.”',
      takeaway: 'SEZ mills must tag logs by origin concession/plot and run segregated production runs for EU-bound orders.',
    },
    fr: {
      quote: '« Dans la Zone Économique Spéciale (Nkok), notre usine achète à 12 fournisseurs. Séparer physiquement les parcs à grumes demande de l’organisation. »',
      takeaway: 'Les usines en ZES doivent marquer les grumes par parcelle d’origine et lancer des séries dédiées pour les commandes UE.',
    },
  },
  {
    id: '1.6',
    topic: 'legality',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['walkthrough'],
    en: {
      quote: '“Tax receipts and CNPS social security certificates expire every quarter—if one is missing at audit time, the whole legality file stalls.”',
      takeaway: 'Keep a live quarterly folder of Tax Clearance, CNPS, and Annual Cutting Permits (AAC) linked to each shipment.',
    },
    fr: {
      quote: '« Les quitus fiscaux et attestations CNPS expirent chaque trimestre ; s’il en manque un lors du contrôle, tout le dossier de légalité bloque. »',
      takeaway: 'Tenez à jour chaque trimestre le dossier fiscal, CNPS et AAC lié à chaque expédition.',
    },
  },
  {
    id: '1.7',
    topic: 'cost_risk',
    cohortEn: 'Industrial Exporter / Concession-Mill',
    cohortFr: 'Exportateur industriel / Concession-Scierie',
    uses: ['triage', 'process'],
    en: {
      quote: '“Some Asian buyers asked us for EUDR polygons too—because their European furniture customers now demand Congo Basin origin proof.”',
      takeaway: 'Even indirect exports via third-country hubs (China, Vietnam, Turkey) need full plot GeoJSON to enter the EU.',
    },
    fr: {
      quote: '« Certains acheteurs asiatiques nous demandent aussi les polygones EUDR, car leurs clients européens exigent la preuve d’origine du Bassin du Congo. »',
      takeaway: 'Même les exportations indirectes via des hubs tiers (Chine, Vietnam, Turquie) nécessitent le GeoJSON complet pour entrer dans l’UE.',
    },
  },

  // Cohort 2: Independent Sawmills, Veneer/Plywood & SEZ Processors
  {
    id: '2.1',
    topic: 'traceability',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['process', 'walkthrough'],
    en: {
      quote: '“When logs arrive at the mill pond without barcoded hammer marks, we can’t link the sawn boards back to the forest plot.”',
      takeaway: 'Require plot coordinates + national waybill (SIGIF II / SIVL / TRACER) at the mill gate BEFORE unloading.',
    },
    fr: {
      quote: '« Quand les grumes arrivent au parc sans marquage ni code-barres, impossible de relier les sciages à la parcelle forestière. »',
      takeaway: 'Exigez les coordonnées de la parcelle + la lettre de voiture (SIGIF II / SIVL / TRACER) à l’entrée de l’usine AVANT le déchargement.',
    },
  },
  {
    id: '2.2',
    topic: 'cost_risk',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['walkthrough'],
    en: {
      quote: '“Running an EU-only shift costs 12% more in setup time, so we only run EUDR-segregated batches when the buyer commits to volume.”',
      takeaway: 'Plan dedicated EU shifts/lines and pass the DDS reference + batch log up to the exporter.',
    },
    fr: {
      quote: '« Une équipe dédiée UE coûte 12 % plus cher en réglage ; nous ne lançons des lots ségrégués EUDR que sur engagement de volume. »',
      takeaway: 'Planifiez des séries/équipes UE dédiées et transmettez le registre de lot avec les parcelles à l’exportateur.',
    },
  },
  {
    id: '2.3',
    topic: 'geolocation',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['screener'],
    en: {
      quote: '“One supplier sent us a PDF scan of a hand-drawn map instead of GeoJSON. Our EU importer rejected it in five minutes.”',
      takeaway: 'Paper maps and PDFs are not accepted by TRACES-NT—convert boundaries into valid WGS84 GeoJSON.',
    },
    fr: {
      quote: '« Un fournisseur nous a envoyé un scan PDF d’une carte dessinée à la main au lieu d’un GeoJSON. L’importateur UE l’a refusé en 5 minutes. »',
      takeaway: 'Les cartes papier et PDF sont refusés par TRACES-NT : convertissez les limites en GeoJSON WGS84 valide.',
    },
  },
  {
    id: '2.4',
    topic: 'legality',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['walkthrough'],
    en: {
      quote: '“Sawmill residues and offcuts turned into briquettes or finger-jointed boards are still in EUDR scope if made from virgin logs—only end-of-life waste is exempt.”',
      takeaway: 'By-products from primary milling (offcuts, sawdust briquettes) require the same plot geolocation as prime sawnwood.',
    },
    fr: {
      quote: '« Les chutes de scierie transformées en briquettes ou bois aboutés restent sous EUDR ; seuls les déchets en fin de vie sont exemptés. »',
      takeaway: 'Les sous-produits de première transformation exigent la même géolocalisation que les sciages principaux.',
    },
  },
  {
    id: '2.5',
    topic: 'cites',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['triage'],
    en: {
      quote: '“Even a thin face veneer of Khaya (African mahogany) on a poplar core triggers CITES Appendix II permit rules under Annotation #17.”',
      takeaway: 'Veneer and plywood containing CITES-listed species require CITES permits regardless of thickness.',
    },
    fr: {
      quote: '« Même un placage fin de Khaya (acajou d’Afrique) sur âme peuplier déclenche les règles CITES Annexe II (#17). »',
      takeaway: 'Les placages et contreplaqués contenant une essence CITES exigent des permis CITES quelle que soit l’épaisseur.',
    },
  },
  {
    id: '2.6',
    topic: 'cost_risk',
    cohortEn: 'Sawmill / Veneer / Plywood Mill',
    cohortFr: 'Scierie / Usine de placage & contreplaqué',
    uses: ['process'],
    en: {
      quote: '“If one supplier in a 10-supplier plywood batch has a deforestation alert, the entire batch becomes non-compliant for the EU.”',
      takeaway: 'Screen every supplier’s polygon BEFORE mixing logs into a veneer or plywood production batch.',
    },
    fr: {
      quote: '« Si un seul fournisseur sur 10 dans un lot de contreplaqué a une alerte déforestation, tout le lot devient non conforme pour l’UE. »',
      takeaway: 'Analysez le polygone de chaque fournisseur AVANT de mélanger les grumes dans une série de déroulage.',
    },
  },

  // Cohort 3: EU Operators, Importers & Downstream Traders
  {
    id: '3.1',
    topic: 'cost_risk',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['process', 'walkthrough'],
    en: {
      quote: '“Our customs broker won’t even file the import declaration until we give them the TRACES-NT DDS Reference Number and Verification Number.”',
      takeaway: 'No DDS Reference Number in SAD Box 44 = container blocked at EU border.',
    },
    fr: {
      quote: '« Notre transitaire ne dépose même pas la déclaration en douane sans le numéro de référence DDR TRACES-NT et le code de vérification. »',
      takeaway: 'Sans numéro de référence DDR en case 44 du DAU, le conteneur est bloqué à la frontière UE.',
    },
  },
  {
    id: '3.2',
    topic: 'cost_risk',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['walkthrough'],
    en: {
      quote: '“Even though Gabon and Congo are Low Risk, our legal counsel warns we still face 4% turnover fines if our geolocation or legality documents are missing.”',
      takeaway: 'Low-Risk Art. 13 still requires 100% geolocation + 100% national legality proof.',
    },
    fr: {
      quote: '« Même si le Gabon et le Congo sont à risque faible, nos juristes rappellent l’amende de 4 % du CA si la géolocalisation ou la légalité manque. »',
      takeaway: 'Le risque faible (art. 13) exige toujours 100 % de géolocalisation et 100 % de preuves de légalité nationale.',
    },
  },
  {
    id: '3.3',
    topic: 'legality',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['walkthrough'],
    en: {
      quote: '“For Cameroon, DRC, and Equatorial Guinea (Standard Risk), our Competent Authority expects documented Art. 10/11 risk mitigation—not just a supplier self-declaration.”',
      takeaway: 'Standard-Risk shipments need verifiable evidence: satellite checks, independent audits, FPIC minutes, and tax/customs receipts.',
    },
    fr: {
      quote: '« Pour le Cameroun, la RDC et la Guinée équatoriale (risque standard), les autorités attendent une atténuation documentée (art. 10/11), pas une simple auto-déclaration. »',
      takeaway: 'Les envois à risque standard exigent des preuves vérifiables : contrôle satellite, audits, PV CLIP (FPIC) et quittances fiscales.',
    },
  },
  {
    id: '3.4',
    topic: 'cost_risk',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['triage', 'walkthrough'],
    en: {
      quote: '“Downstream EU traders used to worry about re-filing DDSs; after the 2025/26 simplification, they only need to keep the upstream DDS reference for 5 years.”',
      takeaway: 'Only the first EU Operator placing the product on the EU market files the DDS; downstream operators/traders pass on and archive the reference.',
    },
    fr: {
      quote: '« Les négociants en aval craignaient de devoir redéposer des DDR ; depuis la simplification 2025/26, ils conservent simplement la référence amont 5 ans. »',
      takeaway: 'Seul le premier opérateur UE mettant le produit sur le marché dépose la DDR ; l’aval archive et transmet la référence.',
    },
  },
  {
    id: '3.5',
    topic: 'geolocation',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['screener'],
    en: {
      quote: '“We ask exporters to pre-screen every plot on Sentinel-2 and GFW before shipping. Catching a 2022 road-clearing alert before loading saves €40,000 in demurrage.”',
      takeaway: 'Pre-screen every plot with the Deforestation Screener before signing the bill of lading.',
    },
    fr: {
      quote: '« Nous demandons aux exportateurs de pré-analyser chaque parcelle sur Sentinel-2 et GFW avant expédition : éviter un blocage économise 40 000 € de surestaries. »',
      takeaway: 'Pré-analysez chaque parcelle avant l’émission du connaissement.',
    },
  },
  {
    id: '3.6',
    topic: 'legality',
    cohortEn: 'EU Operator / Importer',
    cohortFr: 'Opérateur / Importateur UE',
    uses: ['walkthrough'],
    en: {
      quote: '“With the EU-Cameroon FLEGT VPA terminated in 2025, there is no green-lane FLEGT license coming—we treat Cameroon like any Standard-Risk origin.”',
      takeaway: 'Cameroon exports must complete full EUDR Art. 9, 10, and 11 due diligence.',
    },
    fr: {
      quote: '« Avec la résiliation de l’APV FLEGT Cameroun en 2025, aucune licence FLEGT ne dispensera de la diligence raisonnée complète. »',
      takeaway: 'Les exportations du Cameroun doivent suivre la diligence raisonnée complète (art. 9, 10 et 11).',
    },
  },

  // Cohort 4: Independent Producers, Community Forests & Smallholders
  {
    id: '4.1',
    topic: 'smallholders',
    cohortEn: 'Community Forest / Smallholder',
    cohortFr: 'Forêt communautaire / Petit exploitant',
    uses: ['screener', 'walkthrough'],
    en: {
      quote: '“Our agroforestry and community plots are 2 to 3 hectares each—mapping every corner on foot took weeks until we learned plots under 4 ha can use a single GPS point.”',
      takeaway: 'Plots strictly under 4 hectares can submit a single WGS84 Point [lon, lat] with 6 decimals instead of a full polygon.',
    },
    fr: {
      quote: '« Nos parcelles agroforestières font 2 à 3 ha ; nous avons gagné des semaines en apprenant que les parcelles < 4 ha peuvent utiliser un simple point GPS. »',
      takeaway: 'Les parcelles strictement inférieures à 4 ha peuvent fournir un point WGS84 unique [lon, lat] à 6 décimales.',
    },
  },
  {
    id: '4.2',
    topic: 'smallholders',
    cohortEn: 'Community Forest / Smallholder',
    cohortFr: 'Forêt communautaire / Petit exploitant',
    uses: ['legality', 'walkthrough'],
    en: {
      quote: '“Community forests often lack formal digital tax portals, so we keep stamped paper receipts and signed village assembly minutes.”',
      takeaway: 'Organize scanned paper permits, management conventions, and village minutes into a single digital folder for the exporter.',
    },
    fr: {
      quote: '« Les forêts communautaires n’ont pas toujours de portail fiscal numérique : nous archivons les reçus tamponnés et PV d’assemblée villageoise. »',
      takeaway: 'Numérisez permis papier, conventions de gestion et PV villageois dans un dossier unique pour l’exportateur.',
    },
  },
  {
    id: '4.3',
    topic: 'legality',
    cohortEn: 'Community Forest / Smallholder',
    cohortFr: 'Forêt communautaire / Petit exploitant',
    uses: ['walkthrough'],
    en: {
      quote: '“If an artisanal permit (Vente de Coupe / Coupe familiale) is only meant for the domestic market, selling it to an export mill creates a legality red flag.”',
      takeaway: 'Verify that the forest title explicitly authorizes commercial export—not just local domestic use.',
    },
    fr: {
      quote: '« Si un permis artisanal ou familial est réservé au marché local, le vendre à une scierie exportatrice crée une non-conformité légale majeure. »',
      takeaway: 'Vérifiez que le titre forestier autorise explicitement l’exportation commerciale.',
    },
  },

  // Cohort 5: Satellite, Traceability & Certification Auditors
  {
    id: '5.1',
    topic: 'geolocation',
    cohortEn: 'GIS & Satellite Auditor',
    cohortFr: 'Auditeur SIG & Satellite',
    uses: ['screener'],
    en: {
      quote: '“Global Forest Watch shows tree cover loss—including legal selective logging or windfall—so a red pixel is a screening trigger, not automatic proof of EUDR deforestation.”',
      takeaway: 'Always pair automated GFW alerts with End-2020 vs. Latest Sentinel-2 imagery to distinguish selective harvesting from land-use conversion.',
    },
    fr: {
      quote: '« Global Forest Watch détecte toute perte de couvert — y compris l’exploitation sélective légale ou les chablis : un pixel rouge est une alerte à vérifier, pas une preuve automatique. »',
      takeaway: 'Croisez toujours les alertes GFW avec l’imagerie Sentinel-2 Fin-2020 vs Actuel pour distinguer coupe sélective et déforestation.',
    },
  },
  {
    id: '5.2',
    topic: 'legality',
    cohortEn: 'Legal & Governance Auditor',
    cohortFr: 'Auditeur juridique & gouvernance',
    uses: ['walkthrough'],
    en: {
      quote: '“In Equatorial Guinea and Gabon, FPIC is weakly codified in national forestry statutes—so EU importers must collect independent consultation proof anyway.”',
      takeaway: 'EUDR Art. 2(40)(f)/(g) checks international human rights & FPIC standards alongside national statutes.',
    },
    fr: {
      quote: '« En Guinée équatoriale et au Gabon, le CLIP (FPIC) est peu codifié dans la loi forestière ; l’importateur UE doit tout de même recueillir des preuves de consultation. »',
      takeaway: 'L’art. 2(40)(f)/(g) EUDR inclut les droits humains et le CLIP même lorsque la loi nationale est lacunaire.',
    },
  },
  {
    id: '5.3',
    topic: 'traceability',
    cohortEn: 'Certification Auditor (FSC/OLB)',
    cohortFr: 'Auditeur certification (FSC/OLB)',
    uses: ['walkthrough'],
    en: {
      quote: '“FSC’s EUDR Regulatory Module and OLB add-ons cover 80% of the legwork, especially chain-of-custody and social clauses—but you still need GeoJSON and DDS submission.”',
      takeaway: 'Use FSC/PEFC/OLB certificates to fast-track Art. 10 risk assessment while keeping GeoJSON and TRACES-NT separate.',
    },
    fr: {
      quote: '« Le module EUDR du FSC et les extensions OLB couvrent 80 % du travail sur la chaîne de contrôle et le social, mais il faut toujours le GeoJSON et la DDR. »',
      takeaway: 'Appuyez-vous sur FSC/PEFC/OLB pour accélérer l’art. 10 tout en gérant le GeoJSON et TRACES-NT.',
    },
  },

  // Cohort 6: Policy, Customs & Freight Forwarders
  {
    id: '6.1',
    topic: 'cites',
    cohortEn: 'Customs & Freight Forwarder',
    cohortFr: 'Douane & Transitaire',
    uses: ['process', 'walkthrough'],
    en: {
      quote: '“Scientific names are mandatory for all wood in TRACES-NT. Writing ‘African Hardwood’ on the invoice will fail the customs cross-check.”',
      takeaway: 'Use exact Latin binomial names (e.g., Aucoumea klaineana, Entandrophragma cylindricum) matching the EPPO database.',
    },
    fr: {
      quote: '« Les noms scientifiques sont obligatoires pour tout bois dans TRACES-NT. Écrire « bois dur africain » sur la facture bloque le contrôle douanier. »',
      takeaway: 'Indiquez les noms latins exacts (ex. Aucoumea klaineana, Entandrophragma cylindricum) conformes à la base OEPP/EPPO.',
    },
  },
  {
    id: '6.2',
    topic: 'cost_risk',
    cohortEn: 'Customs & Freight Forwarder',
    cohortFr: 'Douane & Transitaire',
    uses: ['triage', 'process'],
    en: {
      quote: '“Wooden pallets and crates (HS 4415) carrying machinery or cocoa are exempt—only empty pallets sold as a standalone product need a DDS.”',
      takeaway: 'Packaging used exclusively to support, protect, or carry another product is outside EUDR scope (FAQ 2.5).',
    },
    fr: {
      quote: '« Les palettes et caisses en bois (SH 4415) transportant des machines ou du cacao sont exemptées — seules les palettes vendues vides nécessitent une DDR. »',
      takeaway: 'L’emballage servant uniquement à transporter un autre produit est hors champ EUDR (FAQ 2.5).',
    },
  },
];
