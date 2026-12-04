// 2D 營地全景背景與 5 大功能平面向量 Icon

export const LOCATION_ICONS = {
  tent: `
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fef3c7" stroke="#2b2420" stroke-width="3"/>
      <path d="M12 46 L32 14 L52 46 Z" fill="#f59e0b" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <path d="M23 46 L32 28 L41 46 Z" fill="#451a03" stroke="#2b2420" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="32" y1="10" x2="32" y2="16" stroke="#2b2420" stroke-width="3" stroke-linecap="round"/>
      <circle cx="48" cy="24" r="5" fill="#fde047" stroke="#2b2420" stroke-width="2"/>
    </svg>
  `,
  farm: `
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#dcfce7" stroke="#2b2420" stroke-width="3"/>
      <rect x="12" y="38" width="40" height="12" rx="5" fill="#854d0e" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M32 40 L32 22" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 30 Q18 28 18 18 Q28 16 32 26 Z" fill="#4ade80" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 26 Q46 24 46 14 Q36 12 32 22 Z" fill="#22c55e" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>
  `,
  campfire: `
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#ffedd5" stroke="#2b2420" stroke-width="3"/>
      <rect x="16" y="42" width="32" height="7" rx="3.5" fill="#78350f" stroke="#2b2420" stroke-width="2.5" transform="rotate(-10 32 45)"/>
      <rect x="16" y="42" width="32" height="7" rx="3.5" fill="#92400e" stroke="#2b2420" stroke-width="2.5" transform="rotate(10 32 45)"/>
      <path d="M32 13 Q45 25 42 38 Q38 44 32 44 Q24 44 22 36 Q20 26 32 13 Z" fill="#f97316" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M32 24 Q39 32 36 40 Q32 43 28 39 Q26 32 32 24 Z" fill="#fde047"/>
    </svg>
  `,
  animals: `
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fce7f3" stroke="#2b2420" stroke-width="3"/>
      <path d="M18 40 Q18 26 32 26 Q46 26 46 40 L44 48 Q32 52 20 48 Z" fill="#d97706" stroke="#2b2420" stroke-width="2.6"/>
      <path d="M32 14 Q43 16 43 29 Q43 40 32 40 Q21 40 21 29 Q21 16 32 14 Z" fill="#fef3c7" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M24 27 L30 30 L34 26 L40 29" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  merchant: `
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#e0f2fe" stroke="#2b2420" stroke-width="3"/>
      <path d="M14 26 L18 16 L46 16 L50 26 Z" fill="#ef4444" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="18" y="26" width="28" height="22" rx="3" fill="#b45309" stroke="#2b2420" stroke-width="2.8"/>
      <circle cx="32" cy="37" r="7" fill="#fbbf24" stroke="#2b2420" stroke-width="2.2"/>
      <text x="32" y="40.5" text-anchor="middle" font-size="9" font-weight="900" fill="#78350f">$</text>
    </svg>
  `
};

export function renderCampBackdropSVG() {
  return `
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" class="camp-bg-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60b6f7"/>
          <stop offset="65%" stop-color="#9be0ff"/>
          <stop offset="100%" stop-color="#dcf4ff"/>
        </linearGradient>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7cd465"/>
          <stop offset="100%" stop-color="#53ab47"/>
        </linearGradient>
        <linearGradient id="cliffGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9b6a44"/>
          <stop offset="45%" stop-color="#765138"/>
          <stop offset="100%" stop-color="#4e4652"/>
        </linearGradient>
      </defs>

      <!-- 天空與太陽 -->
      <rect width="1200" height="800" fill="url(#skyGrad)"/>
      <circle cx="170" cy="140" r="56" fill="#fef08a" opacity="0.88"/>
      <circle cx="170" cy="140" r="82" fill="#fef08a" opacity="0.22"/>

      <!-- 漂浮雲朵 -->
      <g fill="#ffffff" opacity="0.9">
        <ellipse cx="340" cy="150" rx="70" ry="26"/><ellipse cx="380" cy="136" rx="45" ry="26"/>
        <ellipse cx="940" cy="130" rx="80" ry="28"/><ellipse cx="900" cy="116" rx="50" ry="24"/>
        <ellipse cx="140" cy="640" rx="95" ry="30"/><ellipse cx="1060" cy="660" rx="100" ry="32"/>
      </g>

      <!-- 浮空島下方岩體 -->
      <path d="M160 470 L1040 470 L930 620 L700 760 L470 730 L260 600 Z" fill="url(#cliffGrad)" stroke="#3d2c22" stroke-width="4" stroke-linejoin="round"/>
      <path d="M160 470 L380 560 L600 520 L860 580 L1040 470 Z" fill="#6b4428" opacity="0.45"/>

      <!-- 浮空島草地表面 -->
      <ellipse cx="600" cy="450" rx="470" ry="190" fill="url(#grassGrad)" stroke="#387a32" stroke-width="5"/>
      <ellipse cx="600" cy="444" rx="430" ry="165" fill="#84db6d" opacity="0.42"/>

      <!-- 石板小徑 -->
      <g fill="#dfd3ba" stroke="#a6977a" stroke-width="2">
        <ellipse cx="460" cy="430" rx="34" ry="15"/>
        <ellipse cx="540" cy="462" rx="38" ry="16"/>
        <ellipse cx="635" cy="482" rx="36" ry="15"/>
        <ellipse cx="745" cy="442" rx="32" ry="14"/>
        <ellipse cx="785" cy="540" rx="34" ry="15"/>
        <ellipse cx="420" cy="525" rx="32" ry="14"/>
      </g>

      <!-- 裝飾松樹 -->
      <g>
        <rect x="242" y="292" width="16" height="44" fill="#6b4423"/>
        <polygon points="250,210 206,298 294,298" fill="#2e7d47" stroke="#1e5631" stroke-width="3"/>
        <polygon points="250,175 214,252 286,252" fill="#3a9656" stroke="#1e5631" stroke-width="3"/>

        <rect x="942" y="278" width="16" height="44" fill="#6b4423"/>
        <polygon points="950,196 906,284 994,284" fill="#2e7d47" stroke="#1e5631" stroke-width="3"/>
        <polygon points="950,162 914,240 986,240" fill="#3a9656" stroke="#1e5631" stroke-width="3"/>
      </g>

      <!-- 碼頭木棧板裝飾 -->
      <g transform="translate(820, 545)">
        <rect x="0" y="0" width="110" height="54" rx="8" fill="#a87544" stroke="#4a2e16" stroke-width="3"/>
        <line x1="28" y1="2" x2="28" y2="52" stroke="#6e4724" stroke-width="3"/>
        <line x1="56" y1="2" x2="56" y2="52" stroke="#6e4724" stroke-width="3"/>
        <line x1="84" y1="2" x2="84" y2="52" stroke="#6e4724" stroke-width="3"/>
      </g>
    </svg>
  `;
}
