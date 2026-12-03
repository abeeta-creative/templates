import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface GojjoTextureBundle {
  juniperWood: PBRTextureSet;
  doorWood: PBRTextureSet;
  thatchRoof: PBRTextureSet;
  bambooWeave: PBRTextureSet;
  basaltStone: PBRTextureSet;
  earthenPlaster: PBRTextureSet;
  shemmaRunner: PBRTextureSet;
  antiqueBronze: PBRTextureSet;
  monogramLeft: THREE.CanvasTexture;
  monogramRight: THREE.CanvasTexture;
  disposeAll: () => void;
}

// Fast deterministic hash & 2D value noise
function hash2(x: number, y: number, seed = 1337): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x: number, y: number, seed = 1337): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, octaves = 4, seed = 1337): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * smoothNoise(x * freq, y * freq, seed + i * 97);
    freq *= 2.02;
    amp *= 0.5;
  }
  return value;
}

function createCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function buildNormalFromHeight(
  height: Float32Array,
  size: number,
  strength: number
): THREE.CanvasTexture {
  const canvas = createCanvas(size);
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const sample = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return height[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * size + x) * 4;
      data[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makeSet(
  size: number,
  repeatX: number,
  repeatY: number,
  normalStrength: number,
  painter: (
    x: number,
    y: number,
    u: number,
    v: number
  ) => { r: number; g: number; b: number; h: number; rough: number }
): PBRTextureSet {
  const colorCanvas = createCanvas(size);
  const roughCanvas = createCanvas(size);
  const colorCtx = colorCanvas.getContext("2d")!;
  const roughCtx = roughCanvas.getContext("2d")!;
  const colorImg = colorCtx.createImageData(size, size);
  const roughImg = roughCtx.createImageData(size, size);
  const height = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const { r, g, b, h, rough } = painter(x, y, u, v);
      const idx = (y * size + x) * 4;
      colorImg.data[idx] = Math.max(0, Math.min(255, Math.round(r)));
      colorImg.data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      colorImg.data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      colorImg.data[idx + 3] = 255;

      const rg = Math.max(0, Math.min(255, Math.round(rough * 255)));
      roughImg.data[idx] = rg;
      roughImg.data[idx + 1] = rg;
      roughImg.data[idx + 2] = rg;
      roughImg.data[idx + 3] = 255;

      height[y * size + x] = h;
    }
  }

  colorCtx.putImageData(colorImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const map = finalizeTexture(colorCanvas, repeatX, repeatY, true);
  const roughnessMap = finalizeTexture(roughCanvas, repeatX, repeatY, false);
  const normalMap = buildNormalFromHeight(height, size, normalStrength);
  normalMap.repeat.set(repeatX, repeatY);
  normalMap.anisotropy = 4;

  return {
    map,
    normalMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

function createMonogramTexture(
  letter: "D" | "L",
  side: "left" | "right"
): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = createCanvas(w);
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  // Draw half of the ornate oval bronze crest + monogram on each door leaf
  ctx.save();
  const seamX = side === "left" ? w : 0;
  const centerY = h * 0.5;

  // Subtle drop shadow for physical relief
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  const goldGrad = ctx.createLinearGradient(0, centerY - 220, w, centerY + 220);
  goldGrad.addColorStop(0, "#d8b980");
  goldGrad.addColorStop(0.45, "#b3894c");
  goldGrad.addColorStop(1, "#e2c792");

  // Outer oval ring
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(seamX, centerY, 210, 310, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Inner oval hairline
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(seamX, centerY, 188, 286, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle decorative Ethiopian diamond dots at top & bottom of oval
  ctx.fillStyle = "#d9ba82";
  ctx.font = '500 132px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const letterX = side === "left" ? w - 98 : 98;
  ctx.fillText(letter, letterX, centerY - 6);

  // Small ampersand split gently near inner edge / subtle Amharic dot accent
  ctx.font = 'italic 400 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = "rgba(222, 194, 140, 0.9)";
  if (side === "left") {
    ctx.fillText("ዳ", w - 42, centerY + 115);
  } else {
    ctx.fillText("ሊ", 42, centerY + 115);
  }

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createGojjoTextures(lowPower = false): GojjoTextureBundle {
  const res = lowPower ? 256 : 512;

  // 1. Aged oiled Ethiopian juniper timber (wall planks & portico posts)
  const juniperWood = makeSet(res, 4, 2, 2.2, (_x, _y, u, v) => {
    const plankCount = 8;
    const plankIdx = Math.floor(u * plankCount);
    const localU = (u * plankCount) % 1;
    const seam = Math.min(localU, 1 - localU);
    const seamDip = seam < 0.045 ? (seam / 0.045) : 1;

    const grain = fbm(u * 38 + plankIdx * 3.1, v * 5.2, 4, 101);
    const finePores = smoothNoise(u * 120, v * 28, 211);
    const plankShift = (hash2(plankIdx, 7, 33) - 0.5) * 16;

    const ring = Math.sin((u * 40 + grain * 4.5 + plankIdx) * Math.PI) * 0.5 + 0.5;
    const base = 0.35 + grain * 0.42 + ring * 0.14 + finePores * 0.09;
    const h = base * seamDip;

    const r = (54 + base * 42 + plankShift) * (0.45 + 0.55 * seamDip);
    const g = (38 + base * 29 + plankShift * 0.7) * (0.45 + 0.55 * seamDip);
    const b = (26 + base * 20 + plankShift * 0.5) * (0.45 + 0.55 * seamDip);
    const rough = 0.46 + (1 - ring) * 0.18 + (1 - seamDip) * 0.25;

    return { r, g, b, h, rough };
  });

  // 2. Fine fluted door wood (rich warm walnut-juniper paneling)
  const doorWood = makeSet(res, 1, 1, 2.4, (_x, _y, u, v) => {
    const fluteCount = 18;
    const flutePhase = (u * fluteCount) % 1;
    const flute = Math.sin(flutePhase * Math.PI);
    const grain = fbm(u * 26, v * 6.5, 4, 409);
    const fine = smoothNoise(u * 90, v * 24, 513);

    const h = 0.35 + flute * 0.45 + grain * 0.15 + fine * 0.05;
    const r = 68 + grain * 36 + flute * 14;
    const g = 46 + grain * 24 + flute * 9;
    const b = 30 + grain * 15 + flute * 6;
    const rough = 0.38 + (1 - flute) * 0.16 + grain * 0.12;

    return { r, g, b, h, rough };
  });

  // 3. Hand-tied highland thatch roof (sar)
  const thatchRoof = makeSet(res, 8, 5, 3.6, (_x, _y, u, v) => {
    const tierCount = 5;
    const tierV = (v * tierCount) % 1;
    const tierStep = Math.pow(tierV, 0.7);
    const ridgeShadow = tierV < 0.12 ? 0.55 + (tierV / 0.12) * 0.45 : 1.0;

    const straw = fbm(u * 95 + Math.floor(v * tierCount) * 4.3, v * 14, 4, 701);
    const bundle = smoothNoise(u * 28, v * 12, 809);
    const micro = hash2(Math.floor(u * res), Math.floor(v * res * 0.5), 907);

    const h = (straw * 0.55 + bundle * 0.25 + tierStep * 0.2) * ridgeShadow;
    const tone = 0.48 + straw * 0.38 + micro * 0.14;
    const r = (96 + tone * 68) * ridgeShadow;
    const g = (76 + tone * 52) * ridgeShadow;
    const b = (48 + tone * 32) * ridgeShadow;
    const rough = 0.82 + (1 - straw) * 0.16;

    return { r, g, b, h, rough };
  });

  // 4. Woven bamboo ceiling & reed trim (qerqeha)
  const bambooWeave = makeSet(res, 6, 4, 2.5, (_x, _y, u, v) => {
    const cells = 12;
    const cx = u * cells;
    const cy = v * cells;
    const ix = Math.floor(cx);
    const iy = Math.floor(cy);
    const fx = cx - ix;
    const fy = cy - iy;

    const isHorizontal = (ix + iy) % 2 === 0;
    const strip = isHorizontal ? Math.sin(fy * Math.PI) : Math.sin(fx * Math.PI);
    const arch = isHorizontal ? Math.sin(fx * Math.PI) : Math.sin(fy * Math.PI);
    const weave = strip * (0.55 + 0.45 * arch);
    const fiber = smoothNoise(u * 48, v * 48, 313);

    const h = weave * 0.8 + fiber * 0.2;
    const r = 112 + weave * 58 + fiber * 18;
    const g = 86 + weave * 44 + fiber * 14;
    const b = 56 + weave * 28 + fiber * 10;
    const rough = 0.58 + (1 - weave) * 0.28;

    return { r, g, b, h, rough };
  });

  // 5. Hand-chiseled Ethiopian volcanic basalt stone
  const basaltStone = makeSet(res, 5, 3, 2.8, (_x, _y, u, v) => {
    const rows = 4;
    const cols = 4;
    const row = Math.floor(v * rows);
    const offsetU = (u + (row % 2) * 0.5) % 1;
    const lu = (offsetU * cols) % 1;
    const lv = (v * rows) % 1;
    const mortar = Math.min(lu, 1 - lu, lv, 1 - lv);
    const mortarMask = mortar < 0.04 ? mortar / 0.04 : 1;

    const stoneVariation = hash2(Math.floor(offsetU * cols), row, 555) * 14;
    const mineral = fbm(u * 24, v * 24, 4, 617);
    const pores = smoothNoise(u * 90, v * 90, 733);

    const h = (mineral * 0.65 + pores * 0.35) * (0.35 + 0.65 * mortarMask);
    const base = 36 + mineral * 30 + pores * 12 + stoneVariation;
    const r = base * (0.55 + 0.45 * mortarMask);
    const g = (base * 0.96) * (0.55 + 0.45 * mortarMask);
    const b = (base * 0.92) * (0.55 + 0.45 * mortarMask);
    const rough = 0.74 + (1 - pores) * 0.22;

    return { r, g, b, h, rough };
  });

  // 6. Warm lime-earth chika plaster (interior curved Gojjo wall)
  const earthenPlaster = makeSet(res, 4, 2, 1.4, (_x, _y, u, v) => {
    const trowel = fbm(u * 8, v * 8, 4, 881);
    const sand = smoothNoise(u * 64, v * 64, 919);
    const fleck = hash2(Math.floor(u * 140), Math.floor(v * 140), 953) > 0.985 ? -18 : 0;

    const h = trowel * 0.7 + sand * 0.3;
    const r = 198 + trowel * 28 + sand * 10 + fleck;
    const g = 178 + trowel * 25 + sand * 9 + fleck;
    const b = 152 + trowel * 20 + sand * 8 + fleck;
    const rough = 0.84 + (1 - trowel) * 0.14;

    return { r, g, b, h, rough };
  });

  // 7. Handwoven Ethiopian cotton runner rug (shemma with olive & bronze tibeb edges)
  const shemmaRunner = makeSet(res, 1, 5, 1.8, (_x, _y, u, v) => {
    const warp = Math.sin(u * Math.PI * 160) * 0.5 + 0.5;
    const weft = Math.sin(v * Math.PI * 120) * 0.5 + 0.5;
    const weave = (warp + weft) * 0.5;
    const slub = fbm(u * 22, v * 18, 3, 1201);

    // Traditional tibeb border bands near left and right edges
    const edgeDist = Math.min(u, 1 - u);
    let r = 216 + weave * 14 + slub * 12;
    let g = 204 + weave * 14 + slub * 11;
    let b = 184 + weave * 12 + slub * 10;

    if (edgeDist > 0.06 && edgeDist < 0.14) {
      const diamond = Math.abs(((v * 10) % 1) - 0.5) + Math.abs(((edgeDist - 0.1) * 25));
      if (diamond < 0.75) {
        // Muted olive green & antique bronze motif
        r = 82 + weave * 18;
        g = 96 + weave * 18;
        b = 70 + weave * 12;
      } else {
        r = 176 + weave * 20;
        g = 140 + weave * 16;
        b = 84 + weave * 12;
      }
    } else if (edgeDist >= 0.045 && edgeDist <= 0.06) {
      r = 166;
      g = 128;
      b = 76;
    }

    const h = weave * 0.65 + slub * 0.35;
    const rough = 0.88 + (1 - weave) * 0.1;
    return { r, g, b, h, rough };
  });

  // 8. Brushed antique bronze hardware
  const antiqueBronze = makeSet(res, 2, 2, 0.9, (_x, _y, u, v) => {
    const brushed = smoothNoise(u * 14, v * 140, 1409);
    const patina = fbm(u * 12, v * 12, 3, 1511);

    const h = brushed * 0.6 + patina * 0.4;
    const r = 168 + brushed * 32 - patina * 24;
    const g = 132 + brushed * 26 - patina * 22;
    const b = 78 + brushed * 18 - patina * 16;
    const rough = 0.25 + patina * 0.18;
    return { r, g, b, h, rough };
  });

  const monogramLeft = createMonogramTexture("D", "left");
  const monogramRight = createMonogramTexture("L", "right");

  return {
    juniperWood,
    doorWood,
    thatchRoof,
    bambooWeave,
    basaltStone,
    earthenPlaster,
    shemmaRunner,
    antiqueBronze,
    monogramLeft,
    monogramRight,
    disposeAll: () => {
      juniperWood.dispose();
      doorWood.dispose();
      thatchRoof.dispose();
      bambooWeave.dispose();
      basaltStone.dispose();
      earthenPlaster.dispose();
      shemmaRunner.dispose();
      antiqueBronze.dispose();
      monogramLeft.dispose();
      monogramRight.dispose();
    },
  };
}
