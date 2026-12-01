// Generates the raster icons from the SVG logos (run: node scripts/make-icons.mjs)
//   public/apple-touch-icon.png  ← public/logo-badge.svg (180×180)
//   public/favicon.ico           ← public/favicon.svg (32×32 PNG-in-ICO)
//   public/logo-badge.png        ← public/logo-badge.svg (1080×1080, transparent corners — same as the Instagram avatar)
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const badge = await readFile('public/logo-badge.svg');
const fav = await readFile('public/favicon.svg');

// iOS masks the icon itself, so give it a full white square behind the badge.
await sharp(badge, { density: 600 }).resize(180, 180).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');
await sharp(badge, { density: 1200 }).resize(1080, 1080).png().toFile('public/logo-badge.png');

const png32 = await sharp(fav, { density: 600 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));
console.log('icons written');
