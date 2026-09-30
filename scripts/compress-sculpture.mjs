/**
 * compress-sculpture.mjs
 * Strip textures + simplify horse_sculpture.glb (static mesh, no animations).
 * Uses meshoptimizer for aggressive polygon reduction.
 * Run: node scripts/compress-sculpture.mjs
 */

import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, draco, weld, simplify, quantize } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { stat } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const sourceDir = join(__dirname, '..', 'public', 'source');

function formatKB(b) { return (b / 1024).toFixed(1) + ' KB'; }
function formatMB(b) { return (b / 1024 / 1024).toFixed(2) + ' MB'; }
async function getSize(fp) { try { return (await stat(fp)).size; } catch { return 0; } }

// Wait for meshopt
await MeshoptSimplifier.ready;
console.log('✅ meshoptimizer ready');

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

const originalPath = join(sourceDir, 'horse_sculpture-original.glb');
const outputPath   = join(sourceDir, 'horse_sculpture.glb');

const beforeSize = await getSize(originalPath);
console.log(`\n📦 horse_sculpture.glb from original: ${formatMB(beforeSize)}`);

const document = await io.read(originalPath);
const root = document.getRoot();

// Strip unused textures (sculpture only shows flat grey in our code)
const textures = root.listTextures();
let textureBytes = 0;
textures.forEach(t => {
  const img = t.getImage();
  textureBytes += img ? img.byteLength : 0;
  t.setImage(null);
});

root.listMaterials().forEach(mat => {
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
  console.log(`   🗑️  Stripped ${textures.length} textures (${formatKB(textureBytes)})`);
}

const transforms = [
  weld({ tolerance: 1e-4 }),
  dedup(),
  simplify({
    simplifier: MeshoptSimplifier,
    ratio: 0.35,   // Keep 35% of polygons — static sculpture, aggressive reduction OK
    error: 0.02,
  }),
  prune(),
];

if (enc) transforms.push(draco());

console.log('   🔺 Simplifying to 35% polygons...');
if (enc) console.log('   🗜️  Applying Draco compression...');

await document.transform(...transforms);
await io.write(outputPath, document);

const afterSize = await getSize(outputPath);
const saved = beforeSize - afterSize;
console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${((saved/beforeSize)*100).toFixed(1)}%)\n`);
