/**
 * compress-glb-v2.mjs
 * Optimize animated horse.glb specifically:
 * - resample: reduce animation keyframe data (biggest win for animated models)
 * - dedup: remove duplicate animation channels
 * - prune: remove unused data
 * Run: node scripts/compress-glb-v2.mjs
 */

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, resample, sparse, weld, draco } from '@gltf-transform/functions';
import { stat, copyFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');

function formatKB(bytes) { return (bytes / 1024).toFixed(1) + ' KB'; }
function formatMB(bytes) { return (bytes / 1024 / 1024).toFixed(2) + ' MB'; }
async function getSize(fp) { try { return (await stat(fp)).size; } catch { return 0; } }

// Load draco
let enc = null, dec = null;
try {
  const d = await import('draco3d');
  enc = await d.createEncoderModule();
  dec = await d.createDecoderModule();
  console.log('✅ draco3d ready');
} catch { console.log('ℹ️  draco3d unavailable'); }

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ ...(enc ? { 'draco3d.encoder': enc, 'draco3d.decoder': dec } : {}) });

// Re-read the ORIGINAL (pre-compression) to get maximum compression
const inputPath  = join(sourceDir, 'horse-original.glb');
const outputPath = join(sourceDir, 'horse.glb');

const beforeSize = await getSize(inputPath);
console.log(`\n📦 Re-compressing horse from original: ${formatMB(beforeSize)}`);

const document = await io.read(inputPath);

// Check animation info
const root = document.getRoot();
const anims = root.listAnimations();
console.log(`   Animations found: ${anims.length} (${anims.map(a => a.getName() || 'unnamed').join(', ')})`);

const transforms = [
  weld({ tolerance: 1e-4 }),  // Merge near-duplicate vertices
  dedup(),                     // Remove duplicate data blocks
  resample({ ready: Promise.resolve(), targetFps: 24 }), // Downsample animation from native fps to 24fps
  sparse(),                    // Store sparse animation channels (skip static frames)
  prune(),                     // Remove orphaned data
];

if (enc) transforms.push(draco());

await document.transform(...transforms);
await io.write(outputPath, document);

const afterSize = await getSize(outputPath);
const saved = beforeSize - afterSize;
console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${((saved/beforeSize)*100).toFixed(1)}%)\n`);
