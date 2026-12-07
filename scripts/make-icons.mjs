// Regenerates the favicon and app icons in /public from the "K" monogram.
// Run: node scripts/make-icons.mjs   (uses sharp, which ships with Astro)
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const mark = `
  <circle cx="23.4" cy="16.2" r="2.6" fill="#f0b08a"/>
  <g fill="none" stroke="#fbf8f3" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M11 8.6v14.8"/>
    <path d="M11.9 17.2 20 8.8"/>
    <path d="m14.9 14.4 6 8.9"/>
  </g>`;

// Rounded tile, same as public/favicon.svg.
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="#15131c"/>${mark}</svg>`;

// Full-bleed tile with the mark scaled into the platform safe zone
// (iOS rounds the corners itself; maskable icons get cropped to a circle).
const fullBleed = (scale) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#15131c"/><g transform="translate(16 16) scale(${scale}) translate(-16.6 -16)">${mark}</g></svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 32) * 1.5 }).resize(size, size).png().toBuffer();

/** Minimal ICO container holding PNG images (supported by every current browser). */
const ico = (images) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + images.length * 16;
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
};

const out = new URL('../public/', import.meta.url);

await writeFile(new URL('apple-touch-icon.png', out), await png(fullBleed(0.8), 180));
await writeFile(new URL('icon-192.png', out), await png(rounded, 192));
await writeFile(new URL('icon-512.png', out), await png(rounded, 512));
await writeFile(new URL('icon-maskable-512.png', out), await png(fullBleed(0.66), 512));
await writeFile(
  new URL('favicon.ico', out),
  ico([
    { size: 16, data: await png(rounded, 16) },
    { size: 32, data: await png(rounded, 32) },
    { size: 48, data: await png(rounded, 48) },
  ]),
);

console.log('Icons written to /public');
