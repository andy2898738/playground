(function (global) {
  "use strict";

  if (global.TowerAirship) return;

  const ISLANDS = [
    { floor: "1F", name: "求生營地", img: "camp_1f.jpg", icon: "camp" },
    { floor: "2F", name: "浮空拉密島", img: "rummikub_2f.jpg", icon: "rummi" },
    { floor: "3F", name: "龍門競技島", img: "dragongate_3f.jpg", icon: "dragon" },
    { floor: "4F", name: "迷霧數獨古島", img: "sudoku_4f.jpg", icon: "sudoku" },
    { floor: "5F", name: "鬼島卡丁車", img: "kart_5f.jpg", icon: "kart" },
    { floor: "6F", name: "鬼島5v5足球", img: "soccer_6f.jpg", icon: "soccer" },
    { floor: "7F", name: "鬼島21點", img: "blackjack_7f.jpg", icon: "blackjack" },
    { floor: "8F", name: "深淵階梯島", img: "shaft_8f.jpg", icon: "shaft" }
  ];

  const DEFAULT_ROUTES = {
    "1F": "../survival-camp/",
    "2F": "https://andy2898738.github.io/Rummikub/",
    "3F": "../dragon-gate/",
    "4F": "../sudoku/",
    "5F": "../kart-island/",
    "6F": "../soccer-island/",
    "7F": "../blackjack-island/",
    "8F": "../shaft-island/"
  };

  function detectDefaultFloor() {
    const p = (location.pathname || "").toLowerCase();
    if (p.includes("survival-camp")) return "1F";
    if (p.includes("rummikub")) return "2F";
    if (p.includes("dragon-gate")) return "3F";
    if (p.includes("sudoku")) return "4F";
    if (p.includes("kart-island")) return "5F";
    if (p.includes("soccer-island")) return "6F";
    if (p.includes("blackjack-island")) return "7F";
    if (p.includes("shaft-island")) return "8F";
    return "1F";
  }

  function detectAssetBase() {
    const p = (location.pathname || "").toLowerCase();
    if (p.includes("survival-camp")) return "assets/";
    if (location.port === "8798" || p.includes("rummikub") || !location.pathname.includes("/")) {
      return "https://andy2898738.github.io/playground/survival-camp/assets/";
    }
    return "../survival-camp/assets/";
  }

  function ensureStyles() {
    if (document.getElementById("tower-airship-style")) return;
    const style = document.createElement("style");
    style.id = "tower-airship-style";
    style.textContent = `
      .ta-backdrop {
        position: fixed; inset: 0; z-index: 9990;
        background: rgba(2, 6, 23, 0.84);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        display: none; align-items: center; justify-content: center;
        padding: max(12px, env(safe-area-inset-top, 0px)) 12px max(12px, env(safe-area-inset-bottom, 0px));
      }
      .ta-backdrop.open { display: flex; }
      .ta-card {
        width: 100%; max-width: 560px; max-height: 88dvh;
        display: flex; flex-direction: column; gap: 12px;
        background: linear-gradient(165deg, rgba(15, 23, 42, 0.98), rgba(9, 14, 28, 0.98));
        border: 1.5px solid rgba(56, 189, 248, 0.45);
        border-radius: 20px; padding: 14px 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        color: #f8fafc; font-family: "Noto Sans TC", system-ui, sans-serif;
        overflow: hidden;
      }
      .ta-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        flex-shrink: 0;
      }
      .ta-title {
        display: inline-flex; align-items: center; gap: 7px;
        font-size: 15px; font-weight: 900; color: #7dd3fc; margin: 0; white-space: nowrap;
      }
      .ta-close {
        width: 30px; height: 30px; border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(30, 41, 59, 0.85); color: #cbd5e1;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; flex-shrink: 0;
      }
      .ta-close:hover { border-color: #38bdf8; color: #fff; }
      .ta-grid {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px; overflow-y: auto; padding-right: 2px;
      }
      @media (min-width: 500px) {
        .ta-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      }
      .ta-item {
        display: flex; flex-direction: column; overflow: hidden;
        background: rgba(30, 41, 59, 0.72);
        border: 1.5px solid rgba(148, 163, 184, 0.25);
        border-radius: 14px; padding: 0; cursor: pointer; text-align: center;
        transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
      }
      .ta-item:hover {
        transform: translateY(-2px); border-color: #38bdf8;
        box-shadow: 0 8px 20px rgba(56, 189, 248, 0.2);
      }
      .ta-item.is-current {
        border-color: #fbbf24;
        box-shadow: 0 0 18px rgba(251, 191, 36, 0.28);
      }
      .ta-thumb {
        position: relative; width: 100%; aspect-ratio: 4 / 3; overflow: hidden;
        background: linear-gradient(135deg, #0f172a, #1e293b);
      }
      .ta-thumb img {
        width: 100%; height: 100%; object-fit: cover; display: block;
      }
      .ta-curr-pill {
        position: absolute; top: 6px; left: 6px;
        padding: 2px 7px; border-radius: 999px;
        background: rgba(251, 191, 36, 0.95); color: #020617;
        font-size: 10px; font-weight: 900; white-space: nowrap;
      }
      .ta-label {
        display: flex; align-items: center; justify-content: center; gap: 5px;
        padding: 7px 6px; font-size: 12px; font-weight: 900; color: #f1f5f9;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    ensureStyles();
    let el = document.getElementById("towerAirshipModal");
    if (el) return el;
    el = document.createElement("div");
    el.id = "towerAirshipModal";
    el.className = "ta-backdrop";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML = `
      <div class="ta-card">
        <div class="ta-head">
          <h3 class="ta-title" id="taTitle">飛艇航線 · 選擇前往空島</h3>
          <button type="button" class="ta-close" id="taCloseBtn" aria-label="關閉">✕</button>
        </div>
        <div class="ta-grid" id="taGrid"></div>
      </div>
    `;
    el.addEventListener("click", (e) => {
      if (e.target === el) close();
    });
    document.body.appendChild(el);
    document.getElementById("taCloseBtn").onclick = close;
    return el;
  }

  function close() {
    const el = document.getElementById("towerAirshipModal");
    if (el) el.classList.remove("open");
  }

  function open(opts = {}) {
    const modal = ensureModal();
    const currentFloor = String(opts.currentFloor || detectDefaultFloor()).toUpperCase();
    const assetBase = opts.assetBase || detectAssetBase();
    const onSelect = typeof opts.onSelect === "function" ? opts.onSelect : null;

    const titleEl = document.getElementById("taTitle");
    if (titleEl) {
      const airIcon = global.TowerIcons ? global.TowerIcons.icon("airship", 18) : "";
      titleEl.innerHTML = `${airIcon} 飛艇航線 · 選擇前往空島`;
    }
    const closeBtn = document.getElementById("taCloseBtn");
    if (closeBtn && global.TowerIcons) {
      closeBtn.innerHTML = global.TowerIcons.icon("close", 14);
    }

    const grid = document.getElementById("taGrid");
    grid.innerHTML = ISLANDS.map((isl) => {
      const isCurr = isl.floor === currentFloor;
      const ico = global.TowerIcons ? global.TowerIcons.icon(isl.icon, 14) : "";
      return `
        <button type="button" class="ta-item ${isCurr ? "is-current" : ""}" data-floor="${isl.floor}">
          <div class="ta-thumb">
            <img src="${assetBase}${isl.img}" alt="${isl.name}" loading="eager" />
            ${isCurr ? '<span class="ta-curr-pill">目前所在</span>' : ""}
          </div>
          <div class="ta-label">${ico}<span>${isl.name}</span></div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".ta-item").forEach((btn) => {
      btn.onclick = () => {
        const fl = btn.getAttribute("data-floor");
        close();
        if (fl === currentFloor) return;
        if (onSelect) {
          onSelect(fl);
          return;
        }
        try {
          if (global.parent && global.parent !== global) {
            global.parent.postMessage({ type: "TOWER_SWITCH_FLOOR", targetFloor: fl }, "*");
            return;
          }
        } catch (e) {}
        if (DEFAULT_ROUTES[fl]) global.location.href = DEFAULT_ROUTES[fl];
      };
    });

    modal.classList.add("open");
  }

  global.TowerAirship = { ISLANDS, open, close };
})(typeof window !== "undefined" ? window : globalThis);
