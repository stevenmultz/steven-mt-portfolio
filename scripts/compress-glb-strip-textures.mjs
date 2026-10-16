/**
 * compress-glb-strip-textures.mjs  (v2 — fixed)
 *
 * Correct approach:
 *   1. Disconnect textures from materials (setXxxTexture(null))
 *   2. Let prune() remove the now-orphaned Texture nodes entirely
 *   3. Never touch t.setImage() — let gltf-transform handle cleanup
 *
 * Result: GLB has zero texture entries, zero image buffers.
 *
 * Run: node scripts/compress-glb-strip-textures.mjs
 */

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, draco, weld, resample, sparse } from '@gltf-transform/functions';
import { stat } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');
const archiveSourceDir = join(__dirname, '..', 'archive', 'source');

function formatKB(b) { return (b / 1024).toFixed(1) + ' KB'; }
function formatMB(b) { return (b / 1024 / 1024).toFixed(2) + ' MB'; }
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

async function processHorse() {
  const archivePath = join(archiveSourceDir, 'horse-original.glb');
  const publicOrigPath = join(sourceDir, 'horse-original.glb');
  const outputPath = join(sourceDir, 'horse.glb');

  const originalPath = (await getSize(archivePath)) > 0
    ? archivePath
    : (await getSize(publicOrigPath)) > 0
      ? publicOrigPath
      : outputPath;

  const beforeSize = await getSize(originalPath);
  if (beforeSize === 0) {
    console.log('⚠️  Skipped: horse.glb source not found');
    return;
  }
  console.log(`\n📦 horse.glb from source (${originalPath}): ${formatMB(beforeSize)}`);

  const document = await io.read(originalPath);
  const root = document.getRoot();

  const textures = root.listTextures();
  const texBytes = textures.reduce((sum, t) => sum + (t.getImage()?.byteLength ?? 0), 0);
  console.log(`   📸 ${textures.length} texture(s) to remove (${formatKB(texBytes)} total)`);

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

  root.listMeshes().forEach((mesh) => {
    mesh.listPrimitives().forEach((prim) => {
      prim.setExtras({});
    });
  });

  const transforms = [
    weld({ tolerance: 1e-4 }),
    dedup(),
    resample({ ready: Promise.resolve(), targetFps: 24 }),
    sparse(),
    prune(),
  ];
  if (enc) {
    transforms.push(draco());
    console.log('   🗜️  Applying Draco compression...');
  }

  await document.transform(...transforms);

  const remainingTextures = document.getRoot().listTextures();
  if (remainingTextures.length > 0) {
    console.log(`   ⚠️  ${remainingTextures.length} texture(s) still present after prune — forcing removal`);
    remainingTextures.forEach((t) => t.dispose());
    await document.transform(prune());
  } else {
    console.log('   ✅ All textures removed cleanly');
  }

  await io.write(outputPath, document);

  const afterSize = await getSize(outputPath);
  const saved = beforeSize - afterSize;
  console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${((saved / beforeSize) * 100).toFixed(1)}%)`);
}

console.log('\n🗜️  Stripping textures from horse.glb...');
await processHorse();
console.log('\n✨ Done!\n');
