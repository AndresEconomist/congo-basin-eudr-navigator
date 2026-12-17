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
      headline: 'Opérateur / Importateur UE — Responsabilité légale & dépôt TRACES-NT',
      summary:
        'Vous mettez le bois sur le marché de l’UE pour la première fois. La douane vérifie votre numéro de référence DDR en case 44 du DAU, et vous portez la responsabilité légale (amendes maximales d’au moins 4 % du CA annuel UE, plus confiscation et interdictions selon l’Art. 25).',
      collectUpstream: [
        'GeoJSON WGS84 propre (≥ 6 décimales, polygones pour parcelles > 4 ha) pour chaque parcelle du lot',
        'Noms scientifiques botaniques complets (Art. 9(1)(a)), codes SH/NC, date/période de récolte (Art. 9(1)(d)), plus permis CITES Export + Import UE si listé',
        'Dossier de légalité national structuré et ciblé (pas un envoi brut de 500 Mo / 100 documents)',
        'Preuves de zéro déforestation ET zéro dégradation forestière après le 31 déc. 2020 (Art. 2(13)(b))',
      ],
      doInHouse: [
        'Vérifier la géométrie GeoJSON et croiser les parcelles avec les alertes déforestation/dégradation',
        'Réaliser l’évaluation et l’atténuation des risques (Art. 10/11) pour le Risque Standard (les opérateurs non-PME doivent aussi désigner un responsable conformité, un audit indépendant Art. 11(2) et publier un rapport annuel Art. 12(3))',
        'Soumettre la DDR dans TRACES-NT AVANT le dédouanement et archiver 5 ans (NB : le dédouanement ne vaut pas preuve de conformité EUDR, Art. 26(10))',
      ],
      handoverDownstream: [
        'Fournir le numéro de référence DDR TRACES-NT au transitaire (case 44 du DAU) et au premier acheteur UE en aval (qui l’archive 5 ans)',
        'Règl. (UE) 2025/2650 (Art. 4(7) & Art. 5) : les opérateurs/négociants en aval ne déposent pas de DDR et ne transmettent plus la référence DDR plus loin dans la chaîne (les acteurs suivants conservent les identités B2B ; les non-PME en aval s’enregistrent dans TRACES-NT). Les réexportations en aval utilisent un code TARIC dédié (Art. 26(4)).',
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
      headline: 'Exportateur Bassin du Congo — Assembleur des preuves & garant avant embarquement',
      summary:
        'Vous ne déposez pas la DDR dans TRACES-NT vous-même, mais votre acheteur européen ne peut pas dédouaner sans votre dossier structuré. Attention (Art. 7) : si un exportateur hors UE utilise un numéro EORI UE pour mettre le bois sur le marché (ex. DDP), l’exportateur ET le premier acheteur établi dans l’UE sont tous deux réputés opérateurs et doivent chacun déposer une DDR distincte.',
      collectUpstream: [
        'GeoJSON des parcelles + Autorisation Annuelle de Coupe (AAC) de chaque concession ou scierie',
        'Lettres de voiture nationales (SIGIF II / SIVL / TRACER / guides d’expédition)',
        'Quitus fiscal trimestriel, sécurité sociale (CNPS / CNSS / INSESO selon le pays) et Permis d’Exportation CITES',
      ],
      doInHouse: [
        'Pré-analyser chaque parcelle fournisseur sur carte satellite AVANT l’empotage',
        'Réconcilier volumes des conteneurs et noms scientifiques avec les registres usine',
        'Préparer une synthèse propre et ciblée au lieu d’un dossier brut désorganisé',
      ],
      handoverDownstream: [
        'Un dossier EUDR unifié (GeoJSON vérifié + liste d’essences + synthèse légalité)',
        'Permis d’Exportation CITES & Certificat d’Origine avant l’arrivée du navire',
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
      headline: 'Scierie / Usine de placage & contreplaqué — Ségrégation physique & traçabilité de lot',
      summary:
        'L’usine est le lieu où les bois de plusieurs parcelles se mélangent. Le bilan massique étant interdit, chaque lot destiné à l’UE doit être relié à 100 % de parcelles vérifiées.',
      collectUpstream: [
        'Refuser toute grume à l’entrée de l’usine sans GeoJSON de parcelle + lettre de voiture valide',
        'Vérifier qu’aucun permis artisanal réservé au marché local n’entre dans un lot UE',
      ],
      doInHouse: [
        'Marquer les piles de grumes par parcelle et lancer des séries UE séparées (ou lister toutes les parcelles du lot en « déclaration par excès »)',
        'Tenir la réconciliation des volumes entrée/sortie et les preuves environnement/travail',
      ],
      handoverDownstream: [
        'Fiche de lot usine reliant chaque colis de sciages/contreplaqué aux ID de parcelles',
        'Fichiers GeoJSON de toutes les parcelles contributrices + attestations fiscales/environnement',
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
      headline: 'Concessionnaire forestier — Cartographie d’origine, légalité & preuves sociales',
      summary:
        'La conformité commence dans votre assiette de coupe. Les acheteurs ont besoin de limites numériques propres par AAC et de preuves des 8 domaines de légalité.',
      collectUpstream: [
        'Relevés GPS des Assiettes Annuelles de Coupe (AAC) en système WGS84',
        'Procès-verbaux de consultation / CLIP (FPIC) signés et Cahiers des charges communautaires',
      ],
      doInHouse: [
        'Nettoyer les polygones à 6 décimales (sans croisements ni trous) et vérifier la référence 2020',
        'Maintenir à jour Plan d’aménagement, AAC, EIES, Carnet de chantier, impôts et cotisations sociales (CNPS / CNSS / INSESO)',
      ],
      handoverDownstream: [
        'GeoJSON validé par AAC + fiche récapitulative de légalité avec numéros et dates des titres',
        'Lettres de voiture nationales (SIGIF II / SIVL / TRACER) pour chaque grumier',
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
      headline: 'Producteur indépendant / Forêt communautaire — Cartographie simplifiée & titres clairs',
      summary:
        'Les petits exploitants (< 4 ha) peuvent utiliser un simple point GPS, mais vous devez prouver que votre titre autorise l’exportation commerciale.',
      collectUpstream: [
        'Coordonnée GPS unique [lon, lat] si la parcelle fait moins de 4 ha (ou polygone si ≥ 4 ha)',
        'Convention de gestion de forêt communautaire ou titre foncier/agroforestier officiel',
      ],
      doInHouse: [
        'Numériser les permis papier tamponnés, PV d’assemblée villageoise et quittances dans un dossier',
        'Vérifier que le titre autorise l’exportation (pas uniquement le marché local)',
      ],
      handoverDownstream: [
        'Point/polygone GPS + scan du permis + PV d’accord villageois transmis à la scierie ou à l’exportateur',
      ],
    },
  },
};
