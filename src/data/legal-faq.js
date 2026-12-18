/**
 * EUDR Lawyer's Plain-Language FAQ & Regulatory Cross-Reference
 * Sources: Reg. (EU) 2023/1115, Amending Reg. (EU) 2025/2650, EC Guidance v3 (20 July 2026, C(2026) 3896),
 * EU FAQ (May 2026), Implementing Reg. (EU) 2026/1565 (13 July 2026, EUDR Information System / TRACES),
 * Delegated Reg. (EU) 2026/2102 (13 July 2026, Annex I CN codes), Supply Chain Infographics (4th Ed., April 2026),
 * Benchmarking Reg. (EU) 2025/1093 / SWD(2025) 129 final, CITES Appendices (5 March 2026), and GeoJSON Spec (17 Aug 2026).
 */

export const LEGAL_FAQ_ITEMS = [
  {
    id: 'dates',
    article: 'Art. 38(2)–(3) (Reg. (EU) 2025/2650)',
    articleFr: 'Art. 38(2)–(3) (Règl. (UE) 2025/2650)',
    en: {
      q: 'When does EUDR enforcement start for Congo Basin wood exporters?',
      a: 'CRITICAL TIMBER RULE (Art. 38(3)): Large and medium undertakings must comply from 30 December 2026. Micro and small undertakings (established by 31 Dec 2024) get until 30 June 2027 ONLY for non-EUTR products—products previously covered by the EU Timber Regulation (EUTR Annex: logs 4403, sawnwood 4407, veneer 4408, plywood 4412, joinery 4418, pulp/paper Ch. 47–48, wooden furniture 9403 30–91, prefab wooden buildings 9406 10) apply on 30 December 2026 for ALL operators regardless of company size! Only newly added wood codes (e.g., charcoal 4402, wooden seats ex 9401, frames/tools/tableware 4414, 4417, 4419–4421) and non-wood commodities qualify for the 30 June 2027 micro/small deferral.',
    },
    fr: {
      q: 'Quand le RDUE (EUDR) entre-t-il en application pour le bois du Bassin du Congo ?',
      a: 'RÈGLE CRITIQUE POUR LE BOIS (art. 38, par. 3) : les grandes et moyennes entreprises doivent se conformer dès le 30 décembre 2026. Les micro et petites entreprises (établies au plus tard le 31 déc. 2024) bénéficient d’un report au 30 juin 2027 UNIQUEMENT pour les produits hors ex-RBUE : tous les produits bois déjà couverts par l’annexe du RBUE (grumes 4403, sciages 4407, placages 4408, contreplaqués 4412, menuiserie 4418, pâte et papier ch. 47–48, meubles en bois 9403 30–91, constructions préfabriquées 9406 10) s’appliquent dès le 30 décembre 2026 à TOUS les opérateurs, quelle que soit leur taille ! Seuls les nouveaux codes bois (charbon 4402, sièges ex 9401, 4414, 4417, 4419–4421) et les produits non bois bénéficient du report au 30 juin 2027 pour les micro et petites entreprises.',
    },
  },
  {
    id: 'cutoff',
    article: 'Art. 2(7), Art. 2(13)(b) & Art. 3(a)',
    en: {
      q: 'What is the deforestation cutoff date, and what counts as forest degradation?',
      a: 'The cutoff date is 31 December 2020. Wood must be BOTH deforestation-free AND harvested without inducing forest degradation (Art. 2(13)(b)). Under Art. 2(7), forest degradation has TWO legal prongs: (a) converting primary or naturally regenerating forests into plantation forests or other wooded land, AND (b) converting primary forests into planted forests. Sustainable selective timber harvesting under an approved management plan—where natural forest regeneration is maintained without land-use conversion—is allowed (natural wildfires/storms are also outside EUDR scope, FAQ 4.4–4.8).',
    },
    fr: {
      q: 'Quelle est la date butoir de déforestation et qu’entend-on par dégradation forestière ?',
      a: 'La date butoir est le 31 décembre 2020. Le bois doit être à la fois zéro déforestation ET récolté sans induire de dégradation forestière (art. 2, point 13) b)). Selon l’art. 2, point 7), la dégradation forestière couvre DEUX cas : a) la conversion de forêts primaires ou à régénération naturelle en forêts de plantation ou autres terres boisées, ET b) la conversion de forêts primaires en forêts plantées. L’exploitation sélective durable sous plan d’aménagement, maintenant la régénération naturelle sans changement d’affectation des terres, reste autorisée (les incendies et tempêtes naturels sont hors champ, FAQ 4.4–4.8).',
    },
  },
  {
    id: 'low-vs-standard',
    article: 'Art. 13, Art. 16(8)–(10), Reg. (EU) 2025/1093 & SWD(2025) 129',
    en: {
      q: 'Which Congo Basin countries are Low Risk vs. Standard Risk, and what changes?',
      a: 'Low Risk (≥ 1% of EU operators inspected/yr, Art. 16(10)): Gabon, Republic of Congo, and Central African Republic. Standard Risk (≥ 3% of EU operators inspected/yr, Art. 16(8)): Cameroon, DR Congo, and Equatorial Guinea. (Only High Risk adds a volume quota: ≥ 9% of operators AND ≥ 9% of quantity.) IMPORTANT (EC Guidance v3, 20 July 2026): Low-risk benchmarking is never sufficient on its own—Art. 13 skips formal Art. 10 risk assessment and Art. 11 mitigation ONLY when no red flags or circumvention risks exist; 100% of Art. 9 geolocation (≥ 6 decimals) and all 8 Art. 2(40) legality pillars remain mandatory. For Standard Risk, Art. 10 risk assessment always applies, and Art. 11 mitigation follows where non-negligible risk is identified. Note (SWD(2025) 129): forest degradation was not yet factored into the May 2025 list (FAO FRA 2025 review scheduled).',
    },
    fr: {
      q: 'Quels pays du Bassin du Congo sont classés à risque faible ou à risque standard, et qu’est-ce qui change ?',
      a: 'Risque faible (≥ 1 % des opérateurs UE contrôlés par an, art. 16, par. 10) : Gabon, République du Congo, RCA. Risque standard (≥ 3 % des opérateurs UE contrôlés par an, art. 16, par. 8) : Cameroun, RDC, Guinée équatoriale. (Seul le risque élevé ajoute un quota en volume : ≥ 9 % des opérateurs ET ≥ 9 % des quantités.) IMPORTANT (Orientations CE v3, 20 juil. 2026) : le classement à risque faible ne suffit jamais à lui seul — l’art. 13 dispense de l’évaluation des risques (art. 10) et de leur atténuation (art. 11) UNIQUEMENT en l’absence d’alerte ou de risque de contournement ; la géolocalisation (≥ 6 décimales) et les 8 piliers de légalité (art. 2, point 40)) restent 100 % obligatoires. En risque standard, l’évaluation art. 10 s’applique toujours, suivie des mesures d’atténuation art. 11 si un risque non négligeable demeure. Remarque (SWD(2025) 129) : la dégradation forestière n’était pas encore intégrée au classement de mai 2025.',
    },
  },
  {
    id: 'geolocation',
    article: 'Art. 2(28), Art. 9(1)(d) & TRACES-NT GeoJSON Spec (Aug 2026)',
    en: {
      q: 'When can we use a single GPS point vs. a full polygon?',
      a: 'Plots of 4 hectares or less (≤ 4 ha) may use a single GPS Point [lon, lat] with a numeric "Area" property (if omitted, TRACES-NT defaults a Point to 4 ha; encoding Area as text like "3" causes Error #14). Plots of MORE than 4 hectares (> 4 ha) MUST be mapped as a closed Polygon in WGS84 (EPSG:4326) with at least 6 decimal digits (~0.11 m precision), no holes/doughnuts, no crossing lines, and ≤ 25 MB file size.',
    },
    fr: {
      q: 'Quand peut-on utiliser un simple point GPS plutôt qu’un polygone ?',
      a: 'Les parcelles de 4 hectares ou moins (≤ 4 ha) peuvent être déclarées par un point GPS unique [lon, lat] assorti d’une propriété numérique « Area » (si elle est omise, TRACES applique 4 ha par défaut ; si elle est encodée en texte, ex. "3", cela provoque l’erreur #14). Les parcelles de PLUS de 4 hectares (> 4 ha) doivent être fournies sous forme de polygone fermé WGS84 (EPSG:4326) à au moins 6 décimales (~0,11 m), sans trous, sans auto-intersection et ≤ 25 Mo.',
    },
  },
  {
    id: 'mixing',
    article: 'Art. 9(1)(d), FAQ 1.17–1.18 & Guidance §9',
    articleFr: 'Art. 9(1)(d), FAQ 1.17–1.18 & Orientations §9',
    en: {
      q: 'What if a sawmill, timber yard, or plywood mill mixes logs from multiple plots?',
      a: 'Mass balance (mixing compliant and unknown-origin wood) is strictly illegal. Legal options: (1) Physical segregation by batch/shift; (2) "Declaration in excess" (FAQ 1.18) — declaring ALL contributing plots in the DDS, provided 100% are verified legal and deforestation/degradation-free (for continuous log yards/stacks/silos, FAQ 1.17 allows declaring plausible plots up to 200% of declared quantity on a FIFO basis, with zero unknown wood). For composite wood (plywood/MDF) with variable species inputs, Guidance §9 requires listing all potential scientific species names.',
    },
    fr: {
      q: 'Que faire si une scierie, un parc à grumes ou une usine de contreplaqué mélange des lots ?',
      a: 'Le bilan massique (mélanger du bois conforme et du bois d’origine inconnue) est strictement interdit. Options légales : (1) séparation physique par lot ou par équipe ; (2) « déclaration par excès » (FAQ 1.18) — déclarer TOUTES les parcelles contributrices, à condition que 100 % soient vérifiées légales et sans déforestation ni dégradation (pour les parcs à grumes et silos continus, la FAQ 1.17 autorise jusqu’à 200 % de la quantité déclarée selon le principe FIFO, sans aucun bois inconnu). Pour les bois composites (contreplaqué/MDF) à mélange variable, les Orientations (§ 9) exigent d’indiquer tous les noms scientifiques potentiels.',
    },
  },
  {
    id: 'cites',
    article: 'CITES Appendices (5 March 2026) & EUDR Art. 9(1)(a)',
    en: {
      q: 'How do CITES timber rules interact with EUDR?',
      a: 'They are separate, cumulative obligations. CITES Appendix II species (African Afzelia/Doussié, Pterocarpus/Padouk, Khaya/Acajou, Pericopsis elata/Assamela under #17; Guibourtia/Kévazingo under #15; Prunus africana under #4) require BOTH an Origin CITES Export Permit AND an EU CITES Import Permit before customs clearance, IN ADDITION to the EUDR DDS. Key nuances: Annotation #17 covers logs, sawnwood, veneer, plywood & HS 44.09 transformed wood (finished wooden furniture is excluded from CITES #17, though still in EUDR); Annotation #15’s finished-product exemption is capped at 10 kg per species per SHIPMENT (not per item). Mainland Congo Basin Ebony (Diospyros crassiflora) is NOT CITES-listed (only Madagascar Diospyros spp. are #5).',
    },
    fr: {
      q: 'Comment les règles CITES s’articulent-elles avec le RDUE ?',
      a: 'Ce sont deux obligations distinctes et cumulatives. Les essences inscrites à l’Annexe II CITES (Afzelia/Doussié, Pterocarpus/Padouk, Khaya/Acajou, Pericopsis elata/Assamela africains sous #17 ; Guibourtia/Kévazingo sous #15 ; Prunus africana sous #4) exigent un permis d’exportation CITES du pays d’origine ET un permis d’importation CITES UE, EN PLUS de la DDR RDUE. Nuances clés : l’annotation #17 couvre les grumes, sciages, placages, contreplaqués et bois profilés SH 44.09 (les meubles finis sont exclus de CITES #17, mais restent soumis au RDUE) ; l’exemption #15 pour les petits produits finis est plafonnée à 10 kg par espèce et par EXPÉDITION (et non par article). L’ébène continental (Diospyros crassiflora) n’est PAS inscrit aux Annexes CITES (seules les populations de Madagascar relèvent de #5).',
    },
  },
  {
    id: 'roles',
    article: 'Art. 4(7), Art. 4a, Art. 5 & Art. 7 (Reg. (EU) 2025/2650)',
    en: {
      q: 'Who files the DDS in TRACES-NT — and what do downstream buyers or non-EU EORI exporters do?',
      a: 'The upstream EU Operator (first placing timber on the EU market) files the DDS. THREE critical rules under Reg. (EU) 2025/2650: (1) Non-EU EORI Trap (Art. 7): if a non-EU exporter obtains an EU EORI to place timber directly (e.g., DDP), BOTH the exporter AND the first EU-established buyer become upstream operators and must each file a separate DDS! (2) Downstream Simplification (Art. 4(7) & Art. 5): downstream EU operators and traders have NO DD or DDS filing obligation and do NOT pass DDS references further down the chain—only the first downstream actor keeps incoming DDS ref numbers for 5 years (subsequent actors keep direct B2B supplier/customer identities; non-SME downstream actors register in TRACES-NT and check substantiated concerns; downstream re-exports use a dedicated TARIC code, Art. 26(4)). (3) MSPO simplified declarations (Art. 4a) do NOT apply to Congo Basin exports placed via EU importers.',
    },
    fr: {
      q: 'Qui dépose la DDR dans TRACES — et quelles sont les règles pour l’aval ou un EORI hors UE ?',
      a: 'L’opérateur UE en amont (qui met le produit sur le marché UE pour la première fois) dépose la DDR. TROIS règles majeures du règl. (UE) 2025/2650 : (1) Piège EORI hors UE (art. 7) : si un exportateur hors UE utilise un EORI UE (ex. vente DDP), l’exportateur ET le premier acheteur établi dans l’UE deviennent tous deux opérateurs et doivent chacun déposer une DDR distincte ! (2) Simplification en aval (art. 4, par. 7, et art. 5) : les opérateurs en aval et les commerçants n’ont aucune obligation de diligence raisonnée ni de DDR et ne transmettent plus la référence DDR plus loin dans la chaîne — seul le premier acteur en aval conserve la référence DDR pendant 5 ans (les suivants conservent les identités B2B ; les acteurs en aval non-PME s’enregistrent sur TRACES et vérifient les préoccupations étayées ; les réexportations en aval utilisent un code TARIC dédié, art. 26, par. 4). (3) Les déclarations simplifiées pour micro et petits opérateurs primaires (art. 4 bis) ne s’appliquent pas aux exportations du Bassin du Congo via des importateurs UE.',
    },
  },
  {
    id: 'certification-flegt',
    article: 'Art. 10(3), Guidance §10 & FAQ 5.7',
    articleFr: 'Art. 10(3), Orientations §10 & FAQ 5.7',
    en: {
      q: 'Do FSC, PEFC, OLB, or FLEGT licenses provide an EUDR "green lane"?',
      a: 'NO green lane. Voluntary certifications (FSC, PEFC, OLB) are valuable supporting evidence for Art. 10/11 risk assessment and mitigation, but NEVER exempt an operator from plot geolocation, legality checks, or DDS filing. Mass-balance or credit-system certified timber is NOT EUDR-compliant, and mixed-label products require full EUDR compliance on the uncertified portion. Under Art. 10(3), a valid FLEGT license satisfies ONLY Art. 3(b) legality—never deforestation-free proof, geolocation, or DDS filing (and currently no Congo Basin country issues active FLEGT licenses).',
    },
    fr: {
      q: 'Les certifications FSC, PEFC, OLB ou les autorisations FLEGT offrent-elles une « voie verte » RDUE ?',
      a: 'NON, aucune voie verte. Les certifications volontaires (FSC, PEFC, OLB) appuient utilement l’évaluation et l’atténuation des risques (art. 10 et 11), mais ne dispensent JAMAIS de la géolocalisation, de la légalité ni de la DDR. Le bois certifié en bilan massique ou par crédits n’est PAS conforme au RDUE, et les labels mixtes exigent une conformité complète sur la part non certifiée. Selon l’art. 10, par. 3, une autorisation FLEGT valide couvre UNIQUEMENT la légalité (art. 3, point b)), jamais la géolocalisation ni la DDR (et aucun pays du Bassin du Congo ne délivre encore d’autorisation FLEGT active).',
    },
  },
  {
    id: 'annual-dds-transitional',
    article: 'Infographics 4th Ed. Box 3, FAQ 9.2, Art. 26(10) & Art. 28(1)',
    en: {
      q: 'Can one DDS cover multiple shipments? What about existing stocks & customs audits?',
      a: '(1) Multi-Batch / Annual DDS: Operators may file one DDS covering multiple shipments of the same product over up to 1 year, provided all plots are verified BEFORE placing on the market and total imported quantity stays within the declared amount. (2) Transitional Stock (FAQ 9.2): Timber legally harvested/produced before 29 June 2023 or placed on the EU market before EUDR entry into application follows transitional exemptions (using conventional customs reference 99EU9999999999 where applicable). (3) Penalties & Customs (Art. 25, 26(10), 28(1)): Customs release confirms only a DDS reference was declared—it is NOT proof of compliance (audits run for 5 years; maximum fines are at least 4% of EU turnover plus confiscation, 12-month public funding bans, and public naming). Full EU Single Window Customs electronic interconnection is scheduled by 30 June 2028.',
    },
    fr: {
      q: 'Une seule DDR peut-elle couvrir plusieurs envois ? Quid des stocks existants et des contrôles douaniers ?',
      a: '(1) DDR multi-lots / annuelle : une DDR peut couvrir plusieurs expéditions d’un même produit sur 1 an maximum, à condition que toutes les parcelles soient vérifiées AVANT la mise sur le marché et que le volume importé ne dépasse pas la quantité déclarée. (2) Stocks transitoires (FAQ 9.2) : le bois légalement récolté avant le 29 juin 2023 ou mis sur le marché UE avant l’entrée en application bénéficie du régime transitoire (code conventionnel 99EU9999999999 le cas échéant). (3) Sanctions et douane (art. 25, 26, par. 10, et 28, par. 1) : la mise en libre pratique ne vaut PAS preuve de conformité (audits possibles pendant 5 ans ; amendes maximales d’au moins 4 % du chiffre d’affaires dans l’UE, confiscation, exclusion de 12 mois des marchés publics et publication des sanctions). L’interface électronique du Guichet unique douanier UE est prévue pour le 30 juin 2028.',
    },
  },
];
