(function (global) {
  "use strict";

  const ICONS = {
    coin: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#fbbf24" fill-opacity=".22" stroke="#fbbf24" stroke-width="2"/><circle cx="12" cy="12" r="5.5" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M12 8.5v7M10 10.5h4" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/></svg>`,
    airship: `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="10" rx="8" ry="5" fill="#38bdf8" fill-opacity=".24" stroke="#38bdf8" stroke-width="2"/><path d="M4 10h16M8.5 15l1 3h5l1-3M4 8.5l-2-1.5v6l2-1.5" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    camp: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 4L3.5 19h17L12 4z" fill="#34d399" fill-opacity=".22" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/><path d="M12 12l-2.8 7h5.6L12 12z" fill="#fbbf24" fill-opacity=".4" stroke="#fbbf24" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    friends: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8.5" r="3" fill="#38bdf8" fill-opacity=".25" stroke="#38bdf8" stroke-width="2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><circle cx="16.5" cy="9.5" r="2.3" stroke="#a78bfa" stroke-width="1.8"/><path d="M16 14.5c2.2.3 3.9 1.8 4.5 4.5" stroke="#a78bfa" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    dm: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-4.5 3v-3.2A2.5 2.5 0 0 1 4 14.5v-8z" fill="#38bdf8" fill-opacity=".22" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/></svg>`,
    radar: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#34d399" fill-opacity=".16" stroke="#34d399" stroke-width="2"/><circle cx="12" cy="12" r="4.5" stroke="#6ee7b7" stroke-width="1.5"/><path d="M12 12l6-5" stroke="#34d399" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="1.8" fill="#34d399"/></svg>`,
    rules: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16H7a2.5 2.5 0 0 0-2.5 2.5V5.5z" fill="#a78bfa" fill-opacity=".22" stroke="#a78bfa" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 8h7M8.5 12h7M4.5 18.5A2.5 2.5 0 0 1 7 16h12.5" stroke="#ddd6fe" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    sound: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#38bdf8" fill-opacity=".25" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/></svg>`,
    mute: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#94a3b8" fill-opacity=".2" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/></svg>`,
    theme: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" fill="#fbbf24" fill-opacity=".3" stroke="#fbbf24" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#a78bfa" fill-opacity=".28" stroke="#c4b5fd" stroke-width="2" stroke-linejoin="round"/></svg>`,
    exit: `<svg viewBox="0 0 24 24" fill="none"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/><path d="M15 8l4 4-4 4M9 12h10" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="3.5" fill="#38bdf8" fill-opacity=".25" stroke="#38bdf8" stroke-width="2"/><path d="M5 19.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>`,
    shop: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 9l1.5-4h13L20 9v2a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-6 0 2.5 2.5 0 0 1-5 0V9z" fill="#fbbf24" fill-opacity=".22" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/><path d="M5.5 13.5V19h13v-5.5" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 15.5l1.5-2.5V10a4.5 4.5 0 0 1 9 0v3l1.5 2.5H6z" fill="#fbbf24" fill-opacity=".25" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/><path d="M10 18.5a2 2 0 0 0 4 0" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 11.5l15.5-7-4 15-3.5-5.5L4 11.5z" fill="#38bdf8" fill-opacity=".3" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,

    rummi: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="11" height="15" rx="2.5" fill="#fbbf24" fill-opacity=".24" stroke="#fbbf24" stroke-width="2"/><rect x="9" y="3.5" width="11" height="15" rx="2.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="14.5" y="13.5" text-anchor="middle" fill="#7dd3fc" font-size="8" font-weight="900" font-family="sans-serif">7</text></svg>`,
    dragon: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 19V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v12" stroke="#f43f5e" stroke-width="2.2" stroke-linecap="round"/><path d="M3 19h18M9 10l3-3 3 3M12 7v8" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    sudoku: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" fill="#38bdf8" fill-opacity=".18" stroke="#38bdf8" stroke-width="2"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16" stroke="#7dd3fc" stroke-width="1.5"/></svg>`,
    kart: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 13l2.5-4.5h9L19 13v3H4v-3z" fill="#fb923c" fill-opacity=".28" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/><circle cx="7.5" cy="17" r="2.2" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="16.5" cy="17" r="2.2" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.8"/></svg>`,
    soccer: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#38bdf8" fill-opacity=".18" stroke="#e2e8f0" stroke-width="2"/><polygon points="12,7.5 16,10.5 14.5,15 9.5,15 8,10.5" fill="#38bdf8" stroke="#38bdf8" stroke-width="1.2"/></svg>`,
    blackjack: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="4" width="14" height="16" rx="2.5" fill="#34d399" fill-opacity=".2" stroke="#34d399" stroke-width="2"/><path d="M12 8c-2 2.5-4 4-4 6a2.3 2.3 0 0 0 4 1.3A2.3 2.3 0 0 0 16 14c0-2-2-3.5-4-6z" fill="#34d399"/></svg>`,
    shaft: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 4v16M18 4v16" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/><path d="M6 8h12M6 13h12M6 18h12" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><path d="M9 4l1.5 2.5L12 4l1.5 2.5L15 4" stroke="#f43f5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    hp: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-8.5-9.5A4.7 4.7 0 0 1 12 7.2a4.7 4.7 0 0 1 8.5 3.3C19.5 15.4 12 20 12 20z" fill="#f43f5e" fill-opacity=".35" stroke="#f43f5e" stroke-width="2" stroke-linejoin="round"/></svg>`,
    timer: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="13" r="7.5" fill="#fbbf24" fill-opacity=".2" stroke="#fbbf24" stroke-width="2"/><path d="M12 9v4l2.5 1.8M9.5 3h5" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 5h10v5a5 5 0 0 1-10 0V5z" fill="#fbbf24" fill-opacity=".3" stroke="#fbbf24" stroke-width="2"/><path d="M7 7H4.5a2 2 0 0 0 0 4H7M17 7h2.5a2 2 0 0 1 0 4H17M12 15v4M8.5 19h7" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="10" height="11" rx="2" fill="#38bdf8" fill-opacity=".22" stroke="#38bdf8" stroke-width="2"/><path d="M6 15H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 4h8a1.5 1.5 0 0 1 1.5 1.5V6" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 12a7.5 7.5 0 0 1 13-5.2L19.5 9M19.5 4.5V9H15M19.5 12a7.5 7.5 0 0 1-13 5.2L4.5 15M4.5 19.5V15H9" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 5.5l12 6.5-12 6.5V5.5z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    arrowL: `<svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowR: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    sprint: `<svg viewBox="0 0 24 24" fill="none"><path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" fill="#34d399" fill-opacity=".35" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/></svg>`,
    pass: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 16l6-6 4 4 6-6M15 8h5v5" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    shoot: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#fbbf24" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#fbbf24"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
    ult: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.4 5.2L20 9l-4 4 .9 5.6L12 16l-4.9 2.6.9-5.6-4-4 5.6-.8L12 3z" fill="#f43f5e" fill-opacity=".35" stroke="#f43f5e" stroke-width="2" stroke-linejoin="round"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" fill="#38bdf8" fill-opacity=".28" stroke="#7dd3fc" stroke-width="2" stroke-linejoin="round"/></svg>`,
    nitro: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c2.5 3.5 5 6.2 5 10a5 5 0 1 1-10 0c0-3.8 2.5-6.5 5-10z" fill="#fb923c" fill-opacity=".35" stroke="#fb923c" stroke-width="2"/><path d="M12 10.5c1.2 1.6 2 2.8 2 4.3a2 2 0 1 1-4 0c0-1.5.8-2.7 2-4.3z" fill="#fde68a"/></svg>`,
    drift: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 17c3-5 6-7 12-8l2 3M4 13c3-4 6-6 11-7" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 6l4 2.5-2.5 4" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cardHit: `<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="12" height="16" rx="2" fill="#34d399" fill-opacity=".2" stroke="#34d399" stroke-width="2"/><path d="M12 8.5v7M8.5 12h7" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round"/></svg>`,
    cardStand: `<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" rx="3" fill="#f43f5e" fill-opacity=".2" stroke="#f43f5e" stroke-width="2"/><path d="M9 12h6" stroke="#fda4af" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    sort: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h10M4 12h7M4 17h4M16 6v12M13.5 15.5L16 18l2.5-2.5" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const FLOOR_ICON_MAP = {
    "1F": "camp",
    "2F": "rummi",
    "3F": "dragon",
    "4F": "sudoku",
    "5F": "kart",
    "6F": "soccer",
    "7F": "blackjack",
    "8F": "shaft"
  };

  function icon(name, size = 16, cls = "") {
    const svg = ICONS[name] || "";
    return `<span class="ti-icon ${cls}" aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;flex-shrink:0;">${svg}</span>`;
  }

  function floorIcon(floorId, size = 16) {
    return icon(FLOOR_ICON_MAP[String(floorId || "").toUpperCase()] || "airship", size);
  }

  function mountAll(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("[data-ti]").forEach((el) => {
      const name = el.getAttribute("data-ti");
      const size = Number(el.getAttribute("data-ti-size")) || 16;
      if (ICONS[name]) {
        el.innerHTML = ICONS[name];
        el.style.display = "inline-flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.flexShrink = "0";
      }
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => mountAll(document));
    } else {
      mountAll(document);
    }
  }

  global.TowerIcons = { ICONS, FLOOR_ICON_MAP, icon, floorIcon, mountAll };
})(typeof window !== "undefined" ? window : globalThis);
