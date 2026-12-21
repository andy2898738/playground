import { BNB_COLS, BNB_ROWS, buildBnbMap, getCharSpec } from "./maps.js";

export function createBnbMatch({
  mapId = "village",
  mode = "ffa",
  seed = Date.now(),
  slots = []
}) {
  const mapData = buildBnbMap(mapId, seed);
  const spawns = [
    { x: 1.5, y: 1.5, team: "A" },
    { x: BNB_COLS - 1.5, y: 1.5, team: "B" },
    { x: 1.5, y: BNB_ROWS - 1.5, team: "A" },
    { x: BNB_COLS - 1.5, y: BNB_ROWS - 1.5, team: "B" }
  ];

  const players = [];
  for (let i = 0; i < 4; i++) {
    const sl = slots[i];
    if (!sl || sl.empty) continue;
    const sp = spawns[i];
    const spec = getCharSpec(sl.charId || "bazzi");
    players.push({
      id: sl.id || `p_${i}`,
      slotIdx: i,
      name: sl.name || spec.name,
      charId: spec.id,
      color: spec.body,
      hat: spec.hat,
      skin: spec.skin,
      isHuman: Boolean(sl.isHuman),
      isAI: Boolean(sl.isAI),
      team: mode === "team" ? (sl.team || sp.team) : `solo_${i}`,
      x: sp.x,
      y: sp.y,
      vx: 0,
      vy: 0,
      maxBombs: 1,
      power: 1,
      speed: 3.85,
      needles: 1,
      hasKick: false,
      trappedTimer: 0,
      invulnTimer: 0,
      tpCooldown: 0,
      alive: true,
      walkPhase: 0,
      facing: "down",
      isMoving: false,
      passBombIds: [],
      aiDecisionT: 0,
      aiVx: 0,
      aiVy: 0
    });
  }

  return {
    mapId,
    mode,
    seed,
    cfg: mapData.cfg,
    grid: mapData.grid,
    teleporters: mapData.teleporters,
    players,
    bombs: [],
    items: [],
    splashes: [],
    particles: [],
    nextBombId: 1,
    matchTime: 180,
    finished: false,
    winnerTeam: null,
    isDraw: false
  };
}

export function spawnPopParticles(state, x, y, color) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const spd = 2.0 + Math.random() * 2.5;
    state.particles.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      color,
      life: 0.45
    });
  }
}

export function placeBombForPlayer(state, p) {
  if (!p || !p.alive || p.trappedTimer > 0 || state.finished) return false;
  const gx = Math.floor(p.x);
  const gy = Math.floor(p.y);
  const activeCount = state.bombs.filter((b) => b.ownerId === p.id).length;
  if (activeCount >= p.maxBombs) return false;
  if (state.bombs.some((b) => Math.round(b.x) === gx && Math.round(b.y) === gy)) return false;
  const bomb = {
    id: state.nextBombId++,
    x: gx,
    y: gy,
    ownerId: p.id,
    power: p.power,
    timer: 2.35,
    vx: 0,
    vy: 0
  };
  state.bombs.push(bomb);
  if (!Array.isArray(p.passBombIds)) p.passBombIds = [];
  p.passBombIds.push(bomb.id);
  return true;
}

export function useNeedleForPlayer(state, p) {
  if (!p || !p.alive || p.trappedTimer <= 0 || p.needles <= 0 || state.finished) return false;
  p.needles -= 1;
  p.trappedTimer = 0;
  p.invulnTimer = 1.0;
  spawnPopParticles(state, p.x, p.y, "#fef08a");
  return true;
}

function detonateBomb(state, b, onEvent) {
  const bx = Math.round(b.x);
  const by = Math.round(b.y);
  const cells = [{ x: bx, y: by, kind: "center" }];
  const dirs = [[1, 0, "h"], [-1, 0, "h"], [0, 1, "v"], [0, -1, "v"]];

  state.items = state.items.filter((it) => !(it.x === bx && it.y === by && it.spawnProtect <= 0));

  for (const [dx, dy, dirKind] of dirs) {
    for (let step = 1; step <= b.power; step++) {
      const nx = bx + dx * step;
      const ny = by + dy * step;
      if (nx < 0 || nx >= BNB_COLS || ny < 0 || ny >= BNB_ROWS) break;
      if (state.grid[ny][nx] === 1) break;
      if (state.grid[ny][nx] === 2) {
        state.grid[ny][nx] = 0;
        spawnPopParticles(state, nx + 0.5, ny + 0.5, state.cfg.crateTop);
        if (Math.random() < 0.52) {
          const r = Math.random();
          const type =
            r < 0.30 ? "bomb" :
            r < 0.58 ? "power" :
            r < 0.78 ? "speed" :
            r < 0.88 ? "kick" :
            r < 0.94 ? "maxPower" : "needle";
          state.items.push({ x: nx, y: ny, type, spawnProtect: 0.55 });
        }
        cells.push({ x: nx, y: ny, kind: dirKind });
        break;
      }
      if (state.grid[ny][nx] === 3) {
        state.grid[ny][nx] = 0;
      }
      state.items = state.items.filter((it) => !(it.x === nx && it.y === ny && it.spawnProtect <= 0));
      const chain = state.bombs.find((ob) => Math.round(ob.x) === nx && Math.round(ob.y) === ny);
      if (chain) chain.timer = Math.min(chain.timer, 0.03);
      cells.push({ x: nx, y: ny, kind: dirKind });
    }
  }
  state.splashes.push({ cells, timer: 0.46 });
  if (onEvent) onEvent("explode", b);
}

function isTileBlockedForWalk(state, gx, gy, p, dirX, dirY) {
  if (gx < 0 || gx >= BNB_COLS || gy < 0 || gy >= BNB_ROWS) return true;
  if (state.grid[gy][gx] === 1 || state.grid[gy][gx] === 2) return true;
  const bomb = state.bombs.find((b) => Math.round(b.x) === gx && Math.round(b.y) === gy && b.vx === 0 && b.vy === 0);
  if (bomb) {
    if (Array.isArray(p.passBombIds) && p.passBombIds.includes(bomb.id)) return false;
    if (p.hasKick && p.trappedTimer <= 0 && (dirX !== 0 || dirY !== 0)) {
      const tx = gx + dirX;
      const ty = gy + dirY;
      if (
        tx >= 0 && tx < BNB_COLS && ty >= 0 && ty < BNB_ROWS &&
        state.grid[ty][tx] !== 1 && state.grid[ty][tx] !== 2 &&
        !state.bombs.some((ob) => Math.round(ob.x) === tx && Math.round(ob.y) === ty) &&
        !state.players.some((op) => op.alive && Math.floor(op.x) === tx && Math.floor(op.y) === ty)
      ) {
        bomb.vx = dirX * 9.5;
        bomb.vy = dirY * 9.5;
        return false;
      }
    }
    return true;
  }
  return false;
}

function canOccupy(state, x, y, p, rad = 0.35, dirX = 0, dirY = 0) {
  const minX = Math.floor(x - rad);
  const maxX = Math.floor(x + rad);
  const minY = Math.floor(y - rad);
  const maxY = Math.floor(y + rad);
  for (let gy = minY; gy <= maxY; gy++) {
    for (let gx = minX; gx <= maxX; gx++) {
      if (isTileBlockedForWalk(state, gx, gy, p, dirX, dirY)) return false;
    }
  }
  return true;
}

function movePlayer(state, p, vx, vy, dt) {
  const spd = p.trappedTimer > 0 ? 1.05 : p.speed;
  if (vx === 0 && vy === 0) {
    p.isMoving = false;
    return;
  }

  p.isMoving = true;
  if (Math.abs(vx) >= Math.abs(vy)) {
    p.facing = vx > 0 ? "right" : "left";
  } else {
    p.facing = vy > 0 ? "down" : "up";
  }

  const mag = Math.hypot(vx, vy);
  const nvx = mag > 1 ? vx / mag : vx;
  const nvy = mag > 1 ? vy / mag : vy;
  p.walkPhase += dt * 12 * Math.min(1, mag);

  const rad = 0.29;

  if (Array.isArray(p.passBombIds) && p.passBombIds.length > 0) {
    p.passBombIds = p.passBombIds.filter((bid) => {
      const b = state.bombs.find((ob) => ob.id === bid);
      if (!b) return false;
      const bx = Math.round(b.x);
      const by = Math.round(b.y);
      return (
        Math.floor(p.x + rad) >= bx &&
        Math.floor(p.x - rad) <= bx &&
        Math.floor(p.y + rad) >= by &&
        Math.floor(p.y - rad) <= by
      );
    });
  }
  let movedX = false;
  let movedY = false;

  // Try X movement
  if (Math.abs(nvx) > 0.05) {
    const stepX = Math.sign(nvx);
    const nx = p.x + nvx * spd * dt;
    if (canOccupy(state, nx, p.y, p, rad, stepX, 0)) {
      p.x = nx;
      movedX = true;
    }
  }

  // Try Y movement
  if (Math.abs(nvy) > 0.05) {
    const stepY = Math.sign(nvy);
    const ny = p.y + nvy * spd * dt;
    if (canOccupy(state, p.x, ny, p, rad, 0, stepY)) {
      p.y = ny;
      movedY = true;
    }
  }

  // Smooth BnB corner-assist: slide around block corners into adjacent open lanes
  if (!movedX && Math.abs(nvx) > 0.25) {
    const stepX = Math.sign(nvx);
    const edgeX = Math.floor(p.x + stepX * (rad + 0.14));
    const cy = Math.floor(p.y);
    let targetRow = null;
    let bestDist = 0.58;
    for (const r of [cy, cy - 1, cy + 1]) {
      if (!isTileBlockedForWalk(state, edgeX, r, p, 0, 0)) {
        const d = Math.abs((r + 0.5) - p.y);
        if (d < bestDist) {
          bestDist = d;
          targetRow = r;
        }
      }
    }
    if (targetRow !== null) {
      const dy = (targetRow + 0.5) - p.y;
      if (Math.abs(dy) > 0.01) {
        const slideY = p.y + Math.sign(dy) * Math.min(Math.abs(dy), spd * dt);
        if (canOccupy(state, p.x, slideY, p, rad, 0, 0)) p.y = slideY;
      }
    }
  }
  if (!movedY && Math.abs(nvy) > 0.25) {
    const stepY = Math.sign(nvy);
    const edgeY = Math.floor(p.y + stepY * (rad + 0.14));
    const cx = Math.floor(p.x);
    let targetCol = null;
    let bestDist = 0.58;
    for (const c of [cx, cx - 1, cx + 1]) {
      if (!isTileBlockedForWalk(state, c, edgeY, p, 0, 0)) {
        const d = Math.abs((c + 0.5) - p.x);
        if (d < bestDist) {
          bestDist = d;
          targetCol = c;
        }
      }
    }
    if (targetCol !== null) {
      const dx = (targetCol + 0.5) - p.x;
      if (Math.abs(dx) > 0.01) {
        const slideX = p.x + Math.sign(dx) * Math.min(Math.abs(dx), spd * dt);
        if (canOccupy(state, slideX, p.y, p, rad, 0, 0)) p.x = slideX;
      }
    }
  }
}

function getDangerSet(state) {
  const danger = new Set();
  for (const sp of state.splashes) {
    for (const c of sp.cells) danger.add(`${c.x},${c.y}`);
  }
  for (const b of state.bombs) {
    const bx = Math.round(b.x);
    const by = Math.round(b.y);
    danger.add(`${bx},${by}`);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      for (let s = 1; s <= b.power; s++) {
        const nx = bx + dx * s;
        const ny = by + dy * s;
        if (nx < 0 || nx >= BNB_COLS || ny < 0 || ny >= BNB_ROWS || state.grid[ny][nx] === 1 || state.grid[ny][nx] === 2) break;
        danger.add(`${nx},${ny}`);
      }
    }
  }
  return danger;
}

function stepAI(state, p, dt) {
  p.aiDecisionT -= dt;
  if (p.aiDecisionT > 0) {
    movePlayer(state, p, p.aiVx, p.aiVy, dt);
    return;
  }
  p.aiDecisionT = 0.22 + Math.random() * 0.16;
  const gx = Math.floor(p.x);
  const gy = Math.floor(p.y);
  const danger = getDangerSet(state);
  const inDanger = danger.has(`${gx},${gy}`);

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = { vx: 0, vy: 0, score: inDanger ? -999 : 0 };
  for (const [dx, dy] of dirs) {
    const nx = gx + dx;
    const ny = gy + dy;
    if (nx < 0 || nx >= BNB_COLS || ny < 0 || ny >= BNB_ROWS) continue;
    if (state.grid[ny][nx] === 1 || state.grid[ny][nx] === 2) continue;
    if (state.bombs.some((b) => Math.round(b.x) === nx && Math.round(b.y) === ny)) continue;
    let sc = Math.random() * 0.5;
    if (danger.has(`${nx},${ny}`)) sc -= inDanger ? 20 : 100;
    else if (inDanger) sc += 50;
    if (state.items.some((it) => it.x === nx && it.y === ny)) sc += 25;
    for (const op of state.players) {
      if (op.id !== p.id && op.alive && op.trappedTimer > 0) {
        const dNow = Math.abs(op.x - gx) + Math.abs(op.y - gy);
        const dNext = Math.abs(op.x - nx) + Math.abs(op.y - ny);
        if (dNext < dNow) sc += 30;
      }
    }
    if (sc > best.score) best = { vx: dx, vy: dy, score: sc };
  }
  p.aiVx = best.vx;
  p.aiVy = best.vy;

  if (!inDanger && p.trappedTimer <= 0 && Math.random() < 0.35) {
    const nearTarget = dirs.some(([dx, dy]) => {
      const nx = gx + dx;
      const ny = gy + dy;
      return (
        (nx >= 0 && nx < BNB_COLS && ny >= 0 && ny < BNB_ROWS && state.grid[ny][nx] === 2) ||
        state.players.some((op) => op.id !== p.id && op.alive && op.team !== p.team && Math.hypot(op.x - p.x, op.y - p.y) < 2.2)
      );
    });
    const hasEscape = dirs.some(([dx, dy]) => {
      const nx = gx + dx;
      const ny = gy + dy;
      return (
        nx >= 0 && nx < BNB_COLS && ny >= 0 && ny < BNB_ROWS &&
        state.grid[ny][nx] !== 1 && state.grid[ny][nx] !== 2 &&
        dirs.some(([ex, ey]) => {
          const sx = nx + ex;
          const sy = ny + ey;
          return (
            (ex !== -dx || ey !== -dy) &&
            sx >= 0 && sx < BNB_COLS && sy >= 0 && sy < BNB_ROWS &&
            state.grid[sy][sx] !== 1 && state.grid[sy][sx] !== 2
          );
        })
      );
    });
    if (nearTarget && hasEscape) placeBombForPlayer(state, p);
  }
  movePlayer(state, p, p.aiVx, p.aiVy, dt);
}

export function stepBnbMatch(state, dt, onEvent) {
  if (state.finished) return;

  state.matchTime = Math.max(0, state.matchTime - dt);
  for (const it of state.items) {
    if (it.spawnProtect > 0) it.spawnProtect -= dt;
  }

  for (const p of state.players) {
    if (!p.alive) continue;
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.tpCooldown > 0) p.tpCooldown = Math.max(0, p.tpCooldown - dt);
    if (p.trappedTimer > 0) {
      p.trappedTimer -= dt;
      if (p.trappedTimer <= 0) {
        p.alive = false;
        spawnPopParticles(state, p.x, p.y, p.color);
        if (onEvent) onEvent("pop", p);
        continue;
      }
    }

    if (p.isAI) {
      stepAI(state, p, dt);
    } else {
      movePlayer(state, p, p.vx || 0, p.vy || 0, dt);
    }

    const gx = Math.floor(p.x);
    const gy = Math.floor(p.y);

    // Teleporters (Jungle map)
    if (p.tpCooldown <= 0 && state.teleporters && state.teleporters.length > 0) {
      for (const tp of state.teleporters) {
        if (gx === tp.ax && gy === tp.ay) {
          p.x = tp.bx + 0.5;
          p.y = tp.by + 0.5;
          p.tpCooldown = 1.6;
          spawnPopParticles(state, p.x, p.y, "#38bdf8");
          break;
        } else if (gx === tp.bx && gy === tp.by) {
          p.x = tp.ax + 0.5;
          p.y = tp.ay + 0.5;
          p.tpCooldown = 1.6;
          spawnPopParticles(state, p.x, p.y, "#38bdf8");
          break;
        }
      }
    }

    // Item pickup
    const cgx = Math.floor(p.x);
    const cgy = Math.floor(p.y);
    const itIdx = state.items.findIndex((it) => it.x === cgx && it.y === cgy);
    if (itIdx >= 0 && p.trappedTimer <= 0) {
      const it = state.items.splice(itIdx, 1)[0];
      if (it.type === "bomb") p.maxBombs = Math.min(8, p.maxBombs + 1);
      if (it.type === "power") p.power = Math.min(8, p.power + 1);
      if (it.type === "maxPower") p.power = 8;
      if (it.type === "speed") p.speed = Math.min(6.5, p.speed + 0.45);
      if (it.type === "kick") p.hasKick = true;
      if (it.type === "needle") p.needles += 1;
      if (onEvent) onEvent("pickup", p, it);
    }
  }

  // Bubble pop / teammate rescue
  for (const p of state.players) {
    if (!p.alive || p.trappedTimer <= 0) continue;
    for (const other of state.players) {
      if (other.id === p.id || !other.alive || other.trappedTimer > 0) continue;
      if (Math.hypot(p.x - other.x, p.y - other.y) < 0.72) {
        if (state.mode === "team" && other.team === p.team) {
          p.trappedTimer = 0;
          p.invulnTimer = 1.2;
          spawnPopParticles(state, p.x, p.y, "#7dd3fc");
          if (onEvent) onEvent("rescue", p, other);
        } else {
          p.alive = false;
          spawnPopParticles(state, p.x, p.y, p.color);
          if (onEvent) onEvent("pop", p, other);
        }
      }
    }
  }

  // Update bombs (including kicked sliding bombs)
  for (let i = state.bombs.length - 1; i >= 0; i--) {
    const b = state.bombs[i];
    if (b.vx !== 0 || b.vy !== 0) {
      const nx = b.x + b.vx * dt;
      const ny = b.y + b.vy * dt;
      const tx = Math.round(nx + Math.sign(b.vx) * 0.45);
      const ty = Math.round(ny + Math.sign(b.vy) * 0.45);
      if (
        tx < 0 || tx >= BNB_COLS || ty < 0 || ty >= BNB_ROWS ||
        state.grid[ty][tx] === 1 || state.grid[ty][tx] === 2 ||
        state.bombs.some((ob) => ob.id !== b.id && Math.round(ob.x) === tx && Math.round(ob.y) === ty) ||
        state.players.some((op) => op.alive && Math.floor(op.x) === tx && Math.floor(op.y) === ty)
      ) {
        b.x = Math.round(b.x);
        b.y = Math.round(b.y);
        b.vx = 0;
        b.vy = 0;
      } else {
        b.x = nx;
        b.y = ny;
      }
    }
    b.timer -= dt;
    if (b.timer <= 0) {
      state.bombs.splice(i, 1);
      detonateBomb(state, b, onEvent);
    }
  }

  // Update splashes & trap players
  for (let i = state.splashes.length - 1; i >= 0; i--) {
    const sp = state.splashes[i];
    sp.timer -= dt;
    for (const p of state.players) {
      if (!p.alive || p.trappedTimer > 0 || p.invulnTimer > 0) continue;
      const gx = Math.floor(p.x);
      const gy = Math.floor(p.y);
      if (sp.cells.some((c) => c.x === gx && c.y === gy)) {
        p.trappedTimer = 4.5;
        if (onEvent) onEvent("trap", p);
      }
    }
    if (sp.timer <= 0) state.splashes.splice(i, 1);
  }

  // Particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }

  // Win / Draw check
  const aliveTeams = new Set(state.players.filter((p) => p.alive).map((p) => p.team));
  if (aliveTeams.size <= 1 || state.matchTime <= 0) {
    state.finished = true;
    if (aliveTeams.size === 1) {
      state.winnerTeam = [...aliveTeams][0];
      state.isDraw = false;
    } else {
      state.winnerTeam = null;
      state.isDraw = true;
    }
    if (onEvent) onEvent("finish", state);
  }
}
