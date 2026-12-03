// Generates public/favicon.ico (16 + 32) and public/apple-touch-icon.png (180)
// from public/favicon.svg.  Run with: npm run icons
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url));
const PLUM = '#22002d';

const png = (size) =>
  sharp(svg, { density: 384 }).resize(size, size).png().toBuffer();

// sharp can't write .ico, but an ICO file can simply wrap PNG images.
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);                 // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);                    // width
    e.writeUInt8(size, 1);                    // height
    e.writeUInt16LE(1, 4);                    // colour planes
    e.writeUInt16LE(32, 6);                   // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const out = (name) => new URL(`../public/${name}`, import.meta.url);

await writeFile(out('favicon.ico'), ico([
  { size: 16, data: await png(16) },
  { size: 32, data: await png(32) },
]));

// iOS rounds the corners itself and dislikes transparency: flatten onto solid plum.
await writeFile(out('apple-touch-icon.png'),
  await sharp(svg, { density: 384 }).resize(180, 180).flatten({ background: PLUM }).png().toBuffer());

console.log('Wrote favicon.ico and apple-touch-icon.png');
