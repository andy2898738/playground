// 自動節慶判斷（各節慶前後維持約 10 日，共約 21 天）
// 支援網址參數 ?festival=christmas | lunar_new_year | halloween | mid_autumn | none 供隨時預覽

const LUNAR_NEW_YEAR_DATES = {
  2025: [1, 29],
  2026: [2, 17],
  2027: [2, 6],
  2028: [1, 26],
  2029: [2, 13],
  2030: [2, 3],
  2031: [1, 23],
  2032: [2, 11],
  2033: [1, 31],
  2034: [2, 19],
  2035: [2, 8]
};

const MID_AUTUMN_DATES = {
  2025: [10, 6],
  2026: [9, 25],
  2027: [9, 15],
  2028: [10, 3],
  2029: [9, 22],
  2030: [9, 12],
  2031: [10, 1],
  2032: [9, 19],
  2033: [9, 8],
  2034: [9, 27],
  2035: [9, 16]
};

const FESTIVAL_META = {
  christmas: { id: "christmas", label: "🎄 聖誕冬雪季" },
  lunar_new_year: { id: "lunar_new_year", label: "🏮 農曆春節" },
  halloween: { id: "halloween", label: "🎃 萬聖夜" },
  mid_autumn: { id: "mid_autumn", label: "🌕 中秋佳節" }
};

function isWithinDays(today, year, month, day, windowDays = 10) {
  const t0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const tTarget = Date.UTC(year, month - 1, day);
  const diffDays = Math.abs(t0 - tTarget) / 86400000;
  return diffDays <= windowDays;
}

export function getActiveFestival(now = new Date()) {
  try {
    if (typeof window !== "undefined") {
      const searches = [];
      try { if (window.location && window.location.search) searches.push(window.location.search); } catch {}
      try { if (window.parent && window.parent !== window && window.parent.location && window.parent.location.search) searches.push(window.parent.location.search); } catch {}
      try { if (window.top && window.top !== window && window.top.location && window.top.location.search) searches.push(window.top.location.search); } catch {}
      for (const s of searches) {
        const override = new URLSearchParams(s).get("festival");
        if (override === "none") return null;
        if (override && FESTIVAL_META[override]) return FESTIVAL_META[override];
      }
    }
  } catch {}

  const y = now.getFullYear();

  // 1. 聖誕節（12/25 前後 10 日：12/15 ~ 1/4）
  if (
    isWithinDays(now, y, 12, 25, 10) ||
    isWithinDays(now, y - 1, 12, 25, 10) ||
    isWithinDays(now, y + 1, 12, 25, 10)
  ) {
    return FESTIVAL_META.christmas;
  }

  // 2. 農曆春節（前後 10 日）
  for (const checkY of [y - 1, y, y + 1]) {
    const lny = LUNAR_NEW_YEAR_DATES[checkY];
    if (lny && isWithinDays(now, checkY, lny[0], lny[1], 10)) {
      return FESTIVAL_META.lunar_new_year;
    }
  }

  // 3. 中秋節（前後 10 日）
  const ma = MID_AUTUMN_DATES[y];
  if (ma && isWithinDays(now, y, ma[0], ma[1], 10)) {
    return FESTIVAL_META.mid_autumn;
  }

  // 4. 萬聖節（10/31 前後 10 日：10/21 ~ 11/10）
  if (isWithinDays(now, y, 10, 31, 10)) {
    return FESTIVAL_META.halloween;
  }

  return null;
}
