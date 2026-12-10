// Luo sovelluskuvakkeet (PNG) SVG-lähteestä. Ajo: node scripts/make-icons.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const mark = (fg = '#f4f4f2') => `
  <path d="M12.95 45 A22 22 0 1 1 51.05 45" fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round"/>
  <path d="M48.8 20.5 A22 22 0 0 1 51.05 45" fill="none" stroke="url(#r)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M32 34 L50.5 26" stroke="#ff3d2e" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="32" cy="34" r="5" fill="${fg}"/>`;
const defs = `<defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a2a"/><stop offset="1" stop-color="#ff8a3a"/></linearGradient>
<radialGradient id="bg" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="#1b1d22"/><stop offset="1" stop-color="#08090b"/></radialGradient></defs>`;

// Tavallinen: pyöristetty tausta, merkki 78 %
const icon = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${defs}
<rect width="64" height="64" rx="${pad ? 0 : 14}" fill="url(#bg)"/>
<g transform="translate(${pad ? 14.4 : 7} ${pad ? 13.4 : 6}) scale(${pad ? 0.55 : 0.78})">${mark()}</g></svg>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${defs}<rect width="64" height="64" rx="14" fill="#08090b"/><g transform="translate(4 3) scale(0.875)">${mark()}</g></svg>`;
writeFileSync('public/icons/favicon.svg', favicon);

for (const [name, size, maskable] of [['icon-192.png', 192, false], ['icon-512.png', 512, false], ['maskable-512.png', 512, true], ['maskable-192.png', 192, true]]) {
  await sharp(Buffer.from(icon(maskable))).resize(size, size).png().toFile(`public/icons/${name}`);
}
await sharp(Buffer.from(icon(false))).resize(180, 180).png().toFile('public/icons/apple-touch-icon.png');
console.log('Kuvakkeet luotu');
