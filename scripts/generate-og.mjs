import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { join } from 'path';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const outputPath = join(__dirname, '..', 'public', 'og-image.webp');

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0A0A0A"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#262626" stroke-width="1"/>
  <text x="100" y="270" font-family="sans-serif" font-weight="900" font-size="96" fill="#FFFFFF" letter-spacing="-2">MULA</text>
  <text x="100" y="340" font-family="sans-serif" font-weight="400" font-size="24" fill="#B4B8C5" letter-spacing="6">FULL-CYCLE DIGITAL STUDIO</text>
  <line x1="100" y1="380" x2="260" y2="380" stroke="#0047FF" stroke-width="4"/>
  <text x="100" y="440" font-family="sans-serif" font-weight="400" font-size="16" fill="#777777" letter-spacing="4">RESEARCH • DESIGN • BUILD</text>
  <text x="1100" y="550" font-family="sans-serif" font-weight="400" font-size="14" fill="#555555" text-anchor="end" letter-spacing="2">STEVENMULYA.COM</text>
</svg>
`;

await sharp(Buffer.from(svg))
  .webp({ quality: 90 })
  .toFile(outputPath);

console.log('OG image successfully created at', outputPath);
