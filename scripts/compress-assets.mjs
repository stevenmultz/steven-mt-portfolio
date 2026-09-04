import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '../public');
const sourceDir = path.join(publicDir, 'source');

const videos = [
  'video-hms-crt.mp4',
  'video-dama-crt.mp4',
  'video-daune-crt.mp4',
  'video-gohte-crt.mp4',
  'video-assurenex-crt.mp4'
];

const glbs = [
  'horse.glb',
  'horse_sculpture.glb'
];

console.log('Starting asset compression...');
console.log('Note: This requires ffmpeg to be installed on your system.');

// Compress Videos
for (const video of videos) {
  const input = path.join(publicDir, video);
  const output = path.join(publicDir, video.replace('.mp4', '-opt.mp4'));
  if (fs.existsSync(input)) {
    console.log(`Compressing ${video}...`);
    try {
      execSync(`ffmpeg -y -i "${input}" -c:v libx264 -crf 28 -preset slow "${output}"`, { stdio: 'inherit' });
      // Uncomment to auto-replace
      // fs.renameSync(output, input);
    } catch (e) {
      console.error(`Failed to compress ${video}. Is ffmpeg installed?`);
    }
  }
}

// Compress GLBs
for (const glb of glbs) {
  const input = path.join(sourceDir, glb);
  const output = path.join(sourceDir, glb.replace('.glb', '-opt.glb'));
  if (fs.existsSync(input)) {
    console.log(`Compressing ${glb}...`);
    try {
      execSync(`npx gltf-pipeline -i "${input}" -o "${output}" --draco.compressMeshes`, { stdio: 'inherit' });
      // Uncomment to auto-replace
      // fs.renameSync(output, input);
    } catch (e) {
      console.error(`Failed to compress ${glb}.`);
    }
  }
}

console.log('Compression finished!');
