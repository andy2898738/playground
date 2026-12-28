// 鬼島求生｜手遊質感向量商品圖示庫（全品項：動物蛋、種子袋、農作物、肉品副產物、營火料理）

const SVG_ICONS = {
  // ===== 1. 動物蛋（整隻 Q 版側身全身圖示，手遊可愛風） =====
  egg_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_chk" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="65%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="12" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M20 35 V40 M18 40 H22 M27 35 V40 M25 40 H29" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 12 Q24 6.5 27 10.5 Q30 6.5 31 12" fill="#f97316" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 24 Q9 19 14 21 Q17 12 27 12 Q36 12 36 22 Q36 35 23 36 Q12 36 10 24 Z" fill="url(#ic_chk)" stroke="#854d0e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M35 20 L41 22 L35.5 25 Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17 24 Q22 22 25 27 Q21 31 16 28 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30" cy="19.5" r="2.1" fill="#1e293b"/>
    <circle cx="30.7" cy="18.8" r="0.75" fill="#fff"/>
    <ellipse cx="27.5" cy="23" rx="2.2" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,

  egg_duck: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_dck" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="65%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="13" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M21 35 V40 M18 40 H23 M28 35 V40 M26 40 H31" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M9 24 Q7 18 13 21 Q16 20 19 22 Q20 11 29 11 Q36 11 36 19 Q36 24 33 26 Q35 35 22 36 Q11 36 9 24 Z" fill="url(#ic_dck)" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="38" cy="20" rx="4.8" ry="2.5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M16 25 Q22 23 25 28 Q21 32 16 29 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30.5" cy="16.5" r="2" fill="#1e293b"/>
    <circle cx="31.2" cy="15.8" r="0.75" fill="#fff"/>
    <ellipse cx="28" cy="20" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.6"/>
  </svg>`,

  egg_pig: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pig" cx="45%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#fce7f3"/>
        <stop offset="55%" stop-color="#f9a8d4"/>
        <stop offset="100%" stop-color="#f472b6"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 19 8 17 Q11 16 9 20" stroke="#db2777" stroke-width="2" stroke-linecap="round" fill="none"/>
    <rect x="13" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="20" y="33" width="4.2" height="6.5" rx="2" fill="#ec4899" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <path d="M27 14 L29 8 L34 13 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="23.5" cy="25.5" rx="14" ry="10.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <circle cx="31.5" cy="22.5" r="8.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <ellipse cx="39.5" cy="24.5" rx="3.4" ry="4.4" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <circle cx="39.8" cy="23.5" r="1" fill="#831843"/>
    <circle cx="39.8" cy="25.8" r="1" fill="#831843"/>
    <circle cx="32.5" cy="20" r="2" fill="#1e293b"/>
    <circle cx="33.2" cy="19.3" r="0.7" fill="#fff"/>
    <ellipse cx="29.5" cy="23.8" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,

  egg_sheep: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <rect x="13" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="20" y="33" width="4" height="6.5" rx="2" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="28" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M9 24 Q7 17 14 15 Q18 10 25 13 Q32 11 35 18 Q39 23 34 29 Q29 35 21 34 Q13 35 10 29 Q7 27 9 24 Z" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="34.5" cy="23" rx="6.8" ry="6.2" fill="#f3d8bc" stroke="#78350f" stroke-width="1.8"/>
    <ellipse cx="29.5" cy="22" rx="3.4" ry="2" transform="rotate(-35 29.5 22)" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
    <path d="M30 16.5 Q34 13.5 38 17 Q35 19.5 31 18.5 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
    <circle cx="35.5" cy="22" r="1.85" fill="#1e293b"/>
    <circle cx="36.1" cy="21.3" r="0.65" fill="#fff"/>
    <ellipse cx="33" cy="25" rx="1.8" ry="1" fill="#fb7185" opacity="0.6"/>
  </svg>`,

  egg_cow: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 26 7 31" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <circle cx="7" cy="31.5" r="1.8" fill="#334155"/>
    <rect x="12" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <rect x="19" y="33" width="4.2" height="6.5" rx="1.8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <ellipse cx="22.5" cy="25.5" rx="13.5" ry="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M14 19 Q21 17 20 24 Q15 26 12 22 Z" fill="#334155"/>
    <path d="M23 28 Q27 26 28 31 Q24 33 21 30 Z" fill="#334155"/>
    <path d="M29 14 Q28 9 32 11.5" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M36 14 Q39 9 35 12" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="33" cy="21" r="7.8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="26.5" cy="18.5" rx="3.2" ry="1.8" transform="rotate(-25 26.5 18.5)" fill="#334155"/>
    <ellipse cx="37.5" cy="24.5" rx="4.8" ry="3.8" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
    <circle cx="36.5" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="39.2" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="33.5" cy="19" r="1.9" fill="#0f172a"/>
    <circle cx="34.1" cy="18.3" r="0.65" fill="#fff"/>
  </svg>`,

  // ===== 2. 農作物（立體光澤 + 葉脈層次） =====
  crop_sweet_potato: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_sp" x1="15%" y1="20%" x2="85%" y2="85%">
        <stop offset="0%" stop-color="#db2777"/>
        <stop offset="55%" stop-color="#9d174d"/>
        <stop offset="100%" stop-color="#500724"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="39.5" rx="12" ry="3" fill="#000" opacity="0.22"/>
    <path d="M29 17 Q34 8 41 11 Q38 17 31 19" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M25 18 Q25 10 31 9 Q31 15 27 19" fill="#4ade80" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="23" cy="27" rx="14.5" ry="9" transform="rotate(-22 23 27)" fill="url(#ic_sp)" stroke="#500724" stroke-width="2"/>
    <ellipse cx="20.5" cy="24" rx="7" ry="2.6" transform="rotate(-22 20.5 24)" fill="#f472b6" opacity="0.45"/>
    <circle cx="15" cy="30" r="1" fill="#fde047" opacity="0.7"/>
    <circle cx="29" cy="26" r="1" fill="#fde047" opacity="0.7"/>
  </svg>`,

  crop_corn: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_crn" x1="25%" y1="15%" x2="75%" y2="85%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="22.5" rx="8.2" ry="14.5" fill="url(#ic_crn)" stroke="#854d0e" stroke-width="2"/>
    <path d="M18 15 H30 M16.8 20 H31.2 M16.8 25 H31.2 M18 30 H30" stroke="#ca8a04" stroke-width="1.4"/>
    <path d="M21 10 V34 M27 10 V34" stroke="#ca8a04" stroke-width="1.2" opacity="0.65"/>
    <ellipse cx="20.5" cy="17" rx="2" ry="6" fill="#fff" opacity="0.35"/>
    <path d="M14 23 Q12 38 24 41.5 Q19 33 18 24 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 23 Q36 38 24 41.5 Q29 33 30 24 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,

  crop_tomato: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_tom" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fca5a5"/>
        <stop offset="35%" stop-color="#ef4444"/>
        <stop offset="100%" stop-color="#991b1b"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="12.5" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="27" r="13.5" fill="url(#ic_tom)" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="18.5" cy="21" rx="4.2" ry="2.2" transform="rotate(-30 18.5 21)" fill="#fff" opacity="0.55"/>
    <path d="M24 14 L18.5 8.5 L24 10.5 L29.5 8.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 15.5 Q24 12.5 32 15.5" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,

  crop_strawberry: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_str" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="40%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M12 20 Q12 13 24 14 Q36 13 36 20 Q35 34 24 40 Q13 34 12 20 Z" fill="url(#ic_str)" stroke="#881337" stroke-width="2"/>
    <ellipse cx="18" cy="20" rx="3" ry="1.8" transform="rotate(-25 18 20)" fill="#fff" opacity="0.42"/>
    <path d="M15.5 14 L24 8 L32.5 14 L24 16.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="19" cy="23.5" r="1.25" fill="#fde047"/>
    <circle cx="25" cy="21.5" r="1.25" fill="#fde047"/>
    <circle cx="29.5" cy="25.5" r="1.25" fill="#fde047"/>
    <circle cx="21.5" cy="29.5" r="1.25" fill="#fde047"/>
    <circle cx="26.5" cy="32.5" r="1.25" fill="#fde047"/>
  </svg>`,

  crop_pumpkin: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_pmp" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#fdba74"/>
        <stop offset="45%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <path d="M23 16 Q24 8.5 30 9.5" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="16.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="31.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="8.2" ry="12" fill="url(#ic_pmp)" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="22" cy="22" rx="2.4" ry="4.5" fill="#fff" opacity="0.32"/>
  </svg>`,

  // ===== 3. 肉品與牧場副產物 =====
  meat_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M15 28 L8.5 34.5" stroke="#fef3c7" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="8" cy="35" r="3.2" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
    <path d="M14 28 Q12 15 24 14 Q35 13 35 23.5 Q35 32.5 23 32.5 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/>
    <ellipse cx="25" cy="20" rx="5.5" ry="2.5" transform="rotate(-15 25 20)" fill="#fed7aa" opacity="0.6"/>
  </svg>`,

  meat_duck: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M14 30 L8.5 35.5" stroke="#fef3c7" stroke-width="4.8" stroke-linecap="round"/>
    <circle cx="8" cy="36" r="2.8" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
    <ellipse cx="26" cy="23.5" rx="12.5" ry="9.5" transform="rotate(-18 26 23.5)" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="27.5" cy="21" rx="6" ry="3" transform="rotate(-18 27.5 21)" fill="#fca5a5" opacity="0.5"/>
  </svg>`,

  meat_pig: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="25" rx="14.5" ry="11" fill="#fb7185" stroke="#881337" stroke-width="2"/>
    <ellipse cx="24" cy="25" rx="10" ry="7" fill="#fecdd3"/>
    <circle cx="22" cy="25" r="3" fill="#fef3c7" stroke="#881337" stroke-width="1.4"/>
    <path d="M16 18 Q24 16 32 18" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
  </svg>`,

  meat_sheep: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M13 33 L9 37" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="26" cy="24" rx="13" ry="10.5" transform="rotate(-14 26 24)" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M18 22 Q25 18 33 21" stroke="#fecdd3" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  meat_cow: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M10 25 Q10 14 25 14 Q38 14 38 24 Q38 35 23 35 Q10 35 10 25 Z" fill="#b91c1c" stroke="#450a0a" stroke-width="2"/>
    <path d="M15 20 Q22 23 28 19 M18 28 Q26 26 32 29" stroke="#fecdd3" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="23" r="2.2" fill="#fef3c7"/>
  </svg>`,

  prod_egg_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe1" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fffbeb"/>
        <stop offset="65%" stop-color="#fde68a"/>
        <stop offset="100%" stop-color="#d97706"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe1)" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,

  prod_egg_duck: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe2" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#ecfeff"/>
        <stop offset="65%" stop-color="#a5f3fc"/>
        <stop offset="100%" stop-color="#0891b2"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe2)" stroke="#155e75" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,

  prod_wool: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="25" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <path d="M13 20 Q24 15 35 20 M12 26 Q24 22 36 26 M15 32 Q24 29 33 32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    <path d="M32 34 Q38 36 40 31" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,

  prod_milk: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M18 11 H30 L32 19 V38 A3 3 0 0 1 29 41 H19 A3 3 0 0 1 16 38 V19 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
    <rect x="17" y="7" width="14" height="5" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <rect x="16.5" y="23" width="15" height="9" fill="#0ea5e9"/>
    <path d="M19 27.5 H29" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  // ===== 4. 營火料理（餐盤 + 熱氣 + 精緻食物光澤） =====
  dish_roasted_sweet_potato: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="13" ry="7.5" transform="rotate(-12 24 27)" fill="#9d174d" stroke="#500724" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="7" ry="4.2" transform="rotate(-12 24 26)" fill="#facc15"/>
    <path d="M18 14 Q16 10 19 7 M26 13 Q24 9 27 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  dish_butter_corn: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="13" ry="6.5" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>
    <path d="M15 24 H33 M15 28 H33" stroke="#ca8a04" stroke-width="1.2"/>
    <rect x="20" y="19" width="8" height="5" rx="1.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  </svg>`,

  dish_grilled_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="11.5" ry="8" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
    <path d="M19 22 L23 27 M25 21 L29 26" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="32" cy="28" r="2.2" fill="#22c55e"/>
  </svg>`,

  dish_omelet: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="33" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="12.5" ry="7.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
    <path d="M16 25 Q24 29 32 25" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="24" r="1.4" fill="#22c55e"/>
    <circle cx="27" cy="24.5" r="1.4" fill="#22c55e"/>
  </svg>`,

  dish_tomato_soup: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <path d="M19 24 Q24 26 29 23" stroke="#fef3c7" stroke-width="2" stroke-linecap="round"/>
    <path d="M19 14 Q17 10 20 7 M27 13 Q25 9 28 6" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_salted_duck_egg: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="18" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="18" cy="27" r="3.6" fill="#f97316"/>
    <ellipse cx="30" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="30" cy="27" r="3.6" fill="#f97316"/>
  </svg>`,

  dish_strawberry_jam: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41" rx="10" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="14" y="16" width="20" height="23" rx="5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
    <rect x="15" y="10" width="18" height="6" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <rect x="17" y="23" width="14" height="9" rx="2" fill="#fff1f2"/>
    <circle cx="24" cy="27.5" r="2.8" fill="#e11d48"/>
  </svg>`,

  dish_strawberry_milk: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M17 16 H31 L29 40 H19 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 16 L31 7" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="14" r="3.2" fill="#f43f5e" stroke="#881337" stroke-width="1.2"/>
  </svg>`,

  dish_pumpkin_soup: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <circle cx="24" cy="24" r="2.4" fill="#fef08a"/>
    <path d="M20 14 Q18 10 21 7 M28 13 Q26 9 29 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_creamy_pumpkin_soup: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M18 24 Q24 21 30 24 Q24 27 18 24 Z" fill="#fffbeb"/>
    <circle cx="24" cy="24" r="1.5" fill="#22c55e"/>
  </svg>`,

  dish_roast_duck: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="8" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
    <ellipse cx="22" cy="23" rx="6" ry="2.5" fill="#fbbf24" opacity="0.45"/>
    <circle cx="33" cy="29" r="2.2" fill="#22c55e"/>
  </svg>`,

  dish_smoked_bacon: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#fecdd3" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_roast_lamb: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="12" ry="8" fill="#9a3412" stroke="#431407" stroke-width="1.8"/>
    <path d="M21 22 H29" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_charcoal_steak: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="7.5" fill="#7f1d1d" stroke="#450a0a" stroke-width="1.8"/>
    <path d="M17 23 L22 29 M23 22 L28 28 M29 23 L32 27" stroke="#450a0a" stroke-width="2" stroke-linecap="round"/>
    <rect x="21" y="21" width="6" height="4" rx="1" fill="#fde047"/>
  </svg>`,

  dish_chicken_corn_soup: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
    <circle cx="20" cy="24" r="1.6" fill="#f97316"/>
    <circle cx="26" cy="23.5" r="1.6" fill="#f97316"/>
    <circle cx="24" cy="25.5" r="1.4" fill="#22c55e"/>
  </svg>`,

  dish_pumpkin_pork: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="20" cy="26" rx="7" ry="6" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="29" cy="27" rx="7" ry="5.5" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>
  </svg>`,

  dish_beef_tomato_stew: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M9 22 H39 Q38 38 24 38 Q10 38 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#991b1b" stroke="#450a0a" stroke-width="1.6"/>
    <rect x="16" y="20" width="5" height="4" rx="1" fill="#78350f"/>
    <rect x="25" y="21" width="5" height="4" rx="1" fill="#78350f"/>
    <circle cx="22" cy="22" r="2.2" fill="#ef4444"/>
    <circle cx="29" cy="20.5" r="1.6" fill="#22c55e"/>
  </svg>`,

  // ===== 5. 生態魚池成魚（Q 版圓潤大眼腮紅手遊風） =====
  fish_crucian: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_fcru" cx="42%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#fed7aa"/>
        <stop offset="55%" stop-color="#fb923c"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="13" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M18 14 Q23 7.5 29 13.5 Z" fill="#fdba74" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M12 24 L5 17 Q7.5 24 5 31 Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M11 24 Q13 13 26 13.5 Q39 14 41.5 24 Q39 34 26 34.5 Q13 35 11 24 Z" fill="url(#ic_fcru)" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
    <path d="M19 31 Q24 35.5 29 31.5" fill="#fef3c7" opacity="0.65"/>
    <path d="M22 25 Q26 23.5 27.5 28 Q23.5 30 20.5 27.5 Z" fill="#fde68a" stroke="#c2410c" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M18 20 Q20 24 18 28 M23 19 Q25 23 23 27" stroke="#c2410c" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
    <circle cx="34.5" cy="21.5" r="2.2" fill="#1e293b"/>
    <circle cx="35.2" cy="20.8" r="0.75" fill="#fff"/>
    <ellipse cx="32.2" cy="25.5" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,

  fish_trout: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_ftrt" x1="25%" y1="15%" x2="75%" y2="85%">
        <stop offset="0%" stop-color="#6ee7b7"/>
        <stop offset="52%" stop-color="#10b981"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="14" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M17 15.5 Q22 9 28 14.5 Z" fill="#34d399" stroke="#065f46" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M11 24 L4.5 17.5 Q7 24 4.5 30.5 Z" fill="#10b981" stroke="#065f46" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M10 24 Q13 14.5 27 14.5 Q40 15 42.5 24 Q40 33 27 33.5 Q13 33.5 10 24 Z" fill="url(#ic_ftrt)" stroke="#065f46" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 24.5 Q25 23 36 24.5" stroke="#f472b6" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    <circle cx="19" cy="19.5" r="1.2" fill="#fef08a"/>
    <circle cx="24" cy="18.5" r="1.2" fill="#fef08a"/>
    <circle cx="28" cy="20" r="1.1" fill="#fef08a"/>
    <path d="M22 26 Q26 25 27 29.5 Q23 31 20.5 28.5 Z" fill="#a7f3d0" stroke="#065f46" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="35.5" cy="21.5" r="2.1" fill="#1e293b"/>
    <circle cx="36.2" cy="20.8" r="0.7" fill="#fff"/>
    <ellipse cx="33.2" cy="25.8" rx="2" ry="1.1" fill="#fb7185" opacity="0.65"/>
  </svg>`,

  fish_grouper: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_fgrp" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="50%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#be123c"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="13.5" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M15 15 L19 9 L23 13 L27 9.5 L31 14 Z" fill="#fb7185" stroke="#881337" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M12 25 L5.5 18.5 Q7.5 25 5.5 31.5 Z" fill="#e11d48" stroke="#881337" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M10.5 24.5 Q12 12.5 26 12.5 Q39.5 13 41.5 24.5 Q39.5 35.5 26 35.5 Q12 35.5 10.5 24.5 Z" fill="url(#ic_fgrp)" stroke="#881337" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 14.5 Q20 22 18 33.5 M25 13.5 Q27 22 25 34.5" stroke="#881337" stroke-width="2.4" stroke-linecap="round" opacity="0.32"/>
    <circle cx="21.5" cy="19.5" r="1.4" fill="#fecdd3" opacity="0.8"/>
    <circle cx="28" cy="18.5" r="1.3" fill="#fecdd3" opacity="0.8"/>
    <path d="M21 26.5 Q25.5 25 27 30 Q23 32 20 29 Z" fill="#fda4af" stroke="#881337" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="34.5" cy="21.5" r="2.2" fill="#1e293b"/>
    <circle cx="35.2" cy="20.8" r="0.75" fill="#fff"/>
    <ellipse cx="32.2" cy="26" rx="2.2" ry="1.2" fill="#fde047" opacity="0.55"/>
  </svg>`,

  fish_tuna: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_ftun" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="48%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="14.5" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M18 14.5 L24 7 L27.5 14 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M11 24 L4 15.5 L8.5 24 L4 32.5 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M10 24 Q14 13.5 27.5 13.5 Q40 14 43 24 Q40 34 27.5 34.5 Q14 34.5 10 24 Z" fill="url(#ic_ftun)" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 27.5 Q26 32.5 39 27 Q35 33.5 26 34 Q17 34 14 27.5 Z" fill="#e0f2fe" opacity="0.88"/>
    <path d="M14 23.5 Q26 21.5 37 23.5" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M21 25.5 L28 24 L24.5 31.5 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="35.8" cy="21" r="2.2" fill="#0f172a"/>
    <circle cx="36.5" cy="20.3" r="0.75" fill="#fff"/>
    <ellipse cx="33.5" cy="25.2" rx="2" ry="1.1" fill="#fb7185" opacity="0.6"/>
  </svg>`,

  // ===== 6. 魚類料理（餐盤／湯碗／鑄鐵鍋標準風格） =====
  dish_grilled_crucian: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M12 27 L7 22 Q8.5 27 7 32 Z" fill="#d97706" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="25" cy="26.5" rx="12" ry="6.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>
    <path d="M18 23.5 L21 29.5 M23 22.5 L26 29.5 M28 23.5 L31 29" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="33.5" cy="25.5" r="1.4" fill="#451a03"/>
    <circle cx="34" cy="30.5" r="2.2" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>
    <path d="M18 14 Q16 10 19 7 M27 13 Q25 9 28 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
  </svg>`,

  dish_trout_corn_skewer: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M9 32 L38 15" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="13" y="24" width="7.5" height="7" rx="2.2" transform="rotate(-28 16.5 27.5)" fill="#facc15" stroke="#a16207" stroke-width="1.6"/>
    <rect x="20.5" y="19.5" width="8.5" height="7.5" rx="2.5" transform="rotate(-28 24.5 23.5)" fill="#fb923c" stroke="#7c2d12" stroke-width="1.6"/>
    <rect x="28.5" y="15.5" width="7" height="6.5" rx="2" transform="rotate(-28 32 18.5)" fill="#facc15" stroke="#a16207" stroke-width="1.6"/>
    <path d="M17 13 Q15 9 18 6 M25 11 Q23 7 26 4" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  dish_egg_fish_fillet: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="12.5" ry="7" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
    <ellipse cx="22" cy="25" rx="7.5" ry="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.4"/>
    <circle cx="22" cy="25" r="2.2" fill="#f97316"/>
    <circle cx="32" cy="28" r="2.2" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>
    <path d="M19 14 Q17 10 20 7 M27 13 Q25 9 28 6" stroke="#fef08a" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  dish_strawberry_fish_salad: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
    <circle cx="17" cy="28" r="5.5" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
    <circle cx="30" cy="28" r="5.5" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/>
    <ellipse cx="24" cy="26" rx="8.5" ry="4.5" fill="#fdba74" stroke="#9a3412" stroke-width="1.6"/>
    <circle cx="19" cy="23.5" r="3" fill="#f43f5e" stroke="#881337" stroke-width="1.4"/>
    <circle cx="29" cy="23.5" r="3" fill="#f43f5e" stroke="#881337" stroke-width="1.4"/>
    <circle cx="19" cy="23" r="0.8" fill="#fde047"/>
    <circle cx="29" cy="23" r="0.8" fill="#fde047"/>
  </svg>`,

  dish_salted_egg_fish: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="18.5" cy="27.5" rx="6.8" ry="5" fill="#f59e0b" stroke="#92400e" stroke-width="1.6"/>
    <ellipse cx="29.5" cy="27.5" rx="6.8" ry="5" fill="#fbbf24" stroke="#92400e" stroke-width="1.6"/>
    <ellipse cx="24" cy="23" rx="7" ry="4.8" fill="#fde047" stroke="#a16207" stroke-width="1.6"/>
    <circle cx="21" cy="22.5" r="1.2" fill="#f97316"/>
    <circle cx="26" cy="23.5" r="1.2" fill="#f97316"/>
    <circle cx="24" cy="21" r="1.3" fill="#22c55e"/>
  </svg>`,

  dish_tomato_grouper: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <ellipse cx="23" cy="23.5" rx="7" ry="3.2" fill="#fda4af" stroke="#881337" stroke-width="1.4"/>
    <circle cx="30" cy="23" r="1.8" fill="#22c55e"/>
    <path d="M19 14 Q17 10 20 7 M27 13 Q25 9 28 6" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_corn_fish_chowder: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fef3c7" stroke="#ca8a04" stroke-width="1.6"/>
    <circle cx="19" cy="24" r="1.8" fill="#facc15"/>
    <circle cx="25" cy="22.5" r="1.8" fill="#facc15"/>
    <ellipse cx="28" cy="25" rx="3.5" ry="1.8" fill="#fdba74"/>
    <circle cx="22.5" cy="25.5" r="1.4" fill="#22c55e"/>
    <path d="M20 14 Q18 10 21 7 M28 13 Q26 9 29 6" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  dish_pumpkin_grouper: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="12.5" ry="5.5" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="24" cy="24.5" rx="8.5" ry="4.2" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
    <path d="M19 24.5 H29" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/>
    <circle cx="24" cy="21" r="1.6" fill="#22c55e"/>
  </svg>`,

  dish_surf_and_turf: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15.5" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16.5" ry="6.2" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
    <ellipse cx="18" cy="26.5" rx="7.8" ry="6" fill="#7f1d1d" stroke="#450a0a" stroke-width="1.7"/>
    <path d="M14 25 L19 29 M18 23.5 L22 27.5" stroke="#450a0a" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="30" cy="26.5" rx="7.8" ry="5.6" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.7"/>
    <path d="M26 25.5 Q30 23.5 34 25.5" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 12 L25.5 15 L28.5 15.5 L26.2 17.5 L26.8 20.5 L24 19 L21.2 20.5 L21.8 17.5 L19.5 15.5 L22.5 15 Z" fill="#fde047" stroke="#a16207" stroke-width="1"/>
  </svg>`,

  dish_imperial_seafood_pot: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <path d="M9 22 H39 Q38 38 24 38 Q10 38 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <path d="M6 23 H10 M38 23 H42" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M16 22 Q24 18.5 32 22 Q24 25 16 22 Z" fill="#fef3c7" opacity="0.85"/>
    <ellipse cx="21" cy="21.5" rx="4.2" ry="2.2" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2"/>
    <circle cx="28.5" cy="22" r="2" fill="#facc15"/>
    <circle cx="24" cy="20" r="1.5" fill="#22c55e"/>
    <path d="M19 13 Q17 9 20 6 M28 12 Q26 8 29 5" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
  </svg>`
};

// 手遊牛皮紙種子袋包裝（搭配右下角嫩芽標記）
function wrapSeed(cropSvg) {
  const inner = cropSvg
    .replace(/<svg[^>]*>|<\/svg>/g, "")
    .replace(/id="ic_/g, 'id="seed_ic_')
    .replace(/url\(#ic_/g, "url(#seed_ic_");
  return `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${inner}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`;
}

// 魚苗透明裝水塑膠袋包裝（搭配右下角水滴標記）
function wrapFry(fishSvg, keySuffix) {
  const inner = fishSvg
    .replace(/<svg[^>]*>|<\/svg>/g, "")
    .replace(/id="ic_/g, `id="fry_${keySuffix}_`)
    .replace(/url\(#ic_/g, `url(#fry_${keySuffix}_`);
  return `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="11" ry="2.4" fill="#000" opacity="0.22"/>
    <path d="M18 8 L21 13 H27 L30 8 Q24 10 18 8 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M12 19 Q12 13 24 13 Q36 13 36 19 V34 Q36 41 24 41 Q12 41 12 34 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <path d="M13 26 Q19 24 24 26 Q29 28 35 26 V34 Q35 40 24 40 Q13 40 13 34 Z" fill="#38bdf8" opacity="0.35"/>
    <path d="M18 13 H30" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
    <g transform="translate(11 16) scale(0.54)">${inner}</g>
    <circle cx="36" cy="36.5" r="6.2" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1.6"/>
    <path d="M36 33 Q39 36.5 36 39.2 Q33 36.5 36 33 Z" fill="#fff"/>
  </svg>`;
}

export function renderItemIcon(itemId, fallbackEmoji = "📦", sizeClass = "") {
  const cls = sizeClass ? `rpg-svg-icon sz-${sizeClass}` : "rpg-svg-icon";
  if (SVG_ICONS[itemId]) {
    return `<span class="${cls}">${SVG_ICONS[itemId]}</span>`;
  }
  if (itemId.startsWith("seed_")) {
    const cropKey = "crop_" + itemId.slice(5);
    if (SVG_ICONS[cropKey]) {
      return `<span class="${cls}">${wrapSeed(SVG_ICONS[cropKey])}</span>`;
    }
  }
  if (itemId.startsWith("fry_")) {
    const fId = itemId.slice(4);
    const fishKey = "fish_" + fId;
    if (SVG_ICONS[fishKey]) {
      return `<span class="${cls}">${wrapFry(SVG_ICONS[fishKey], fId)}</span>`;
    }
  }
  return `<span class="rpg-emoji-fallback">${fallbackEmoji}</span>`;
}
