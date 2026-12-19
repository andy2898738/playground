import * as THREE from "three";

export const KART_CONSTANTS = {
  baseMaxSpeed: 31.5,
  accel: 27.0,
  brakeDecel: 38.0,
  drag: 0.985,
  steerRate: 1.34,
  driftSteerRate: 2.35,
  driftGripRate: 2.65,
  driftCounterGripRate: 1.75,
  normalGripRate: 11.5,
  maxSlipRad: 0.78,
  miniTurboSpeedBonus: 9.0,
  miniTurboDuration: 1.0,
  nitroSpeedBonus: 12.5,
  nitroDuration: 2.4,
  teamNitroSpeedBonus: 14.8,
  teamNitroDuration: 3.2,
  boostPadSpeedBonus: 11.5,
  boostPadDuration: 1.15,
  gravity: 32.0
};

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(a, b, t) {
  return a + wrapAngle(b - a) * Math.min(1, Math.max(0, t));
}

export function createKartState({
  id,
  name,
  kartId = "formula",
  isPlayer = false,
  isAI = false,
  color = 0x38bdf8,
  accentColor = 0xfef08a,
  startTransform,
  skill = 1.0,
  mode = "speed",
  team = null
}) {
  return {
    id,
    name,
    kartId,
    isPlayer,
    isAI,
    color,
    accentColor,
    skill,
    mode,
    team,

    pos: startTransform.pos.clone(),
    vel: new THREE.Vector3(),
    yaw: startTransform.yaw,
    moveYaw: startTransform.yaw,
    vy: 0,
    grounded: true,
    speed: 0,

    // Steering & Drift
    steerInput: 0,
    smoothSteer: 0,
    brakeHeld: false,
    driftHeld: false,
    isDrifting: false,
    driftDir: 0,         // -1 left, +1 right
    driftCharge: 0,      // 0..1
    driftTime: 0,
    slipAngle: 0,        // visual body yaw offset
    wheelSpin: 0,
    wheelSteer: 0,

    // Boosts & Gauges
    nitroGauge: 0,       // 0..100
    nitroQueue: mode === "speed" ? ["normal"] : [],
    nitroSlots: mode === "speed" ? 1 : 0, // start with 1 nitro in speed mode!
    itemSlots: [],       // up to 2 items in item mode
    miniTurboWindow: 0,  // >0 means mini-turbo ready to trigger
    miniTurboTimer: 0,
    nitroTimer: 0,
    isTeamNitro: false,
    boostPadTimer: 0,

    // Item status effects
    shieldTimer: 0,
    spinTimer: 0,
    bubbleTimer: 0,
    invulnTimer: 0,

    // Track progress
    trackIdx: startTransform.idx,
    s: startTransform.s,
    lastS: startTransform.s,
    checkpointMask: 0,   // bitmask for 0.25, 0.50, 0.75
    lap: 1,
    finished: false,
    finishTimeMs: 0,
    totalProgress: startTransform.s,
    rank: 1,
    onRampBoosted: false,
    _activeShortcut: -1
  };
}

export function triggerMiniTurbo(kart) {
  if (kart.miniTurboWindow <= 0) return false;
  kart.miniTurboWindow = 0;
  kart.miniTurboTimer = KART_CONSTANTS.miniTurboDuration;
  kart.speed = Math.max(kart.speed, KART_CONSTANTS.baseMaxSpeed * kart.skill + KART_CONSTANTS.miniTurboSpeedBonus * 0.75);
  return true;
}

export function activateNitro(kart, type = "normal") {
  const isTeam = type === "team";
  kart.isTeamNitro = isTeam;
  kart.nitroTimer = isTeam ? KART_CONSTANTS.teamNitroDuration : KART_CONSTANTS.nitroDuration;
  const bonus = isTeam ? KART_CONSTANTS.teamNitroSpeedBonus : KART_CONSTANTS.nitroSpeedBonus;
  kart.speed = Math.max(kart.speed, KART_CONSTANTS.baseMaxSpeed * kart.skill + bonus * 0.7);
  return true;
}

export function resetKartToTrack(kart, track) {
  const proj = track.projectPoint(kart.pos.x, kart.pos.z, kart.trackIdx, kart.pos.y);
  kart.pos.copy(proj.point);
  kart.yaw = Math.atan2(proj.tangent.x, proj.tangent.z);
  kart.moveYaw = kart.yaw;
  kart.vel.set(0, 0, 0);
  kart.vy = 0;
  kart.grounded = true;
  kart.speed = 12;
  kart.isDrifting = false;
  kart.driftDir = 0;
  kart.driftCharge = 0;
  kart.driftTime = 0;
  kart.slipAngle = 0;
  kart._activeShortcut = -1;
  kart.spinTimer = 0;
  kart.bubbleTimer = 0;
  kart.invulnTimer = 1.0;
}

export function stepKartPhysics(kart, track, dt, options = {}) {
  const { autoMiniTurbo = false, raceStarted = false, totalLaps = 2, elapsedMs = 0, onEvent } = options;

  // Timers
  if (kart.miniTurboWindow > 0) kart.miniTurboWindow = Math.max(0, kart.miniTurboWindow - dt);
  if (kart.miniTurboTimer > 0) kart.miniTurboTimer = Math.max(0, kart.miniTurboTimer - dt);
  if (kart.nitroTimer > 0) {
    kart.nitroTimer = Math.max(0, kart.nitroTimer - dt);
    if (kart.nitroTimer === 0) kart.isTeamNitro = false;
  }
  if (kart.boostPadTimer > 0) kart.boostPadTimer = Math.max(0, kart.boostPadTimer - dt);
  if (kart.shieldTimer > 0) kart.shieldTimer = Math.max(0, kart.shieldTimer - dt);
  if (kart.invulnTimer > 0) kart.invulnTimer = Math.max(0, kart.invulnTimer - dt);

  if (!raceStarted) {
    kart.speed = 0;
    return;
  }

  // Hit / Spin / Bubble status
  const isSpinning = kart.spinTimer > 0;
  const isBubbled = kart.bubbleTimer > 0;
  if (isSpinning) {
    kart.spinTimer = Math.max(0, kart.spinTimer - dt);
    kart.slipAngle += dt * 14.0;
    kart.speed *= Math.pow(0.2, dt);
    kart.isDrifting = false;
  }
  if (isBubbled) {
    kart.bubbleTimer = Math.max(0, kart.bubbleTimer - dt);
    kart.speed *= Math.pow(0.35, dt);
    kart.isDrifting = false;
  }

  // Compute effective max speed
  let maxSpeed = KART_CONSTANTS.baseMaxSpeed * (kart.isAI ? kart.skill : 1.0);
  if (kart.nitroTimer > 0) {
    maxSpeed += kart.isTeamNitro ? KART_CONSTANTS.teamNitroSpeedBonus : KART_CONSTANTS.nitroSpeedBonus;
  } else if (kart.boostPadTimer > 0) maxSpeed += KART_CONSTANTS.boostPadSpeedBonus;
  else if (kart.miniTurboTimer > 0) maxSpeed += KART_CONSTANTS.miniTurboSpeedBonus;

  if (kart.isDrifting) maxSpeed *= 0.94;
  if (isBubbled) maxSpeed *= 0.45;

  // Throttle & Brake (Auto-throttle forward)
  if (!isSpinning && !isBubbled) {
    if (kart.brakeHeld) {
      kart.speed = Math.max(-8, kart.speed - KART_CONSTANTS.brakeDecel * dt);
    } else {
      const targetAccel = kart.nitroTimer > 0 ? KART_CONSTANTS.accel * 1.45 : KART_CONSTANTS.accel;
      if (kart.speed < maxSpeed) {
        kart.speed = Math.min(maxSpeed, kart.speed + targetAccel * dt);
      } else {
        // Smooth decay from boost back to base speed
        kart.speed = THREE.MathUtils.lerp(kart.speed, maxSpeed, Math.min(1, dt * 3.2));
      }
    }
  }

  // Drift state machine & smooth steering ramp-in
  const steer = THREE.MathUtils.clamp(kart.steerInput, -1, 1);
  const steerRamp = kart.isAI ? 16 : 12;
  kart.smoothSteer = THREE.MathUtils.lerp(kart.smoothSteer, steer, Math.min(1, dt * steerRamp));
  kart.wheelSteer = THREE.MathUtils.lerp(kart.wheelSteer, kart.smoothSteer * 0.48, Math.min(1, dt * 14));

  if (!isSpinning && !isBubbled) {
    if (kart.driftHeld && kart.speed > 13 && kart.grounded) {
      if (!kart.isDrifting && Math.abs(steer) > 0.12) {
        kart.isDrifting = true;
        kart.driftDir = steer > 0 ? 1 : -1;
        kart.driftCharge = 0;
        kart.driftTime = 0;
        // Crisp KartRider-style entry kick
        kart.yaw -= kart.driftDir * 0.11;
      }
    } else if (kart.isDrifting) {
      // Released drift -> mini-turbo window
      if (kart.driftCharge >= 0.22) {
        kart.miniTurboWindow = 1.35;
        if (autoMiniTurbo || kart.isAI) {
          if (triggerMiniTurbo(kart) && onEvent) {
            onEvent("miniTurbo", kart);
          }
        } else if (onEvent) {
          onEvent("miniTurboReady", kart);
        }
      }
      kart.isDrifting = false;
      kart.driftDir = 0;
      kart.driftCharge = 0;
      kart.driftTime = 0;
    }
  }

  // Steering, Yaw & Momentum-lagged moveYaw (KartRider drag-drift feel)
  if (!isSpinning) {
    const speedFactor = THREE.MathUtils.clamp(
      0.48 + (Math.abs(kart.speed) / KART_CONSTANTS.baseMaxSpeed) * 0.46,
      0.48,
      0.94
    );
    if (kart.isDrifting) {
      kart.driftTime += dt;
      const sameDir = kart.smoothSteer * kart.driftDir; // +1 into turn, -1 counter-steer drag

      let turnFactor;
      if (sameDir >= 0) {
        // Steering into the corner: carve sharper
        turnFactor = (0.76 + 0.54 * sameDir) * kart.driftDir;
      } else {
        // Counter-steering: hold/extend the sideways drag ("拖飄")
        turnFactor = (0.30 + 0.42 * sameDir) * kart.driftDir;
      }
      kart.yaw -= turnFactor * KART_CONSTANTS.driftSteerRate * speedFactor * dt;

      // Velocity heading lags behind nose yaw to create authentic sideways drag
      const gripRate = sameDir < -0.15
        ? KART_CONSTANTS.driftCounterGripRate
        : KART_CONSTANTS.driftGripRate;
      kart.moveYaw = lerpAngle(kart.moveYaw, kart.yaw, dt * gripRate);

      // Clamp max physical slip angle so kart doesn't spin backwards
      const slip = wrapAngle(kart.yaw - kart.moveYaw);
      if (Math.abs(slip) > KART_CONSTANTS.maxSlipRad) {
        kart.moveYaw = kart.yaw - Math.sign(slip) * KART_CONSTANTS.maxSlipRad;
      }

      // Exaggerate visual tail-out slightly on top of physical slip
      const clampedSlip = wrapAngle(kart.yaw - kart.moveYaw);
      kart.slipAngle = THREE.MathUtils.lerp(kart.slipAngle, clampedSlip * 0.32 - kart.driftDir * 0.12, Math.min(1, dt * 11));

      // Charge drift & nitro faster when holding a strong drag angle
      const dragBonus = Math.min(0.45, Math.abs(clampedSlip) * 0.75);
      const chargeRate = 0.68 + Math.abs(steer) * 0.25 + dragBonus;
      kart.driftCharge = Math.min(1, kart.driftCharge + chargeRate * dt);

      if (kart.mode === "speed") {
        const gain = (26 + Math.abs(steer) * 12 + dragBonus * 26) * dt;
        if (kart.nitroQueue.length < 2) {
          kart.nitroGauge += gain;
          if (kart.nitroGauge >= 100) {
            kart.nitroGauge -= 100;
            kart.nitroQueue.push("normal");
            kart.nitroSlots = kart.nitroQueue.length;
            if (onEvent) onEvent("nitroEarned", kart);
          }
        }
        if (kart.team && onEvent) {
          onEvent("teamDriftCharge", kart, gain * 0.72);
        }
      }
    } else {
      kart.yaw -= kart.smoothSteer * KART_CONSTANTS.steerRate * speedFactor * dt;
      kart.moveYaw = lerpAngle(kart.moveYaw, kart.yaw, dt * KART_CONSTANTS.normalGripRate);
      kart.slipAngle = THREE.MathUtils.lerp(kart.slipAngle, 0, Math.min(1, dt * 12));
    }
  }

  // Movement follows momentum vector moveYaw (not rigid nose yaw!)
  const moveX = Math.sin(kart.moveYaw) * kart.speed;
  const moveZ = Math.cos(kart.moveYaw) * kart.speed;

  kart.pos.x += moveX * dt;
  kart.pos.z += moveZ * dt;
  kart.wheelSpin += kart.speed * dt * 1.4;

  // Track projection & shortcut state (layer-aware via kart.pos.y)
  const proj = track.projectPoint(kart.pos.x, kart.pos.z, kart.trackIdx, kart.pos.y);
  kart.trackIdx = proj.idx;

  let scInfo = track.getShortcutInfo(kart.pos.x, kart.pos.z, kart._activeShortcut, kart.pos.y);
  if (kart._activeShortcut >= 0) {
    if (!scInfo || scInfo.t < -0.02 || scInfo.t > 1.02) {
      kart._activeShortcut = -1;
      scInfo = null;
    }
  } else if (scInfo) {
    kart._activeShortcut = scInfo.idx;
  }

  const groundY = scInfo
    ? (scInfo.sc.start.y + (scInfo.sc.end.y - scInfo.sc.start.y) * THREE.MathUtils.clamp(scInfo.t, 0, 1))
    : proj.height;

  // Keep kart planted flush on the road surface (no sinking or bouncing on any track)
  kart.onRampBoosted = false;
  if (Math.abs(kart.pos.y - groundY) < 1.2) {
    kart.pos.y = groundY;
  } else {
    kart.pos.y = THREE.MathUtils.lerp(kart.pos.y, groundY, Math.min(1, dt * 28));
  }
  kart.vy = 0;
  kart.grounded = true;

  // Compute road slope along kart's forward direction for visual pitch
  let targetPitch = 0;
  if (scInfo) {
    const dySc = scInfo.sc.end.y - scInfo.sc.start.y;
    const slopeSc = dySc / Math.max(1, scInfo.len);
    const fwdDot = Math.sin(kart.yaw) * scInfo.tx + Math.cos(kart.yaw) * scInfo.tz;
    targetPitch = Math.atan(slopeSc * fwdDot);
  } else {
    const fwdDot = Math.sin(kart.yaw) * proj.tangent.x + Math.cos(kart.yaw) * proj.tangent.z;
    targetPitch = Math.asin(THREE.MathUtils.clamp(proj.tangent.y * fwdDot, -0.35, 0.35));
  }
  kart.pitch = THREE.MathUtils.lerp(kart.pitch || 0, targetPitch, Math.min(1, dt * 16));

  // Soft track wall boundary (identical behavior for regular road and shortcut)
  if (scInfo) {
    const maxScLat = scInfo.sc.width * 0.5 - 0.75;
    if (Math.abs(scInfo.lateral) > maxScLat) {
      const sign = scInfo.lateral > 0 ? 1 : -1;
      const excess = Math.abs(scInfo.lateral) - maxScLat;
      kart.pos.x -= scInfo.nx * sign * excess;
      kart.pos.z -= scInfo.nz * sign * excess;
      kart.speed *= Math.pow(0.75, dt * 4);
      const scYaw = Math.atan2(scInfo.tx, scInfo.tz);
      let diff = scYaw - kart.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      kart.yaw += diff * Math.min(1, dt * 3.5);
    }
  } else {
    const maxLat = proj.halfWidth - 0.95;
    if (Math.abs(proj.lateral) > maxLat) {
      const sign = proj.lateral > 0 ? 1 : -1;
      const excess = Math.abs(proj.lateral) - maxLat;
      kart.pos.x -= proj.normal.x * sign * excess;
      kart.pos.z -= proj.normal.z * sign * excess;
      kart.speed *= Math.pow(0.75, dt * 4);
      // Gently align yaw toward track tangent so player never gets wedged
      const trackYaw = Math.atan2(proj.tangent.x, proj.tangent.z);
      let diff = trackYaw - kart.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      kart.yaw += diff * Math.min(1, dt * 3.5);
    }
  }

  // Boost pad detection
  for (const pad of track.boostPads) {
    const dx = kart.pos.x - pad.pos.x;
    const dz = kart.pos.z - pad.pos.z;
    if (dx * dx + dz * dz < pad.radius * pad.radius && kart.grounded) {
      if (kart.boostPadTimer < 0.85) {
        kart.boostPadTimer = KART_CONSTANTS.boostPadDuration;
        kart.speed = Math.max(kart.speed, KART_CONSTANTS.baseMaxSpeed + KART_CONSTANTS.boostPadSpeedBonus * 0.8);
        if (kart.mode === "speed" && kart.nitroSlots < 2) {
          kart.nitroGauge = Math.min(100, kart.nitroGauge + 25);
        }
        if (onEvent) onEvent("boostPad", kart);
      }
    }
  }

  // Lap & Checkpoint progress
  const prevS = kart.lastS;
  const curS = proj.s;
  if (curS >= 0.2 && curS <= 0.35) kart.checkpointMask |= 1;
  if (curS >= 0.45 && curS <= 0.6) kart.checkpointMask |= 2;
  if (curS >= 0.7 && curS <= 0.85) kart.checkpointMask |= 4;

  // Crossed finish line forward (from >0.85 to <0.15)
  if (prevS > 0.85 && curS < 0.15 && (kart.checkpointMask & 7) === 7) {
    kart.checkpointMask = 0;
    if (!kart.finished) {
      if (kart.lap >= totalLaps) {
        kart.finished = true;
        kart.finishTimeMs = elapsedMs;
        kart.lap = totalLaps;
        if (onEvent) onEvent("finish", kart);
      } else {
        kart.lap += 1;
        if (onEvent) onEvent("lap", kart);
      }
    }
  }
  kart.lastS = curS;
  kart.s = curS;
  kart.totalProgress = kart.finished ? (totalLaps + 10 - kart.finishTimeMs * 0.00001) : (kart.lap - 1 + curS);
}

export function resolveKartCollisions(karts) {
  const minDist = 2.05;
  const minDistSq = minDist * minDist;
  for (let i = 0; i < karts.length; i++) {
    for (let j = i + 1; j < karts.length; j++) {
      const a = karts[i];
      const b = karts[j];
      const dx = b.pos.x - a.pos.x;
      const dz = b.pos.z - a.pos.z;
      const dSq = dx * dx + dz * dz;
      if (dSq > 0.0001 && dSq < minDistSq && Math.abs(a.pos.y - b.pos.y) < 1.8) {
        const d = Math.sqrt(dSq);
        const overlap = (minDist - d) * 0.5;
        const nx = dx / d;
        const nz = dz / d;
        a.pos.x -= nx * overlap;
        a.pos.z -= nz * overlap;
        b.pos.x += nx * overlap;
        b.pos.z += nz * overlap;
      }
    }
  }
}
