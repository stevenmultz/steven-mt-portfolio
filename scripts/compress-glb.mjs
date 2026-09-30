/**
 * compress-glb.mjs
 * Compress horse.glb and horse_sculpture.glb using @gltf-transform.
 * Applies: dedup + prune + simplify (if meshoptimizer available) + draco compression.
 * Run: node scripts/compress-glb.mjs
 */

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import {
  dedup,
  prune,
  simplify,
  draco,
  weld,
} from '@gltf-transform/functions';
import { stat, copyFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');

function formatMB(bytes) {
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}
function formatKB(bytes) {
  return (bytes / 1024).toFixed(1) + ' KB';
}

async function getSize(filePath) {
  try { return (await stat(filePath)).size; } catch { return 0; }
}

// Try to load meshoptimizer for simplification
let MeshoptSimplifier = null;
try {
  const mod = await import('meshoptimizer');
  await mod.MeshoptSimplifier.ready;
  MeshoptSimplifier = mod.MeshoptSimplifier;
  console.log('✅ meshoptimizer ready — simplification enabled');
} catch {
  console.log('ℹ️  meshoptimizer not available — skipping simplification (still applies dedup/prune/draco)');
}

// Try to load draco encoder
let dracoEncoder = null;
let dracoDecoder = null;
try {
  const draco3d = await import('draco3d');
  dracoEncoder = await draco3d.createEncoderModule();
  dracoDecoder = await draco3d.createDecoderModule();
  console.log('✅ draco3d ready — Draco compression enabled');
} catch {
  console.log('ℹ️  draco3d not available — skipping Draco (still applies dedup/prune)');
}

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    ...(dracoEncoder ? { 'draco3d.encoder': dracoEncoder } : {}),
    ...(dracoDecoder ? { 'draco3d.decoder': dracoDecoder } : {}),
  });

const TARGETS = [
  {
    input: 'horse.glb',
    // Animated mesh: be conservative with simplification to preserve skinning
    simplifyRatio: 0.6,
    simplifyError: 0.01,
  },
  {
    input: 'horse_sculpture.glb',
    // Static mesh: more aggressive
    simplifyRatio: 0.45,
    simplifyError: 0.015,
  },
];

async function compress(target) {
  const inputPath = join(sourceDir, target.input);
  const backupPath = join(sourceDir, target.input.replace('.glb', '-original.glb'));

  const beforeSize = await getSize(inputPath);
  if (beforeSize === 0) {
    console.log(`\n⚠️  Skipped: ${target.input} (not found)`);
    return;
  }

  // Skip if already backed up (already ran once)
  const backupExists = (await getSize(backupPath)) > 0;

  console.log(`\n📦 ${target.input} (${formatMB(beforeSize)})`);

  try {
    const document = await io.read(inputPath);

    const transforms = [
      weld(),       // Merge duplicate vertices before simplification
      dedup(),      // Remove duplicate accessors/textures/materials
      prune(),      // Remove unused nodes/meshes/materials
    ];

    if (MeshoptSimplifier) {
      transforms.push(
        simplify({
          simplifier: MeshoptSimplifier,
          ratio: target.simplifyRatio,
          error: target.simplifyError,
        })
      );
      console.log(`   🔺 Simplifying mesh to ${(target.simplifyRatio * 100).toFixed(0)}% polygons...`);
    }

    if (dracoEncoder) {
      transforms.push(draco());
      console.log(`   🗜️  Applying Draco compression...`);
    }

    await document.transform(...transforms);

    // Backup original before overwrite (only on first run)
    if (!backupExists) {
      await copyFile(inputPath, backupPath);
      console.log(`   💾 Original backed up as: ${target.input.replace('.glb', '-original.glb')}`);
    }

    await io.write(inputPath, document);

    const afterSize = await getSize(inputPath);
    const saved = beforeSize - afterSize;
    const pct = ((saved / beforeSize) * 100).toFixed(1);
    console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${pct}%)`);
  } catch (err) {
    console.error(`   ❌ Failed:`, err.message);
    if (err.stack) console.error(err.stack.split('\n').slice(0, 3).join('\n'));
  }
}

console.log('\n🗜️  Starting GLB compression...\n');

for (const target of TARGETS) {
  await compress(target);
}

console.log('\n✨ Done!\n');
