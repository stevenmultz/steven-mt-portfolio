import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputPath = path.join(__dirname, "../public/logo-assurenex.webp");
const outputPath = path.join(__dirname, "../public/logo-assurenex-compressed.webp");

const before = fs.statSync(inputPath).size;

await sharp(inputPath)
  .resize({ width: 400, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(outputPath);

const after = fs.statSync(outputPath).size;
console.log(`logo-assurenex.webp: ${(before/1024).toFixed(1)}KB -> ${(after/1024).toFixed(1)}KB (${Math.round((1 - after/before) * 100)}% reduction)`);
console.log("Compressed file saved as: logo-assurenex-compressed.webp");
