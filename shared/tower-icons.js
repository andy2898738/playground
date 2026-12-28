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
    sort: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h10M4 12h7M4 17h4M16 6v12M13.5 15.5L16 18l2.5-2.5" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    tent: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 19L12 5l9 14H3z" fill="#fb923c" fill-opacity=".28" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/><path d="M12 5v14M9.5 19l2.5-5 2.5 5" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cabin: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 11l8-6 8 6v8H4v-8z" fill="#d97706" fill-opacity=".28" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/><path d="M10 19v-5h4v5" stroke="#fde68a" stroke-width="1.8"/></svg>`,
    castle: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V8h3V5h3v3h4V5h3v3h3v12H4z" fill="#94a3b8" fill-opacity=".28" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/><path d="M10 20v-4a2 2 0 1 1 4 0v4" stroke="#fbbf24" stroke-width="1.8"/></svg>`,
    sprout: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20V10M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 14c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z" fill="#4ade80" fill-opacity=".25" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 19C5 10 11 5 19 5c0 8-5 14-14 14z" fill="#34d399" fill-opacity=".28" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/><path d="M5 19c4-4 7-7 11-10" stroke="#a7f3d0" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    wheat: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 21V5M8 9l4 3 4-3M8 13l4 3 4-3M8 17l4 3 4-3" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    tree: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l6 7h-3l4 6H5l4-6H6l6-7z" fill="#22c55e" fill-opacity=".28" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/><path d="M12 16v5" stroke="#a16207" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c2 3 6 5.5 6 10.5a6 6 0 1 1-12 0c0-2.5 1-4.5 2.5-6 0 2 1.2 3 2.5 3-1-2.5 0-5.5 1-7.5z" fill="#fb923c" fill-opacity=".35" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/></svg>`,
    egg: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c3.5 0 6.5 6 6.5 11a6.5 6.5 0 1 1-13 0c0-5 3-11 6.5-11z" fill="#fef3c7" fill-opacity=".3" stroke="#fde68a" stroke-width="2"/></svg>`,
    ranch: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 11l9-6 9 6v8H3v-8z" fill="#f97316" fill-opacity=".25" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/><path d="M9 19v-5h6v5" stroke="#fde68a" stroke-width="1.8"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.4 5.6L20 9.4l-4.2 4 1 5.8-4.8-2.8-4.8 2.8 1-5.8L4 9.4l5.6-.8L12 3z" fill="#fde047" fill-opacity=".35" stroke="#facc15" stroke-width="2" stroke-linejoin="round"/></svg>`,
    anchor: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="6" r="2.2" stroke="#38bdf8" stroke-width="2"/><path d="M12 8.2V20M8 12h8M5 14a7 7 0 0 0 14 0" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chair: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 4h10v7H7V4zM6 11h12v4H6v-4zM7 15v5M17 15v5" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    warn: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L2.8 19.5h18.4L12 3z" fill="#fbbf24" fill-opacity=".25" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v4.5M12 17h.01" stroke="#fde68a" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.5-8.5-9.2C2.3 7 5 4.2 8.2 4.2c1.8 0 3.1.9 3.8 2.1.7-1.2 2-2.1 3.8-2.1 3.2 0 5.9 2.8 4.7 6.6C19 15.5 12 20 12 20z" fill="#fb7185" fill-opacity=".35" stroke="#fb7185" stroke-width="2" stroke-linejoin="round"/></svg>`,
    carrot: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 17L16 8l-2-2-9 9-1 4 3-2z" fill="#fb923c" fill-opacity=".35" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/><path d="M15 7l2-3M17 9l3-2" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 8h12l1 12H5L6 8z" fill="#38bdf8" fill-opacity=".22" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/></svg>`,
    hammer: `<svg viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-2.5 2.5-6-6L14 4zM12 8L4 16l3 3 8-8" fill="#94a3b8" fill-opacity=".25" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/></svg>`,
    cook: `<svg viewBox="0 0 24 24" fill="none"><circle cx="10" cy="12" r="6" fill="#94a3b8" fill-opacity=".22" stroke="#cbd5e1" stroke-width="2"/><circle cx="10" cy="12" r="2.2" fill="#fbbf24"/><path d="M15 16l5 4" stroke="#fb923c" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="9" width="16" height="11" rx="2" fill="#f43f5e" fill-opacity=".22" stroke="#fb7185" stroke-width="2"/><path d="M3 9h18v3H3V9zM12 9v11M12 9c-2 0-3.5-1.2-3.5-2.6S10 4 12 6.5C14 4 15.5 5 15.5 6.4S14 9 12 9z" stroke="#fda4af" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="14" height="10" rx="2" fill="#94a3b8" fill-opacity=".2" stroke="#94a3b8" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H8l-4 4V5z" fill="#38bdf8" fill-opacity=".2" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/></svg>`,
    fish: `<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 12c2.5-4.5 8-5 12-1.2l3-3v8.4l-3-3c-4 3.8-9.5 3.3-12-1.2z" fill="#38bdf8" fill-opacity=".28" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/><circle cx="10.2" cy="11.2" r="1.1" fill="#fef08a"/></svg>`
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

  const EMOJI_TO_ICON = {
    "💰": "coin", "🪙": "coin", "💎": "star",
    "⛺": "tent", "🏕️": "tent", "🏕": "tent", "🪵": "cabin", "🏰": "castle",
    "🌱": "sprout", "🌿": "leaf", "🪴": "leaf", "🌾": "wheat", "🌲": "tree", "🌳": "tree", "🌴": "tree", "🎍": "tree", "🎄": "tree", "🎋": "tree",
    "🔥": "flame", "🍳": "cook", "🥚": "egg", "🐣": "egg", "🏡": "ranch", "🏠": "ranch",
    "🌟": "star", "✨": "star", "⭐": "star", "⚓": "anchor", "🪑": "chair", "🛋️": "chair", "🛋": "chair", "🛏️": "chair", "🛏": "chair",
    "⚠️": "warn", "⚠": "warn", "💖": "heart", "❤️": "heart", "❤": "heart", "🩷": "heart", "🥕": "carrot",
    "🎒": "bag", "📦": "bag", "🔨": "hammer", "🛠️": "hammer", "🛠": "hammer", "🪓": "hammer",
    "🎁": "gift", "🔒": "lock", "🔓": "lock", "💬": "chat", "📜": "rules", "📖": "rules",
    "👥": "friends", "📡": "radar", "🔔": "bell", "🎈": "airship", "✈️": "airship", "✈": "airship", "🛫": "airship",
    "🏆": "trophy", "🥇": "trophy", "🥈": "trophy", "🥉": "trophy",
    "🔊": "sound", "🔇": "mute", "☀️": "theme", "☀": "theme", "🌙": "moon",
    "👤": "user", "🛒": "shop", "🏪": "shop", "🔄": "refresh", "🔁": "refresh", "↺": "refresh",
    "✅": "check", "✔️": "check", "✔": "check", "❌": "close", "⬅️": "arrowL", "⬅": "arrowL", "➡️": "arrowR", "➡": "arrowR",
    "🎯": "timer", "⏳": "timer", "⏱️": "timer", "⏱": "timer", "🎮": "play", "🚀": "play",
    "⚽": "soccer", "🏎️": "kart", "🏎": "kart", "🃏": "blackjack", "🀄": "rummi", "🔢": "sudoku", "🐉": "dragon", "🪜": "shaft",
    "💡": "star", "👆": "play", "🎥": "play", "🪂": "gift", "🛟": "coin", "🔐": "lock", "🔑": "lock",
    "🌸": "leaf", "🍂": "leaf", "🍀": "leaf", "🥷": "user", "💧": "sprout", "🪵": "cabin",
    "💾": "check", "👻": "user", "🟢": "check", "⚡": "nitro", "❄️": "shield", "❄": "shield", "🧲": "star",
    "🏔️": "castle", "🏔": "castle", "⚔️": "shoot", "⚔": "shoot", "📋": "copy", "✏️": "rules", "✏": "rules",
    "👑": "trophy", "🏁": "play", "🗺️": "radar", "🗺": "radar", "🤖": "user", "⌨️": "chat", "⌨": "chat",
    "🟩": "check", "🟦": "shield", "🟨": "star", "🟥": "warn", "🟪": "star", "🟫": "cabin", "🔺": "warn",
    "🚪": "exit", "🛍️": "shop", "🛍": "shop", "📲": "airship", "📱": "airship", "↔️": "refresh", "↔": "refresh",
    "📊": "trophy", "⏸️": "cardStand", "⏸": "cardStand", "🏳️": "exit", "🏳": "exit", "🧹": "refresh",
    "🔽": "arrowL", "🔼": "arrowR", "🚦": "play", "⚙️": "rules", "⚙": "rules", "🛑": "cardStand", "🌀": "drift", "⏰": "timer",
    "👌": "check", "😅": "chat", "🧱": "shield", "👏": "trophy", "🤔": "chat", "😎": "star",
    "🗑️": "close", "🗑": "close", "➕": "cardHit", "📩": "bell", "📨": "send", "🎨": "star", "🏝️": "airship", "🏝": "airship",
    "👉": "arrowR", "🚙": "kart", "🍌": "star", "🛁": "kart", "🙏": "star", "🫣": "warn", "💸": "coin",
    "😂": "chat", "🥶": "shield", "🤡": "star", "☁️": "airship", "☁": "airship", "😈": "flame",
    "🐟": "fish", "🐠": "fish", "🐡": "fish", "🎣": "fish", "🌊": "fish"
  };

  const EMOJI_KEYS_RE = new RegExp(
    "(" + Object.keys(EMOJI_TO_ICON).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")",
    "g"
  );

  function emojifyElement(root = document, size = 14) {
    if (!root || typeof document === "undefined" || !document.createTreeWalker) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      const p = n.parentElement;
      if (!p) continue;
      const tag = p.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "SVG" || tag === "OPTION" || p.closest("svg") || p.closest(".rpg-emoji-fallback")) continue;
      if (n.nodeValue && EMOJI_KEYS_RE.test(n.nodeValue)) {
        EMOJI_KEYS_RE.lastIndex = 0;
        nodes.push(n);
      }
    }
    nodes.forEach((textNode) => {
      const val = textNode.nodeValue;
      EMOJI_KEYS_RE.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let m;
      while ((m = EMOJI_KEYS_RE.exec(val)) !== null) {
        if (m.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
        const key = EMOJI_TO_ICON[m[0]];
        if (key && ICONS[key]) {
          const wrap = document.createElement("span");
          wrap.className = "ti-icon";
          wrap.setAttribute("aria-hidden", "true");
          wrap.style.cssText = `display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;flex-shrink:0;vertical-align:-2px;margin:0 2px;`;
          wrap.innerHTML = ICONS[key];
          frag.appendChild(wrap);
        }
        lastIdx = m.index + m[0].length;
      }
      if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  let _observerStarted = false;
  function startEmojiObserver() {
    if (_observerStarted || typeof MutationObserver === "undefined" || !document.body) return;
    _observerStarted = true;
    let pending = new Set();
    let scheduled = false;
    const flush = () => {
      scheduled = false;
      const list = Array.from(pending);
      pending.clear();
      list.forEach((el) => {
        if (el && el.isConnected) emojifyElement(el, 14);
      });
    };
    const obs = new MutationObserver((mutations) => {
      for (const mut of mutations) {
        for (const node of mut.addedNodes) {
          if (node.nodeType === 1) {
            if (node.classList && node.classList.contains("ti-icon")) continue;
            if (node.textContent && EMOJI_KEYS_RE.test(node.textContent)) {
              EMOJI_KEYS_RE.lastIndex = 0;
              pending.add(node);
            }
          } else if (node.nodeType === 3 && node.parentElement) {
            if (node.nodeValue && EMOJI_KEYS_RE.test(node.nodeValue)) {
              EMOJI_KEYS_RE.lastIndex = 0;
              pending.add(node.parentElement);
            }
          }
        }
      }
      if (pending.size > 0 && !scheduled) {
        scheduled = true;
        Promise.resolve().then(flush);
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function mountAll(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("[data-ti]").forEach((el) => {
      const name = el.getAttribute("data-ti");
      const size = Number(el.getAttribute("data-ti-size")) || 16;
      if (ICONS[name]) {
        el.classList.add("ti-icon");
        el.innerHTML = ICONS[name];
        const svgEl = el.firstElementChild;
        if (svgEl && svgEl.tagName && svgEl.tagName.toLowerCase() === "svg") {
          svgEl.setAttribute("width", String(size));
          svgEl.setAttribute("height", String(size));
          svgEl.style.width = "100%";
          svgEl.style.height = "100%";
          svgEl.style.display = "block";
        }
        el.style.display = "inline-flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.flexShrink = "0";
      }
    });
    emojifyElement(root, 14);
    if (root === document) startEmojiObserver();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => mountAll(document));
    } else {
      mountAll(document);
    }
  }

  global.TowerIcons = { ICONS, FLOOR_ICON_MAP, EMOJI_TO_ICON, icon, floorIcon, mountAll, emojifyElement };
})(typeof window !== "undefined" ? window : globalThis);
