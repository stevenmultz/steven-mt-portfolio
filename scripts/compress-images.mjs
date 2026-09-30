/**
 * compress-images.mjs
 * Compress all PNG/WebP thumbnails in /public using Sharp.
 * Converts PNG → WebP at 80% quality, max 900px wide.
 * Skips logos (kept as original).
 * Run: node scripts/compress-images.mjs
 */

import sharp from 'sharp';
import { readdir, rename, stat } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(__dirname, '..', 'public');

// Thumbnails to compress (large PNG/WEBP project images — not logos/fonts)
const TARGETS = [
  { input: 'dama.png',       output: 'dama.webp',       maxWidth: 900, quality: 78 },
  { input: 'gohte-new.png',  output: 'gohte-new.webp',  maxWidth: 900, quality: 78 },
  { input: 'assure.png',     output: 'assure.webp',      maxWidth: 900, quality: 78 },
  { input: 'hutama.png',     output: 'hutama.webp',      maxWidth: 900, quality: 78 },
  { input: 'daune.png',      output: 'daune.webp',       maxWidth: 900, quality: 78 },
  // Favicons — compress but keep as PNG (browser expects .png for favicon)
  { input: 'logo.png',       output: 'logo.png',         maxWidth: 64,  quality: 85, keepPng: true },
  { input: 'logo-black.png', output: 'logo-black.png',   maxWidth: 64,  quality: 85, keepPng: true },
];

function formatKB(bytes) {
  return (bytes / 1024).toFixed(1) + ' KB';
}

async function getSize(filePath) {
  try {
    const s = await stat(filePath);
    return s.size;
  } catch {
    return 0;
  }
}

async function main() {
  console.log('\n🗜️  Starting image compression...\n');
  let totalSaved = 0;

  for (const { input, output, maxWidth, quality, keepPng } of TARGETS) {
    const inputPath = join(publicDir, input);
    const outputPath = join(publicDir, output);
    const tempPath = outputPath + '.tmp';

    const beforeSize = await getSize(inputPath);
    if (beforeSize === 0) {
      console.log(`⚠️  Skipped: ${input} (not found)`);
      continue;
    }

    try {
      let pipeline = sharp(inputPath).resize({ width: maxWidth, withoutEnlargement: true });

      if (keepPng) {
        // Optimize PNG in-place
        await pipeline.png({ quality, compressionLevel: 9, effort: 10 }).toFile(tempPath);
      } else {
        // Convert to WebP
        await pipeline.webp({ quality, effort: 6 }).toFile(tempPath);
      }

      const afterSize = await getSize(tempPath);
      const saved = beforeSize - afterSize;
      totalSaved += saved;

      // Replace original with compressed
      await rename(tempPath, outputPath);

      // Remove original PNG if output is different file (e.g. dama.png → dama.webp)
      if (input !== output) {
        const { unlink } = await import('fs/promises');
        await unlink(inputPath).catch(() => {});
        console.log(`✅ ${input} → ${output}: ${formatKB(beforeSize)} → ${formatKB(afterSize)} (saved ${formatKB(saved)})`);
      } else {
        console.log(`✅ ${input}: ${formatKB(beforeSize)} → ${formatKB(afterSize)} (saved ${formatKB(saved)})`);
      }
    } catch (err) {
      console.error(`❌ Failed: ${input} —`, err.message);
    }
  }

  console.log(`\n🎉 Total saved: ${formatKB(totalSaved)}\n`);
  console.log('⚠️  Remember to update data.ts thumbnail paths:');
  console.log('   /dama.png → /dama.webp');
  console.log('   /gohte-new.png → /gohte-new.webp');
  console.log('   /assure.png → /assure.webp');
  console.log('   /hutama.png → /hutama.webp');
  console.log('   /daune.png → /daune.webp\n');
}

main().catch(console.error);
