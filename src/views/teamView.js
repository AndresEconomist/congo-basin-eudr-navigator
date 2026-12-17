import { appState } from '../state.js';
import { renderUiIcon } from '../components/icons.js';
import { LAST_UPDATED_STAMP, LEGAL_DISCLAIMER } from '../data/legal-disclaimer.js';

const TEAM_MEMBERS = [
  {
    id: 'andres',
    initials: 'AG',
    photo: './team/andres.jpg',
    name: 'Andres F. Garcia',
    en: {
      role: 'Senior Economist · World Bank Finance, Competitiveness & Innovation GP (Paris)',
      bio: 'Specializes in private sector development, job creation, green industrial growth, and sustainable value chains across Central and West Africa—advising Congo Basin governments on national EUDR responses and leading job-creation initiatives in Ghana. Over 15 years at the World Bank across Africa, Asia, Latin America, and fragile contexts, with 20+ publications on agriculture, innovation, digitalization, and SEZs; PhD in Agricultural Economics (Purdue University).',
    },
    fr: {
      role: 'Économiste principal · Banque mondiale, Pôle Finance, Compétitivité & Innovation (Paris)',
      bio: 'Spécialiste du développement du secteur privé, de la création d’emplois, de la croissance industrielle verte et des chaînes de valeur durables en Afrique centrale et de l’Ouest (conseil EUDR dans le Bassin du Congo et initiatives pour l’emploi au Ghana). Plus de 15 ans à la Banque mondiale, 20+ publications sur l’agriculture, l’innovation, la numérisation et les ZES ; doctorat en économie agricole (Purdue University).',
    },
  },
  {
    id: 'iryna',
    initials: 'IS',
    photo: './team/iryna.jpg',
    name: 'Iryna Sikora',
    en: {
      role: 'Senior Economist · World Bank Trade, Competitiveness & Business GP (Washington, D.C.)',
      bio: 'Specializes in international trade, climate change, and regulatory economics—leading work on Non-Tariff Measures, Quality Infrastructure, and Trade Facilitation for EU regulations such as CBAM and EUDR. Former senior policy roles at Ricardo Energy & Environment, KPMG España, Chile’s Ministry of Energy, and Frontier Economics; PhD in Quantitative Economics (University of Alicante).',
    },
    fr: {
      role: 'Économiste principale · Banque mondiale, Pôle Commerce & Compétitivité (Washington, D.C.)',
      bio: 'Spécialiste du commerce international, du climat et de l’économie réglementaire (mesures non tarifaires, infrastructure qualité, facilitation des échanges pour le MACF et l’EUDR). Anciennement chez Ricardo Energy & Environment, KPMG España, au ministère chilien de l’Énergie et Frontier Economics ; doctorat de l’Université d’Alicante.',
    },
  },
  {
    id: 'klas',
    initials: 'KS',
    photo: './team/klas.jpg',
    name: 'Klas Sander',
    en: {
      role: 'Senior Environmental Economist · World Bank (Washington, D.C.)',
      bio: 'Focuses on forestry, natural resource economics, climate change, and sustainable bioeconomy finance across Africa, Asia, Latin America, and the Pacific. Holds a PhD and MSc in Forestry and Rural Development (University of Göttingen, visiting research at UC Berkeley) and an MSc in Agricultural and Natural Resources Economics (Imperial College London).',
    },
    fr: {
      role: 'Économiste principal en environnement · Banque mondiale (Washington, D.C.)',
      bio: 'Spécialiste des forêts, de l’économie des ressources naturelles, du climat et de la finance bioéconomique durable en Afrique, Asie, Amérique latine et Pacifique. Docteur et titulaire d’un MSc en foresterie et développement rural (Université de Göttingen, recherche à UC Berkeley) et d’un MSc de l’Imperial College London.',
    },
  },
  {
    id: 'olman',
    initials: 'OS',
    photo: './team/olman.jpg',
    name: 'Olman Serrano',
    en: {
      role: 'Director of Wood Industries · CRS Carbon Revenue Services (Rome)',
      bio: 'International tropical forestry and wood industries specialist; former President of ATIBT (2019–2022) and 25-year FAO veteran (Senior Forestry Officer on wood processing & trade, and FAO Representative in Equatorial Guinea and Mozambique). BSc in Woodworking Engineering (Technische Hochschule Rosenheim, Germany).',
    },
    fr: {
      role: 'Directeur des industries du bois · CRS Carbon Revenue Services (Rome)',
      bio: 'Spécialiste international des forêts tropicales et des industries du bois ; ancien président de l’ATIBT (2019–2022) et 25 ans à la FAO (fonctionnaire principal forêts/commerce et représentant de la FAO en Guinée équatoriale et au Mozambique). Ingénieur bois de la TH Rosenheim (Allemagne).',
    },
  },
];

export function renderTeamView(navigate) {
  const isFr = appState.lang === 'fr';
  const el = document.createElement('div');
  el.className = 'view-team';

  el.innerHTML = `
    <div class="ed-page-head">
      <div>
        <span class="ed-eyebrow">${isFr ? 'Groupe de la Banque mondiale • Umbrella Facility for Trade Trust Fund' : 'World Bank Group • Umbrella Facility for Trade Trust Fund'}</span>
        <div class="title-with-icon">
          ${renderUiIcon('shield', 'header-svg')}
          <h1>${isFr ? 'Équipe du projet & Remerciements' : 'Project Team & Acknowledgements'}</h1>
        </div>
        <p>${isFr
          ? 'Ce guide pratique a été préparé par une équipe du Groupe de la Banque mondiale et financé par l’Umbrella Facility for Trade Trust Fund.'
          : 'This practical navigator was prepared by a team from the World Bank Group and financed by the Umbrella Facility for Trade Trust Fund.'}</p>
      </div>
    </div>

    <section class="team-funding-banner mb-md">
      <div>
        <strong>${isFr ? 'Financement & Partenariat :' : 'Financing & Institutional Credit:'}</strong>
        ${isFr
          ? 'Préparé par une équipe du <strong>Groupe de la Banque mondiale</strong> et financé par l’<strong>Umbrella Facility for Trade Trust Fund</strong> pour accompagner les acteurs de la filière bois du Bassin du Congo dans la mise en œuvre de l’EUDR.'
          : 'Prepared by a team from the <strong>World Bank Group</strong> and financed by the <strong>Umbrella Facility for Trade Trust Fund</strong> to support Congo Basin timber value-chain actors in preparing for EUDR implementation.'}
      </div>
    </section>

    <div class="team-grid">
      ${TEAM_MEMBERS.map((m) => `
        <article class="card team-card">
          ${m.photo ? `
            <div class="team-photo-circle">
              <img src="${m.photo}" alt="${m.name}" />
            </div>
          ` : `
            <div class="team-avatar">${m.initials}</div>
          `}
          <div class="team-info">
            <h3>${m.name}</h3>
            <div class="team-role">${m[appState.lang].role}</div>
            <p class="team-bio">${m[appState.lang].bio}</p>
          </div>
        </article>
      `).join('')}
    </div>

    <section class="card mt-md" id="legal-disclaimer">
      <div class="ed-step-label">${renderUiIcon('alert', 'inline-icon')} ${isFr ? LEGAL_DISCLAIMER.titleFr : LEGAL_DISCLAIMER.titleEn}</div>
      <div class="mt-xs" style="font-size:13.5px; line-height:1.55; color:var(--ink-soft);">
        ${(isFr ? LEGAL_DISCLAIMER.paragraphsFr : LEGAL_DISCLAIMER.paragraphsEn)
          .map((p) => `<p style="margin:0 0 8px 0;">${p}</p>`)
          .join('')}
        <p class="muted" style="margin:8px 0 0 0; font-size:12px;">${isFr ? LAST_UPDATED_STAMP.fr : LAST_UPDATED_STAMP.en}</p>
      </div>
    </section>

    <div class="btn-row mt-md">
      <button class="btn-ed-primary" id="btn-team-home">${isFr ? '← Retour à l’accueil' : '← Back to Home'}</button>
    </div>
  `;

  el.querySelector('#btn-team-home').addEventListener('click', () => navigate('home'));
  return el;
}
