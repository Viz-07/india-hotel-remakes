const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const raw = 'sawant-palace/assets/raw';
const out = 'sawant-palace/assets/img';
fs.mkdirSync(out, { recursive: true });
const jobs = [
  ['hero-facade.webp', 'sawant-video-26.jpg', { extract: { left: 0, top: 0, width: 1700, height: 1080 }, resize: { width: 1700 } }, 84],
  ['hero-facade-sm.webp', 'sawant-video-26.jpg', { extract: { left: 0, top: 0, width: 1700, height: 1080 }, resize: { width: 960 } }, 80],
  ['lobby-portrait.webp', 'sawant-about-2-opt.jpg', { extract: { left: 530, top: 0, width: 980, height: 1225 }, resize: { width: 980 } }, 86],
  ['lobby-wide.webp', 'sawant-about-2-opt.jpg', { resize: { width: 1600 } }, 84],
  ['detail-gold.webp', 'sawant-about-1-opt.jpg', { resize: { width: 1200 } }, 84],
  ['suite-family.webp', 'sawant-room-card-1.png', { resize: { width: 900 } }, 86],
  ['suite-super.webp', 'sawant-room-card-2.png', { resize: { width: 900 } }, 86],
  ['suite-junior.webp', 'sawant-room-card-3.png', { resize: { width: 900 } }, 86],
  ['darbar.webp', 'sawant-banquet-opt.jpg', { resize: { width: 1600 } }, 84],
  ['boardroom.webp', 'sawant-corporate-opt.jpg', { resize: { width: 1600 } }, 84],
  ['terrace.webp', 'sawant-pool-opt.jpg', { resize: { width: 1600 } }, 84],
  ['pool.webp', 'sawant-pool-opt.jpg', { resize: { width: 1600 } }, 84],
  ['restaurant.webp', 'sawant-video-8.jpg', { extract: { left: 0, top: 0, width: 1720, height: 1080 }, resize: { width: 1600 } }, 84],
  ['og.jpg', 'sawant-video-26.jpg', { extract: { left: 0, top: 0, width: 1700, height: 892 }, resize: { width: 1200 } }, 82]
];
(async () => {
  for (const [name, src, ops, q] of jobs) {
    const file = path.join(raw, src);
    let img = sharp(file);
    if (ops.extract) img = img.extract(ops.extract);
    if (ops.resize) img = img.resize(ops.resize);
    const dest = path.join(out, name);
    if (name.endsWith('.webp')) await img.webp({ quality: q }).toFile(dest);
    else await img.jpeg({ quality: q, mozjpeg: true }).toFile(dest);
    const meta = await sharp(dest).metadata();
    console.log(name, meta.width + 'x' + meta.height, (fs.statSync(dest).size/1024).toFixed(0)+'KB');
  }
})();
