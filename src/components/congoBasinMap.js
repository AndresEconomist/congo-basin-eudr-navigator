/**
 * Interactive SVG Map of the 6 Congo Basin Countries
 * Color-coded by EUDR Benchmarking Risk Tier (Low Risk vs. Standard Risk).
 */

const COUNTRY_SHAPES = [
  {
    code: 'CM',
    risk: 'standard',
    labelPos: [108, 128],
    short: 'CM',
    // Cameroon
    path: 'M 74 162 L 82 135 L 72 114 L 90 95 L 116 62 L 130 22 L 146 28 L 142 54 L 154 78 L 145 102 L 156 128 L 160 162 L 136 164 L 74 162 Z',
  },
  {
    code: 'CF',
    risk: 'low',
    labelPos: [222, 102],
    short: 'CF',
    // Central African Republic
    path: 'M 154 78 L 178 68 L 218 56 L 266 54 L 302 82 L 292 106 L 266 118 L 230 124 L 194 128 L 176 146 L 160 144 L 156 128 L 145 102 Z',
  },
  {
    code: 'GQ',
    risk: 'standard',
    labelPos: [90, 176],
    short: 'GQ',
    // Equatorial Guinea (Río Muni mainland + Bioko island)
    path: 'M 74 162 L 106 162 L 106 184 L 76 184 Z M 62 146 A 5 5 0 1 0 72 146 A 5 5 0 1 0 62 146 Z',
  },
  {
    code: 'GA',
    risk: 'low',
    labelPos: [102, 214],
    short: 'GA',
    // Gabon
    path: 'M 76 184 L 106 184 L 106 162 L 136 164 L 142 184 L 148 206 L 136 226 L 122 246 L 94 252 L 72 224 L 68 198 Z',
  },
  {
    code: 'CG',
    risk: 'low',
    labelPos: [172, 198],
    short: 'CG',
    // Republic of Congo
    path: 'M 136 164 L 160 162 L 160 144 L 176 146 L 194 164 L 188 196 L 174 222 L 160 248 L 136 266 L 118 262 L 122 246 L 136 226 L 148 206 L 142 184 Z',
  },
  {
    code: 'CD',
    risk: 'standard',
    labelPos: [268, 224],
    short: 'CD',
    // Democratic Republic of the Congo
    path: 'M 176 146 L 194 128 L 230 124 L 266 118 L 292 106 L 328 118 L 352 148 L 346 196 L 340 246 L 348 292 L 326 322 L 292 318 L 274 292 L 254 294 L 234 274 L 214 274 L 196 254 L 160 264 L 136 266 L 160 248 L 174 222 L 188 196 L 194 164 Z',
  },
];

export function renderCongoBasinSvgMap(activeCountry, lang = 'en') {
  const isFr = lang === 'fr';
  return `
    <div class="cb-map-wrap">
      <svg viewBox="30 10 345 325" class="cb-map-svg" role="img" aria-label="${isFr ? 'Carte interactive du Bassin du Congo' : 'Interactive Congo Basin Map'}">
        <defs>
          <filter id="cb-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f291a" flood-opacity="0.18"/>
          </filter>
        </defs>
        <rect x="30" y="10" width="345" height="325" rx="14" fill="#eef4f0" />
        <!-- Atlantic Ocean hint -->
        <path d="M 30 130 Q 65 190 66 265 L 30 295 Z" fill="#dbeafe" opacity="0.7" />
        <text x="38" y="242" font-size="9" fill="#3b82f6" font-weight="600" transform="rotate(-78 38 242)">ATLANTIC</text>

        ${COUNTRY_SHAPES.map((s) => {
          const isActive = activeCountry === s.code;
          const fill =
            s.risk === 'low'
              ? isActive ? '#15803d' : '#4ade80'
              : isActive ? '#b45309' : '#fbbf24';
          const fillOpacity = isActive ? '0.95' : '0.62';
          const stroke = isActive ? '#0f291a' : '#ffffff';
          const strokeWidth = isActive ? '2.6' : '1.4';
          return `
            <g class="cb-country-group ${isActive ? 'active' : ''}" data-map-country="${s.code}" tabindex="0" role="button" aria-label="${s.code}">
              <path d="${s.path}" fill="${fill}" fill-opacity="${fillOpacity}" stroke="${stroke}" stroke-width="${strokeWidth}" ${isActive ? 'filter="url(#cb-shadow)"' : ''} />
              <text x="${s.labelPos[0]}" y="${s.labelPos[1]}" text-anchor="middle" font-size="${s.code === 'GQ' ? '9' : '11.5'}" font-weight="700" fill="${isActive ? '#ffffff' : '#111827'}">${s.short}</text>
            </g>
          `;
        }).join('')}
      </svg>

      <div class="cb-map-legend">
        <span><i class="dot-low"></i> ${isFr ? 'Risque faible (GA, CG, CF)' : 'Low Risk (GA, CG, CF)'}</span>
        <span><i class="dot-std"></i> ${isFr ? 'Risque standard (CM, CD, GQ)' : 'Standard Risk (CM, CD, GQ)'}</span>
      </div>
    </div>
  `;
}
