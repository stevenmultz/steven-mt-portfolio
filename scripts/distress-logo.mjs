/**
 * scripts/distress-logo.mjs
 *
 * Replicates the Photoshop Hard Mix + Threshold distressed ink pipeline:
 *   1. Upscale base logo silhouette & apply Gaussian Blur (edge falloff)
 *   2. Generate a non-obvious random organic image (multi-octave smooth field)
 *      with configurable offsetX / offsetY ("move the image around")
 *   3. Add heavy noise + light Gaussian Blur to the texture
 *   4. Apply Hard Mix blend mode + Threshold (1-bit snap)
 *   5. Apply Gradient Map (map black/white to target color + transparency)
 *   6. Also export a 1-bit Hard Mix + Threshold alpha mask (`public/distress-mask.png`)
 *      so HTML text like `MULA` gets the exact same eroded ink style via CSS mask-image.
 *
 * Usage:
 *   node scripts/distress-logo.mjs [--seed=42] [--offsetX=0] [--offsetY=0] [--threshold=295]
 */

import sharp from 'sharp';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = join(__dirname, '..');
const publicDir = join(rootDir, 'public');

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, Number(v)];
  })
);

const SEED = Number.isFinite(args.seed) ? args.seed : 219;
const OFFSET_X = Number.isFinite(args.offsetX) ? args.offsetX : 64;
const OFFSET_Y = Number.isFinite(args.offsetY) ? args.offsetY : 38;
const BASE_BLUR = Number.isFinite(args.baseBlur) ? args.baseBlur : 5.0;
const TEXTURE_BLUR = Number.isFinite(args.textureBlur) ? args.textureBlur : 1.4;
const NOISE_AMOUNT = Number.isFinite(args.noise) ? args.noise : 240;
const THRESHOLD = Number.isFinite(args.threshold) ? args.threshold : 292;

const WORK_W = 512;
const WORK_H = 592;
const PAD = 32;
const INNER_W = WORK_W - PAD * 2;
const INNER_H = WORK_H - PAD * 2;

function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createOrganicField(w, h, gridSize, rng) {
  const cols = Math.ceil(w / gridSize) + 2;
  const rows = Math.ceil(h / gridSize) + 2;
  const grid = new Float32Array(cols * rows);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();

  const smoothstep = (t) => t * t * (3 - 2 * t);
  const out = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    const gy = y / gridSize;
    const y0 = Math.floor(gy);
    const fy = smoothstep(gy - y0);
    for (let x = 0; x < w; x++) {
      const gx = x / gridSize;
      const x0 = Math.floor(gx);
      const fx = smoothstep(gx - x0);

      const v00 = grid[y0 * cols + x0];
      const v10 = grid[y0 * cols + (x0 + 1)];
      const v01 = grid[(y0 + 1) * cols + x0];
      const v11 = grid[(y0 + 1) * cols + (x0 + 1)];

      const top = v00 + (v10 - v00) * fx;
      const bot = v01 + (v11 - v01) * fx;
      out[y * w + x] = top + (bot - top) * fy;
    }
  }
  return out;
}

async function main() {
  const rng = createRng(SEED);

  // 1. Load base logo alpha, upscale & pad, then apply Gaussian Blur
  const { data: logoAlphaBuf } = await sharp(join(publicDir, 'logo.png'))
    .ensureAlpha()
    .extractChannel(3)
    .toColourspace('b-w')
    .resize(INNER_W, INNER_H, { kernel: 'lanczos3' })
    .extend({
      top: PAD,
      bottom: PAD,
      left: PAD,
      right: PAD,
      background: '#000000',
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data: blurredBaseBuf, info: baseInfo } = await sharp(logoAlphaBuf, {
    raw: { width: WORK_W, height: WORK_H, channels: 1 },
  })
    .blur(BASE_BLUR)
    .raw()
    .toBuffer({ resolveWithObject: true });

  // 2. Generate non-obvious random organic image (4 octaves) + heavy noise, shifted by (OFFSET_X, OFFSET_Y)
  const f1 = createOrganicField(WORK_W + 256, WORK_H + 256, 84, rng);
  const f2 = createOrganicField(WORK_W + 256, WORK_H + 256, 32, rng);
  const f3 = createOrganicField(WORK_W + 256, WORK_H + 256, 12, rng);
  const f4 = createOrganicField(WORK_W + 256, WORK_H + 256, 5, rng);

  const rawTexBuf = Buffer.alloc(WORK_W * WORK_H);
  const ox = ((OFFSET_X % 256) + 256) % 256;
  const oy = ((OFFSET_Y % 256) + 256) % 256;
  const stride = WORK_W + 256;

  for (let y = 0; y < WORK_H; y++) {
    for (let x = 0; x < WORK_W; x++) {
      const idx = (y + oy) * stride + (x + ox);
      const organic = f1[idx] * 0.40 + f2[idx] * 0.30 + f3[idx] * 0.20 + f4[idx] * 0.10;
      const noise = (rng() - 0.5) * (NOISE_AMOUNT / 255);
      const val = Math.max(0, Math.min(255, Math.round((organic + noise) * 255)));
      rawTexBuf[y * WORK_W + x] = val;
    }
  }

  // 3. Apply light Gaussian Blur to the noisy texture
  const { data: blurredTexBuf, info: texInfo } = await sharp(rawTexBuf, {
    raw: { width: WORK_W, height: WORK_H, channels: 1 },
  })
    .blur(TEXTURE_BLUR)
    .raw()
    .toBuffer({ resolveWithObject: true });

  // 4. Hard Mix + Threshold + Gradient Map
  //    Threshold > 255 lets dark organic patches erode the interior as well as the edges
  const makeColoredPng = async (r, g, b, outPath, targetW, targetH) => {
    const rgba = Buffer.alloc(WORK_W * WORK_H * 4);
    for (let i = 0; i < WORK_W * WORK_H; i++) {
      const base = blurredBaseBuf[i * baseInfo.channels];
      const tex = blurredTexBuf[i * texInfo.channels];
      const x = i % WORK_W;
      const y = Math.floor(i / WORK_W);
      const insideSafeBounds = x >= PAD + 3 && x < WORK_W - PAD - 3 && y >= PAD + 3 && y < WORK_H - PAD - 3;
      const on = insideSafeBounds && base + tex >= THRESHOLD && base > 24;
      const p = i * 4;
      rgba[p] = r;
      rgba[p + 1] = g;
      rgba[p + 2] = b;
      rgba[p + 3] = on ? 255 : 0;
    }

    await sharp(rgba, { raw: { width: WORK_W, height: WORK_H, channels: 4 } })
      .extract({ left: PAD, top: PAD, width: INNER_W, height: INNER_H })
      .resize(targetW, targetH, { kernel: 'lanczos3' })
      .png({ compressionLevel: 9 })
      .toFile(outPath);
  };

  // Light off-white (#EAEAE6) for dark Navbar & dark-mode favicon
  const outLight = join(publicDir, 'logo-distressed.png');
  await makeColoredPng(0xea, 0xea, 0xe6, outLight, 256, 296);

  // Matte black (#111111) for light-mode favicon
  const outDark = join(publicDir, 'logo-distressed-black.png');
  await makeColoredPng(0x11, 0x11, 0x11, outDark, 64, 74);

  // 5. Export 1-bit Hard Mix + Threshold alpha mask for MULA text (`mask-image`)
  const maskW = 512;
  const maskH = 160;
  const maskRgba = Buffer.alloc(maskW * maskH * 4);
  for (let y = 0; y < maskH; y++) {
    for (let x = 0; x < maskW; x++) {
      const tex = blurredTexBuf[((y + 120) * WORK_W + x) * texInfo.channels];
      // Keep ~78% ink coverage with sharp 1-bit organic pores & edge breaks
      const on = tex >= 82;
      const p = (y * maskW + x) * 4;
      maskRgba[p] = 255;
      maskRgba[p + 1] = 255;
      maskRgba[p + 2] = 255;
      maskRgba[p + 3] = on ? 255 : 0;
    }
  }
  const outMask = join(publicDir, 'distress-mask.png');
  await sharp(maskRgba, { raw: { width: maskW, height: maskH, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(outMask);

  console.log(`✅ Generated distressed assets (seed=${SEED}, offset=(${OFFSET_X}, ${OFFSET_Y}), threshold=${THRESHOLD})`);
  console.log(`   - ${outLight}`);
  console.log(`   - ${outDark}`);
  console.log(`   - ${outMask}`);
}

await main();
