/**
 * Role Responsibilities & Value-Chain Handover Guide (EN & FR)
 * Shown when a user picks a role, before jumping into the Compliance Pack.
 */

export const ROLE_RESPONSIBILITIES = {
  importer: {
    en: {
      headline: 'EU Operator / Importer — Legal Accountability & TRACES-NT Filing',
      summary:
        'You place the timber on the EU market for the first time. EU Customs checks your Due Diligence Statement (DDS) Reference Number in SAD Box 44, and you hold full legal responsibility (maximum fines set at least at 4% of EU annual turnover, plus confiscation & market bans under Art. 25).',
      collectUpstream: [
        'Clean WGS84 GeoJSON (≥ 6 decimals, polygons for plots > 4 ha) for every plot contributing to the shipment',
        'Exact botanical scientific names (Art. 9(1)(a)), HS/CN codes, harvest date/time range (Art. 9(1)(d)), plus CITES Export + EU Import permits if listed',
        'Targeted national legality summary pack (not a 500 MB unindexed dump)',
        'Evidence of zero deforestation AND zero forest degradation after 31 Dec 2020 (Art. 2(13)(b))',
      ],
      doInHouse: [
        'Verify GeoJSON geometry & cross-check plots against deforestation/degradation alerts',
        'Complete Art. 10/11 risk assessment & mitigation for Standard-Risk origins (non-SME operators must also appoint a management-level compliance officer, independent audit function under Art. 11(2), and publish an annual report under Art. 12(3))',
        'Submit the DDS in TRACES-NT BEFORE customs clearance & archive all evidence for 5 years (note: customs release is NOT proof of EUDR compliance, Art. 26(10))',
      ],
      handoverDownstream: [
        'Provide the TRACES-NT DDS Reference Number to your customs broker (SAD Box 44) and your immediate (first) downstream EU buyer (who archives it for 5 years)',
        'Post-Reg. (EU) 2025/2650 (Art. 4(7) & Art. 5): Downstream operators/traders do NOT submit a DDS or pass DDS references further down the chain (subsequent actors keep direct B2B supplier/customer identities; non-SME downstream actors register in TRACES-NT). Downstream re-exports use a dedicated TARIC code (Art. 26(4)).',
      ],
    },
    fr: {
      headline: 'Opérateur / Importateur UE — Responsabilité juridique et dépôt sur TRACES',
      summary:
        'Vous mettez le bois sur le marché de l’UE pour la première fois. La douane vérifie votre numéro de référence DDR en case 44 du DAU, et vous assumez la pleine responsabilité juridique (amendes maximales d’au moins 4 % du chiffre d’affaires annuel dans l’UE, plus confiscation et interdictions au titre de l’art. 25).',
      collectUpstream: [
        'GeoJSON WGS84 propre (≥ 6 décimales, polygones pour les parcelles > 4 ha) pour chaque parcelle du lot',
        'Noms scientifiques botaniques complets (art. 9, par. 1, point a)), codes SH/NC, date ou période de récolte (art. 9, par. 1, point d)), plus permis CITES d’exportation et d’importation UE si l’essence est inscrite',
        'Dossier national de légalité structuré et ciblé (et non un envoi brut de 500 Mo / 100 documents)',
        'Preuves d’absence de déforestation ET de dégradation forestière après le 31 déc. 2020 (art. 2, point 13) b))',
      ],
      doInHouse: [
        'Vérifier la géométrie GeoJSON et croiser les parcelles avec les alertes de déforestation et de dégradation',
        'Réaliser l’évaluation et l’atténuation des risques (art. 10 et 11) pour les origines à risque standard (les opérateurs non-PME doivent aussi désigner un responsable de la conformité au niveau de la direction, une fonction d’audit indépendante au titre de l’art. 11, par. 2, et publier un rapport annuel au titre de l’art. 12, par. 3)',
        'Soumettre la DDR dans le Système d’information RDUE (TRACES) AVANT le dédouanement et archiver les pièces 5 ans (remarque : la mise en libre pratique ne vaut pas preuve de conformité au RDUE, art. 26, par. 10)',
      ],
      handoverDownstream: [
        'Fournir le numéro de référence DDR au commissionnaire en douane (case 44 du DAU) et au premier acheteur UE en aval (qui l’archive 5 ans)',
        'Règl. (UE) 2025/2650 (art. 4, par. 7, et art. 5) : les opérateurs en aval et les commerçants ne déposent pas de DDR et ne transmettent plus la référence DDR plus loin dans la chaîne (les acteurs suivants conservent les identités B2B ; les acteurs en aval non-PME s’enregistrent sur TRACES). Les réexportations en aval utilisent un code TARIC dédié (art. 26, par. 4).',
      ],
    },
  },
  exporter: {
    en: {
      headline: 'Congo Basin Exporter — The Data Aggregator & Compliance Gatekeeper',
      summary:
        'You do not file in TRACES-NT yourself, but your EU buyer cannot clear customs without your structured data pack. Caution (Art. 7): if a non-EU exporter obtains an EU EORI to place timber on the EU market directly (e.g., DDP), BOTH the exporter AND the first EU-established buyer become upstream operators and must each file a separate DDS.',
      collectUpstream: [
        'Plot GeoJSON + Annual Cutting Permit (AAC) from every supplying concession or mill',
        'National traceability waybills (SIGIF II / SIVL / TRACER / shipping guides)',
        'Up-to-date quarterly tax clearance, social security (CNPS / CNSS / INSESO per country), and CITES Export Permit',
      ],
      doInHouse: [
        'Screen every supplier plot on satellite imagery BEFORE loading containers',
        'Reconcile container volume & species scientific names against mill batch logs',
        'Package a clean, targeted summary dossier instead of dumping raw folders',
      ],
      handoverDownstream: [
        'One unified Up-Chain EUDR Pack (verified GeoJSON + species list + legality summary)',
        'CITES Export Permit & Certificate of Origin ahead of vessel arrival',
      ],
    },
    fr: {
      headline: 'Exportateur Bassin du Congo — Assembleur des preuves et garant avant l’empotage',
      summary:
        'Vous ne déposez pas la DDR dans TRACES vous-même, mais votre acheteur européen ne pourra pas dédouaner sans votre dossier structuré. Attention (art. 7) : si un exportateur hors UE utilise un numéro EORI UE pour mettre le bois sur le marché (ex. vente DDP), l’exportateur ET le premier acheteur établi dans l’UE sont tous deux considérés comme opérateurs et doivent chacun déposer une DDR distincte.',
      collectUpstream: [
        'GeoJSON des parcelles et Autorisation Annuelle de Coupe (AAC) de chaque concession ou scierie fournisseuse',
        'Lettres de voiture nationales (SIGIF II / SIVL / TRACER / feuilles de route)',
        'Quitus fiscal trimestriel, attestation de sécurité sociale (CNPS / CNSS / INSESO selon le pays) et permis d’exportation CITES le cas échéant',
      ],
      doInHouse: [
        'Vérifier chaque parcelle fournisseur sur imagerie satellite AVANT l’empotage des conteneurs',
        'Rapprocher les volumes empotés et les noms scientifiques des registres de production de la scierie',
        'Constituer une synthèse propre et ciblée plutôt qu’un dossier brut non indexé',
      ],
      handoverDownstream: [
        'Un dossier RDUE unifié (GeoJSON vérifié + liste des essences + synthèse de légalité)',
        'Permis d’exportation CITES et certificat d’origine avant l’arrivée du navire',
      ],
    },
  },
  mill: {
    en: {
      headline: 'Sawmill / Veneer / Plywood Mill — Physical Segregation & Batch Linking',
      summary:
        'Mills are where wood from multiple concessions often mixes. Under EUDR, mass balance is banned—every EU-bound batch must trace back to 100% verified plots.',
      collectUpstream: [
        'Accept NO logs at the mill gate without plot GeoJSON + valid national transport waybill',
        'Verify that artisanal or domestic-only permits are NOT mixed into EU export batches',
      ],
      doInHouse: [
        'Tag log decks by origin plot & run physically segregated shifts for EU orders (or log all contributing plots for "declaration in excess")',
        'Maintain input-to-output volume reconciliation & labour/environmental permits',
      ],
      handoverDownstream: [
        'Mill batch sheet linking each sawnwood/plywood bundle to its exact input plot IDs',
        'GeoJSON files for all contributing plots + mill tax/environmental certificates',
      ],
    },
    fr: {
      headline: 'Scierie / Usine de placage et contreplaqué — Séparation physique des lots et traçabilité usine',
      summary:
        'L’usine est le maillon où les bois issus de plusieurs parcelles risquent d’être mélangés. Le bilan massique étant interdit par le RDUE, chaque lot destiné à l’UE doit être relié à 100 % de parcelles vérifiées.',
      collectUpstream: [
        'Refuser toute grume à l’entrée du parc à grumes sans GeoJSON de parcelle et lettre de voiture valide',
        'Vérifier qu’aucun titre artisanal réservé au marché domestique n’entre dans un lot destiné à l’UE',
      ],
      doInHouse: [
        'Identifier les lots sur parc à grumes par parcelle et lancer des campagnes de sciage dédiées UE (ou déclarer toutes les parcelles du lot en « déclaration par excès »)',
        'Tenir le bilan matière (volumes entrée/sortie) et les attestations sociales et environnementales',
      ],
      handoverDownstream: [
        'Fiche de lot usine reliant chaque colis d’avivés ou de contreplaqué aux identifiants des parcelles d’origine',
        'Fichiers GeoJSON de toutes les parcelles contributrices et attestations fiscales et environnementales de l’usine',
      ],
    },
  },
  concession: {
    en: {
      headline: 'Forest Concessionaire — Origin Mapping, Legality & Community Proof',
      summary:
        'Compliance starts in your forest block. Buyers need clean digital boundaries for each Annual Cutting Block (AAC) and proof of all 8 national legality areas.',
      collectUpstream: [
        'GPS survey data of Annual Cutting Blocks (AAC) & boundary shapes in WGS84',
        'Signed community consultation minutes (FPIC / CLIP) & Cahier des charges agreements',
      ],
      doInHouse: [
        'Clean polygons to 6 decimals (no self-intersections or holes) and check against 2020 forest baseline',
        'Keep Management Plan, AAC, EIES, Carnet de chantier, tax, and social security (CNPS / CNSS / INSESO) receipts current',
      ],
      handoverDownstream: [
        'Validated GeoJSON per AAC + one-page Legality Summary Sheet with key permit dates/numbers',
        'National waybills (SIGIF II / SIVL / TRACER) matching every log truck leaving the forest',
      ],
    },
    fr: {
      headline: 'Concessionnaire forestier — Cartographie d’origine, légalité et preuves sociales',
      summary:
        'La conformité commence dans votre assiette de coupe. Les acheteurs européens ont besoin de limites numériques propres par AAC et de justificatifs couvrant les 8 domaines de légalité.',
      collectUpstream: [
        'Relevés GPS des Assiettes Annuelles de Coupe (AAC) en système WGS84',
        'Procès-verbaux de consultation / CLIP (FPIC) signés et cahiers des charges communautaires',
      ],
      doInHouse: [
        'Nettoyer les polygones à 6 décimales (sans croisements ni trous) et vérifier le couvert de référence fin 2020',
        'Maintenir à jour plan d’aménagement, AAC, EIES, carnet de chantier, quitus fiscal et cotisations sociales (CNPS / CNSS / INSESO)',
      ],
      handoverDownstream: [
        'GeoJSON validé par AAC et fiche récapitulative de légalité avec numéros et dates des titres',
        'Lettres de voiture nationales (SIGIF II / SIVL / TRACER) pour chaque grumier quittant la forêt',
      ],
    },
  },
  producer: {
    en: {
      headline: 'Independent / Community Producer — Simplified Mapping & Clean Permits',
      summary:
        'Smallholders and community forests (< 4 ha) benefit from single-point GPS mapping, but you must prove your permit allows commercial export.',
      collectUpstream: [
        'Single GPS coordinate [lon, lat] for plots under 4 ha (or boundary polygon if ≥ 4 ha)',
        'Community Forest Management Convention or official land/agroforestry title',
      ],
      doInHouse: [
        'Digitize stamped paper permits, village assembly minutes, and tax/fee receipts into one folder',
        'Confirm your permit is valid for export (not restricted to domestic local use)',
      ],
      handoverDownstream: [
        'Plot GPS point/polygon + scanned permit + signed village consent/meeting minutes to the mill or exporter',
      ],
    },
    fr: {
      headline: 'Producteur indépendant / Forêt communautaire — Cartographie simplifiée et titres valides',
      summary:
        'Les petits exploitants et forêts communautaires (≤ 4 ha) peuvent utiliser un simple point GPS, mais vous devez prouver que votre titre autorise bien l’exportation commerciale.',
      collectUpstream: [
        'Coordonnée GPS unique [lon, lat] si la parcelle fait au plus 4 ha (≤ 4 ha), ou polygone fermé si > 4 ha',
        'Convention de gestion de forêt communautaire ou titre foncier / agroforestier officiel',
      ],
      doInHouse: [
        'Numériser les permis papier tamponnés, PV d’assemblée villageoise et quittances dans un dossier unique',
        'Vérifier que le titre autorise l’exportation (et non le seul marché domestique)',
      ],
      handoverDownstream: [
        'Point ou polygone GPS, scan du permis et PV d’accord villageois transmis à la scierie ou à l’exportateur',
      ],
    },
  },
};
