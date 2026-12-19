import * as THREE from "three";
import { activateNitro } from "./physics.js";
import { useKartItem } from "./items.js";

export const AI_RACER_PRESETS = [
  { id: "ai_1", name: "閃電阿豪", kartId: "formula", color: 0xf43f5e, accent: 0xfef08a, skill: 0.99, lane: -2.2 },
  { id: "ai_2", name: "漂移小辣椒", kartId: "banana", color: 0xfacc15, accent: 0x38bdf8, skill: 0.96, lane: 2.2 },
  { id: "ai_3", name: "火山發叔", kartId: "buggy", color: 0xf97316, accent: 0xfde047, skill: 0.93, lane: -0.8 },
  { id: "ai_4", name: "海灣咪咪", kartId: "bathtub", color: 0xf8fafc, accent: 0x38bdf8, skill: 0.90, lane: 1.5 },
  { id: "ai_5", name: "極速阿哲", kartId: "formula", color: 0x6366f1, accent: 0xfbbf24, skill: 1.01, lane: 0.5 },
  { id: "ai_6", name: "珊瑚小橘", kartId: "buggy", color: 0x14b8a6, accent: 0xfde047, skill: 0.94, lane: -1.6 },
  { id: "ai_7", name: "霓虹凱蒂", kartId: "banana", color: 0xec4899, accent: 0x67e8f9, skill: 0.97, lane: 1.8 },
  { id: "ai_8", name: "浪花阿宏", kartId: "bathtub", color: 0x06b6d4, accent: 0xfef08a, skill: 0.91, lane: -0.3 },
  { id: "ai_9", name: "櫻花小雨", kartId: "formula", color: 0xa855f7, accent: 0xfde68a, skill: 0.95, lane: 1.0 }
];

export function stepAIController(kart, track, itemMgr, karts, dt, onEvent) {
  if (!kart.isAI || kart.finished) return;

  // Lookahead along spline
  const lookAheadSteps = Math.round(14 + kart.speed * 0.22);
  const targetIdx = (kart.trackIdx + lookAheadSteps) % track.sampleCount;
  const sp = track.samples[targetIdx];

  const laneOffset = kart._laneOffset || 0;
  const targetPos = sp.point.clone().addScaledVector(sp.normal, laneOffset);

  // Banana avoidance
  if (itemMgr && itemMgr.hazards.length > 0) {
    for (const h of itemMgr.hazards) {
      const dx = h.pos.x - kart.pos.x;
      const dz = h.pos.z - kart.pos.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < 64) {
        const rightX = Math.cos(kart.yaw);
        const rightZ = -Math.sin(kart.yaw);
        const side = dx * rightX + dz * rightZ;
        targetPos.addScaledVector(sp.normal, side > 0 ? -3.0 : 3.0);
        break;
      }
    }
  }

  const toX = targetPos.x - kart.pos.x;
  const toZ = targetPos.z - kart.pos.z;
  const desiredYaw = Math.atan2(toX, toZ);
  let diff = desiredYaw - kart.yaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;

  // Note: in physics, positive steerInput turns RIGHT (yaw -= steer * rate)
  // If diff < 0, desiredYaw is to the right -> positive steerInput
  const steer = THREE.MathUtils.clamp(-diff * 2.2, -1, 1);
  kart.steerInput = steer;

  // Drift on medium/sharp corners
  const upcomingIdx = (kart.trackIdx + 10) % track.sampleCount;
  const curv = Math.abs(track.samples[upcomingIdx].curvature);
  kart.driftHeld = curv > 0.14 && Math.abs(steer) > 0.35 && kart.speed > 24;
  kart.brakeHeld = false;

  // Speed mode: use nitro on straightaways
  if (kart.mode === "speed" && kart.nitroSlots > 0 && kart.nitroTimer <= 0 && curv < 0.08) {
    const nType = (kart.nitroQueue && kart.nitroQueue.length > 0) ? kart.nitroQueue.shift() : "normal";
    kart.nitroSlots = kart.nitroQueue ? kart.nitroQueue.length : Math.max(0, kart.nitroSlots - 1);
    activateNitro(kart, nType);
    if (onEvent) onEvent("nitro", kart);
  }

  // Item mode: use items with small random delay
  if (kart.mode === "item" && kart.itemSlots.length > 0) {
    kart._aiItemCooldown = (kart._aiItemCooldown || 0) - dt;
    if (kart._aiItemCooldown <= 0) {
      kart._aiItemCooldown = 1.2 + Math.random() * 1.8;
      useKartItem(itemMgr, kart, karts, 0, onEvent);
    }
  }
}
