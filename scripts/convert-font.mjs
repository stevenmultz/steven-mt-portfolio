// scripts/convert-font.mjs
// Converts KK-Topo-Regular.otf to .woff2 for optimal web delivery.
// Run once: node scripts/convert-font.mjs
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fontsDir = path.join(__dirname, '../public/fonts');
const inputPath = path.join(fontsDir, 'KK-Topo-Regular.otf');
const outputPath = path.join(fontsDir, 'KK-Topo-Regular.woff2');

if (!existsSync(inputPath)) {
  console.log(`ℹ️  Skipped: ${inputPath} not found (KK-Topo-Regular.woff2 already generated).`);
  process.exit(0);
}

const { default: ttf2woff2 } = await import('ttf2woff2');

const otfBuffer = readFileSync(inputPath);
const woff2Buffer = ttf2woff2(otfBuffer);
writeFileSync(outputPath, woff2Buffer);

console.log(`✅ KK-Topo-Regular.woff2 written (${woff2Buffer.length} bytes, was ${otfBuffer.length} bytes OTF)`);
