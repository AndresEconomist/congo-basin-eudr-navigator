/**
 * Authentic Anonymized Industry & Regulatory Perspectives on EUDR Implementation
 * Source: EUDR_Industry_Interview_Excerpts_Training_Compendium_Anonymized.docx (2024–2026, Chatham House Non-Attribution Edition)
 * Curated set of 20 high-impact excerpts from the 42-excerpt multi-stakeholder compendium.
 */

export const INSIGHT_TOPICS = [
  { id: 'all', en: 'All Topics', fr: 'Tous les thèmes' },
  { id: 'documentation', en: 'Dossiers & Traceability', fr: 'Dossiers et traçabilité' },
  { id: 'sawmill', en: 'Sawmills & Mixing', fr: 'Scieries et mélanges' },
  { id: 'risk', en: 'Low-Risk Trap & CITES', fr: 'Piège risque faible et CITES' },
  { id: 'audits', en: 'EU Audits & Penalties', fr: 'Audits UE et sanctions' },
  { id: 'certification', en: 'Certification & FLEGT', fr: 'Certification et FLEGT' },
  { id: 'market', en: 'Market Access & Value', fr: 'Accès marché et valeur' },
  { id: 'governance', en: 'National Systems & Capacity', fr: 'Systèmes nationaux et capacités' },
];

export const INTERVIEW_EXCERPTS = [
  {
    id: '1.1',
    topic: 'audits',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European Timber Importer Representative',
    roleLabelFr: 'Représentant d’un importateur européen de bois',
    uses: ['process'],
    en: {
      quote:
        '“One of our importers in [one EU Member State] gave us an example that when he buys timber from tropical Africa—sourcing in [tropical African producing countries], for example—his due diligence process is around 700 to 750 pages for one supplier, one product, one country. And he gave me clear evidence of a company in [another EU Member State] sourcing from the same supplier, the same product, same country, where the only due diligence document this company needed was a customs paper. [...] We have one regulation that is valid for all, but it’s not going to be implemented in the same way. And by implementing it unevenly, you divert trade flows.”',
      takeaway:
        'Member State inspection rigor varies in practice—prepare a clean, verifiable compliance file rather than relying on minimal port checks.',
    },
    fr: {
      quote:
        '« Un de nos importateurs dans [un État membre de l’UE] nous a montré que lorsqu’il achète du bois d’Afrique tropicale, son dossier de diligence raisonnée représente environ 700 à 750 pages pour un fournisseur, un produit et un pays. Il nous a montré la preuve claire d’une entreprise d’[un autre État membre] achetant au même fournisseur où le seul document demandé était un papier douanier. [...] Nous avons un règlement unique, mais une application inégale détourne les flux commerciaux. »',
      takeaway:
        'La rigueur des contrôles varie selon les États membres : préparez un dossier solide et vérifiable plutôt que de compter sur un contrôle douanier minimal.',
    },
  },
  {
    id: '1.2',
    topic: 'documentation',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European National Timber Trade Federation Representative',
    roleLabelFr: 'Fédération nationale européenne du commerce du bois',
    uses: ['walkthrough'],
    en: {
      quote:
        '“If I look at tropical timber concessions in [a major tropical forest basin], they have all the information, they have all the documents, they all have a GIS system where they have their coordinates. It is all there and can be supplied immediately, but they very often don’t know what they need to supply. So we see someone send out a file with 500 megabytes and 100 documents, and the employees [at the European importer] are overwhelmed. They don’t really know what they need there.”',
      takeaway:
        'Send a structured, indexed DDS summary dossier mapped to EUDR Art. 9 and Art. 2(40) rather than an unorganized 500 MB file dump.',
    },
    fr: {
      quote:
        '« Si je regarde les concessions forestières tropicales dans [un grand bassin forestier tropical], elles ont toutes les informations, tous les documents et un SIG avec leurs coordonnées. Tout est disponible immédiatement, mais elles ne savent souvent pas quoi fournir. Nous voyons des entreprises envoyer un fichier de 500 mégaoctets et 100 documents, et les équipes [chez l’importateur européen] sont débordées. »',
      takeaway:
        'Transmettez une synthèse DDR structurée et indexée selon les art. 9 et 2, point 40), plutôt qu’un envoi brut de 500 Mo.',
    },
  },
  {
    id: '1.4',
    topic: 'risk',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European Timber Importer Association Representative',
    roleLabelFr: 'Association européenne d’importateurs de bois',
    uses: ['triage'],
    en: {
      quote:
        '“There are certain countries where you can’t really import from anymore because it’s too complicated to fulfill [EUTR or EUDR]. There is no practical way of mitigating the risks. So our importers have stopped [buying from certain fragile producing countries]—we don’t really have importers from these countries anymore because you cannot mitigate the risks. There is no certification there, and it’s not really feasible to go there yourself and check in the forest.”',
      takeaway:
        'Without verifiable plot geolocation and national legality documentation, risk-averse EU buyers may withdraw from fragile origins altogether.',
    },
    fr: {
      quote:
        '« Il y a certains pays d’où l’on ne peut pratiquement plus importer car il est trop complexe de satisfaire [au RBUE ou au RDUE]. Il n’y a aucun moyen pratique d’atténuer les risques. Nos importateurs ont donc cessé d’acheter dans certains pays fragiles parce qu’il n’y a pas de certification et qu’il n’est pas réaliste d’aller vérifier soi-même en forêt. »',
      takeaway:
        'Sans géolocalisation vérifiable ni preuves nationales de légalité, les acheteurs européens risquent de se retirer des origines jugées trop risquées.',
    },
  },
  {
    id: '1.5',
    topic: 'market',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European National Timber Trade Federation Representative',
    roleLabelFr: 'Fédération nationale européenne du commerce du bois',
    uses: ['process'],
    en: {
      quote:
        '“They were saying already under EUTR that they should get a premium for a certified product, but the opposite is the case: they have to pay more for getting that product, and the market doesn’t pay the premium. If you as an end consumer walk into a hardware shop in [an EU Member State] and look for a piece of oak—one certified and one not certified—unless you have a very good awareness of what certification is, you wouldn’t pay more for the certified product. [...] It is a market entry mechanism, still.”',
      takeaway:
        'Treat EUDR readiness as the mandatory ticket to maintain EU market access rather than expecting an automatic retail price premium.',
    },
    fr: {
      quote:
        '« On disait déjà sous le RBUE qu’un produit certifié obtiendrait une prime de prix, mais c’est l’inverse : il faut payer plus cher pour l’obtenir et le marché ne paie pas la prime. Si un consommateur entre dans un magasin de bricolage dans [un État membre], il ne paiera pas plus cher pour du bois certifié sans forte sensibilisation. [...] Cela reste avant tout un mécanisme d’accès au marché. »',
      takeaway:
        'Considérez la conformité au RDUE comme la condition indispensable d’accès au marché européen, et non comme une garantie de prime de prix.',
    },
  },
  {
    id: '1.6',
    topic: 'risk',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European Timber Trade Representative',
    roleLabelFr: 'Représentant européen du commerce du bois',
    uses: ['process'],
    en: {
      quote:
        '“With the simplifications of the EUDR, the only ones who now bear all the responsibility and all the requirements to respect are the importers. When policymakers fought over this, I told them: ‘Stop this, you are putting all the obligations of the regulation onto the smallest actors,’ because our importer members are almost all small businesses—not huge pulp and paper multinationals.”',
      takeaway:
        'Under Reg. (EU) 2025/2650, downstream EU simplification concentrates full legal due diligence and DDS liability on the primary EU importer—often an SME.',
    },
    fr: {
      quote:
        '« Avec les simplifications du RDUE, les seuls qui portent désormais toute la responsabilité et toutes les exigences à respecter sont les importateurs. J’ai dit aux décideurs : "Arrêtez, vous mettez toutes les obligations sur les plus petits acteurs", car nos membres importateurs sont presque tous des PME, pas des multinationales de la pâte à papier. »',
      takeaway:
        'Avec le règlement (UE) 2025/2650, la simplification en aval concentre l’intégralité de la diligence raisonnée et du dépôt DDR sur l’importateur UE — souvent une PME.',
    },
  },
  {
    id: '1.8',
    topic: 'certification',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European Timber Wholesaler Representative',
    roleLabelFr: 'Représentant d’un grossiste européen en bois',
    uses: ['walkthrough'],
    en: {
      quote:
        '“Certification has become one of the most important tools for risk mitigation, particularly when sourcing from higher-risk countries. [...] At the same time, certification does not automatically guarantee EUDR compliance. Certification assesses management systems and specific actors within the supply chain, whereas EUDR requires importers to evaluate the entire chain and connect the information across all steps.”',
      takeaway:
        'Third-party certification (FSC/PEFC/OLB) supports risk assessment and mitigation, but never replaces plot geolocation, legality verification, or DDS filing (Guidance §10).',
    },
    fr: {
      quote:
        '« La certification est devenue l’un des outils les plus importants d’atténuation des risques, surtout dans les pays plus risqués. [...] En même temps, elle ne garantit pas automatiquement la conformité au RDUE : elle évalue des systèmes de gestion et certains acteurs, alors que le RDUE exige de relier les informations sur toute la chaîne. »',
      takeaway:
        'La certification volontaire (FSC/PEFC/OLB) aide à évaluer et atténuer les risques, mais ne remplace jamais la géolocalisation, la preuve de légalité ni la DDR (Orientations, § 10).',
    },
  },
  {
    id: '1.9',
    topic: 'audits',
    cohortEn: 'EU Importers & Downstream Buyers',
    cohortFr: 'Importateurs UE & acheteurs en aval',
    roleLabelEn: 'European Commodity & Trade Representative',
    roleLabelFr: 'Représentant européen du commerce des matières premières',
    uses: ['process'],
    en: {
      quote:
        '“What everybody always comes up with is 4% of my turnover. A medium-sized European company said publicly: ‘I can do it once; the second time we’re wiped out.’ So the risks are really big. [...] And one last comment: the boat that is waiting and cannot unload has a cost in itself—waiting is not justified.”',
      takeaway:
        'Maximum fines of at least 4% of EU turnover (Art. 25) plus container demurrage mean importers will reject incomplete supplier documentation before vessels even sail.',
    },
    fr: {
      quote:
        '« Ce qui revient toujours, c’est 4 % de mon chiffre d’affaires. Une entreprise européenne de taille moyenne a déclaré publiquement : "Je peux survivre une fois ; la deuxième fois, nous disparaissons." Les enjeux sont énormes. [...] Et le navire qui attend sans pouvoir décharger engendre déjà un coût considérable. »',
      takeaway:
        'Les amendes maximales d’au moins 4 % du chiffre d’affaires dans l’UE (art. 25) et les frais de surestaries poussent les importateurs à refuser tout dossier incomplet avant l’embarquement.',
    },
  },
  {
    id: '2.1',
    topic: 'sawmill',
    cohortEn: 'Tropical Producers & Exporters',
    cohortFr: 'Producteurs & exportateurs tropicaux',
    roleLabelEn: 'Tropical Timber Concessionaire & Exporter',
    roleLabelFr: 'Concessionnaire & exportateur de bois tropicaux',
    uses: ['process'],
    en: {
      quote:
        '“The whole ministry, including the forest minister, was in our concession a few months ago because we wanted to show them that it’s not possible to write the coordinates of every tree on every wood package. A wood package has maybe 40 pieces, and those 40 pieces might come from 40 different trees. [...] We told them: ‘This law was written for a mobile sawmill where it’s one tree after the other, not an industrial sawmill where trees are passing everywhere. We can tell you which trees were sawn between 8:00 and 12:00 today, but we cannot tell you this specific board came from that specific tree.’”',
      takeaway:
        'Industrial sawmills do not need single-tree-to-single-board matching: use shift/batch segregation and declare all plausible contributing harvest plots (100% verified, zero unknown wood).',
    },
    fr: {
      quote:
        '« Tout le ministère, y compris le ministre des Forêts, est venu dans notre concession pour constater qu’il est impossible d’inscrire les coordonnées de chaque arbre sur chaque colis de bois : un colis contient 40 planches qui peuvent venir de 40 arbres différents. [...] Nous pouvons dire quels arbres ont été sciés entre 8 h et 12 h aujourd’hui, mais pas de quel arbre précis vient cette planche exacte. »',
      takeaway:
        'Les scieries industrielles n’ont pas à relier chaque planche à un arbre unique : appliquez la séparation physique par lot ou par équipe et déclarez toutes les parcelles contributrices plausibles (100 % vérifiées).',
    },
  },
  {
    id: '2.2',
    topic: 'governance',
    cohortEn: 'Tropical Producers & Exporters',
    cohortFr: 'Producteurs & exportateurs tropicaux',
    roleLabelEn: 'Tropical Timber Concessionaire & Exporter',
    roleLabelFr: 'Concessionnaire & exportateur de bois tropicaux',
    uses: ['walkthrough'],
    en: {
      quote:
        '“You have people in the forest ministry who clearly do not have the technical level needed in their position—not because of bad intentions, but because they were never given the training. And then they talk about introducing traceability systems and asking donors for money for software, when they don’t yet have the capacity to operate it. [...] Financing traceability software without building human capacity first will fail.”',
      takeaway:
        'Do not wait for national traceability IT portals to solve EUDR alone—maintain your own auditable GIS polygons, batch logs, and signed legal permits in-house.',
    },
    fr: {
      quote:
        '« Dans le ministère des Forêts, certains agents n’ont pas le niveau technique requis — non par mauvaise intention, mais faute de formation. Et on parle de financer des logiciels de traçabilité alors que la capacité humaine pour les exploiter manque encore. [...] Financer un logiciel sans renforcer d’abord les capacités humaines échouera. »',
      takeaway:
        'N’attendez pas les seuls portails publics : tenez en interne vos propres polygones SIG vérifiés, registres de lots et permis légaux signés.',
    },
  },
  {
    id: '2.4',
    topic: 'documentation',
    cohortEn: 'Tropical Producers & Exporters',
    cohortFr: 'Producteurs & exportateurs tropicaux',
    roleLabelEn: 'Tropical Timber Concessionaire & Exporter',
    roleLabelFr: 'Concessionnaire & exportateur de bois tropicaux',
    uses: ['process'],
    en: {
      quote:
        '“We have two hats. Our companies in [producing countries] are outside the EU—they are only delivering data to the customer. Then our small trading unit in [an EU Member State] imports from our own companies, so it wears the hat of an EU Operator. For our EU unit, it is critical to know how TRACES will work, how the interfaces connect, and how country risk ratings and certification databases will function in practice.”',
      takeaway:
        'Non-EU subsidiaries prepare and transmit plot/legality data; the EU-established legal entity is the EUDR Operator responsible for TRACES-NT DDS submission.',
    },
    fr: {
      quote:
        '« Nous avons deux casquettes. Nos sociétés dans [les pays producteurs] sont hors UE : elles fournissent uniquement les données au client. Puis notre petite entité commerciale dans [un État membre] importe de nos propres sociétés et porte la casquette d’Opérateur UE, qui doit maîtriser TRACES, les interfaces et le classement des risques. »',
      takeaway:
        'Les filiales hors UE préparent les données parcelles et légalité ; c’est l’entité établie dans l’UE qui porte le statut d’opérateur RDUE et dépose la DDR dans TRACES.',
    },
  },
  {
    id: '2.5',
    topic: 'market',
    cohortEn: 'Tropical Producers & Exporters',
    cohortFr: 'Producteurs & exportateurs tropicaux',
    roleLabelEn: 'Tropical Timber Producer Representative',
    roleLabelFr: 'Représentant des producteurs de bois tropicaux',
    uses: ['home', 'triage'],
    en: {
      quote:
        '“Wood today is no longer a neutral commodity as it was a few decades ago; it is a regulated product. A parcel of wood without documentation no longer has the same value for an importer as a parcel of wood backed by legal harvest proof and environmental management certification. A parcel without documents and a parcel with a full dossier are two completely different products on the market.”',
      takeaway:
        'Documentation is now part of the product itself—concessions that deliver complete EUDR dossiers protect commercial value and buyer trust.',
    },
    fr: {
      quote:
        '« Le bois n’est plus aujourd’hui une matière première neutre comme il y a quelques décennies ; c’est un produit réglementé. Un colis de bois sans documentation n’a plus la même valeur pour un importateur qu’un colis appuyé par des preuves de récolte légale et de gestion environnementale. Ce sont deux produits complètement différents sur le marché. »',
      takeaway:
        'La documentation fait désormais partie intégrante du produit : un dossier RDUE complet protège votre valeur commerciale et la fidélité des acheteurs.',
    },
  },
  {
    id: '2.6',
    topic: 'governance',
    cohortEn: 'Tropical Producers & Exporters',
    cohortFr: 'Producteurs & exportateurs tropicaux',
    roleLabelEn: 'Senior Forestry Official, Producer-Country Forestry Ministry',
    roleLabelFr: 'Haut fonctionnaire, ministère des Forêts d’un pays producteur',
    uses: ['walkthrough'],
    en: {
      quote:
        '“In [our region], our operators are concessionaires, but the land still belongs to the State. Don’t you have the impression of settling EUDR implementation purely private-to-private without involving national competent authorities? We don’t even know which clauses govern the use of our national geolocation data, which can touch on national sovereignty. And what about our small producers who don’t have the same management systems as big exporters—won’t they be marginalized?”',
      takeaway:
        'Engage early with national forestry ministries on geolocation sharing and support smallholders/community forests with mapped boundaries so they stay connected to EU chains.',
    },
    fr: {
      quote:
        '« Dans [notre région], nos opérateurs sont des concessionnaires, mais la terre appartient à l’État. N’avez-vous pas l’impression de régler le RDUE de privé à privé sans impliquer les autorités nationales ? Et qu’en est-il de nos petits producteurs qui n’ont pas les mêmes systèmes de gestion que les grands exportateurs : ne risquent-ils pas d’être marginalisés ? »',
      takeaway:
        'Impliquez les ministères des Forêts sur le partage des données géographiques et accompagnez la cartographie des petits producteurs et forêts communautaires.',
    },
  },
  {
    id: '3.1',
    topic: 'audits',
    cohortEn: 'EU Competent Authorities',
    cohortFr: 'Autorités compétentes de l’UE',
    roleLabelEn: 'EU Member State Competent Authority Representative',
    roleLabelFr: 'Représentant d’une autorité compétente d’un État membre UE',
    uses: ['process'],
    en: {
      quote:
        '“We will adopt an attitude of ‘pédagogie’ [education and guidance] by publishing as much documentation upstream as possible. In our initial controls, there will be an adaptation period for our own inspectors as well as for companies. Our goal is not to punish someone who is struggling to get into compliance; it is to accompany all sectors so that over the medium to long term, controls become stricter and the regulation works effectively.”',
      takeaway:
        'Good-faith operators who build documented due diligence systems early are far better positioned during initial Competent Authority reviews than companies that wait.',
    },
    fr: {
      quote:
        '« Nous adopterons une attitude de pédagogie en publiant un maximum de documentation en amont. Lors des premiers contrôles, il y aura une période d’adaptation pour nos inspecteurs comme pour les entreprises. Notre objectif n’est pas de sanctionner une entreprise qui s’efforce de se mettre en conformité, mais d’accompagner les filières avant que les contrôles ne se durcissent. »',
      takeaway:
        'Les entreprises de bonne foi dotées d’un système documenté seront bien mieux préparées lors des premiers contrôles que celles qui attendent la dernière minute.',
    },
  },
  {
    id: '3.2',
    topic: 'audits',
    cohortEn: 'EU Competent Authorities',
    cohortFr: 'Autorités compétentes de l’UE',
    roleLabelEn: 'EU Member State Competent Authority Representative',
    roleLabelFr: 'Représentant d’une autorité compétente d’un État membre UE',
    uses: ['walkthrough'],
    en: {
      quote:
        '“You will have two weeks’ time: you will get the examination order first and then the login data [to the Service Portal], and you have to give us the information within two weeks. [...] We do not plan to do a very strict enforcement at the beginning because we also need to evaluate and see what’s coming in. At the beginning, it’s a mutual learning process.”',
      takeaway:
        'Keep your 5-year EUDR archive indexed by shipment and DDS reference number—when an audit notice arrives, you may have as little as two weeks to upload proof.',
    },
    fr: {
      quote:
        '« Vous aurez deux semaines : vous recevez d’abord l’avis de contrôle puis les identifiants du portail, et vous devez nous transmettre les informations sous deux semaines. [...] Au début, il s’agit aussi d’un processus d’apprentissage mutuel. »',
      takeaway:
        'Archivez chaque dossier pendant 5 ans par expédition et numéro de référence DDR : en cas de contrôle, le délai de réponse peut être aussi court que deux semaines.',
    },
  },
  {
    id: '3.3',
    topic: 'documentation',
    cohortEn: 'EU Competent Authorities',
    cohortFr: 'Autorités compétentes de l’UE',
    roleLabelEn: 'EU Member State Competent Authority Representative',
    roleLabelFr: 'Représentant d’une autorité compétente d’un État membre UE',
    uses: ['walkthrough'],
    en: {
      quote:
        '“We have heard this concern from companies that they feel in limbo because they don’t have a fixed checklist. We try in our discussions with supply chain actors to clarify as much as possible, but everyone wants a checklist. The problem is that situations are so specific that we cannot come up with one universal checklist—it is up to the operator to demonstrate how their due diligence addresses the specific risks.”',
      takeaway:
        'EUDR is a risk-based obligation, not a static customs form: use country document lists as practical guides, then document how your file proves negligible risk for your specific supply chain.',
    },
    fr: {
      quote:
        '« Nous entendons cette inquiétude des entreprises qui voudraient une liste fixe. Tout le monde veut une checklist. Le problème, c’est que les situations sont si spécifiques que nous ne pouvons pas établir une checklist universelle : il appartient à l’opérateur de démontrer comment sa diligence raisonnée répond aux risques propres à sa chaîne. »',
      takeaway:
        'Le RDUE est une obligation fondée sur le risque, pas un formulaire figé : utilisez les listes nationales comme repères pratiques et justifiez comment votre dossier atteint un risque négligeable.',
    },
  },
  {
    id: '3.4',
    topic: 'risk',
    cohortEn: 'EU Competent Authorities',
    cohortFr: 'Autorités compétentes de l’UE',
    roleLabelEn: 'EU Member State Competent Authority Inspector',
    roleLabelFr: 'Inspecteur d’une autorité compétente d’un État membre UE',
    uses: ['triage', 'process'],
    en: {
      quote:
        '“I think there is a misconception among importers that countries identified as ‘low risk’ for deforestation are also low risk concerning legality. That is an issue for [certain tropical forest regions]. [...] The benchmarking lists countries based on deforestation risk, but you still need to comply with Article 9 even for a low-risk country, and you must still verify there is no circumvention or mixing with unknown or high-risk products.”',
      takeaway:
        'Beware the “Low-Risk Trap”: Low-Risk status (Gabon, Rep. of Congo, CAR) simplifies Art. 10/11 only if there are no red flags—Art. 9 geolocation, national legality proof, and anti-mixing checks remain 100% mandatory.',
    },
    fr: {
      quote:
        '« Il existe une idée fausse chez certains importateurs selon laquelle un pays classé "risque faible" pour la déforestation le serait aussi pour la légalité. [...] Le classement évalue le risque de déforestation, mais vous devez toujours respecter l’article 9 même pour un pays à risque faible, et vérifier l’absence de contournement ou de mélange avec des bois inconnus ou à risque. »',
      takeaway:
        'Attention au « piège du risque faible » : même pour le Gabon, la République du Congo ou la RCA, l’art. 9 (géolocalisation), les preuves de légalité nationale et l’absence de mélange restent 100 % obligatoires.',
    },
  },
  {
    id: '3.6',
    topic: 'audits',
    cohortEn: 'EU Competent Authorities',
    cohortFr: 'Autorités compétentes de l’UE',
    roleLabelEn: 'EU Member State Competent Authority Representative',
    roleLabelFr: 'Représentant d’une autorité compétente d’un État membre UE',
    uses: ['process'],
    en: {
      quote:
        '“Remember that we are talking about ex-post controls—after the placing on the market of the product, the trading, or the import. This means we have to absolutely avoid customs stoppages. We need to check companies after they have put commodities on the market, avoid unnecessary customs blockages, and train our inspectors.”',
      takeaway:
        'Customs clearance checks that a valid DDS reference number is declared, while deep legality and geolocation audits occur ex-post over the next 5 years (Art. 26(10): customs release is NOT proof of EUDR compliance).',
    },
    fr: {
      quote:
        '« N’oubliez pas qu’il s’agit de contrôles a posteriori — après la mise sur le marché ou l’importation. Cela signifie qu’il faut absolument éviter les blocages douaniers inutiles et contrôler les entreprises après la mise en libre pratique. »',
      takeaway:
        'La douane vérifie la présence d’un numéro de référence DDR valide, tandis que les audits de fond sur la légalité et les parcelles ont lieu a posteriori sur 5 ans (art. 26, par. 10 : la mise en libre pratique ne vaut pas preuve de conformité).',
    },
  },
  {
    id: '4.3',
    topic: 'certification',
    cohortEn: 'Industry & Trade Associations',
    cohortFr: 'Associations & fédérations professionnelles',
    roleLabelEn: 'European Timber Trade / Importer Representative',
    roleLabelFr: 'Représentant européen du commerce / de l’importation de bois',
    uses: ['walkthrough'],
    en: {
      quote:
        '“That’s a big frustration within Europe: you work on a VPA [Voluntary Partnership Agreement] for years and years, you make agreements, and then suddenly the Commission introduces new rules. [...] With a FLEGT license, the legality part is covered, but you still have to collect the geolocation data and enter everything into the system. My request to the EU would be to honor the FLEGT license at a higher standing in the EUDR process.”',
      takeaway:
        'Under EUDR Art. 10(3), a valid FLEGT license satisfies ONLY legality (Art. 3(b))—operators must still collect plot geolocation, verify deforestation-free status, and submit a DDS.',
    },
    fr: {
      quote:
        '« C’est une grande frustration en Europe : on travaille sur un APV [Accord de partenariat volontaire] pendant des années, puis la Commission introduit de nouvelles règles. [...] Avec une autorisation FLEGT, la légalité est couverte, mais il faut quand même collecter la géolocalisation et tout saisir dans le système. »',
      takeaway:
        'Selon l’art. 10, par. 3, du RDUE, une autorisation FLEGT valide couvre UNIQUEMENT la légalité (art. 3, point b)) : la géolocalisation, le critère zéro déforestation et la DDR restent obligatoires.',
    },
  },
  {
    id: '4.4',
    topic: 'risk',
    cohortEn: 'Industry & Trade Associations',
    cohortFr: 'Associations & fédérations professionnelles',
    roleLabelEn: 'European National Timber Association Representative',
    roleLabelFr: 'Représentant d’une fédération nationale européenne du bois',
    uses: ['triage', 'walkthrough'],
    en: {
      quote:
        '“Another big worry in [our Member State] is the CITES license. To protect species is not the same as to block imports, yet in [our Member State], even when you have an export license from the origin country, you also need an EU import permit—and national authorities repeat the study work, ask for additional information, and it takes weeks and months until the export license expires. If major African species like Sapelli are listed under CITES in the future, it would create a massive problem for importers worldwide.”',
      takeaway:
        'For CITES Appendix II species (Afzelia, Pterocarpus, Khaya, Pericopsis elata, Guibourtia), start both origin Export Permit and EU Import Permit applications months ahead—and declare exact botanical names.',
    },
    fr: {
      quote:
        '« Un autre grand sujet d’inquiétude dans [notre État membre] concerne le permis CITES : même avec un permis d’exportation du pays d’origine, il faut aussi un permis d’importation UE — et les autorités nationales refont l’étude, demandent des pièces complémentaires, et cela prend des semaines ou des mois jusqu’à l’expiration du permis d’exportation. »',
      takeaway:
        'Pour les essences CITES Annexe II (Afzelia, Pterocarpus, Khaya, Pericopsis elata, Guibourtia), lancez les demandes de permis d’exportation ET d’importation UE plusieurs mois à l’avance avec le nom botanique exact.',
    },
  },
  {
    id: '5.1',
    topic: 'certification',
    cohortEn: 'Certification & Audit Bodies',
    cohortFr: 'Organismes de certification & auditeurs',
    roleLabelEn: 'Voluntary Forest Certification Scheme Representative',
    roleLabelFr: 'Représentant d’un système volontaire de certification forestière',
    uses: ['walkthrough'],
    en: {
      quote:
        '“Voluntary certification goes beyond legality—we have around 70+ requirements covering environmental, social, biodiversity, and Free, Prior and Informed Consent (FPIC) criteria, and we conduct yearly audits on the ground to ensure systems work properly. Under EUDR, the EU cannot go onto the ground in producing countries to check; they rely on due diligence statements and remote data.”',
      takeaway:
        'Independent field audits help verify social, labour, and FPIC criteria that satellite imagery cannot detect—providing strong supporting evidence for Art. 10/11 risk mitigation.',
    },
    fr: {
      quote:
        '« La certification volontaire va au-delà de la légalité — plus de 70 critères environnementaux, sociaux, de biodiversité et de CLIP (FPIC), avec des audits annuels sur le terrain. Sous le RDUE, l’UE ne peut pas inspecter sur place dans les pays producteurs et s’appuie sur les DDR et les données à distance. »',
      takeaway:
        'Les audits indépendants sur le terrain aident à vérifier les critères sociaux, du travail et du CLIP invisibles par satellite — un appui précieux pour l’atténuation des risques (art. 10 et 11).',
    },
  },
];

export function getExcerptById(id) {
  return INTERVIEW_EXCERPTS.find((e) => e.id === id) || null;
}
