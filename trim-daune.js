const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');
const path = require('path');
const fs = require('fs');

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const publicDir = path.join(__dirname, 'public');
const videoName = 'video-daune.mp4';

async function trimVideo() {
  return new Promise((resolve, reject) => {
    const inputPath = path.join(publicDir, videoName);
    const outputPath = path.join(publicDir, 'trimmed-' + videoName);

    if (!fs.existsSync(inputPath)) {
      console.error('File not found: ' + inputPath);
      return resolve();
    }

    console.log('Trimming ' + videoName + ' to 5 seconds...');
    ffmpeg(inputPath)
      .setStartTime(0)
      .setDuration(5)
      .output(outputPath)
      .on('end', () => {
        console.log('Finished trimming. Replacing original...');
        fs.renameSync(outputPath, inputPath);
        resolve();
      })
      .on('error', (err) => {
        console.error('Error trimming:', err);
        reject(err);
      })
      .run();
  });
}

trimVideo().then(() => console.log('Done!'));
