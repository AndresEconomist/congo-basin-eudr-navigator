/**
 * Congo Basin & Global Reference Demo Presets for the Deforestation Screener
 * Covers:
 * - Timber Concessions in all 6 Congo Basin countries (CM, GA, CG, CD, CF, GQ)
 * - Congo Basin Timber Plantation (Pointe-Noire, Rep. of Congo)
 * - Clear Forest-to-Agriculture Deforestation (Rondônia, Brazil) & Pre-2020 Agriculture (Pará)
 * - Malaysia Oil Palm Example (Sarawak)
 */

export const DEMO_PRESETS = {
  cm_dja_concession: {
    enLabel: 'Cameroon — East UFA Concession (Standard Risk • Wood)',
    frLabel: 'Cameroun — Concession UFA Est (Risque standard • Bois)',
    country: 'CM',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CM-UFA-10047-AAC-04',
        ProducerCountry: 'CM',
        ProducerName: 'Bois du Dja SARL',
        Area: 168.55,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [13.421512, 3.184218],
            [13.433824, 3.184218],
            [13.433824, 3.173114],
            [13.421512, 3.173114],
            [13.421512, 3.184218],
          ],
        ],
      },
    },
  },
  ga_haut_ogooue_cfad: {
    enLabel: 'Gabon — Ogooué-Ivindo CFAD Concession (Low Risk • Wood)',
    frLabel: 'Gabon — Concession CFAD Ogooué-Ivindo (Risque faible • Bois)',
    country: 'GA',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'GA-CFAD-OI-2026-B2',
        ProducerCountry: 'GA',
        ProducerName: 'Compagnie Forestière de l’Ogooué',
        Area: 165.4,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [12.112412, 0.562114],
            [12.125122, 0.562114],
            [12.125122, 0.550418],
            [12.112412, 0.550418],
            [12.112412, 0.562114],
          ],
        ],
      },
    },
  },
  cg_sangha_sapelli: {
    enLabel: 'Rep. of Congo — Sangha UFA Concession (Low Risk • Wood)',
    frLabel: 'Rép. du Congo — Concession UFA Sangha (Risque faible • Bois)',
    country: 'CG',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CG-UFA-SANGHA-AAC12',
        ProducerCountry: 'CG',
        ProducerName: 'Sangha Timber SA',
        Area: 175.8,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [15.841216, 1.824512],
            [15.853428, 1.824512],
            [15.853428, 1.812814],
            [15.841216, 1.812814],
            [15.841216, 1.824512],
          ],
        ],
      },
    },
  },
  cd_mai_ndombe_concession: {
    enLabel: 'DR Congo — Mai-Ndombe Concession (Standard Risk • Wood)',
    frLabel: 'RD Congo — Concession Mai-Ndombe (Risque standard • Bois)',
    country: 'CD',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CD-CCF-MAINDOMBE-08',
        ProducerCountry: 'CD',
        ProducerName: 'Forêts du Mai-Ndombe SARL',
        Area: 156.2,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [18.625112, -2.145214],
            [18.636824, -2.145214],
            [18.636824, -2.156118],
            [18.625112, -2.156118],
            [18.625112, -2.145214],
          ],
        ],
      },
    },
  },
  cf_sangha_mbaere_pea: {
    enLabel: 'CAR — Sangha-Mbaéré PEA Concession (Low Risk • Wood)',
    frLabel: 'RCA — Concession PEA Sangha-Mbaéré (Risque faible • Bois)',
    country: 'CF',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CF-PEA-SM-104-B1',
        ProducerCountry: 'CF',
        ProducerName: 'Exploitation Forestière de Sangha',
        Area: 152.5,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [16.185118, 3.642114],
            [16.196822, 3.642114],
            [16.196822, 3.631216],
            [16.185118, 3.631216],
            [16.185118, 3.642114],
          ],
        ],
      },
    },
  },
  gq_riomuni_plot: {
    enLabel: 'Equatorial Guinea — Río Muni Plot (Standard Risk • Wood)',
    frLabel: 'Guinée équatoriale — Parcelle Río Muni (Risque standard • Bois)',
    country: 'GQ',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'GQ-RM-MONTE-ALEN-P3',
        ProducerCountry: 'GQ',
        ProducerName: 'Maderas de Guinea Ecuatorial SL',
        Area: 143.86,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [10.312514, 1.542137],
            [10.323819, 1.542137],
            [10.323819, 1.531824],
            [10.312514, 1.531824],
            [10.312514, 1.542137],
          ],
        ],
      },
    },
  },
  cg_pointenoire_plantation: {
    enLabel: 'Rep. of Congo — Pointe-Noire Timber Plantation (Rotational Harvest)',
    frLabel: 'Rép. du Congo — Plantation forestière de Pointe-Noire (exploitation par rotation)',
    country: 'CG',
    commodity: 'wood',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CG-PLANT-PN-EUC-04',
        ProducerCountry: 'CG',
        ProducerName: 'Plantations du Littoral SA',
        Area: 118.4,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [11.985112, -4.685214],
            [11.995422, -4.685214],
            [11.995422, -4.694618],
            [11.985112, -4.694618],
            [11.985112, -4.685214],
          ],
        ],
      },
    },
  },
  rondonia_loss: {
    enLabel: 'Deforestation Alert — Forest to Agriculture (Rondônia, Brazil)',
    frLabel: 'Alerte déforestation — Conversion forêt vers agriculture (Rondônia, Brésil)',
    country: 'BR',
    commodity: 'cattle',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'BR-RO-AGRI-CONV-01',
        ProducerCountry: 'BR',
        ProducerName: 'Frontier Clearing Reference',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-63.132114, -9.442112],
            [-63.112114, -9.442112],
            [-63.112114, -9.462112],
            [-63.132114, -9.462112],
            [-63.132114, -9.442112],
          ],
        ],
      },
    },
  },
  para_pasture: {
    enLabel: 'Pre-2020 Agriculture — Consolidated Pasture (Pará, Brazil)',
    frLabel: 'Agriculture antérieure à 2020 — Pâturage consolidé (Pará, Brésil)',
    country: 'BR',
    commodity: 'soya',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'BR-PA-PRE2020-02',
        ProducerCountry: 'BR',
        ProducerName: 'Pre-Cutoff Agriculture Reference',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-47.921112, -3.118114],
            [-47.911112, -3.118114],
            [-47.911112, -3.109114],
            [-47.921112, -3.109114],
            [-47.921112, -3.118114],
          ],
        ],
      },
    },
  },
  my_sarawak_palm: {
    enLabel: 'Malaysia — Sarawak Oil Palm Example (Oil Palm)',
    frLabel: 'Malaisie — Palmeraie à huile, Sarawak (Palmier à huile)',
    country: 'MY',
    commodity: 'palm_oil',
    feature: {
      type: 'Feature',
      properties: {
        ProductionPlace: 'MY-SRW-PALM-01',
        ProducerCountry: 'MY',
        ProducerName: 'Sarawak Palm Estate Reference',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [113.825114, 2.845112],
            [113.836422, 2.845112],
            [113.836422, 2.834218],
            [113.825114, 2.834218],
            [113.825114, 2.845112],
          ],
        ],
      },
    },
  },
};
