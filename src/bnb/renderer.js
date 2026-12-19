import { BNB_COLS, BNB_ROWS, MAP_CONFIGS, getCharSpec } from "./maps.js";

export function renderBnbScene(ctx, canvas, state, viewerId, tSec) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, Math.floor((rect.width || canvas.width || 900) * dpr));
  const h = Math.max(1, Math.floor((rect.height || canvas.height || 506) * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const W = canvas.width;
  const H = canvas.height;
  const th = state.cfg;

  // Outer arena border
  ctx.fillStyle = th.border;
  ctx.fillRect(0, 0, W, H);

  const tile = Math.min((W * 0.70) / BNB_COLS, (H * 0.85) / BNB_ROWS);
  const ox = (W - BNB_COLS * tile) * 0.5;
  const oy = (H - BNB_ROWS * tile) * 0.54;
  const depth = tile * 0.25;

  // Arena outer wooden/stone frame
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(ox - 6, oy - 6, BNB_COLS * tile + 12, BNB_ROWS * tile + 14);

  // 1. Checkered floor tiles
  for (let y = 0; y < BNB_ROWS; y++) {
    for (let x = 0; x < BNB_COLS; x++) {
      const px = ox + x * tile;
      const py = oy + y * tile;
      ctx.fillStyle = (x + y) % 2 === 0 ? th.floorA : th.floorB;
      ctx.fillRect(px, py, tile + 0.5, tile + 0.5);
    }
  }

  // 1b. Teleporter pads (Jungle)
  for (const tp of state.teleporters || []) {
    for (const [tx, ty] of [[tp.ax, tp.ay], [tp.bx, tp.by]]) {
      const cx = ox + (tx + 0.5) * tile;
      const cy = oy + (ty + 0.5) * tile;
      const pulse = 0.34 + Math.sin(tSec * 5) * 0.04;
      ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
      ctx.beginPath();
      ctx.arc(cx, cy, tile * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // 2. Power-up items on ground
  for (const it of state.items) {
    const cx = ox + (it.x + 0.5) * tile;
    const cy = oy + (it.y + 0.5) * tile + Math.sin(tSec * 5 + it.x) * (tile * 0.055);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(cx, oy + (it.y + 0.78) * tile, tile * 0.27, tile * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = it.type === "maxPower" ? "#fae8ff" : "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, tile * 0.30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = it.type === "maxPower" ? "#a855f7" : "#0284c7";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = `${Math.floor(tile * 0.36)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const icon =
      it.type === "bomb" ? "💧" :
      it.type === "power" ? "⚡" :
      it.type === "maxPower" ? "🟣" :
      it.type === "speed" ? "👟" :
      it.type === "kick" ? "🥾" : "🪡";
    ctx.fillText(icon, cx, cy + 1);
  }

  // 3. Animated cross water splashes
  for (const sp of state.splashes) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, sp.timer * 2.5);
    for (const c of sp.cells) {
      const px = ox + c.x * tile;
      const py = oy + c.y * tile;
      const g = ctx.createRadialGradient(px + tile * 0.5, py + tile * 0.5, 2, px + tile * 0.5, py + tile * 0.5, tile * 0.62);
      g.addColorStop(0, "#f0f9ff");
      g.addColorStop(0.45, "#38bdf8");
      g.addColorStop(1, "rgba(2,132,199,0.28)");
      ctx.fillStyle = g;
      ctx.fillRect(px + 2, py + 2, tile - 4, tile - 4);
    }
    ctx.restore();
  }

  const viewer = state.players.find((p) => p.id === viewerId) || state.players[0];

  // 4. Depth-sorted rows (bombs, blocks, characters, bushes)
  for (let y = 0; y < BNB_ROWS; y++) {
    // Bombs in row y
    for (const b of state.bombs) {
      if (Math.round(b.y) !== y) continue;
      const cx = ox + (b.x + 0.5) * tile;
      const cy = oy + (b.y + 0.52) * tile;
      const r = tile * 0.36 * (1 + Math.sin(tSec * 11) * 0.08);
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + tile * 0.25, r * 0.9, r * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      grad.addColorStop(0, "#e0f2fe");
      grad.addColorStop(0.42, "#38bdf8");
      grad.addColorStop(1, "#0369a1");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#0c4a6e";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.28, cy - r * 0.28, r * 0.22, r * 0.12, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Blocks in row y
    for (let x = 0; x < BNB_COLS; x++) {
      const cell = state.grid[y][x];
      if (cell === 0) continue;
      const px = ox + x * tile;
      const py = oy + y * tile;
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(px + 4, py + 6, tile - 2, tile - 2);

      if (cell === 1) {
        ctx.fillStyle = th.wallFront;
        ctx.fillRect(px + 1, py - depth + tile * 0.65, tile - 2, tile * 0.35 + depth);
        ctx.fillStyle = th.wallTop;
        ctx.fillRect(px + 1, py - depth, tile - 2, tile * 0.72);
        ctx.fillStyle = th.wallTrim;
        ctx.fillRect(px + 4, py - depth + 3, tile - 8, 4);
        // Window accent on village houses
        if (state.mapId === "village" && x > 0 && x < BNB_COLS - 1 && y > 0 && y < BNB_ROWS - 1) {
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(px + tile * 0.35, py + tile * 0.56, tile * 0.30, tile * 0.24);
        }
      } else if (cell === 2) {
        ctx.fillStyle = th.crateFront;
        ctx.fillRect(px + 2, py - depth * 0.7 + tile * 0.68, tile - 4, tile * 0.32 + depth * 0.7);
        ctx.fillStyle = th.crateTop;
        ctx.fillRect(px + 2, py - depth * 0.7, tile - 4, tile * 0.72);
        ctx.strokeStyle = th.crateLine;
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 4, py - depth * 0.7 + 2, tile - 8, tile * 0.72 - 4);
        ctx.beginPath();
        ctx.moveTo(px + 4, py - depth * 0.7 + 2);
        ctx.lineTo(px + tile - 4, py - depth * 0.7 + tile * 0.72 - 2);
        ctx.stroke();
      } else if (cell === 3) {
        ctx.fillStyle = th.bush;
        ctx.beginPath();
        ctx.arc(px + tile * 0.5, py + tile * 0.42, tile * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = th.bushLight;
        ctx.beginPath();
        ctx.arc(px + tile * 0.44, py + tile * 0.32, tile * 0.30, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Players in row y
    for (const p of state.players) {
      if (!p.alive || Math.floor(p.y) !== y) continue;
      const cx = ox + p.x * tile;
      const cy = oy + p.y * tile;
      const inBush = state.grid[y] && state.grid[y][Math.floor(p.x)] === 3;
      const visibleToViewer =
        !inBush ||
        !viewer ||
        p.id === viewer.id ||
        (state.mode === "team" && p.team === viewer.team) ||
        Math.hypot(p.x - viewer.x, p.y - viewer.y) < 1.8;
      if (!visibleToViewer) continue;

      ctx.save();
      if (inBush) ctx.globalAlpha = 0.52;
      else if (p.invulnTimer > 0 && Math.floor(tSec * 16) % 2 === 0) ctx.globalAlpha = 0.45;

      const bob = Math.sin(p.walkPhase) * (tile * 0.04);
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + tile * 0.26, tile * 0.28, tile * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(cx, cy + bob + tile * 0.04, tile * 0.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.skin || "#fde68a";
      ctx.beginPath();
      ctx.arc(cx, cy + bob - tile * 0.20, tile * 0.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.hat || p.color;
      ctx.beginPath();
      ctx.arc(cx, cy + bob - tile * 0.25, tile * 0.25, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx - tile * 0.08, cy + bob - tile * 0.18, tile * 0.035, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + tile * 0.08, cy + bob - tile * 0.18, tile * 0.035, 0, Math.PI * 2);
      ctx.fill();

      // Player name tag
      ctx.font = `bold ${Math.max(10, Math.floor(tile * 0.24))}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = p.id === viewerId ? "#fef08a" : "#ffffff";
      ctx.fillText(p.name, cx, cy - tile * 0.56);

      if (p.trappedTimer > 0) {
        const br = tile * (0.48 + Math.sin(tSec * 10) * 0.03);
        ctx.fillStyle = "rgba(56, 189, 248, 0.44)";
        ctx.beginPath();
        ctx.arc(cx, cy - tile * 0.1, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 5. Pop particles
  for (const pt of state.particles) {
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.life * 2);
    ctx.beginPath();
    ctx.arc(ox + pt.x * tile, oy + pt.y * tile, tile * 0.09, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function renderCharPortraitSvg(charId) {
  const sp = getCharSpec(charId);
  return `
    <svg width="68" height="68" viewBox="0 0 80 80" style="transform: rotate(-8deg)">
      <ellipse cx="40" cy="70" rx="22" ry="7" fill="rgba(0,0,0,0.35)"/>
      <circle cx="40" cy="48" r="18" fill="${sp.body}"/>
      <circle cx="40" cy="27" r="17" fill="${sp.skin}"/>
      <path d="M23 26 A17 17 0 0 1 57 26 Z" fill="${sp.hat}"/>
      <circle cx="34" cy="28" r="2.5" fill="#0f172a"/>
      <circle cx="46" cy="28" r="2.5" fill="#0f172a"/>
    </svg>
  `;
}

export function renderMapPreviewCanvas(canvas, mapId) {
  if (!canvas) return;
  const th = MAP_CONFIGS[mapId] || MAP_CONFIGS.village;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.fillStyle = th.border;
  ctx.fillRect(0, 0, W, H);
  const cols = 9, rows = 7;
  const tw = W / cols, thh = H / rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? th.floorA : th.floorB;
      ctx.fillRect(x * tw, y * thh, tw + 0.5, thh + 0.5);
      if (x === 0 || x === cols - 1 || y === 0 || y === rows - 1 || (x % 2 === 0 && y % 2 === 0)) {
        ctx.fillStyle = th.wallTop;
        ctx.fillRect(x * tw + 2, y * thh + 2, tw - 4, thh - 4);
      } else if ((x + y) % 3 === 0 && !(x <= 2 && y <= 2)) {
        ctx.fillStyle = th.crateTop;
        ctx.fillRect(x * tw + 3, y * thh + 3, tw - 6, thh - 6);
      }
    }
  }
}
