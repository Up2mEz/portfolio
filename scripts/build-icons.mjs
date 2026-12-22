/**
 * Builds the PNG and ICO icons from public/icon-ts.svg.
 * Run by hand after changing that file: node scripts/build-icons.mjs
 * sharp is installed with Next.js.
 */
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const svg = await readFile('public/icon-ts.svg', 'utf8');
const png = (source, size) =>
  sharp(Buffer.from(source), { density: 72 * (size / 64) * 4 }).resize(size, size).png().toBuffer();

// iOS cuts the corners itself and paints transparency black, so its icon fills the square.
const square = svg.replace(/<circle[^>]*\/>/, '<rect width="64" height="64" fill="url(#g)"/>');
await writeFile('public/apple-touch-icon.png', await png(square, 180));

// An ICO file is a small directory followed by the PNG images.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(svg, size)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(sizes[i], at);
  header.writeUInt8(sizes[i], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(image.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...images]));
