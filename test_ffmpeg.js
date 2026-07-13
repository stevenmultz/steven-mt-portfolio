const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');

console.log('ffmpeg path:', ffmpegStatic);
ffmpeg.setFfmpegPath(ffmpegStatic);

ffmpeg('public/video-gohte-crt.webm')
  .screenshots({
    timestamps: [0.1],
    filename: 'public/video-gohte-poster.webp',
    folder: '.',
    size: '1280x720'
  })
  .on('end', function() {
    console.log('Screenshot taken successfully');
  })
  .on('error', function(err) {
    console.log('An error occurred: ' + err.message);
  });
