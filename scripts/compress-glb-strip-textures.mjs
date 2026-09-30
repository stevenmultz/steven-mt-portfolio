/**
 * compress-glb-strip-textures.mjs  (v2 — fixed)
 *
 * Root cause of previous error:
 *   Calling t.setImage(null) zeroed the image buffer but LEFT the Texture JSON
 *   node in place → GLTFLoader found "Image 0" with no URI/bufferView → crash.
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
import { stat, copyFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');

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
  const originalPath = join(sourceDir, 'horse-original.glb');
  const outputPath   = join(sourceDir, 'horse.glb');

  const beforeSize = await getSize(originalPath);
  console.log(`\n📦 horse.glb from original: ${formatMB(beforeSize)}`);

  const document = await io.read(originalPath);
  const root = document.getRoot();

  // Step 1: List textures for info only
  const textures = root.listTextures();
  let texBytes = textures.reduce((sum, t) => sum + (t.getImage()?.byteLength ?? 0), 0);
  console.log(`   📸 ${textures.length} texture(s) to remove (${formatKB(texBytes)} total)`);

  // Step 2: Disconnect all texture references from materials.
  //   DO NOT call t.setImage(null) — that corrupts the node.
  //   Just sever the material→texture link; prune() will then
  //   find the Texture nodes are orphaned and delete them cleanly.
  root.listMaterials().forEach(mat => {
    mat.setBaseColorTexture(null);
    mat.setNormalTexture(null);
    mat.setOcclusionTexture(null);
    mat.setEmissiveTexture(null);
    mat.setMetallicRoughnessTexture(null);
    // Set flat grey material to match what HorseHero.tsx does at runtime
    mat.setBaseColorFactor([0.6, 0.6, 0.6, 1.0]); // #999999
    mat.setRoughnessFactor(0.8);
    mat.setMetallicFactor(0.1);
  });

  // Step 3: Also check mesh primitives for direct texture references
  root.listMeshes().forEach(mesh => {
    mesh.listPrimitives().forEach(prim => {
      // Some extras/extensions may reference textures — clear them
      prim.setExtras({});
    });
  });

  // Step 4: Pipeline — prune() will now delete orphaned Texture & Image nodes
  const transforms = [
    weld({ tolerance: 1e-4 }),
    dedup(),
    resample({ ready: Promise.resolve(), targetFps: 24 }),
    sparse(),
    prune(),   // ← Removes orphaned Texture nodes since no material references them
  ];
  if (enc) {
    transforms.push(draco());
    console.log('   🗜️  Applying Draco compression...');
  }

  await document.transform(...transforms);

  // Verify textures are gone
  const remainingTextures = document.getRoot().listTextures();
  if (remainingTextures.length > 0) {
    console.log(`   ⚠️  ${remainingTextures.length} texture(s) still present after prune — forcing removal`);
    remainingTextures.forEach(t => t.dispose());
    // Re-prune after disposal
    await document.transform(prune());
  } else {
    console.log(`   ✅ All textures removed cleanly`);
  }

  await io.write(outputPath, document);

  const afterSize = await getSize(outputPath);
  const saved = beforeSize - afterSize;
  console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${((saved/beforeSize)*100).toFixed(1)}%)`);
}

console.log('\n🗜️  Stripping textures from horse.glb...');
await processHorse();
console.log('\n✨ Done!\n');
