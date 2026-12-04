import { SKIN_TONES, HAIR_COLORS, OUTFIT_SLOTS, DEFAULT_AVATAR } from "./data.js";

function findColor(list, id, fallback) {
  const item = list.find((x) => x.id === id);
  return item ? item.hex || item.color : fallback;
}

function findItem(slot, id) {
  const arr = OUTFIT_SLOTS[slot] || [];
  return arr.find((x) => x.id === id) || arr[0] || {};
}

function shadeHex(hex, factor = 0.82) {
  const clean = (hex || "#888888").replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((num & 255) * factor)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function renderBackLayer(backItem) {
  if (!backItem || !backItem.color) return "";
  if (backItem.id === "back_cape_sunset") {
    return `
      <g class="pd-back">
        <path d="M72 132 L48 232 Q100 246 152 232 L128 132 Z" fill="${backItem.color}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
        <path d="M51 220 Q100 234 149 220 L152 232 Q100 246 48 232 Z" fill="${backItem.accent || "#f7c873"}" stroke="#2b2420" stroke-width="2.5"/>
      </g>
    `;
  }
  const c = backItem.color;
  const acc = backItem.accent || "#d4b483";
  return `
    <g class="pd-back">
      <!-- 睡墊捲 -->
      <rect x="58" y="122" width="84" height="22" rx="11" fill="${acc}" stroke="#2b2420" stroke-width="3"/>
      <circle cx="64" cy="133" r="8" fill="${shadeHex(acc, 0.85)}" stroke="#2b2420" stroke-width="2"/>
      <!-- 背包主體 -->
      <rect x="64" y="136" width="72" height="58" rx="14" fill="${c}" stroke="#2b2420" stroke-width="3"/>
      <rect x="57" y="152" width="12" height="26" rx="5" fill="${shadeHex(c, 0.85)}" stroke="#2b2420" stroke-width="2.5"/>
      <rect x="131" y="152" width="12" height="26" rx="5" fill="${shadeHex(c, 0.85)}" stroke="#2b2420" stroke-width="2.5"/>
    </g>
  `;
}

function renderHairBack(hairStyle, hairHex) {
  const dark = shadeHex(hairHex, 0.78);
  if (hairStyle === "hush_cut") {
    return `<path d="M56 76 Q46 122 52 152 Q72 162 100 160 Q128 162 148 152 Q154 122 144 76 Z" fill="${dark}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;
  }
  if (hairStyle === "butterfly_cut") {
    return `
      <path d="M52 74 Q36 124 44 176 Q70 190 100 186 Q130 190 156 176 Q164 124 148 74 Z" fill="${dark}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 134 Q36 156 48 172" fill="none" stroke="${hairHex}" stroke-width="5" stroke-linecap="round"/>
      <path d="M152 134 Q164 156 152 172" fill="none" stroke="${hairHex}" stroke-width="5" stroke-linecap="round"/>
    `;
  }
  if (hairStyle === "french_bob") {
    return `<path d="M54 74 Q42 114 54 134 Q78 142 100 140 Q122 142 146 134 Q158 114 146 74 Z" fill="${dark}" stroke="#2b2420" stroke-width="3"/>`;
  }
  if (hairStyle === "sleek_bob") {
    return `<path d="M55 72 L49 138 Q100 144 151 138 L145 72 Z" fill="${dark}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;
  }
  if (hairStyle === "high_bun") {
    return `
      <circle cx="100" cy="30" r="20" fill="${hairHex}" stroke="#2b2420" stroke-width="3"/>
      <rect x="84" y="42" width="32" height="8" rx="4" fill="#e85d5d" stroke="#2b2420" stroke-width="2.5"/>
    `;
  }
  if (hairStyle === "soft_mullet") {
    return `<path d="M60 88 L48 146 L70 138 L100 150 L130 138 L152 146 L140 88 Z" fill="${dark}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;
  }
  return "";
}

function renderHairFront(hairStyle, hairHex) {
  const hi = shadeHex(hairHex, 1.18);
  // 基礎頭頂髮冠
  const crown = `<path d="M54 84 Q54 36 100 36 Q146 36 146 84 Q138 64 100 62 Q62 64 54 84 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;
  const shine = `<path d="M74 52 Q100 44 126 52" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;

  let bangs = "";
  if (hairStyle === "hush_cut") {
    bangs = `
      <path d="M56 76 Q66 92 78 72 Q90 92 100 70 Q110 92 122 72 Q134 92 144 76 Q132 56 100 56 Q68 56 56 76 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M54 80 Q50 116 62 134" fill="none" stroke="${hairHex}" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 80 Q150 116 138 134" fill="none" stroke="${hairHex}" stroke-width="8" stroke-linecap="round"/>
    `;
  } else if (hairStyle === "butterfly_cut") {
    bangs = `
      <path d="M56 80 Q74 86 98 62 Q100 54 100 54 Q102 62 126 86 Q144 80 144 80 Q136 52 100 50 Q64 52 56 80 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
    `;
  } else if (hairStyle === "french_bob") {
    bangs = `<path d="M58 76 Q80 86 100 78 Q120 86 142 76 Q134 54 100 54 Q66 54 58 76 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6"/>`;
  } else if (hairStyle === "sleek_bob") {
    bangs = `<path d="M58 78 L142 78 Q138 52 100 52 Q62 52 58 78 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (hairStyle === "high_bun") {
    bangs = `
      <path d="M58 78 Q72 64 100 60 Q128 64 142 78 Q134 48 100 48 Q66 48 58 78 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6"/>
      <path d="M58 84 Q54 104 62 114" fill="none" stroke="${hairHex}" stroke-width="4" stroke-linecap="round"/>
      <path d="M142 84 Q146 104 138 114" fill="none" stroke="${hairHex}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (hairStyle === "textured_fringe") {
    bangs = `<path d="M54 78 L66 88 L78 72 L92 90 L104 72 L118 89 L132 74 L146 78 Q138 42 100 40 Q62 42 54 78 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>`;
  } else if (hairStyle === "comma_curtain") {
    bangs = `
      <path d="M56 80 Q68 92 86 78 Q94 64 100 58 Q106 64 114 78 Q132 92 144 80 Q138 46 100 44 Q62 46 56 80 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
    `;
  } else if (hairStyle === "soft_mullet") {
    bangs = `<path d="M56 76 L72 84 L96 72 L116 84 L144 76 Q136 44 100 44 Q64 44 56 76 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else {
    // crop_fade
    bangs = `<path d="M58 68 Q100 58 142 68 Q134 38 100 38 Q66 38 58 68 Z" fill="${hairHex}" stroke="#2b2420" stroke-width="2.8"/>`;
  }

  return `<g class="pd-hair-front">${crown}${bangs}${shine}</g>`;
}

function renderTop(topItem, isFemale) {
  const c = topItem.color || "#e88b38";
  const acc = topItem.accent || "#fff3d6";
  const xL = isFemale ? 72 : 67;
  const xR = isFemale ? 128 : 133;
  const wL = isFemale ? 76 : 71;
  const wR = isFemale ? 124 : 129;

  const baseBody = `<path d="M${xL} 134 Q100 128 ${xR} 134 L${wR} 192 Q100 197 ${wL} 192 Z" fill="${c}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;

  let details = "";
  if (topItem.id === "top_tee_amber") {
    details = `
      <path d="M84 134 Q100 148 116 134 L106 154 L100 144 L94 154 Z" fill="#d9483b" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="114" cy="158" r="5" fill="#f5c451" stroke="#2b2420" stroke-width="2"/>
    `;
  } else if (topItem.id === "top_vest_olive") {
    details = `
      <path d="M88 134 L100 148 L112 134 Z" fill="#f0eadc" stroke="#2b2420" stroke-width="2.2"/>
      <line x1="100" y1="146" x2="100" y2="192" stroke="#cbd5e1" stroke-width="2.5"/>
      <rect x="78" y="148" width="14" height="14" rx="3" fill="${acc}" stroke="#2b2420" stroke-width="2"/>
      <rect x="108" y="148" width="14" height="14" rx="3" fill="${acc}" stroke="#2b2420" stroke-width="2"/>
      <rect x="78" y="168" width="15" height="15" rx="3" fill="${acc}" stroke="#2b2420" stroke-width="2"/>
      <rect x="107" y="168" width="15" height="15" rx="3" fill="${acc}" stroke="#2b2420" stroke-width="2"/>
    `;
  } else if (topItem.id === "top_hoodie_sky") {
    details = `
      <path d="M80 134 Q100 146 120 134" fill="none" stroke="${shadeHex(c, 0.8)}" stroke-width="6" stroke-linecap="round"/>
      <line x1="93" y1="138" x2="93" y2="158" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>
      <line x1="107" y1="138" x2="107" y2="158" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 168 L120 168 L124 188 L76 188 Z" fill="${acc}" stroke="#2b2420" stroke-width="2.2" stroke-linejoin="round"/>
    `;
  } else if (topItem.id === "top_shirt_coral") {
    details = `
      <path d="M88 134 L100 156 L112 134 Z" fill="#ffffff" stroke="#2b2420" stroke-width="2.2"/>
      <circle cx="100" cy="166" r="2.6" fill="#8c5e35"/>
      <circle cx="100" cy="178" r="2.6" fill="#8c5e35"/>
      <circle cx="84" cy="168" r="5" fill="${acc}" opacity="0.85"/>
      <circle cx="116" cy="154" r="4.5" fill="${acc}" opacity="0.85"/>
    `;
  } else if (topItem.id === "top_jacket_noir") {
    details = `
      <rect x="84" y="124" width="32" height="14" rx="4" fill="#1e222d" stroke="#2b2420" stroke-width="2.5"/>
      <line x1="92" y1="138" x2="106" y2="191" stroke="${acc}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="74" y1="150" x2="126" y2="150" stroke="${acc}" stroke-width="2.5" opacity="0.75"/>
    `;
  } else if (topItem.id === "top_chef_white") {
    details = `
      <path d="M86 134 Q100 144 114 134 L106 148 L94 148 Z" fill="${acc}" stroke="#2b2420" stroke-width="2.2"/>
      <circle cx="91" cy="158" r="2.8" fill="#334155"/><circle cx="109" cy="158" r="2.8" fill="#334155"/>
      <circle cx="91" cy="172" r="2.8" fill="#334155"/><circle cx="109" cy="172" r="2.8" fill="#334155"/>
    `;
  } else if (topItem.id === "top_royal_gold") {
    details = `
      <rect x="${xL - 6}" y="130" width="16" height="9" rx="4" fill="${acc}" stroke="#2b2420" stroke-width="2.2"/>
      <rect x="${xR - 10}" y="130" width="16" height="9" rx="4" fill="${acc}" stroke="#2b2420" stroke-width="2.2"/>
      <path d="M${xL + 4} 136 L${wR - 4} 188" stroke="${acc}" stroke-width="7" stroke-linecap="round"/>
    `;
  }

  return `<g class="pd-top">${baseBody}${details}</g>`;
}

function renderBottomAndShoes(botItem, shoeItem, skinHex, isFemale) {
  const bc = botItem.color || "#b59563";
  const sc = shoeItem.color || "#6e472b";
  const isShorts = botItem.id === "bot_shorts_khaki";
  const isSkirt = botItem.id === "bot_skirt_cream";

  let lower = "";
  if (isSkirt) {
    lower = `
      <rect x="78" y="218" width="16" height="36" rx="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="106" y="218" width="16" height="36" rx="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M74 190 L126 190 L138 228 Q100 236 62 228 Z" fill="${bc}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <line x1="88" y1="192" x2="82" y2="230" stroke="${shadeHex(bc, 0.82)}" stroke-width="2"/>
      <line x1="100" y1="192" x2="100" y2="232" stroke="${shadeHex(bc, 0.82)}" stroke-width="2"/>
      <line x1="112" y1="192" x2="118" y2="230" stroke="${shadeHex(bc, 0.82)}" stroke-width="2"/>
    `;
  } else if (isShorts) {
    lower = `
      <rect x="78" y="216" width="16" height="38" rx="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="106" y="216" width="16" height="38" rx="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M74 190 L126 190 L128 222 L104 222 L100 208 L96 222 L72 222 Z" fill="${bc}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
    `;
  } else {
    const legW = isFemale ? 17 : 19;
    lower = `
      <rect x="76" y="190" width="${legW}" height="64" rx="8" fill="${bc}" stroke="#2b2420" stroke-width="3"/>
      <rect x="${124 - legW}" y="190" width="${legW}" height="64" rx="8" fill="${bc}" stroke="#2b2420" stroke-width="3"/>
      <rect x="75" y="188" width="50" height="16" rx="6" fill="${bc}" stroke="#2b2420" stroke-width="2.6"/>
      ${botItem.id === "bot_cargo_charcoal" ? `<rect x="71" y="212" width="8" height="16" rx="2" fill="${shadeHex(bc, 0.82)}" stroke="#2b2420" stroke-width="2"/><rect x="121" y="212" width="8" height="16" rx="2" fill="${shadeHex(bc, 0.82)}" stroke="#2b2420" stroke-width="2"/>` : ""}
      ${botItem.id === "bot_pants_royal" ? `<line x1="78" y1="196" x2="78" y2="246" stroke="#f5c451" stroke-width="3"/><line x1="122" y1="196" x2="122" y2="246" stroke="#f5c451" stroke-width="3"/>` : ""}
    `;
  }

  // 腰帶與金扣
  const belt = `
    <rect x="73" y="186" width="54" height="9" rx="4" fill="#5a3b24" stroke="#2b2420" stroke-width="2.4"/>
    <rect x="94" y="185" width="12" height="11" rx="2" fill="#f5c451" stroke="#2b2420" stroke-width="2"/>
  `;

  // 鞋子
  const soleAcc = shoeItem.id === "shoe_neon_runner" ? "#38bdf8" : "#2b2420";
  const shoes = `
    <g class="pd-shoes">
      <rect x="71" y="246" width="25" height="16" rx="7" fill="${sc}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="104" y="246" width="25" height="16" rx="7" fill="${sc}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="70" y="257" width="27" height="5" rx="2.5" fill="${soleAcc}"/>
      <rect x="103" y="257" width="27" height="5" rx="2.5" fill="${soleAcc}"/>
    </g>
  `;

  return `${lower}${belt}${shoes}`;
}

function renderHat(hatItem) {
  if (!hatItem || !hatItem.color) return "";
  if (hatItem.id === "hat_straw") {
    return `
      <g class="pd-hat">
        <ellipse cx="100" cy="46" rx="54" ry="12" fill="${hatItem.color}" stroke="#2b2420" stroke-width="3"/>
        <path d="M70 46 Q74 18 100 18 Q126 18 130 46 Z" fill="${hatItem.color}" stroke="#2b2420" stroke-width="3"/>
        <rect x="71" y="37" width="58" height="8" rx="3" fill="${hatItem.accent || "#b84339"}" stroke="#2b2420" stroke-width="2.2"/>
      </g>
    `;
  }
  if (hatItem.id === "hat_beanie") {
    return `
      <g class="pd-hat">
        <circle cx="100" cy="18" r="10" fill="#f5efe6" stroke="#2b2420" stroke-width="2.6"/>
        <path d="M58 54 Q62 20 100 20 Q138 20 142 54 Z" fill="${hatItem.color}" stroke="#2b2420" stroke-width="3"/>
        <rect x="54" y="48" width="92" height="14" rx="7" fill="${shadeHex(hatItem.color, 0.9)}" stroke="#2b2420" stroke-width="2.8"/>
      </g>
    `;
  }
  if (hatItem.id === "hat_explorer") {
    return `
      <g class="pd-hat">
        <ellipse cx="100" cy="46" rx="52" ry="11" fill="${hatItem.color}" stroke="#2b2420" stroke-width="3"/>
        <path d="M72 45 L78 20 Q100 16 122 20 L128 45 Z" fill="${hatItem.color}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
        <rect x="73" y="38" width="54" height="7" fill="#2a2420"/>
        <rect x="95" y="37" width="10" height="9" rx="2" fill="#f5c451" stroke="#2b2420" stroke-width="1.8"/>
      </g>
    `;
  }
  if (hatItem.id === "hat_crown") {
    return `
      <g class="pd-hat">
        <path d="M74 44 L72 20 L88 32 L100 14 L112 32 L128 20 L126 44 Z" fill="${hatItem.color}" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="100" cy="34" r="4.5" fill="${hatItem.accent || "#ef4444"}" stroke="#2b2420" stroke-width="1.8"/>
      </g>
    `;
  }
  return "";
}

export function renderAvatarSVG(rawConfig = {}, className = "paperdoll-svg") {
  const cfg = { ...DEFAULT_AVATAR, ...rawConfig };
  const isFemale = cfg.gender === "female";

  const skinHex = findColor(SKIN_TONES, cfg.skin, "#e8b48a");
  const hairHex = findColor(HAIR_COLORS, cfg.hairColor, "#4a3123");
  const topItem = findItem("top", cfg.top);
  const botItem = findItem("bottom", cfg.bottom);
  const shoeItem = findItem("shoes", cfg.shoes);
  const hatItem = findItem("hat", cfg.hat);
  const backItem = findItem("back", cfg.back);

  const isLongSleeve = ["top_hoodie_sky", "top_jacket_noir", "top_chef_white", "top_royal_gold"].includes(topItem.id);
  const sleeveColor = topItem.color || "#e88b38";
  const armXLeft = isFemale ? 54 : 49;
  const armXRight = isFemale ? 130 : 135;

  const arms = `
    <g class="pd-arms">
      <!-- 左手 -->
      <rect x="${armXLeft}" y="138" width="16" height="48" rx="8" fill="${isLongSleeve ? sleeveColor : skinHex}" stroke="#2b2420" stroke-width="2.8" transform="rotate(10 ${armXLeft + 8} 140)"/>
      <rect x="${armXLeft - 1}" y="136" width="18" height="22" rx="8" fill="${sleeveColor}" stroke="#2b2420" stroke-width="2.8" transform="rotate(10 ${armXLeft + 8} 140)"/>
      <circle cx="${armXLeft + 2}" cy="186" r="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.5"/>
      <!-- 右手 -->
      <rect x="${armXRight}" y="138" width="16" height="48" rx="8" fill="${isLongSleeve ? sleeveColor : skinHex}" stroke="#2b2420" stroke-width="2.8" transform="rotate(-10 ${armXRight + 8} 140)"/>
      <rect x="${armXRight - 1}" y="136" width="18" height="22" rx="8" fill="${sleeveColor}" stroke="#2b2420" stroke-width="2.8" transform="rotate(-10 ${armXRight + 8} 140)"/>
      <circle cx="${armXRight + 14}" cy="186" r="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.5"/>
    </g>
  `;

  // 臉部五官（男女有別：女生水靈大眼＋翹睫毛＋腮紅，男生俐落雙眼＋英氣濃眉）
  const face = isFemale
    ? `
      <ellipse cx="83" cy="92" rx="6.5" ry="7.5" fill="#1e1b24"/>
      <ellipse cx="117" cy="92" rx="6.5" ry="7.5" fill="#1e1b24"/>
      <circle cx="80.5" cy="89" r="2.5" fill="#ffffff"/>
      <circle cx="114.5" cy="89" r="2.5" fill="#ffffff"/>
      <path d="M74 86 L78 88 M126 86 L122 88" stroke="#1e1b24" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M76 80 Q83 76 90 80" fill="none" stroke="${hairHex}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M110 80 Q117 76 124 80" fill="none" stroke="${hairHex}" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="73" cy="102" rx="6.5" ry="3.5" fill="#f48c94" opacity="0.52"/>
      <ellipse cx="127" cy="102" rx="6.5" ry="3.5" fill="#f48c94" opacity="0.52"/>
      <path d="M94 107 Q100 113 106 107" fill="none" stroke="#c85a64" stroke-width="2.5" stroke-linecap="round"/>
    `
    : `
      <ellipse cx="83" cy="93" rx="6" ry="5.5" fill="#1e1b24"/>
      <ellipse cx="117" cy="93" rx="6" ry="5.5" fill="#1e1b24"/>
      <circle cx="81" cy="91" r="2.1" fill="#ffffff"/>
      <circle cx="115" cy="91" r="2.1" fill="#ffffff"/>
      <line x1="75" y1="82" x2="91" y2="83" stroke="${hairHex}" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="109" y1="83" x2="125" y2="82" stroke="${hairHex}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M93 108 Q100 112 107 108" fill="none" stroke="#8c4e44" stroke-width="2.5" stroke-linecap="round"/>
    `;

  const headShape = isFemale
    ? `<path d="M60 80 Q60 44 100 44 Q140 44 140 80 Q140 120 100 124 Q60 120 60 80 Z" fill="${skinHex}" stroke="#2b2420" stroke-width="3"/>`
    : `<path d="M58 80 Q58 44 100 44 Q142 44 142 80 L138 110 Q124 125 100 125 Q76 125 62 110 Z" fill="${skinHex}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;

  return `
    <svg viewBox="0 0 200 275" class="${className}" xmlns="http://www.w3.org/2000/svg">
      <!-- 柔和地面陰影 -->
      <ellipse cx="100" cy="262" rx="44" ry="9" fill="rgba(15, 23, 42, 0.28)"/>
      <!-- 背後髮層 & 背飾 -->
      ${renderBackLayer(backItem)}
      ${renderHairBack(cfg.hairStyle, hairHex)}
      <!-- 雙腿與鞋子 -->
      ${renderBottomAndShoes(botItem, shoeItem, skinHex, isFemale)}
      <!-- 手臂與上衣 -->
      ${arms}
      ${renderTop(topItem, isFemale)}
      <!-- 脖子與雙耳 -->
      <rect x="91" y="118" width="18" height="18" rx="7" fill="${skinHex}" stroke="#2b2420" stroke-width="2.6"/>
      <circle cx="58" cy="92" r="8" fill="${skinHex}" stroke="#2b2420" stroke-width="2.6"/>
      <circle cx="142" cy="92" r="8" fill="${skinHex}" stroke="#2b2420" stroke-width="2.6"/>
      <!-- 頭部與五官 -->
      ${headShape}
      ${face}
      <!-- 前髮與帽子 -->
      ${renderHairFront(cfg.hairStyle, hairHex)}
      ${renderHat(hatItem)}
    </svg>
  `;
}
