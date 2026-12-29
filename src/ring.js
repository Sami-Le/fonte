// Sonnerie de fin de repos quand Fonte n'est plus à l'écran. Android suspend les minuteurs d'une page cachée,
// mais laisse jouer un son : on lui donne donc une piste qui contient l'attente, puis la sonnerie.
const RATE = 8000, TAIL = 3;
export function track(seconds) {
  const wait = Math.round(seconds * RATE), n = wait + TAIL * RATE, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
  const txt = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
  txt(0, 'RIFF'); v.setUint32(4, 36 + n, true); txt(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, RATE, true); v.setUint32(28, RATE, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); txt(36, 'data'); v.setUint32(40, n, true);
  b.fill(128, 44);
  // Trois groupes de trois bips
  for (let g = 0; g < 3; g++) for (let k = 0; k < 3; k++) {
    const from = wait + Math.round((g + k * .22) * RATE), len = Math.round(.15 * RATE);
    for (let i = 0; i < len; i++) b[44 + from + i] = 128 + Math.round(110 * Math.min(1, i / 60, (len - i) / 60) * Math.sin(2 * Math.PI * 1000 * i / RATE));
  }
  return b;
}
let el, url;
export const ringing = () => !!el && !el.paused;
export function stopRing() {
  if (!el) return;
  el.onended = el.onpause = null; el.pause(); el.removeAttribute('src'); el = null; URL.revokeObjectURL(url);
  if (navigator.mediaSession) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; }
}
// report : 'ok' (jouée jusqu'au bout), 'coupe' (une autre app a pris le son), 'bloque' (refusée au départ)
export async function startRing(seconds, next, report = () => {}) {
  stopRing(); if (seconds < 1) return;
  url = URL.createObjectURL(new Blob([track(seconds)], { type: 'audio/wav' }));
  const me = el = new Audio(url);
  me.onended = () => { stopRing(); report('ok'); };
  me.onpause = () => { if (!me.ended) report('coupe'); };
  if (navigator.mediaSession) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Repos en cours', artist: next ? `Ensuite : ${next}` : 'Fonte', artwork: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }] });
  try { await me.play(); } catch { if (el === me) { stopRing(); report('bloque'); } }
}
