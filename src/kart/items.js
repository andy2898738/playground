import * as THREE from "three";
import { activateNitro } from "./physics.js";

export const ITEM_TYPES = {
  banana: { id: "banana", icon: "🍌", name: "香蕉皮" },
  missile: { id: "missile", icon: "🚀", name: "追蹤飛彈" },
  bubble: { id: "bubble", icon: "🫧", name: "水泡" },
  shield: { id: "shield", icon: "🛡️", name: "護盾" },
  nitro: { id: "nitro", icon: "⚡", name: "氮氣加速" }
};

const ITEM_POOL_LEADER = ["banana", "shield", "nitro", "bubble"];
const ITEM_POOL_TRAILER = ["missile", "nitro", "bubble", "shield", "banana"];

export function rollRandomItem(rank, totalRacers) {
  const pool = rank <= Math.ceil(totalRacers / 2) ? ITEM_POOL_LEADER : ITEM_POOL_TRAILER;
  const key = pool[Math.floor(Math.random() * pool.length)];
  return key;
}

export function createItemManager() {
  return {
    hazards: [],     // { id, type: 'banana', ownerId, pos: Vector3, ttl }
    projectiles: [], // { id, type: 'missile', ownerId, targetId, pos: Vector3, yaw, speed, ttl }
    nextId: 1
  };
}

export function stepItemBoxes(track, karts, dt, onEvent) {
  for (const box of track.itemBoxes) {
    if (!box.active) {
      box.respawnTimer -= dt;
      if (box.respawnTimer <= 0) {
        box.active = true;
      }
      continue;
    }
    for (const k of karts) {
      if (k.mode !== "item" || k.finished) continue;
      const dx = k.pos.x - box.pos.x;
      const dz = k.pos.z - box.pos.z;
      const dy = k.pos.y + 0.8 - box.pos.y;
      if (dx * dx + dz * dz < 4.2 && Math.abs(dy) < 2.4) {
        box.active = false;
        box.respawnTimer = 4.0;
        if (k.itemSlots.length < 2) {
          const item = rollRandomItem(k.rank, karts.length);
          k.itemSlots.push(item);
          if (onEvent) onEvent("itemPickup", k, item);
        }
        break;
      }
    }
  }
}

export function useKartItem(mgr, kart, karts, slotIndex = 0, onEvent) {
  if (kart.mode !== "item" || kart.itemSlots.length === 0) return false;
  const idx = Math.min(slotIndex, kart.itemSlots.length - 1);
  const itemId = kart.itemSlots.splice(idx, 1)[0];
  if (!itemId) return false;

  if (itemId === "nitro") {
    activateNitro(kart);
    if (onEvent) onEvent("nitro", kart);
    return true;
  }

  if (itemId === "shield") {
    kart.shieldTimer = 4.0;
    if (onEvent) onEvent("shield", kart);
    return true;
  }

  if (itemId === "banana") {
    const backX = -Math.sin(kart.yaw) * 2.6;
    const backZ = -Math.cos(kart.yaw) * 2.6;
    mgr.hazards.push({
      id: mgr.nextId++,
      type: "banana",
      ownerId: kart.id,
      pos: new THREE.Vector3(kart.pos.x + backX, kart.pos.y + 0.35, kart.pos.z + backZ),
      ttl: 22.0,
      graceTimer: 0.4
    });
    if (onEvent) onEvent("itemUse", kart, itemId);
    return true;
  }

  if (itemId === "missile") {
    // Target nearest opponent kart ahead in rank or in front
    const sorted = [...karts].filter((o) => o.id !== kart.id && !o.finished && !(o.team && kart.team && o.team === kart.team));
    let target = sorted.find((o) => o.rank === kart.rank - 1) || sorted[0] || null;
    const fwdX = Math.sin(kart.yaw) * 2.2;
    const fwdZ = Math.cos(kart.yaw) * 2.2;
    mgr.projectiles.push({
      id: mgr.nextId++,
      type: "missile",
      ownerId: kart.id,
      targetId: target ? target.id : null,
      pos: new THREE.Vector3(kart.pos.x + fwdX, kart.pos.y + 0.85, kart.pos.z + fwdZ),
      yaw: kart.yaw,
      speed: 72.0,
      ttl: 4.5
    });
    if (onEvent) onEvent("itemUse", kart, itemId);
    return true;
  }

  if (itemId === "bubble") {
    // Trap the leading opponent (excluding teammates)
    const candidates = [...karts]
      .filter((o) => o.id !== kart.id && !o.finished && !(o.team && kart.team && o.team === kart.team))
      .sort((a, b) => a.rank - b.rank);
    const target = candidates[0];
    if (target) {
      if (target.shieldTimer > 0) {
        target.shieldTimer = 0;
        if (onEvent) onEvent("shieldBlock", target);
      } else if (target.invulnTimer <= 0) {
        target.bubbleTimer = 1.75;
        target.invulnTimer = 1.0;
        if (onEvent) onEvent("bubbleHit", target, kart);
      }
    }
    if (onEvent) onEvent("itemUse", kart, itemId);
    return true;
  }

  return false;
}

export function stepItemEntities(mgr, karts, dt, onEvent) {
  // Hazards (Bananas)
  for (let i = mgr.hazards.length - 1; i >= 0; i--) {
    const h = mgr.hazards[i];
    h.ttl -= dt;
    if (h.graceTimer > 0) h.graceTimer -= dt;
    if (h.ttl <= 0) {
      mgr.hazards.splice(i, 1);
      continue;
    }
    let removed = false;
    for (const k of karts) {
      if (k.id === h.ownerId && h.graceTimer > 0) continue;
      if (k.finished) continue;
      const dx = k.pos.x - h.pos.x;
      const dz = k.pos.z - h.pos.z;
      if (dx * dx + dz * dz < 2.6 && Math.abs(k.pos.y - h.pos.y) < 1.8) {
        if (k.shieldTimer > 0) {
          k.shieldTimer = 0;
          if (onEvent) onEvent("shieldBlock", k);
        } else if (k.invulnTimer <= 0) {
          k.spinTimer = 1.15;
          k.invulnTimer = 1.2;
          if (onEvent) onEvent("hit", k);
        }
        mgr.hazards.splice(i, 1);
        removed = true;
        break;
      }
    }
    if (removed) continue;
  }

  // Projectiles (Homing Missiles)
  for (let i = mgr.projectiles.length - 1; i >= 0; i--) {
    const p = mgr.projectiles[i];
    p.ttl -= dt;
    if (p.ttl <= 0) {
      mgr.projectiles.splice(i, 1);
      continue;
    }

    const target = karts.find((k) => k.id === p.targetId && !k.finished);
    if (target) {
      const toX = target.pos.x - p.pos.x;
      const toZ = target.pos.z - p.pos.z;
      const desiredYaw = Math.atan2(toX, toZ);
      let diff = desiredYaw - p.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      p.yaw += THREE.MathUtils.clamp(diff, -4.5 * dt, 4.5 * dt);
      p.pos.y = THREE.MathUtils.lerp(p.pos.y, target.pos.y + 0.85, Math.min(1, dt * 8));
    }

    p.pos.x += Math.sin(p.yaw) * p.speed * dt;
    p.pos.z += Math.cos(p.yaw) * p.speed * dt;

    for (const k of karts) {
      if (k.id === p.ownerId || k.finished) continue;
      const dx = k.pos.x - p.pos.x;
      const dz = k.pos.z - p.pos.z;
      if (dx * dx + dz * dz < 3.4 && Math.abs(k.pos.y - p.pos.y) < 2.2) {
        if (k.shieldTimer > 0) {
          k.shieldTimer = 0;
          if (onEvent) onEvent("shieldBlock", k);
        } else if (k.invulnTimer <= 0) {
          k.spinTimer = 1.3;
          k.invulnTimer = 1.4;
          if (onEvent) onEvent("hit", k);
        }
        mgr.projectiles.splice(i, 1);
        break;
      }
    }
  }
}
