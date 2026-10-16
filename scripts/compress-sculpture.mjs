/**
 * compress-sculpture.mjs
 * Strip textures + simplify horse_sculpture.glb (static mesh, no animations).
 * Uses meshoptimizer (if installed) for polygon reduction.
 * Run: node scripts/compress-sculpture.mjs
 */

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, draco, weld, simplify } from '@gltf-transform/functions';
import { stat } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');
const archiveSourceDir = join(__dirname, '..', 'archive', 'source');

function formatKB(b) { return (b / 1024).toFixed(1) + ' KB'; }
function formatMB(b) { return (b / 1024 / 1024).toFixed(2) + ' MB'; }
async function getSize(fp) { try { return (await stat(fp)).size; } catch { return 0; } }

// Optional meshoptimizer
let MeshoptSimplifier = null;
try {
  const m = await import('meshoptimizer');
  await m.MeshoptSimplifier.ready;
  MeshoptSimplifier = m.MeshoptSimplifier;
  console.log('✅ meshoptimizer ready');
} catch {
  console.log('ℹ️  meshoptimizer unavailable — skipping polygon simplification');
}

// Optional draco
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

const archivePath = join(archiveSourceDir, 'horse_sculpture-original.glb');
const publicOrigPath = join(sourceDir, 'horse_sculpture-original.glb');
const outputPath = join(sourceDir, 'horse_sculpture.glb');

const originalPath = (await getSize(archivePath)) > 0
  ? archivePath
  : (await getSize(publicOrigPath)) > 0
    ? publicOrigPath
    : outputPath;

const beforeSize = await getSize(originalPath);
if (beforeSize === 0) {
  console.log('⚠️  Skipped: horse_sculpture.glb source not found');
  process.exit(0);
}
console.log(`\n📦 horse_sculpture.glb from source (${originalPath}): ${formatMB(beforeSize)}`);

const document = await io.read(originalPath);
const root = document.getRoot();

const textures = root.listTextures();
const textureBytes = textures.reduce((sum, t) => sum + (t.getImage()?.byteLength ?? 0), 0);

// Disconnect textures from materials cleanly so prune() removes them without corrupting nodes
root.listMaterials().forEach((mat) => {
  mat.setBaseColorTexture(null);
  mat.setNormalTexture(null);
  mat.setOcclusionTexture(null);
  mat.setEmissiveTexture(null);
  mat.setMetallicRoughnessTexture(null);
  mat.setBaseColorFactor([0.6, 0.6, 0.6, 1.0]);
  mat.setRoughnessFactor(0.8);
  mat.setMetallicFactor(0.1);
});

if (textures.length > 0) {
  console.log(`   🗑️  Disconnected ${textures.length} textures (${formatKB(textureBytes)})`);
}

const transforms = [
  weld({ tolerance: 1e-4 }),
  dedup(),
];

if (MeshoptSimplifier) {
  console.log('   🔺 Simplifying to 35% polygons...');
  transforms.push(
    simplify({
      simplifier: MeshoptSimplifier,
      ratio: 0.35,
      error: 0.02,
    })
  );
}

transforms.push(prune());

if (enc) {
  console.log('   🗜️  Applying Draco compression...');
  transforms.push(draco());
}

await document.transform(...transforms);

const remainingTextures = document.getRoot().listTextures();
if (remainingTextures.length > 0) {
  remainingTextures.forEach((t) => t.dispose());
  await document.transform(prune());
}

await io.write(outputPath, document);

const afterSize = await getSize(outputPath);
const saved = beforeSize - afterSize;
console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${((saved / beforeSize) * 100).toFixed(1)}%)\n`);
