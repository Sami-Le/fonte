// Régénère les icônes : node icons.mjs
import sharp from 'sharp';
const U = (2 * Math.PI * 160) / 100; // sharp ignore pathLength : on compte en vraies longueurs
const arc = (from, len, c) => `<circle cx="256" cy="256" r="160" fill="none" stroke="${c}" stroke-width="40" stroke-dasharray="${len * U} 9999" stroke-dashoffset="${-from * U}" transform="rotate(-90 256 256)"/>`;
const svg = (r, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#1c55cf"/><stop offset=".62" stop-color="#5db9f7"/><stop offset=".78" stop-color="#c4f0fd"/><stop offset=".78" stop-color="#ffe9b8"/><stop offset=".86" stop-color="#fff3d2"/><stop offset=".86" stop-color="#6fdfe8"/><stop offset="1" stop-color="#c8f8f4"/></linearGradient><linearGradient id="m" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#b9c1ca"/></linearGradient></defs>
<rect width="512" height="512" rx="${r}" fill="url(#s)"/><g transform="translate(256 256) scale(${k}) translate(-256 -256)"><circle cx="256" cy="256" r="200" fill="url(#m)"/><circle cx="256" cy="256" r="182" fill="#3f6fe0"/>
${arc(.5, 24, '#ffd84a')}${arc(26, 28, '#ff8f3c')}${arc(55.5, 16, '#ef4f5f')}<circle cx="256" cy="256" r="138" fill="#fff"/><circle cx="256" cy="256" r="126" fill="#4cc3e4"/><circle cx="256" cy="256" r="110" fill="#fff"/>
<g fill="#2f5fe0"><rect x="172" y="245" width="168" height="22" rx="6"/><rect x="186" y="206" width="30" height="100" rx="10"/><rect x="296" y="206" width="30" height="100" rx="10"/><rect x="222" y="222" width="18" height="68" rx="7"/><rect x="272" y="222" width="18" height="68" rx="7"/></g></g></svg>`;
for (const [f, s, r, k] of [['icon-192', 192, 110, 1.05], ['icon-512', 512, 110, 1.05], ['icon-maskable', 512, 0, .84]])
  await sharp(Buffer.from(svg(r, k))).resize(s).png().toFile(`${process.argv[2] || 'public'}/${f}.png`);
