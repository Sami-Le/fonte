// Régénère les icônes : node icons.mjs
import sharp from 'sharp';
const svg = (r, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${r}" fill="#1b2733"/>
<g transform="translate(256 256) scale(${k}) translate(-256 -256)"><rect x="40" y="240" width="432" height="32" rx="6" fill="#b9c3cc"/>
<rect x="86" y="96" width="62" height="320" rx="16" fill="#cf2e2e"/><rect x="156" y="136" width="44" height="240" rx="13" fill="#f0b400"/>
<rect x="364" y="96" width="62" height="320" rx="16" fill="#cf2e2e"/><rect x="312" y="136" width="44" height="240" rx="13" fill="#f0b400"/></g></svg>`;
for (const [f, s, r, k] of [['icon-192', 192, 110, .9], ['icon-512', 512, 110, .9], ['icon-maskable', 512, 0, .7]])
  await sharp(Buffer.from(svg(r, k))).resize(s).png().toFile(`public/${f}.png`);
