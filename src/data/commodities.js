/**
 * EUDR Annex I Commodities & HS Scope (Reg. (EU) 2023/1115 as amended by Reg. (EU) 2025/2650)
 * Plain-language EN & FR metadata for non-technical users.
 */

export const COMMODITIES = [
  {
    key: 'wood',
    primary: true,
    icon: 'wood',
    hsSummary: 'HS 44, 47, 48, ex 9401, 9403 (30–91), 9406 10',
    en: {
      name: 'Wood & Timber',
      short: 'Logs, sawnwood, veneer, plywood, pulp, paper, wooden furniture & prefab wooden buildings',
      examples: 'Sawn timber (4407), veneer (4408), plywood (4412), joinery (4418), wooden seats (ex 9401), wooden furniture (9403 30/40/50/60/91), prefab wooden buildings (9406 10)',
      exemptions: 'IN SCOPE: Sawmill residues, wood chips & sawdust (4401) are NOT exempt as waste. EXEMPT: Printed books/newspapers (ex 49 removed by Reg. 2025/2650), bamboo/rattan, 100% end-of-life recycled waste, and wooden pallets/crates (ex 4415) used purely to support/carry another product (standalone pallets sold as goods remain IN scope).',
    },
    fr: {
      name: 'Bois et produits dérivés',
      short: 'Grumes, sciages, placages, contreplaqués, pâte, papier, meubles et constructions en bois',
      examples: 'Bois sciés (4407), placages (4408), contreplaqués (4412), menuiserie (4418), sièges en bois (ex 9401), meubles en bois (9403 30/40/50/60/91), constructions préfabriquées en bois (9406 10)',
      exemptions: 'COUVERTS : les chutes de scierie, copeaux et sciures (4401) NE sont PAS exemptés comme déchets. EXEMPTÉS : livres et imprimés (ex 49 retiré par le règl. 2025/2650), bambou et rotin, produits issus à 100 % de déchets en fin de vie, et palettes ou caisses (ex 4415) servant uniquement à transporter un autre produit (les palettes vendues en tant que telles restent COUVERTES).',
    },
  },
  {
    key: 'cocoa',
    primary: false,
    icon: 'cocoa',
    hsSummary: 'HS 1801–1806',
    en: {
      name: 'Cocoa',
      short: 'Cocoa beans, paste, butter, powder, chocolate',
      examples: 'Raw or roasted cocoa beans (1801), cocoa butter (1804), chocolate (1806)',
      exemptions: 'Relevant in Cameroon, Gabon, DRC, and Equatorial Guinea agroforestry zones.',
    },
    fr: {
      name: 'Cacao',
      short: 'Fèves, pâte, beurre, poudre de cacao, chocolat',
      examples: 'Fèves brutes ou torréfiées (1801), beurre de cacao (1804), chocolat (1806)',
      exemptions: 'Pertinent dans les zones agroforestières du Cameroun, du Gabon, de la RDC et de Guinée équatoriale.',
    },
  },
  {
    key: 'coffee',
    primary: false,
    icon: 'coffee',
    hsSummary: 'HS 0901',
    en: {
      name: 'Coffee',
      short: 'Green, roasted, or decaffeinated coffee and husks',
      examples: 'Robusta & Arabica beans (0901)',
      exemptions: 'Instant coffee extracts (2101) are outside Annex I unless specified.',
    },
    fr: {
      name: 'Café',
      short: 'Café vert, torréfié ou décaféiné, coques et pellicules',
      examples: 'Fèves Robusta et Arabica (0901)',
      exemptions: 'Les extraits de café soluble (2101) sont hors Annexe I sauf mention contraire.',
    },
  },
  {
    key: 'palm_oil',
    primary: false,
    icon: 'palm',
    hsSummary: 'HS 1511, 1207, 2306, 3823',
    en: {
      name: 'Oil Palm',
      short: 'Palm oil, palm kernel oil, oilcake, fatty acids',
      examples: 'Crude/refined palm oil (1511), palm nuts/kernels (1207 10)',
      exemptions: 'Industrial agro-concessions in the Congo Basin must map plantation plots.',
    },
    fr: {
      name: 'Palmier à huile',
      short: 'Huile de palme, huile de palmiste, tourteaux, acides gras',
      examples: 'Huile de palme brute/raffinée (1511), noix et amandes de palmiste (1207 10)',
      exemptions: 'Les concessions agro-industrielles du Bassin du Congo doivent cartographier leurs parcelles.',
    },
  },
  {
    key: 'rubber',
    primary: false,
    icon: 'rubber',
    hsSummary: 'HS 4001, 4005–4017',
    en: {
      name: 'Natural Rubber',
      short: 'Natural rubber, latex, sheets, tires, tubes',
      examples: 'Technically specified natural rubber TSR (4001 22), new pneumatic tires (4011)',
      exemptions: 'Synthetic rubber is out of scope; mixed natural+synthetic products are in scope.',
    },
    fr: {
      name: 'Caoutchouc naturel',
      short: 'Caoutchouc naturel, latex, feuilles, pneus, chambres à air',
      examples: 'Caoutchouc naturel TSR (4001 22), pneumatiques neufs (4011)',
      exemptions: 'Le caoutchouc synthétique est hors champ ; les mélanges naturel + synthétique sont couverts.',
    },
  },
  {
    key: 'cattle',
    primary: false,
    icon: 'cattle',
    hsSummary: 'HS 0102, 0201–0202, 4101–4107',
    en: {
      name: 'Cattle',
      short: 'Live cattle, beef, raw hides and leather',
      examples: 'Live bovine animals (0102), chilled/frozen beef (0201–0202), leather (4107)',
      exemptions: 'Dairy products (milk, cheese) are not covered by Annex I.',
    },
    fr: {
      name: 'Bovins',
      short: 'Bovins vivants, viande bovine, peaux brutes et cuirs',
      examples: 'Bovins vivants (0102), viande fraîche/congelée (0201–0202), cuirs (4107)',
      exemptions: 'Les produits laitiers (lait, fromage) ne sont pas couverts par l’Annexe I.',
    },
  },
  {
    key: 'soya',
    primary: false,
    icon: 'soya',
    hsSummary: 'HS 1201, 1507, 2304',
    en: {
      name: 'Soya',
      short: 'Soybeans, soy flour, soybean oil, soy oilcake',
      examples: 'Soybeans (1201), soybean oil (1507), oilcake for animal feed (2304)',
      exemptions: 'Relevant mainly where imported feed/beans enter EU supply chains.',
    },
    fr: {
      name: 'Soja',
      short: 'Fèves, farine, huile et tourteaux de soja',
      examples: 'Fèves de soja (1201), huile de soja (1507), tourteaux (2304)',
      exemptions: 'Pertinent surtout pour les importations d’aliments ou de fèves vers l’UE.',
    },
  },
];
