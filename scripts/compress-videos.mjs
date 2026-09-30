/**
 * compress-videos.mjs
 * Compress all CRT video assets using ffmpeg-static (no system FFmpeg needed).
 *
 * Strategy for background/hero videos:
 * - CRF 28 (good quality-to-size ratio for background use)
 * - Scale max 1280px wide (above that is overkill for bg video)
 * - Strip audio (-an) — all videos are muted in the player anyway
 * - faststart — allows video to play before fully downloaded
 * - yuv420p — maximum browser compatibility
 *
 * Run: node scripts/compress-videos.mjs
 */

import ffmpegStatic from 'ffmpeg-static';
import { createRequire } from 'module';
import { stat, rename, copyFile, mkdir } from 'fs/promises';
import { join, basename } from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(__dirname, '..', 'public');
const backupDir = join(publicDir, 'video-originals');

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
  const backupPath = join(backupDir, filename);

  const beforeSize = await getSize(inputPath);
  if (beforeSize === 0) {
    console.log(`\n⚠️  Skipped: ${filename} (not found)`);
    return;
  }

  console.log(`\n🎬 ${filename} (${formatMB(beforeSize)})`);

  // Check if already backed up (skip re-backup on repeated runs)
  const backupExists = (await getSize(backupPath)) > 0;

  try {
    await runFFmpeg([
      '-i', inputPath,
      // Video codec
      '-c:v', 'libx264',
      '-crf', '28',           // Quality: 18=best, 51=worst. 28 = good for background video
      '-preset', 'slow',      // Slower encode = smaller file (one-time cost)
      '-profile:v', 'main',   // Better compression than baseline
      '-level', '4.0',
      // Scale: max 1280px wide, preserve aspect ratio, ensure even dimensions
      '-vf', 'scale=\'min(1280,iw)\':-2:flags=lanczos',
      '-pix_fmt', 'yuv420p',  // Max browser compatibility
      // Audio
      '-an',                  // Strip audio (all videos are muted)
      // Streaming
      '-movflags', '+faststart', // Move moov atom to start for streaming
      // Output
      '-y',                   // Overwrite without asking
      tempPath
    ]);

    const afterSize = await getSize(tempPath);
    
    // Sanity check: reject if output is larger than input (shouldn't happen but defensive)
    if (afterSize >= beforeSize) {
      console.log(`   ⚠️  Compressed file (${formatMB(afterSize)}) is not smaller — keeping original`);
      const { unlink } = await import('fs/promises');
      await unlink(tempPath).catch(() => {});
      return;
    }

    const saved = beforeSize - afterSize;
    const pct = ((saved / beforeSize) * 100).toFixed(1);

    // Backup original before overwrite
    if (!backupExists) {
      await copyFile(inputPath, backupPath);
      console.log(`   💾 Original backed up to video-originals/${filename}`);
    }

    // Replace with compressed
    await rename(tempPath, inputPath);
    console.log(`   ✅ ${formatMB(beforeSize)} → ${formatMB(afterSize)} (saved ${formatKB(saved)} / ${pct}%)`);

  } catch (err) {
    // Clean up temp file if it exists
    const { unlink } = await import('fs/promises');
    await unlink(tempPath).catch(() => {});
    console.error(`   ❌ Failed:`, err.message.split('\n')[0]);
  }
}

// Create backup directory if needed
await mkdir(backupDir, { recursive: true });

console.log('\n🗜️  Starting video compression...');
console.log('   (This will take a few minutes per video due to slow preset)\n');

for (const video of VIDEOS) {
  await compressVideo(video);
}

// Summary
console.log('\n📊 Final sizes:');
for (const video of VIDEOS) {
  const size = await getSize(join(publicDir, video));
  if (size > 0) console.log(`   ${video}: ${formatMB(size)}`);
}
console.log('\n✨ Done! Originals backed up in public/video-originals/\n');
