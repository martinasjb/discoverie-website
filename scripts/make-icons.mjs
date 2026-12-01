// Generates public/apple-touch-icon.png from public/favicon.svg (run: node scripts/make-icons.mjs)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const svg = (await readFile('public/favicon.svg', 'utf8')).replace(/<style>[\s\S]*?<\/style>/, '<style>.bg{fill:#121a2c}.d{stroke:#f6f0e6}</style>');
await sharp(Buffer.from(svg), { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('apple-touch-icon.png written');
