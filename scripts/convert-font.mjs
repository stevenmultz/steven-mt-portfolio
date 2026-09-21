// scripts/convert-font.mjs
// Converts KK-Topo-Regular.otf to .woff2 for optimal web delivery.
// Run once: node scripts/convert-font.mjs
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '../public');

// ttf2woff2 works with OTF as well (OTF is a superset of TTF container format)
const { default: ttf2woff2 } = await import('ttf2woff2');

const otfBuffer = readFileSync(path.join(publicDir, 'KK-Topo-Regular.otf'));
const woff2Buffer = ttf2woff2(otfBuffer);
writeFileSync(path.join(publicDir, 'KK-Topo-Regular.woff2'), woff2Buffer);

console.log(`✅ KK-Topo-Regular.woff2 written (${woff2Buffer.length} bytes, was ${otfBuffer.length} bytes OTF)`);
