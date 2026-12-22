// Dessins de l'interface : tout est tracé ici, sans image externe.
let gid = 0;
const B = '#3f86d8', D = '#2a62b8', L = '#9fd0f7', O = '#f29a38';
const SCENES = {
  matin: `<path d="M48 34h44c0 16-9 24-22 24s-22-8-22-24z" fill="${B}"/><path d="M48 34h44l-1 6H49z" fill="${L}"/><ellipse cx="70" cy="34" rx="22" ry="5" fill="#fff"/><circle cx="62" cy="33" r="4" fill="${O}"/><circle cx="71" cy="35" r="4" fill="${O}"/><circle cx="79" cy="32.5" r="4" fill="${O}"/><path d="M60 24c-3-4 3-6 0-11M72 23c-3-4 3-6 0-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  midi: `<ellipse cx="70" cy="42" rx="34" ry="17" fill="${D}"/><ellipse cx="70" cy="39" rx="34" ry="17" fill="#fff"/><ellipse cx="70" cy="39" rx="24" ry="11" fill="${L}"/><path d="M54 38c4-9 15-9 18-1 0 5-15 7-18 1z" fill="${B}"/><path d="M74 40c2-7 11-7 13-1-2 5-11 5-13 1z" fill="${O}"/><path d="M25 20v14c0 3 5 3 5 0V20M27.5 36v20M113 20c-5 4-5 16 0 18v18" stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  snack: `<path d="M70 25c-6-6-22-4-22 12 0 12 9 21 15 21 3 0 4-1 7-1s4 1 7 1c6 0 15-9 15-21 0-16-16-18-22-12z" fill="${B}"/><path d="M54 36c0-6 3-9 7-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 25c0-6 2-10 6-13" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M74 18c3-8 12-9 16-7-2 8-10 11-16 7z" fill="${O}"/>`,
  soir: `<path d="M38 48c0-18 14-30 32-30s32 12 32 30z" fill="${B}"/><path d="M50 42c2-9 8-15 15-17" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="70" cy="15" r="4.5" fill="${O}"/><rect x="32" y="48" width="76" height="7" rx="3.5" fill="${D}"/>`,
  push: `<path d="M16 40h108" stroke="#fff" stroke-width="6"/><rect x="30" y="16" width="10" height="48" rx="3" fill="${D}"/><rect x="42" y="23" width="8" height="34" rx="3" fill="${B}"/><rect x="100" y="16" width="10" height="48" rx="3" fill="${D}"/><rect x="90" y="23" width="8" height="34" rx="3" fill="${B}"/><path d="M70 32V14M61 22l9-10 9 10" stroke="${O}" stroke-width="6" fill="none"/>`,
  pull: `<path d="M20 16h100" stroke="${D}" stroke-width="8" stroke-linecap="round"/><path d="M50 16v18M90 16v18" stroke="#fff" stroke-width="5"/><path d="M42 36h16M82 36h16" stroke="${B}" stroke-width="8" stroke-linecap="round"/><path d="M70 34v24M60 49l10 11 10-11" stroke="${O}" stroke-width="6" fill="none"/>`,
  legs: `<path d="M44 10v58M96 10v58M34 68h20M86 68h20" stroke="${D}" stroke-width="7" stroke-linecap="round"/><path d="M22 30h96" stroke="#fff" stroke-width="6"/><rect x="26" y="14" width="8" height="32" rx="3" fill="${B}"/><rect x="106" y="14" width="8" height="32" rx="3" fill="${B}"/><path d="M70 40v20M61 52l9 9 9-9" stroke="${O}" stroke-width="6" fill="none"/>`,
  cardio: `<circle cx="70" cy="44" r="25" fill="#fff" stroke="${D}" stroke-width="6"/><path d="M64 10h12M70 11v8" stroke="${D}" stroke-width="6" stroke-linecap="round"/><path d="M70 44V28M70 44l10 7" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
};
export function scene(k) {
  const g = `s${gid++}`;
  return `<svg viewBox="0 0 140 ${/push|pull|legs|cardio/.test(k) ? 80 : 66}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}" x2="0" y2="1"><stop stop-color="#7fd4f0"/><stop offset=".6" stop-color="#c9effa"/><stop offset="1" stop-color="#eafaff"/></linearGradient></defs><rect x="-120" width="380" height="80" fill="url(#${g})"/>${SCENES[k]}</svg>`;
}
export const plane = '<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M21 10c0 1-2 1.5-4 1.5h-4L8 19H6l2.5-7.5H4L2 14H1l1-4-1-4h1l2 2.5h4.5L6 1h2l5 7.5h4c2 0 4 .5 4 1.5z"/></svg>';
export const ribbon = `<svg class="bg" viewBox="0 0 360 76" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rib"><stop stop-color="#6fdcee"/><stop offset=".55" stop-color="#4fb4f0"/><stop offset="1" stop-color="#4595e8" stop-opacity=".85"/></linearGradient></defs><path d="M0 34h360v38H0z" fill="url(#rib)"/>${[6, 12, 18, 24, 30].map((y, n) => `<path d="M0 ${y}h${150 + n * 34}q14 0 24 5H0z" fill="#fff" opacity=".55"/>`).join('')}<path d="M0 71h360v3H0z" fill="#fff"/></svg>`;
export const stamp = '<svg viewBox="0 0 92 92" aria-hidden="true"><g fill="none" stroke="#e2574c"><circle cx="46" cy="46" r="42" stroke-width="4"/><circle cx="46" cy="46" r="36" stroke-width="1.5"/></g><g fill="#e2574c"><rect x="16" y="43" width="60" height="6"/><rect x="24" y="28" width="9" height="36" rx="3"/><rect x="59" y="28" width="9" height="36" rx="3"/><rect x="35" y="34" width="6" height="24" rx="2"/><rect x="51" y="34" width="6" height="24" rx="2"/></g></svg>';

const pt = (r, t) => [124 + r * Math.sin(t * 2 * Math.PI), 124 - r * Math.cos(t * 2 * Math.PI)].map((n) => n.toFixed(2));
const arc = (r, a, b) => (b - a > .9999 ? `${arc(r, a, a + .5)}${arc(r, a + .5, a + .9999)}` : `M${pt(r, a)}A${r} ${r} 0 ${b - a > .5 ? 1 : 0} 1 ${pt(r, b)}`);
/* La cible du jour. parts : [{ id, share }], limit : place de l'objectif s'il est dépassé */
export function target(parts, limit, big, small, label) {
  let a = 0;
  const l = parts.map(({ id, share }) => { const s = a; a += share; return `<path class="arc ${id}" d="${arc(101, s, a)}"/><path d="${arc(107, s, a)}" stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none"/>${a < .999 ? `<path d="M${pt(91, a)}L${pt(111, a)}" stroke="#fff" stroke-width="2.5"/>` : ''}`; }).join('');
  return `<svg class="tgt" viewBox="0 0 248 248" role="img" aria-label="${label}"><defs><radialGradient id="t-rim" cx=".4" cy=".25" r=".9"><stop stop-color="#fff"/><stop offset=".7" stop-color="#d5dae0"/><stop offset="1" stop-color="#99a2ad"/></radialGradient><radialGradient id="t-hub" cx=".5" cy=".3" r=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfeefb"/></radialGradient></defs>
  <circle cx="124" cy="124" r="122" fill="url(#t-rim)"/><circle cx="124" cy="124" r="112" fill="#2a4fc9"/><circle cx="124" cy="124" r="101" fill="none" stroke="#4f86ea" stroke-width="20"/>${l}
  <circle cx="124" cy="124" r="90" fill="#fff"/><circle cx="124" cy="124" r="86" fill="#4cc3e4"/><circle cx="124" cy="124" r="77" fill="#fff"/><circle cx="124" cy="124" r="74" fill="url(#t-hub)"/>
  ${limit ? `<path d="M${pt(86, limit)}L${pt(118, limit)}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M${pt(86, limit)}L${pt(118, limit)}" stroke="#b3251a" stroke-width="5" stroke-linecap="round"/>` : ''}
  <text x="124" y="131" font-size="${big.length > 5 ? 40 : 50}" letter-spacing="-1" fill="#1d1d1f" stroke-width="7">${big}</text><text x="124" y="154" font-size="15" fill="#3f4147" stroke-width="4">${small}</text></svg>`;
}
const PLATE = { 25: ['#e8483f', 104], 20: ['#2f6be0', 104], 15: ['#f3c22e', 92], 10: ['#39a85a', 80], 5: ['#f4f5f7', 62], 2.5: ['#e8483f', 50], 1.25: ['#aeb6c0', 42] };
export function barbell(plates, label) {
  const w = Math.min(34, 236 / Math.max(1, plates.length) - 2);
  return `<svg viewBox="0 0 360 108" role="img" aria-label="${label}"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#c3cad3"/><stop offset="1" stop-color="#7d8794"/></linearGradient></defs><rect y="48" width="360" height="12" fill="url(#steel)"/><rect x="96" y="38" width="14" height="32" rx="3" fill="url(#steel)" stroke="#6d7783"/>${plates.map((p, i) => {
    const [c, h] = PLATE[p], x = 112 + i * (w + 2), y = 54 - h / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="#0000003d" stroke-width="2"/><rect x="${x + 3}" y="${y + 4}" width="5" height="${h - 8}" rx="2.5" fill="#fff" opacity=".45"/><text x="${x + w / 2}" y="59" text-anchor="middle" font-size="${p === 1.25 ? 12 : Math.min(15, w * .5)}" font-weight="800" fill="#1d1d1f" stroke="#fff" stroke-width="4" paint-order="stroke">${String(p).replace('.', ',')}</text>`;
  }).join('')}</svg>`;
}
export const confetti = (n) => Array.from({ length: n }, (_, i) => `<i class="cf" style="left:${(i * 100) / n}%;background:${['#2f6be0', '#fff', '#ffd84a', '#7fdcf0', '#ef4f5f'][i % 5]};--d:${2.2 + (i % 7) * .3}s;--w:${-((i * .37) % 3)}s;--x:${((i % 9) - 4) * 14}px"></i>`).join('');
