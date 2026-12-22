// Régénère les icônes : node icons.mjs
import sharp from 'sharp';
const arc = (from, len, c) => `<circle cx="256" cy="256" r="196" fill="none" stroke="${c}" stroke-width="44" pathLength="100" stroke-dasharray="${len} 100" stroke-dashoffset="${-from}" transform="rotate(-90 256 256)"/>`;
const svg = (r, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><radialGradient id="h" cx=".38" cy=".3" r=".85"><stop stop-color="#fbfdf7"/><stop offset="1" stop-color="#a9c193"/></radialGradient></defs>
<rect width="512" height="512" rx="${r}" fill="#dfead3"/><g transform="translate(256 256) scale(${k}) translate(-256 -256)"><circle cx="256" cy="256" r="228" fill="#14301f"/>
${arc(1, 24, '#f1f7e8')}${arc(27, 28, '#a9cb8a')}${arc(57, 14, '#c8371f')}<circle cx="256" cy="256" r="118" fill="url(#h)"/><circle cx="256" cy="256" r="34" fill="#14301f"/></g></svg>`;
for (const [f, s, r, k] of [['icon-192', 192, 110, .92], ['icon-512', 512, 110, .92], ['icon-maskable', 512, 0, .74]])
  await sharp(Buffer.from(svg(r, k))).resize(s).png().toFile(`public/${f}.png`);
