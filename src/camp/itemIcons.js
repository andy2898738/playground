// 碼頭商店專用 RPG 向量商品圖示（取代 emoji，零延遲載入）

const SVG_ICONS = {
  // ===== 動物蛋（直接顯示對應可愛動物圖示） =====
  egg_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="13" fill="#fde047" stroke="#b45309" stroke-width="2"/>
    <path d="M21 14 Q24 9 27 14" fill="#f97316" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="19" cy="24" r="2.2" fill="#1e293b"/>
    <circle cx="29" cy="24" r="2.2" fill="#1e293b"/>
    <polygon points="21,27 27,27 24,31" fill="#f97316" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="15" cy="28" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7"/>
    <ellipse cx="33" cy="28" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7"/>
  </svg>`,

  egg_duck: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="13" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <path d="M16 16 Q24 11 32 16" stroke="#eab308" stroke-width="2" stroke-linecap="round"/>
    <circle cx="19" cy="23" r="2.2" fill="#1e293b"/>
    <circle cx="29" cy="23" r="2.2" fill="#1e293b"/>
    <ellipse cx="24" cy="29" rx="6.5" ry="3.2" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/>
  </svg>`,

  egg_pig: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 17 L14 8 L20 14 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M38 17 L34 8 L28 14 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="24" cy="27" rx="15" ry="13.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
    <circle cx="18" cy="23" r="2.1" fill="#1e293b"/>
    <circle cx="30" cy="23" r="2.1" fill="#1e293b"/>
    <ellipse cx="24" cy="30" rx="7" ry="4.6" fill="#f472b6" stroke="#be185d" stroke-width="1.6"/>
    <circle cx="21.5" cy="30" r="1.4" fill="#831843"/>
    <circle cx="26.5" cy="30" r="1.4" fill="#831843"/>
  </svg>`,

  egg_sheep: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="10.5" cy="24" rx="5.5" ry="3.2" transform="rotate(-28 10.5 24)" fill="#64748b" stroke="#334155" stroke-width="1.8"/>
    <ellipse cx="37.5" cy="24" rx="5.5" ry="3.2" transform="rotate(28 37.5 24)" fill="#64748b" stroke="#334155" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="12.5" ry="11.5" fill="#f5e6d3" stroke="#78350f" stroke-width="2"/>
    <path d="M12 19 Q11 12 17 12 Q20 8 24 10 Q28 8 31 12 Q37 12 36 19 Q33 22 29 19 Q24 22 19 19 Q15 22 12 19 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="19" cy="26.5" r="2" fill="#1e293b"/>
    <circle cx="29" cy="26.5" r="2" fill="#1e293b"/>
    <ellipse cx="15.5" cy="30" rx="2.2" ry="1.3" fill="#fb7185" opacity="0.6"/>
    <ellipse cx="32.5" cy="30" rx="2.2" ry="1.3" fill="#fb7185" opacity="0.6"/>
    <path d="M24 29 V32.5 M21.5 34 Q24 35.8 26.5 34" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  egg_cow: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M12 15 Q9 8 15 11" fill="#fde68a" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M36 15 Q39 8 33 11" fill="#fde68a" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="10" cy="21" rx="4.5" ry="2.8" transform="rotate(-20 10 21)" fill="#334155"/>
    <ellipse cx="38" cy="21" rx="4.5" ry="2.8" transform="rotate(20 38 21)" fill="#334155"/>
    <ellipse cx="24" cy="26" rx="14" ry="13" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M14 17 Q20 19 18 24 Q13 25 11 20 Z" fill="#334155"/>
    <circle cx="19" cy="24" r="2" fill="#0f172a"/>
    <circle cx="29" cy="24" r="2" fill="#0f172a"/>
    <ellipse cx="24" cy="33" rx="9" ry="5.5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
    <circle cx="20.5" cy="32.5" r="1.4" fill="#9d174d"/>
    <circle cx="27.5" cy="32.5" r="1.4" fill="#9d174d"/>
  </svg>`,

  // ===== 作物與種子 =====
  crop_sweet_potato: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="9" transform="rotate(-22 24 27)" fill="#9d174d" stroke="#500724" stroke-width="2"/>
    <ellipse cx="22" cy="25" rx="7" ry="3" transform="rotate(-22 22 25)" fill="#ec4899" opacity="0.35"/>
    <path d="M30 17 Q33 10 38 11 Q36 16 31 19" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
  </svg>`,

  crop_corn: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="23" rx="8" ry="14" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <path d="M18 17 H30 M17 22 H31 M18 27 H30" stroke="#eab308" stroke-width="1.6"/>
    <path d="M15 24 Q14 38 24 41 Q20 33 19 25 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/>
    <path d="M33 24 Q34 38 24 41 Q28 33 29 25 Z" fill="#16a34a" stroke="#15803d" stroke-width="1.6"/>
  </svg>`,

  crop_tomato: `<svg viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="27" r="13.5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="19" cy="22" rx="4" ry="2.2" transform="rotate(-30 19 22)" fill="#fca5a5" opacity="0.65"/>
    <path d="M24 14 L20 9 L24 11 L28 9 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17 15 L24 13 L31 15" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,

  crop_strawberry: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M12 20 Q12 13 24 14 Q36 13 36 20 Q35 34 24 40 Q13 34 12 20 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/>
    <path d="M17 14 L24 9 L31 14 L24 16 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="19" cy="23" r="1.2" fill="#fde047"/>
    <circle cx="25" cy="21" r="1.2" fill="#fde047"/>
    <circle cx="29" cy="25" r="1.2" fill="#fde047"/>
    <circle cx="22" cy="29" r="1.2" fill="#fde047"/>
    <circle cx="26" cy="32" r="1.2" fill="#fde047"/>
  </svg>`,

  crop_pumpkin: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="17" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="31" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="8" ry="12" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
    <path d="M23 16 Q24 9 29 10" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  // ===== 肉品與副產物 =====
  meat_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M14 28 Q12 16 24 15 Q34 14 34 24 Q34 32 23 32 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
    <path d="M14 29 L9 34" stroke="#fef3c7" stroke-width="5" stroke-linecap="round"/>
    <circle cx="8" cy="35" r="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  </svg>`,

  meat_duck: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="26" cy="24" rx="12" ry="9.5" transform="rotate(-18 26 24)" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="28" cy="22" rx="6" ry="3.5" transform="rotate(-18 28 22)" fill="#fca5a5" opacity="0.5"/>
    <path d="M14 30 L9 35" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  meat_pig: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 18 Q24 10 38 18 L34 32 Q24 37 14 32 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 22 Q24 17 34 22" stroke="#ffe4e6" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M16 28 Q24 24 32 28" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  meat_sheep: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="26" cy="26" rx="12" ry="10" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <ellipse cx="26" cy="26" rx="7" ry="5" fill="#fda4af" opacity="0.45"/>
    <path d="M15 21 L9 14" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  meat_cow: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 22 Q13 13 27 14 Q38 15 37 26 Q36 35 22 35 Q10 34 10 22 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>
    <path d="M16 22 Q22 18 28 24 M19 29 Q26 26 31 30" stroke="#fecdd3" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  prod_egg_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M24 9 C32 9 36 22 36 30 C36 37 31 40 24 40 C17 40 12 37 12 30 C12 22 16 9 24 9 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <ellipse cx="20" cy="21" rx="2.5" ry="5" transform="rotate(-15 20 21)" fill="#ffffff" opacity="0.7"/>
  </svg>`,

  prod_egg_duck: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M24 9 C32 9 36 22 36 30 C36 37 31 40 24 40 C17 40 12 37 12 30 C12 22 16 9 24 9 Z" fill="#a7f3d0" stroke="#0d9488" stroke-width="2"/>
    <ellipse cx="20" cy="21" rx="2.5" ry="5" transform="rotate(-15 20 21)" fill="#ffffff" opacity="0.65"/>
  </svg>`,

  prod_wool: `<svg viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="13.5" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
    <path d="M14 18 Q24 24 34 18 M12 25 Q24 30 36 25 M16 32 Q24 26 32 32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  prod_milk: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M18 10 H30 L33 18 V38 H15 V18 Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
    <rect x="17" y="8" width="14" height="4" rx="1.5" fill="#0284c7"/>
    <rect x="17" y="23" width="14" height="9" fill="#bae6fd"/>
  </svg>`,

  // ===== 營火＆料理成品（參考真實食物繪製） =====
  dish_roasted_sweet_potato: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="30" rx="16" ry="9" transform="rotate(-14 24 30)" fill="#7c2d12" stroke="#431407" stroke-width="2"/>
    <ellipse cx="24" cy="28" rx="11" ry="5" transform="rotate(-14 24 28)" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>
    <rect x="21" y="24" width="6" height="4.5" rx="1" transform="rotate(-14 24 26)" fill="#fef08a" stroke="#eab308" stroke-width="1"/>
    <path d="M17 16 Q15 11 18 8 M24 14 Q22 9 25 6 M31 16 Q29 11 32 8" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
  </svg>`,

  dish_butter_corn: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="15" ry="8.5" transform="rotate(-18 24 27)" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <path d="M15 24 L20 33 M21 21 L26 31 M27 19 L32 29" stroke="#92400e" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    <rect x="20" y="20" width="8" height="6" rx="1.5" transform="rotate(-18 24 23)" fill="#fef9c3" stroke="#eab308" stroke-width="1.4"/>
    <path d="M9 32 L13 30 M36 22 L40 20" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  dish_grilled_chicken: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="36" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M14 27 Q14 14 27 14 Q36 14 36 24 Q35 31 23 31 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>
    <path d="M21 17 L27 28 M27 16 L32 26" stroke="#431407" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
    <path d="M14 28 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="8" cy="34" r="2.6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <circle cx="32" cy="31" r="2.2" fill="#22c55e"/>
  </svg>`,

  dish_omelet: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="34" rx="17" ry="6.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M10 27 Q11 17 24 17 Q37 17 38 27 Q35 34 24 34 Q13 34 10 27 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <path d="M15 24 Q19 20 23 25 Q27 29 32 23" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <circle cx="24" cy="21" r="2" fill="#22c55e"/>
  </svg>`,

  dish_tomato_soup: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.6"/>
    <path d="M17 23 Q24 20 30 23 Q25 26 20 24" stroke="#fef3c7" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="24" cy="22.5" rx="2.8" ry="1.5" fill="#22c55e"/>
  </svg>`,

  dish_salted_duck_egg: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="17" cy="27" rx="10" ry="12" transform="rotate(-12 17 27)" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
    <ellipse cx="17" cy="28" rx="5.5" ry="6.5" transform="rotate(-12 17 28)" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
    <ellipse cx="32" cy="27" rx="10" ry="12" transform="rotate(12 32 27)" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
    <ellipse cx="32" cy="28" rx="5.5" ry="6.5" transform="rotate(12 32 28)" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/>
  </svg>`,

  dish_strawberry_jam: `<svg viewBox="0 0 48 48" fill="none">
    <rect x="13" y="16" width="22" height="23" rx="5" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M12 15 Q24 11 36 15 L34 19 H14 Z" fill="#fda4af" stroke="#9f1239" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="16" y="23" width="16" height="10" rx="2" fill="#fff1f2"/>
    <path d="M24 25 C21 25 21 30 24 31 C27 30 27 25 24 25 Z" fill="#f43f5e"/>
  </svg>`,

  dish_strawberry_milk: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M28 7 L25 18" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M15 16 H33 L31 39 H17 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 20 H32" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="33" cy="16" r="4" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>
  </svg>`,

  dish_pumpkin_soup: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
    <path d="M18 23 Q24 20 30 23" stroke="#fef9c3" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cx="21" cy="24" r="1.2" fill="#fde047"/>
    <circle cx="27" cy="22" r="1.2" fill="#fde047"/>
  </svg>`,

  dish_creamy_pumpkin_soup: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#fb923c" stroke="#ea580c" stroke-width="1.6"/>
    <path d="M16 23 C19 20 29 20 31 23 C28 26 20 26 18 23" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <rect x="22" y="20" width="4" height="3.5" rx="0.8" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
  </svg>`,

  dish_roast_duck: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <ellipse cx="25" cy="25" rx="13" ry="8.5" fill="#9a3412" stroke="#431407" stroke-width="2"/>
    <ellipse cx="27" cy="22" rx="6" ry="2.8" fill="#fb923c" opacity="0.5"/>
    <path d="M12 24 L8 18" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="34" cy="31" r="2.5" fill="#22c55e"/>
  </svg>`,

  dish_smoked_bacon: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M11 21 Q19 16 26 20 Q33 23 37 19 L36 25 Q31 29 24 25 Q18 22 10 26 Z" fill="#be123c" stroke="#881337" stroke-width="1.6"/>
    <path d="M11 28 Q19 23 26 27 Q33 30 37 26 L36 31 Q31 35 24 31 Q18 28 10 32 Z" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>
    <path d="M13 23 Q24 20 34 23 M13 29 Q24 26 34 29" stroke="#ffe4e6" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  dish_roast_lamb: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M17 14 L21 23 M25 13 L26 22 M32 15 L30 23" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
    <rect x="13" y="21" width="22" height="11" rx="5" fill="#9f1239" stroke="#4c0519" stroke-width="2"/>
    <path d="M16 32 Q24 29 33 31" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  dish_charcoal_steak: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M11 24 Q13 15 26 16 Q37 17 36 26 Q35 33 22 33 Q11 32 11 24 Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="2"/>
    <path d="M16 20 L24 29 M23 18 L31 28 M29 19 L17 29" stroke="#27120b" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
    <rect x="21" y="21" width="6" height="4.5" rx="1" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
  </svg>`,

  dish_chicken_corn_soup: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#fef08a" stroke="#eab308" stroke-width="1.6"/>
    <circle cx="19" cy="23" r="2" fill="#facc15"/>
    <circle cx="29" cy="23.5" r="2" fill="#facc15"/>
    <rect x="22" y="21" width="4" height="3.5" rx="1" fill="#fb923c"/>
    <circle cx="25" cy="24.5" r="1.4" fill="#22c55e"/>
  </svg>`,

  dish_pumpkin_pork: `<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <ellipse cx="17" cy="27" rx="7" ry="5" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
    <ellipse cx="29" cy="26" rx="8.5" ry="6.5" fill="#be123c" stroke="#881337" stroke-width="1.8"/>
    <path d="M25 23 L32 29" stroke="#4c0519" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  dish_beef_tomato_stew: `<svg viewBox="0 0 48 48" fill="none">
    <path d="M9 22 H39 C38 34 32 39 24 39 C16 39 10 34 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#991b1b" stroke="#450a0a" stroke-width="1.6"/>
    <rect x="16" y="20" width="5" height="4" rx="1" fill="#78350f"/>
    <rect x="25" y="21" width="5" height="4" rx="1" fill="#78350f"/>
    <circle cx="22" cy="22" r="2.2" fill="#ef4444"/>
    <circle cx="29" cy="20.5" r="1.6" fill="#22c55e"/>
  </svg>`
};

function wrapSeed(cropSvg) {
  return `<svg viewBox="0 0 48 48" fill="none">
    <rect x="7" y="7" width="34" height="34" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="3 2"/>
    <g transform="translate(5 5) scale(0.79)">${cropSvg.replace(/<svg[^>]*>|<\/svg>/g, "")}</g>
    <circle cx="38" cy="11" r="6" fill="#22c55e"/>
    <path d="M35 11 H41 M38 8 V14" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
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
  return `<span class="rpg-emoji-fallback">${fallbackEmoji}</span>`;
}
