const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');
const path = require('path');
const fs = require('fs');

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const videos = [
  'website-service.mp4',
  'website-service-2.mp4',
  'mobile-service.mp4',
  'mobile-service-2.mp4'
];

const publicDir = path.join(__dirname, 'public');

async function trimVideo(videoName) {
  return new Promise((resolve, reject) => {
    const inputPath = path.join(publicDir, videoName);
    const outputPath = path.join(publicDir, 'trimmed-' + videoName);

    if (!fs.existsSync(inputPath)) {
      console.error('File not found: ' + inputPath);
      return resolve();
    }

    console.log('Trimming ' + videoName + '...');
    ffmpeg(inputPath)
      .setStartTime(0)
      .setDuration(5)
      .output(outputPath)
      .on('end', () => {
        console.log('Finished trimming ' + videoName + '. Replacing original...');
        fs.renameSync(outputPath, inputPath);
        resolve();
      })
      .on('error', (err) => {
        console.error('Error trimming ' + videoName + ':', err);
        reject(err);
      })
      .run();
  });
}

async function run() {
  for (const video of videos) {
    await trimVideo(video);
  }
  console.log('All videos trimmed successfully!');
}

run();
