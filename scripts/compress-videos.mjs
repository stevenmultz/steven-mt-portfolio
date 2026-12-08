/**
 * compress-videos.mjs
 * Re-encode the five Works card videos with ffmpeg-static.
 *
 * These loops sit full-viewport under a dark gradient, muted. H.264 Main
 * stays on the hardware decoder (lower battery use than VP9/AV1 on most
 * laptops and phones). 24 fps and 720p cap the decode work; CRF 30 is
 * enough under the overlay.
 *
 * Run: node scripts/compress-videos.mjs
 */

import ffmpegStatic from 'ffmpeg-static';
import { stat, rename, unlink } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(__dirname, '..', 'public');

function formatMB(b) { return (b / 1024 / 1024).toFixed(2) + ' MB'; }
function formatKB(b) { return (b / 1024).toFixed(1) + ' KB'; }
async function getSize(fp) { try { return (await stat(fp)).size; } catch { return 0; } }

console.log('🎬 FFmpeg binary:', ffmpegStatic);

const VIDEOS = [
  'video-hms-crt.mp4',
  'video-dama-crt.mp4',
  'video-daune-crt.mp4',
  'video-gohte-crt.mp4',
  'video-assurenex-crt.mp4',
];

function runFFmpeg(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ffmpegStatic, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', d => { stderr += d.toString(); });
    proc.on('close', code => {
      if (code === 0) resolve(stderr);
      else reject(new Error(`FFmpeg exited with code ${code}\n${stderr.slice(-500)}`));
    });
    proc.on('error', reject);
  });
}

async function compressVideo(filename) {
  const inputPath  = join(publicDir, filename);
  const tempPath   = join(publicDir, filename + '.tmp.mp4');

  const beforeSize = await getSize(inputPath);
  if (beforeSize === 0) {
    console.log(`\n⚠️  Skipped: ${filename} (not found)`);
    return;
  }

  console.log(`\n🎬 ${filename} (${formatMB(beforeSize)})`);

  try {
    await runFFmpeg([
      '-i', inputPath,
      '-map', '0:v:0',
      '-c:v', 'libx264',
      '-crf', '30',
      '-preset', 'slow',
      '-profile:v', 'main',
      '-level', '4.0',
      '-vf', 'fps=24,scale=\'min(1280,iw)\':-2:flags=lanczos',
      '-pix_fmt', 'yuv420p',
      '-an',
      '-dn',
      '-movflags', '+faststart',
      '-y',
      tempPath
    ]);

    const afterSize = await getSize(tempPath);

    if (afterSize >= beforeSize) {
      console.log(`   ⚠️  Compressed file (${formatMB(afterSize)}) is not smaller — keeping original`);
      await unlink(tempPath).catch(() => {});
      return;
    }

    const saved = beforeSize - afterSize;
    const pct = ((saved / beforeSize) * 100).toFixed(1);

    await rename(tempPath, inputPath);
    console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${pct}%)`);

  } catch (err) {
    await unlink(tempPath).catch(() => {});
    console.error(`   ❌ Failed:`, err.message.split('\n')[0]);
  }
}

console.log('\n🗜️  Starting video compression...');
console.log('   H.264 Main, 24 fps, max 1280px, CRF 30\n');

for (const video of VIDEOS) {
  await compressVideo(video);
}

// Summary
console.log('\n📊 Final sizes:');
for (const video of VIDEOS) {
  const size = await getSize(join(publicDir, video));
  if (size > 0) console.log(`   ${video}: ${formatMB(size)}`);
}
console.log('\n✨ Done.\n');
