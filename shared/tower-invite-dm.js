(function (global) {
  "use strict";

  if (global.TowerInviteDm) return;

  const FLOOR_LABELS = {
    "1F": "求生營地",
    "2F": "拉密浮空島",
    "3F": "龍門空島",
    "4F": "數獨古島",
    "5F": "鬼島卡丁車",
    "6F": "鬼島5v5足球",
    "7F": "鬼島21點",
    "8F": "深淵階梯島"
  };

  const state = {
    floor: "4F",
    gameName: "九宮數獨",
    shortName: "數獨",
    roomCode: "",
    entryFee: 0,
    isAuthenticated: false,
    playerId: "",
    friends: [],
    unreadDmIds: new Set(),
    invitedLastAt: new Map(),
    cooldownTimer: null,
    liveTickTimer: null,
    activeDmFriendId: "",
    activeDmFriendNick: "",
    loadingFriends: false,
    onToast: null,
    onCopyCode: null,
    onOpenAuth: null,
    onJoinRoom: null
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normId(id) {
    return String(id || "").trim().toUpperCase();
  }

  function hasParentHub() {
    try {
      return Boolean(global.parent && global.parent !== global);
    } catch (e) {
      return false;
    }
  }

  function postToHub(payload) {
    if (!hasParentHub()) return false;
    try {
      global.parent.postMessage(payload, "*");
      return true;
    } catch (e) {
      return false;
    }
  }

  function notifyToast(msg) {
    if (typeof state.onToast === "function") {
      state.onToast(msg);
    }
  }

  function injectStyles() {
    if (document.getElementById("tidm-styles")) return;
    const style = document.createElement("style");
    style.id = "tidm-styles";
    style.textContent = `
      .tidm-backdrop {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9500;
        background: rgba(2, 6, 23, 0.82);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        align-items: center;
        justify-content: center;
        padding: 14px;
        box-sizing: border-box;
        font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
      }
      .tidm-backdrop.open { display: flex; }
      .tidm-backdrop.tidm-dm-layer { z-index: 9600; background: rgba(2, 6, 23, 0.86); }
      .tidm-card {
        width: 100%;
        max-width: 440px;
        max-height: 88dvh;
        overflow-y: auto;
        background: #0f172a;
        border: 1px solid rgba(34, 211, 238, 0.45);
        border-radius: 22px;
        padding: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        color: #f8fafc;
        display: flex;
        flex-direction: column;
        gap: 11px;
        box-sizing: border-box;
      }
      .tidm-dm-layer .tidm-card {
        border-color: rgba(52, 211, 153, 0.5);
        overflow: hidden;
      }
      .tidm-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .tidm-title {
        margin: 0;
        font-size: 1rem;
        font-weight: 900;
        color: #67e8f9;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tidm-dm-layer .tidm-title { color: #6ee7b7; }
      .tidm-sub {
        font-size: 11px;
        color: #94a3b8;
        margin-top: 2px;
      }
      .tidm-close {
        border: none;
        background: rgba(255, 255, 255, 0.08);
        color: #cbd5e1;
        width: 28px;
        height: 28px;
        border-radius: 999px;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
        flex-shrink: 0;
      }
      .tidm-close:hover { background: rgba(255, 255, 255, 0.16); color: #fff; }
      .tidm-room-box {
        background: rgba(30, 41, 59, 0.85);
        border: 1px solid rgba(51, 65, 85, 0.9);
        border-radius: 16px;
        padding: 10px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .tidm-room-label { font-size: 11px; color: #94a3b8; }
      .tidm-room-code {
        font-size: 1.15rem;
        font-weight: 900;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        color: #67e8f9;
        letter-spacing: 2px;
      }
      .tidm-btn-copy {
        border: 1px solid rgba(56, 189, 248, 0.5);
        background: rgba(14, 165, 233, 0.2);
        color: #a5f3fc;
        font-size: 12px;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
      }
      .tidm-btn-copy:hover { background: rgba(14, 165, 233, 0.32); }
      .tidm-guest-box {
        background: rgba(245, 158, 11, 0.14);
        border: 1px solid rgba(251, 191, 36, 0.42);
        border-radius: 16px;
        padding: 12px;
        font-size: 12px;
        color: #fde68a;
        line-height: 1.55;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .tidm-guest-box p { margin: 0; }
      .tidm-btn-auth {
        align-self: flex-start;
        border: none;
        background: #fbbf24;
        color: #020617;
        font-size: 12px;
        font-weight: 900;
        padding: 7px 12px;
        border-radius: 12px;
        cursor: pointer;
      }
      .tidm-list-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        color: #94a3b8;
        gap: 8px;
      }
      .tidm-btn-refresh {
        border: none;
        background: transparent;
        color: #67e8f9;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
      }
      .tidm-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 245px;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding-right: 2px;
      }
      .tidm-empty {
        text-align: center;
        font-size: 12px;
        color: #94a3b8;
        padding: 16px 8px;
        background: rgba(30, 41, 59, 0.45);
        border-radius: 14px;
      }
      .tidm-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 10px;
        border-radius: 14px;
        background: rgba(30, 41, 59, 0.72);
        border: 1px solid rgba(51, 65, 85, 0.8);
      }
      .tidm-row-info { min-width: 0; flex: 1; }
      .tidm-row-name {
        font-size: 13px;
        font-weight: 800;
        color: #f8fafc;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tidm-row-name small { color: #94a3b8; font-weight: 600; }
      .tidm-row-status {
        font-size: 11px;
        margin-top: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tidm-row-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .tidm-btn-dm {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: 1px solid rgba(56, 189, 248, 0.45);
        background: rgba(14, 165, 233, 0.18);
        color: #67e8f9;
        font-size: 11px;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
      }
      .tidm-btn-dm:hover { background: rgba(14, 165, 233, 0.3); }
      .tidm-btn-dm.unread {
        border-color: rgba(52, 211, 153, 0.65);
        background: rgba(16, 185, 129, 0.25);
        color: #6ee7b7;
        font-weight: 900;
      }
      .tidm-btn-inv {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        background: linear-gradient(135deg, #0ea5e9, #06b6d4);
        color: #fff;
        font-size: 11px;
        font-weight: 900;
        padding: 6px 11px;
        border-radius: 11px;
        cursor: pointer;
        white-space: nowrap;
      }
      .tidm-btn-inv.again {
        background: linear-gradient(135deg, #f59e0b, #f97316);
        color: #020617;
      }
      .tidm-btn-inv.sent {
        background: rgba(16, 185, 129, 0.22);
        border: 1px solid rgba(52, 211, 153, 0.5);
        color: #6ee7b7;
        cursor: default;
      }
      .tidm-btn-inv.same {
        background: rgba(51, 65, 85, 0.75);
        color: #cbd5e1;
        cursor: default;
      }
      .tidm-done-btn {
        width: 100%;
        padding: 10px;
        border-radius: 14px;
        background: #1e293b;
        border: 1px solid #334155;
        color: #e2e8f0;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .tidm-done-btn:hover { background: #334155; }

      /* DM Chat Modal */
      .tidm-dm-msgs {
        height: 230px;
        overflow-y: auto;
        overscroll-behavior: contain;
        background: rgba(2, 6, 23, 0.65);
        border: 1px solid #1e293b;
        border-radius: 16px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .tidm-msg-row {
        display: flex;
        flex-direction: column;
        max-width: 84%;
        gap: 3px;
      }
      .tidm-msg-row.me { align-self: flex-end; align-items: flex-end; }
      .tidm-msg-row.other { align-self: flex-start; align-items: flex-start; }
      .tidm-msg-meta {
        font-size: 10.5px;
        color: #94a3b8;
        padding: 0 4px;
      }
      .tidm-msg-bubble {
        padding: 8px 11px;
        border-radius: 14px;
        font-size: 12.5px;
        line-height: 1.4;
        word-break: break-word;
        background: #1e293b;
        color: #f1f5f9;
        border: 1px solid rgba(71, 85, 105, 0.6);
      }
      .tidm-msg-row.me .tidm-msg-bubble {
        background: rgba(16, 185, 129, 0.22);
        border-color: rgba(52, 211, 153, 0.45);
        color: #ecfdf5;
      }
      .tidm-room-card {
        margin-top: 6px;
        padding: 7px 9px;
        border-radius: 10px;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(56, 189, 248, 0.4);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .tidm-room-card-btn {
        border: none;
        background: #0ea5e9;
        color: #fff;
        font-size: 11px;
        font-weight: 900;
        padding: 5px 9px;
        border-radius: 8px;
        cursor: pointer;
        white-space: nowrap;
      }
      .tidm-quick-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .tidm-quick-chip {
        border: 1px solid rgba(34, 211, 238, 0.35);
        background: rgba(6, 182, 212, 0.14);
        color: #a5f3fc;
        font-size: 11px;
        font-weight: 700;
        padding: 4px 9px;
        border-radius: 999px;
        cursor: pointer;
      }
      .tidm-quick-chip:hover { background: rgba(6, 182, 212, 0.26); }
      .tidm-input-row {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .tidm-drop-room {
        border: none;
        background: #0284c7;
        color: #fff;
        font-size: 11.5px;
        font-weight: 900;
        padding: 8px 10px;
        border-radius: 12px;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .tidm-drop-room.hidden { display: none; }
      .tidm-input {
        flex: 1;
        min-width: 0;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
        padding: 8px 10px;
        color: #fff;
        font-size: 13px;
        outline: none;
      }
      .tidm-input:focus { border-color: #34d399; }
      .tidm-send-btn {
        border: none;
        background: #10b981;
        color: #020617;
        font-size: 12.5px;
        font-weight: 900;
        padding: 8px 13px;
        border-radius: 12px;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .tidm-hidden { display: none !important; }
    `;
    document.head.appendChild(style);
  }

  function ensureModals() {
    injectStyles();
    if (!document.getElementById("tidm-invite-modal")) {
      const inv = document.createElement("div");
      inv.id = "tidm-invite-modal";
      inv.className = "tidm-backdrop";
      inv.innerHTML = `
        <div class="tidm-card" role="dialog" aria-modal="true" aria-label="召喚空島好友登島同桌">
          <div class="tidm-head">
            <h3 class="tidm-title">🎈 召喚空島好友登島同桌</h3>
            <button type="button" class="tidm-close" id="tidm-inv-close">✕</button>
          </div>
          <div class="tidm-room-box">
            <div>
              <div class="tidm-room-label">目前浮空島房號</div>
              <div class="tidm-room-code" id="tidm-room-code">------</div>
            </div>
            <button type="button" class="tidm-btn-copy" id="tidm-copy-code">📋 複製房號</button>
          </div>
          <div class="tidm-guest-box tidm-hidden" id="tidm-guest-box">
            <p>🔒 登入「空島通行證」後，即可直接向線上島友發送「🎈 秒登島」即時對戰邀請與私訊！（旅人訪客仍可複製上方 6 碼房號傳給朋友）</p>
            <button type="button" class="tidm-btn-auth" id="tidm-auth-btn">🏝️ 前往登入空島通行證</button>
          </div>
          <div id="tidm-authed-box" class="tidm-hidden" style="display:flex;flex-direction:column;gap:8px;">
            <div class="tidm-list-head">
              <span>點擊「🎈 邀請登島」，對方畫面將立即飄出秒登島通知</span>
              <button type="button" class="tidm-btn-refresh" id="tidm-refresh-btn">🔄 重新整理</button>
            </div>
            <div class="tidm-list" id="tidm-friends-list"></div>
          </div>
          <button type="button" class="tidm-done-btn" id="tidm-inv-done">完成</button>
        </div>
      `;
      inv.addEventListener("click", (e) => {
        if (e.target === inv) closeInviteModal();
      });
      document.body.appendChild(inv);
      document.getElementById("tidm-inv-close").onclick = closeInviteModal;
      document.getElementById("tidm-inv-done").onclick = closeInviteModal;
      document.getElementById("tidm-copy-code").onclick = () => {
        const code = state.roomCode || "";
        if (!code || code === "------") return;
        if (typeof state.onCopyCode === "function") {
          state.onCopyCode(code);
        } else {
          try { navigator.clipboard?.writeText(code); } catch (e) {}
          notifyToast(`📋 已複製房號：${code}`);
        }
      };
      document.getElementById("tidm-auth-btn").onclick = () => {
        closeInviteModal();
        if (typeof state.onOpenAuth === "function") state.onOpenAuth();
        else postToHub({ type: "TOWER_OPEN_AUTH" });
      };
      document.getElementById("tidm-refresh-btn").onclick = refreshFriends;
    }

    if (!document.getElementById("tidm-dm-modal")) {
      const dm = document.createElement("div");
      dm.id = "tidm-dm-modal";
      dm.className = "tidm-backdrop tidm-dm-layer";
      dm.innerHTML = `
        <div class="tidm-card" role="dialog" aria-modal="true" aria-label="島友傳訊">
          <div class="tidm-head">
            <div style="min-width:0;">
              <h3 class="tidm-title" id="tidm-dm-title">${global.TowerIcons ? global.TowerIcons.icon("dm", 16) : ""} 島友傳訊</h3>
              <div class="tidm-sub">保留最近 40 則 · 與空島大廳即時同步</div>
            </div>
            <button type="button" class="tidm-close" id="tidm-dm-close">${global.TowerIcons ? global.TowerIcons.icon("close", 14) : "✕"}</button>
          </div>
          <div class="tidm-dm-msgs" id="tidm-dm-messages"></div>
          <div class="tidm-quick-row" id="tidm-dm-quick"></div>
          <div class="tidm-input-row">
            <button type="button" class="tidm-drop-room hidden" id="tidm-dm-drop-room" title="在私訊中附帶目前登島房號卡">${global.TowerIcons ? global.TowerIcons.icon("airship", 14) : ""} 丟房號</button>
            <input type="text" class="tidm-input" id="tidm-dm-input" maxlength="80" placeholder="輸入傳訊內容..." />
            <button type="button" class="tidm-send-btn" id="tidm-dm-send">送出</button>
          </div>
        </div>
      `;
      dm.addEventListener("click", (e) => {
        if (e.target === dm) closeDmModal();
      });
      document.body.appendChild(dm);
      document.getElementById("tidm-dm-close").onclick = closeDmModal;
      document.getElementById("tidm-dm-send").onclick = () => sendDmMessage();
      document.getElementById("tidm-dm-drop-room").onclick = sendDmRoomCard;
      document.getElementById("tidm-dm-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendDmMessage();
      });
    }
  }

  function renderQuickPhrases() {
    const box = document.getElementById("tidm-dm-quick");
    if (!box) return;
    const gameLabel = state.shortName || state.gameName || "這局";
    const phrases = [
      `🎈 要不要登島開一局${gameLabel}？`,
      "☁️ 缺人中，等你的氣球降落喔！",
      "👌 馬上起飛過去！",
      "😅 稍等我一下喔"
    ];
    box.innerHTML = "";
    phrases.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tidm-quick-chip";
      btn.textContent = p;
      btn.onmousedown = (e) => e.preventDefault();
      btn.onclick = () => sendDmMessage(p);
      box.appendChild(btn);
    });
  }

  function renderFriendsList() {
    const box = document.getElementById("tidm-friends-list");
    if (!box || !state.isAuthenticated) return;

    if (state.loadingFriends && (!state.friends || state.friends.length === 0)) {
      box.innerHTML = `<div class="tidm-empty">即時觀測島友動態中...</div>`;
      return;
    }

    const rawList = Array.isArray(state.friends) ? state.friends : [];
    if (rawList.length === 0) {
      box.innerHTML = `<div class="tidm-empty">目前尚無空島好友！可回「🎈 空島廣場 → 👥 好友」新增。</div>`;
      return;
    }

    const now = Date.now();
    const normalized = rawList
      .map((raw) => {
        if (typeof raw === "string") return { accountId: normId(raw), nickname: normId(raw), presence: null };
        const fid = normId(raw.accountId || raw.id || "");
        return { accountId: fid, nickname: raw.nickname || raw.name || fid, presence: raw.presence || null };
      })
      .filter((f) => f.accountId);

    const sorted = normalized.sort((a, b) => {
      const aOn = a.presence && a.presence.status !== "offline" && (now - Number(a.presence.updatedAt || 0) < 90000);
      const bOn = b.presence && b.presence.status !== "offline" && (now - Number(b.presence.updatedAt || 0) < 90000);
      return (bOn ? 1 : 0) - (aOn ? 1 : 0);
    });

    if (state.cooldownTimer) {
      clearTimeout(state.cooldownTimer);
      state.cooldownTimer = null;
    }
    let needTick = false;
    box.innerHTML = "";

    sorted.forEach((f) => {
      const fid = f.accountId;
      const nick = f.nickname || fid;
      const pres = f.presence || {};
      const online = Boolean(pres && pres.status !== "offline" && pres.updatedAt && (now - Number(pres.updatedAt) < 90000));
      const inSameRoom = online && state.roomCode && pres.status === "waiting" && String(pres.roomCode || "") === String(state.roomCode);
      const zoneLabel = FLOOR_LABELS[pres.floor] || pres.gameName || "空島廣場";
      const statusTxt = !online
        ? "⚫ 離線（仍可捎出邀請）"
        : inSameRoom
          ? `🟢 已在本島房間 (${state.roomCode})`
          : pres.status === "playing"
            ? `🎮 ${zoneLabel} 對戰進行中`
            : pres.status === "waiting" && pres.roomCode
              ? `🟢 ${zoneLabel} 等待室 (房號 ${pres.roomCode})`
              : `🟢 漫遊於 ${pres.gameName === "遊戲世界大樓" ? "空島廣場" : zoneLabel}`;

      const row = document.createElement("div");
      row.className = "tidm-row";

      const info = document.createElement("div");
      info.className = "tidm-row-info";
      info.innerHTML = `
        <div class="tidm-row-name">${esc(nick)} <small>(${esc(fid)})</small></div>
        <div class="tidm-row-status" style="color:${online ? "#6ee7b7" : "#94a3b8"};">${esc(statusTxt)}</div>
      `;

      const actions = document.createElement("div");
      actions.className = "tidm-row-actions";

      const hasUnread = state.unreadDmIds.has(fid);
      const dmBtn = document.createElement("button");
      dmBtn.type = "button";
      dmBtn.className = "tidm-btn-dm" + (hasUnread ? " unread" : "");
      dmBtn.textContent = hasUnread ? "💬 傳訊 ●" : "💬 傳訊";
      dmBtn.onclick = () => openDmModal(fid, nick);

      const inviteKey = `${state.roomCode}_${fid}`;
      const lastSentAt = Number(state.invitedLastAt.get(inviteKey) || 0);
      const remainMs = lastSentAt > 0 ? (8000 - (now - lastSentAt)) : 0;
      const inCooldown = remainMs > 0;
      const hasInvitedBefore = lastSentAt > 0;
      if (inCooldown) needTick = true;

      const invBtn = document.createElement("button");
      invBtn.type = "button";
      if (inSameRoom) {
        invBtn.disabled = true;
        invBtn.className = "tidm-btn-inv same";
        invBtn.textContent = "🏝️ 同島中";
      } else if (inCooldown) {
        invBtn.disabled = true;
        invBtn.className = "tidm-btn-inv sent";
        invBtn.textContent = `✅ 已送出 (${Math.ceil(remainMs / 1000)}s)`;
      } else {
        invBtn.className = hasInvitedBefore ? "tidm-btn-inv again" : "tidm-btn-inv";
        invBtn.textContent = hasInvitedBefore ? "🔁 再次召喚" : "🎈 邀請登島";
        invBtn.onclick = () => sendInvite(fid, nick);
      }

      actions.appendChild(dmBtn);
      actions.appendChild(invBtn);
      row.appendChild(info);
      row.appendChild(actions);
      box.appendChild(row);
    });
    if (window.TowerIcons && window.TowerIcons.emojifyElement) {
      window.TowerIcons.emojifyElement(box, 13);
    }

    if (needTick) {
      state.cooldownTimer = setTimeout(() => {
        state.cooldownTimer = null;
        if (document.getElementById("tidm-invite-modal")?.classList.contains("open")) {
          renderFriendsList();
        }
      }, 1000);
    }
  }

  function sendInvite(fid, nick) {
    if (!state.roomCode || state.roomCode === "------") {
      notifyToast("⚠️ 目前沒有可邀請的房號");
      return;
    }
    const inviteKey = `${state.roomCode}_${fid}`;
    const last = Number(state.invitedLastAt.get(inviteKey) || 0);
    const hasInvitedBefore = last > 0;
    if (last > 0 && Date.now() - last < 8000) return;

    state.invitedLastAt.set(inviteKey, Date.now());
    renderFriendsList();

    const sent = postToHub({
      type: "TOWER_SEND_ROOM_INVITE",
      targetId: fid,
      floor: state.floor,
      gameName: state.gameName,
      roomCode: state.roomCode,
      entryFee: Number(state.entryFee) || 0
    });
    if (sent) {
      notifyToast(
        hasInvitedBefore
          ? `🔁 已再次召喚「${nick}」降落房號 ${state.roomCode}！`
          : `🎈 已召喚「${nick}」降落房號 ${state.roomCode}！`
      );
    } else {
      notifyToast("⚠️ 請從「🎈 遊戲世界大樓」開啟以發送即時邀請");
    }
  }

  function refreshFriends() {
    if (!state.isAuthenticated) return;
    state.loadingFriends = true;
    renderFriendsList();
    if (!postToHub({ type: "TOWER_REQUEST_FRIENDS_STATUS" })) {
      state.loadingFriends = false;
      const box = document.getElementById("tidm-friends-list");
      if (box) box.innerHTML = `<div class="tidm-empty">請從「🎈 遊戲世界大樓」開啟以讀取即時島友列表，或直接複製上方房號傳給朋友！</div>`;
    }
  }

  function openInviteModal(opts = {}) {
    ensureModals();
    if (opts.floor) state.floor = String(opts.floor);
    if (opts.gameName) state.gameName = String(opts.gameName);
    if (opts.shortName) state.shortName = String(opts.shortName);
    if (opts.roomCode !== undefined) state.roomCode = String(opts.roomCode || "");
    if (opts.entryFee !== undefined) state.entryFee = Number(opts.entryFee) || 0;
    if (opts.isAuthenticated !== undefined) state.isAuthenticated = Boolean(opts.isAuthenticated);
    if (opts.playerId !== undefined) state.playerId = normId(opts.playerId);
    if (Array.isArray(opts.friends)) state.friends = opts.friends;
    if (Array.isArray(opts.unreadDmIds)) state.unreadDmIds = new Set(opts.unreadDmIds.map(normId).filter(Boolean));
    if (opts.onToast) state.onToast = opts.onToast;
    if (opts.onCopyCode) state.onCopyCode = opts.onCopyCode;
    if (opts.onOpenAuth) state.onOpenAuth = opts.onOpenAuth;
    if (opts.onJoinRoom) state.onJoinRoom = opts.onJoinRoom;

    const codeEl = document.getElementById("tidm-room-code");
    if (codeEl) codeEl.textContent = state.roomCode || "------";

    document.getElementById("tidm-guest-box")?.classList.toggle("tidm-hidden", state.isAuthenticated);
    document.getElementById("tidm-authed-box")?.classList.toggle("tidm-hidden", !state.isAuthenticated);
    document.getElementById("tidm-invite-modal")?.classList.add("open");

    if (state.isAuthenticated) {
      refreshFriends();
      if (state.liveTickTimer) clearInterval(state.liveTickTimer);
      state.liveTickTimer = setInterval(() => {
        if (!document.getElementById("tidm-invite-modal")?.classList.contains("open")) {
          clearInterval(state.liveTickTimer);
          state.liveTickTimer = null;
          return;
        }
        postToHub({ type: "TOWER_REQUEST_FRIENDS_STATUS" });
      }, 15000);
    }
  }

  function closeInviteModal() {
    if (state.liveTickTimer) {
      clearInterval(state.liveTickTimer);
      state.liveTickTimer = null;
    }
    if (state.cooldownTimer) {
      clearTimeout(state.cooldownTimer);
      state.cooldownTimer = null;
    }
    document.getElementById("tidm-invite-modal")?.classList.remove("open");
  }

  function renderDmMessages(messages) {
    const box = document.getElementById("tidm-dm-messages");
    if (!box) return;
    const list = Array.isArray(messages) ? messages : [];
    if (list.length === 0) {
      box.innerHTML = `<div style="margin:auto;text-align:center;color:#94a3b8;font-size:12px;">還沒有私訊紀錄，點下方快捷語問問好友要不要開一局吧！</div>`;
      return;
    }
    box.innerHTML = "";
    list.forEach((m) => {
      const isMe = normId(m.fromId) === state.playerId;
      const d = new Date(Number(m.ts || Date.now()));
      const hhmm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;

      const row = document.createElement("div");
      row.className = `tidm-msg-row ${isMe ? "me" : "other"}`;

      const meta = document.createElement("div");
      meta.className = "tidm-msg-meta";
      meta.textContent = `${isMe ? "我" : (m.fromNick || m.fromId)} · ${hhmm}`;

      const bubble = document.createElement("div");
      bubble.className = "tidm-msg-bubble";
      const txtDiv = document.createElement("div");
      txtDiv.textContent = m.text || "";
      bubble.appendChild(txtDiv);

      if (m.roomCode && /^\d{6}$/.test(String(m.roomCode))) {
        const card = document.createElement("div");
        card.className = "tidm-room-card";
        const floorLabel = FLOOR_LABELS[m.floor] || m.gameName || "空島對戰房";
        const info = document.createElement("div");
        info.style.cssText = "font-size:11px;line-height:1.3;";
        info.innerHTML = `
          <div style="font-weight:800;color:#38bdf8;">${esc(floorLabel)}</div>
          <div style="color:#cbd5e1;">房號 <strong>${esc(m.roomCode)}</strong>${m.entryFee ? ` · 底注 ${Number(m.entryFee)} 幣` : ""}</div>
        `;
        const joinBtn = document.createElement("button");
        joinBtn.type = "button";
        joinBtn.className = "tidm-room-card-btn";
        joinBtn.textContent = "🚀 秒進房";
        joinBtn.onclick = () => {
          closeDmModal();
          closeInviteModal();
          if (String(m.floor || state.floor) === state.floor && typeof state.onJoinRoom === "function") {
            state.onJoinRoom(String(m.roomCode));
          } else {
            postToHub({ type: "TOWER_SWITCH_FLOOR", targetFloor: String(m.floor || "2F"), joinRoomCode: String(m.roomCode) });
          }
        };
        card.appendChild(info);
        card.appendChild(joinBtn);
        bubble.appendChild(card);
      }

      row.appendChild(meta);
      row.appendChild(bubble);
      box.appendChild(row);
    });
    box.scrollTop = box.scrollHeight;
  }

  function openDmModal(friendId, friendNick = "") {
    ensureModals();
    if (!state.isAuthenticated || !state.playerId) {
      notifyToast("🔒 請先登入空島通行證才能私訊島友");
      return;
    }
    const cleanFid = normId(friendId);
    if (!cleanFid || cleanFid === state.playerId) return;

    state.activeDmFriendId = cleanFid;
    state.activeDmFriendNick = (friendNick || "").trim() || cleanFid;
    state.unreadDmIds.delete(cleanFid);
    renderFriendsList();

    const titleEl = document.getElementById("tidm-dm-title");
    if (titleEl) titleEl.textContent = `💬 與 ${state.activeDmFriendNick} (${cleanFid}) 私訊`;

    const hasValidRoom = /^\d{6}$/.test(String(state.roomCode || ""));
    document.getElementById("tidm-dm-drop-room")?.classList.toggle("hidden", !hasValidRoom);
    renderQuickPhrases();

    const box = document.getElementById("tidm-dm-messages");
    if (box) box.innerHTML = `<div style="margin:auto;color:#94a3b8;font-size:12px;">讀取對話紀錄中...</div>`;
    document.getElementById("tidm-dm-modal")?.classList.add("open");

    if (!postToHub({ type: "TOWER_OPEN_DM_WATCH", targetId: cleanFid })) {
      if (box) box.innerHTML = `<div style="margin:auto;color:#94a3b8;font-size:12px;">請從「🎈 遊戲世界大樓」開啟以同步雲端私訊紀錄</div>`;
    }
  }

  function closeDmModal() {
    state.activeDmFriendId = "";
    state.activeDmFriendNick = "";
    postToHub({ type: "TOWER_CLOSE_DM_WATCH" });
    document.getElementById("tidm-dm-modal")?.classList.remove("open");
  }

  function sendDmMessage(quickText = "", extraRoom = null) {
    if (!state.isAuthenticated || !state.playerId || !state.activeDmFriendId) return;
    const inp = document.getElementById("tidm-dm-input");
    const text = String(quickText || (inp ? inp.value : "") || "").trim().slice(0, 80);
    if (!text) return;
    if (!quickText && inp) inp.value = "";

    postToHub({
      type: "TOWER_SEND_FRIEND_DM",
      targetId: state.activeDmFriendId,
      text,
      ...(extraRoom || {})
    });
  }

  function sendDmRoomCard() {
    if (!/^\d{6}$/.test(String(state.roomCode || ""))) return;
    const label = state.shortName || state.gameName || "";
    sendDmMessage(`我開好${label}房了，快來一起玩！`, {
      roomCode: String(state.roomCode),
      floor: state.floor,
      gameName: state.gameName,
      entryFee: Number(state.entryFee) || 0
    });
  }

  global.addEventListener("message", (ev) => {
    const d = ev && ev.data;
    if (!d || typeof d !== "object") return;
    if (d.type === "TOWER_SESSION_SNAPSHOT" || d.type === "TOWER_SESSION_SYNC") {
      state.isAuthenticated = Boolean(d.isAuthenticated);
      if (d.playerId) state.playerId = normId(d.playerId);
      if (Array.isArray(d.incomingDmSenderIds)) {
        state.unreadDmIds = new Set(d.incomingDmSenderIds.map(normId).filter(Boolean));
      }
      if (d.playerData && Array.isArray(d.playerData.friends) && state.friends.length === 0) {
        state.friends = d.playerData.friends;
      }
    } else if (d.type === "TOWER_FRIENDS_STATUS" && Array.isArray(d.friends)) {
      state.loadingFriends = false;
      state.friends = d.friends;
      if (Array.isArray(d.unreadDmIds)) {
        state.unreadDmIds = new Set(d.unreadDmIds.map(normId).filter(Boolean));
      }
      if (document.getElementById("tidm-invite-modal")?.classList.contains("open")) {
        renderFriendsList();
      }
    } else if (d.type === "TOWER_DM_HISTORY" || d.type === "TOWER_DM_SENT") {
      if (normId(d.friendId) === state.activeDmFriendId && document.getElementById("tidm-dm-modal")?.classList.contains("open")) {
        renderDmMessages(d.messages || []);
      }
    }
  });

  global.TowerInviteDm = {
    open: openInviteModal,
    close: closeInviteModal,
    openDm: openDmModal,
    closeDm: closeDmModal,
    refresh: refreshFriends
  };
})(window);
