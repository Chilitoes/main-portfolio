// The phone pictures of phone.py as AVIF: lighter files that stay closer to the full-size originals. Needs `sharp`.
//   NODE_PATH=<node_modules with sharp> node scripts/draft-room/phone-avif.js [repo folder] [picture ...]   (about 20 s each)
const sharp = require('sharp'), fs = require('fs'), path = require('path');
const S = path.join(process.argv[2] || '.', 'room/'), Q = { 'city/signs': 50, 'city/facade': 48, 'city/rooms': 55 };
const kb = (f) => fs.statSync(f).size >> 10;
(async () => {
  const all = [...'abcdefgh'].map((k) => 'map/' + k).concat('city/rooms', 'city/facade', 'city/signs');
  for (const n of process.argv.length > 3 ? process.argv.slice(3) : all) {
    const { width, height } = await sharp(S + n + '-s.webp').metadata();
    await sharp(S + n + '.webp').removeAlpha().resize(width, height, { kernel: 'lanczos3', fit: 'fill' }).avif({ quality: Q[n] || 60, effort: 6, chromaSubsampling: '4:4:4' }).toFile(S + n + '-s.avif');
    console.log(n, 'webp', kb(S + n + '-s.webp'), 'avif', kb(S + n + '-s.avif'));
  }
})();
