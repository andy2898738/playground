import { getCharSpec } from "./maps.js";

const SPRITE_SIZE = 256; // 4x super-sampled offscreen sprite for 1080p+ crispness
const spriteCache = new Map();

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawShadedEllipse(ctx, cx, cy, rx, ry, topColor, botColor, stroke = "#1e293b", lineW = 5) {
  const grad = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
  grad.addColorStop(0, topColor);
  grad.addColorStop(1, botColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineW;
    ctx.stroke();
  }
}

function drawAnimeEye(ctx, cx, cy, rx, ry, irisColor, sleepy = false) {
  if (sleepy) {
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy + 1, rx * 0.95, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    return;
  }
  // Sclera
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Iris gradient
  const ig = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
  ig.addColorStop(0, "#0f172a");
  ig.addColorStop(0.55, irisColor);
  ig.addColorStop(1, "#38bdf8");
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry * 0.08, rx * 0.78, ry * 0.84, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pupil
  ctx.fillStyle = "#090d16";
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry * 0.1, rx * 0.42, ry * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Specular highlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx - rx * 0.28, cy - ry * 0.28, rx * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + rx * 0.24, cy + ry * 0.26, rx * 0.14, 0, Math.PI * 2);
  ctx.fill();

  // Upper lash
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 1.04, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

function drawShoe(ctx, cx, cy, rx, ry, mainColor, soleColor = "#f8fafc") {
  // Sole
  ctx.fillStyle = soleColor;
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry * 0.26, rx * 1.02, ry * 0.75, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 4.5;
  ctx.stroke();
  // Upper shoe
  drawShadedEllipse(ctx, cx, cy - ry * 0.06, rx * 0.94, ry * 0.76, mainColor, mainColor, "#1e293b", 4.5);
  // Highlight
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.beginPath();
  ctx.ellipse(cx - rx * 0.22, cy - ry * 0.28, rx * 0.34, ry * 0.18, -0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawHand(ctx, cx, cy, r, skinColor) {
  drawShadedEllipse(ctx, cx, cy, r, r * 0.92, skinColor, "#f5cba7", "#1e293b", 4.5);
}

function renderCharacterSprite(charId, dir, frameIdx) {
  const c = document.createElement("canvas");
  c.width = SPRITE_SIZE;
  c.height = SPRITE_SIZE;
  const ctx = c.getContext("2d");

  const sp = getCharSpec(charId);
  const isSide = dir === "left" || dir === "right";
  const flipX = dir === "left" ? -1 : 1;
  const stepSign = frameIdx === 1 ? 1 : frameIdx === 2 ? -1 : 0;
  const bobY = stepSign !== 0 ? -5 : 0;

  // Palette per character
  const palettes = {
    bazzi: {
      topLight: "#f8fafc", topDark: "#dbeafe",
      pants: "#0284c7", accent: "#ef4444",
      hatLight: "#38bdf8", hatDark: "#0284c7",
      hair: "#1e293b", eye: "#0369a1", shoe: "#0ea5e9"
    },
    dao: {
      topLight: "#fef08a", topDark: "#f59e0b",
      pants: "#d97706", accent: "#fffbeb",
      hatLight: "#fbbf24", hatDark: "#b45309",
      hair: "#78350f", eye: "#92400e", shoe: "#f59e0b"
    },
    marid: {
      topLight: "#fda4af", topDark: "#e11d48",
      pants: "#be123c", accent: "#fef08a",
      hatLight: "#fb7185", hatDark: "#be123c",
      hair: "#f43f5e", eye: "#be123c", shoe: "#f43f5e"
    },
    mos: {
      topLight: "#c084fc", topDark: "#7e22ce",
      pants: "#581c87", accent: "#facc15",
      hatLight: "#fde047", hatDark: "#ca8a04",
      hair: "#312e81", eye: "#6b21a8", shoe: "#78350f"
    }
  };
  const pal = palettes[sp.id] || palettes.bazzi;
  const skinTop = sp.skin || "#ffe4c4";
  const skinBot = "#f5c498";

  ctx.save();
  ctx.translate(SPRITE_SIZE * 0.5, SPRITE_SIZE * 0.5 + bobY);
  if (dir === "left") ctx.scale(-1, 1);

  // 1. Shoes / Feet (2.5D perspective)
  if (!isSide) {
    const lFootY = 66 + (stepSign === 1 ? -9 : stepSign === -1 ? 4 : 0);
    const rFootY = 66 + (stepSign === -1 ? -9 : stepSign === 1 ? 4 : 0);
    drawShoe(ctx, -20, lFootY, 16, 12, pal.shoe);
    drawShoe(ctx, 20, rFootY, 16, 12, pal.shoe);
  } else {
    const backFootX = -10 - stepSign * 14;
    const frontFootX = 10 + stepSign * 14;
    drawShoe(ctx, backFootX, 65, 16, 11, pal.shoe);
    drawShoe(ctx, frontFootX, 68, 17, 12, pal.shoe);
  }

  // 2. Back accessories (when facing UP or SIDE)
  if (dir === "up" && sp.id === "mos") {
    // Utility backpack
    ctx.fillStyle = "#ca8a04";
    roundRectPath(ctx, -24, 8, 48, 36, 10);
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 4.5;
    ctx.stroke();
  }

  // 3. Back Arm (side view)
  if (isSide) {
    drawHand(ctx, -18 - stepSign * 10, 32, 12, skinTop);
  }

  // 4. Torso / Outfit (2.5D tapered tunic)
  const torsoW = isSide ? 48 : 62;
  const torsoGrad = ctx.createLinearGradient(0, -2, 0, 56);
  torsoGrad.addColorStop(0, pal.topLight);
  torsoGrad.addColorStop(1, pal.topDark);
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-torsoW * 0.38, 2);
  ctx.quadraticCurveTo(0, -6, torsoW * 0.38, 2);
  ctx.lineTo(torsoW * 0.56, 46);
  ctx.quadraticCurveTo(0, 58, -torsoW * 0.56, 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 5;
  ctx.stroke();

  // Outfit Pants / Skirt hem
  ctx.fillStyle = pal.pants;
  ctx.beginPath();
  ctx.moveTo(-torsoW * 0.52, 38);
  ctx.quadraticCurveTo(0, 44, torsoW * 0.52, 38);
  ctx.lineTo(torsoW * 0.55, 52);
  ctx.quadraticCurveTo(0, 60, -torsoW * 0.55, 52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Outfit front/back details
  if (dir === "down") {
    if (sp.id === "bazzi") {
      // Sailor collar + red tie
      ctx.fillStyle = "#0284c7";
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.lineTo(0, 22);
      ctx.lineTo(22, 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.moveTo(-5, 16);
      ctx.lineTo(5, 16);
      ctx.lineTo(7, 30);
      ctx.lineTo(0, 35);
      ctx.lineTo(-7, 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (sp.id === "dao") {
      // Pajama buttons & pocket
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 18, 3.5, 0, Math.PI * 2);
      ctx.arc(0, 30, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.id === "marid") {
      // Heart badge
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(0, 22, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (sp.id === "mos") {
      // Overalls straps + yellow buckle
      ctx.fillStyle = "#facc15";
      roundRectPath(ctx, -12, 24, 24, 10, 4);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  } else if (dir === "up" && sp.id === "bazzi") {
    // Sailor back flap
    ctx.fillStyle = "#0284c7";
    roundRectPath(ctx, -22, 2, 44, 22, 5);
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3.5;
    ctx.stroke();
  }

  // 5. Front/Side Arms
  if (!isSide) {
    drawHand(ctx, -35, 28 + stepSign * 8, 12, skinTop);
    drawHand(ctx, 35, 28 - stepSign * 8, 12, skinTop);
  } else {
    drawHand(ctx, 16 + stepSign * 11, 34, 12.5, skinTop);
  }

  // 6. Marid Twin-tails (behind head when facing down/side, or on back when facing up)
  if (sp.id === "marid") {
    const tailBounce = stepSign * 4;
    if (!isSide) {
      drawShadedEllipse(ctx, -56, -18 + tailBounce, 18, 28, pal.hatLight, pal.hatDark, "#1e293b", 4.5);
      drawShadedEllipse(ctx, 56, -18 - tailBounce, 18, 28, pal.hatLight, pal.hatDark, "#1e293b", 4.5);
      // Hair ribbons
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(-44, -36 + tailBounce, 8, 0, Math.PI * 2);
      ctx.arc(44, -36 - tailBounce, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    } else {
      drawShadedEllipse(ctx, -46, -16 + tailBounce, 18, 27, pal.hatLight, pal.hatDark, "#1e293b", 4.5);
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(-36, -34 + tailBounce, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
  }

  // 7. Head (2.5D Q-version rounded-cheek proportions, not sphere clay)
  const headRx = isSide ? 45 : 49;
  const headRy = 43;
  const headCy = -36;
  drawShadedEllipse(ctx, 0, headCy, headRx, headRy, skinTop, skinBot, "#1e293b", 5.5);

  // Ears
  if (dir === "down" || dir === "up") {
    drawShadedEllipse(ctx, -headRx + 2, headCy + 4, 9, 12, skinTop, skinBot, "#1e293b", 4);
    drawShadedEllipse(ctx, headRx - 2, headCy + 4, 9, 12, skinTop, skinBot, "#1e293b", 4);
  } else {
    drawShadedEllipse(ctx, -headRx + 6, headCy + 5, 9, 12, skinTop, skinBot, "#1e293b", 4);
  }

  // 8. Face Features (DOWN & SIDE only; UP has back of hair/hat)
  if (dir === "down") {
    // Cheek blush
    ctx.fillStyle = "rgba(244, 63, 94, 0.28)";
    ctx.beginPath();
    ctx.ellipse(-25, headCy + 14, 9, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(25, headCy + 14, 9, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    const sleepy = sp.id === "dao";
    drawAnimeEye(ctx, -18, headCy + 2, 10, 12, pal.eye, sleepy);
    drawAnimeEye(ctx, 18, headCy + 2, 10, 12, pal.eye, sleepy);

    // Cute smile
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, headCy + 17, 7, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (isSide) {
    // 3/4 side profile: near eye larger, far eye slightly smaller & shifted forward
    const sleepy = sp.id === "dao";
    ctx.fillStyle = "rgba(244, 63, 94, 0.28)";
    ctx.beginPath();
    ctx.ellipse(20, headCy + 14, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    drawAnimeEye(ctx, 29, headCy + 1, 7.5, 10.5, pal.eye, sleepy);
    drawAnimeEye(ctx, 4, headCy + 2, 9.5, 11.5, pal.eye, sleepy);

    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(20, headCy + 16, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // 9. Hair & Hats (distinct for all 4 directions!)
  if (dir === "up") {
    // Full back hair / hat coverage
    drawShadedEllipse(ctx, 0, headCy - 4, headRx + 2, headRy + 1, pal.hatLight, pal.hatDark, "#1e293b", 5.5);
    if (sp.id === "dao") {
      // Sleepy cap tail & white pom-pom
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, headCy - 38, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4.5;
      ctx.stroke();
    } else if (sp.id === "bazzi") {
      // Sailor hat white band
      ctx.fillStyle = "#f8fafc";
      roundRectPath(ctx, -38, headCy + 10, 76, 12, 6);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  } else {
    // Front & Side Hats / Hair
    const hatGrad = ctx.createLinearGradient(0, headCy - 56, 0, headCy - 6);
    hatGrad.addColorStop(0, pal.hatLight);
    hatGrad.addColorStop(1, pal.hatDark);
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.arc(0, headCy - 8, headRx + 3, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(0, headCy - 22, -(headRx + 3), headCy - 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 5;
    ctx.stroke();

    if (sp.id === "bazzi") {
      // Sailor cap white brim & gold emblem
      ctx.fillStyle = "#f8fafc";
      roundRectPath(ctx, isSide ? -28 : -38, headCy - 19, isSide ? 68 : 76, 12, 6);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(isSide ? 16 : 0, headCy - 30, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (sp.id === "dao") {
      // Sleepy cap floppy tip & pom-pom
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(isSide ? -26 : 24, headCy - 46, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (sp.id === "marid") {
      // Cute front bangs + golden star clip
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(isSide ? 14 : -18, headCy - 20, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    } else if (sp.id === "mos") {
      // Hard-hat visor + headlamp
      ctx.fillStyle = "#eab308";
      roundRectPath(ctx, isSide ? -10 : -38, headCy - 16, isSide ? 56 : 76, 10, 5);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(isSide ? 20 : 0, headCy - 29, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    // Specular hat shine
    ctx.fillStyle = "rgba(255,255,255,0.42)";
    ctx.beginPath();
    ctx.ellipse(isSide ? -8 : -16, headCy - 38, 14, 6, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  return c;
}

export function getCharSprite(charId, dir = "down", frameIdx = 0) {
  const safeDir = dir === "up" || dir === "left" || dir === "right" ? dir : "down";
  const safeFrame = frameIdx === 1 || frameIdx === 2 ? frameIdx : 0;
  const key = `${charId || "bazzi"}_${safeDir}_${safeFrame}`;
  let spr = spriteCache.get(key);
  if (!spr) {
    spr = renderCharacterSprite(charId || "bazzi", safeDir, safeFrame);
    spriteCache.set(key, spr);
  }
  return spr;
}

export function renderCharPortraitHtml(charId) {
  const spr = getCharSprite(charId, "down", 0);
  const url = spr.toDataURL("image/png");
  return `<img src="${url}" alt="${charId}" style="width:68px;height:68px;object-fit:contain;display:block;margin:0 auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,0.45));" />`;
}
