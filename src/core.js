// Logique pure : aucune dépendance au navigateur, testée dans test/core.test.js

export const MEALS = [
  { id: 'matin', name: 'Petit-déjeuner' },
  { id: 'midi', name: 'Déjeuner' },
  { id: 'soir', name: 'Dîner' },
  { id: 'snack', name: 'Collations' },
];

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const shiftDay = (k, n) => { const d = fromKey(k); d.setDate(d.getDate() + n); return dayKey(d); };

// Accepte la virgule décimale ; renvoie null si vide, négatif ou invalide.
export function num(v) {
  const s = String(v ?? '').trim().replace(',', '.');
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export const defaultMeal = (h = new Date().getHours()) =>
  h >= 4 && h < 11 ? 'matin' : h >= 11 && h < 15 ? 'midi' : h >= 18 && h < 23 ? 'soir' : 'snack';

const KEYS = ['kcal', 'p', 'c', 'f'];
// Une entrée est soit pesée (g + valeurs b pour 100 g), soit directe (valeurs v).
export function macros(e) {
  const out = {};
  for (const k of KEYS) out[k] = e.b ? ((Number(e.b[k]) || 0) * (Number(e.g) || 0)) / 100 : Number(e.v?.[k]) || 0;
  return out;
}
export function total(entries) {
  const t = { kcal: 0, p: 0, c: 0, f: 0 };
  for (const e of entries) { const m = macros(e); for (const k of KEYS) t[k] += m[k]; }
  return t;
}

export const kcalOf = (p, c, f) => Math.round(p * 4 + c * 4 + f * 9);

// Mifflin-St Jeor, puis facteur d'activité et ajustement selon l'objectif.
export function goalsFrom({ sex, age, h, w, act, aim }) {
  const bmr = 10 * w + 6.25 * h - 5 * age + (sex === 'f' ? -161 : 5);
  const tdee = bmr * act;
  const factor = age < 18 ? 1 : aim === 'seche' ? 0.85 : aim === 'masse' ? 1.1 : 1;
  const kcal = Math.round(Math.max(tdee * factor, bmr) / 10) * 10;
  const p = Math.round(w * 1.8);
  const f = Math.round((kcal * 0.28) / 9);
  const c = Math.max(0, Math.round((kcal - p * 4 - f * 9) / 4));
  return { kcal, p, c, f };
}

// 1RM estimé (Epley) ; au-delà de 12 répétitions l'estimation n'est plus fiable.
export function e1rm(kg, reps) {
  if (!kg || !reps || reps > 12) return null;
  return reps === 1 ? kg : kg * (1 + reps / 30);
}

export const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
export function platesFor(kg, bar) {
  let side = (kg - bar) / 2;
  if (!(side >= 0)) return null;
  const plates = [];
  for (const p of PLATES) while (side >= p - 1e-9) { plates.push(p); side -= p; }
  return { plates, missing: Math.round(side * 2 * 100) / 100 };
}

export const doneSets = (ex) => ex.sets.filter((s) => s.done);
export const volume = (session) =>
  session.ex.reduce((t, x) => t + doneSets(x).reduce((a, s) => a + (s.kg || 0) * (s.reps || 0), 0), 0);

// Dernière séance contenant cet exercice. Avec gym, on préfère la même salle :
// deux machines du même nom n'ont pas la même résistance.
export function lastPerf(sessions, name, gym) {
  let other = null;
  for (let i = sessions.length - 1; i >= 0; i--) {
    const x = sessions[i].ex.find((e) => e.name === name);
    if (!x?.sets.length) continue;
    const r = { sets: x.sets, feel: sessions[i].feel, gym: sessions[i].gym };
    if (!gym || r.gym === gym) return r;
    other ??= r;
  }
  return other;
}

// Double progression : on gagne des répétitions jusqu'au haut de la fourchette, puis on charge.
export function targets(perf, { lo = 8, hi = 12, step = 2.5 } = {}) {
  const sets = perf?.sets; if (!sets?.length) return null;
  const kgs = sets.map((s) => Number(s.kg) || 0), top = Math.max(...kgs);
  const work = sets.filter((_, i) => kgs[i] === top), min = Math.min(...work.map((s) => Number(s.reps) || 0));
  const { feel } = perf, r2 = (n) => Math.round(n * 100) / 100;
  const each = (f) => sets.map((s, i) => (kgs[i] === top ? f(s) : { kg: s.kg ?? null, reps: s.reps ?? null }));
  if (feel === 'dur' && top > step * 2 && min < lo) return { kind: 'moins', sets: each(() => ({ kg: r2(top - step), reps: lo })) };
  if (feel === 'dur') return { kind: 'pareil', sets: each((s) => ({ kg: s.kg ?? null, reps: s.reps })) };
  if (top && (min >= hi || (feel === 'facile' && min >= hi - 2 && min >= lo))) return { kind: 'plus', sets: each(() => ({ kg: r2(top + step), reps: lo })) };
  return { kind: 'reps', sets: each((s) => ({ kg: s.kg ?? null, reps: top && s.reps >= hi ? s.reps : (Number(s.reps) || 0) + 1 })) };
}

export const weekStart = (k) => shiftDay(k, -((fromKey(k).getDay() + 6) % 7));
// Superset : des exercices qui se suivent et portent la même marque « ss ».
export function superset(list, i) {
  const id = list[i]?.ss; let a = i, b = i;
  if (id) { while (list[a - 1]?.ss === id) a--; while (list[b + 1]?.ss === id) b++; }
  return b > a ? { from: a, to: b, pos: i - a + 1, n: b - a + 1 } : null;
}
const linked = (list, i) => !!list[i]?.ss && list[i].ss === list[i + 1]?.ss;
// Lie l'exercice i au suivant, ou les sépare.
export function toggleSuperset(list, i, newId) {
  if (!list[i + 1]) return;
  if (linked(list, i)) { const { to } = superset(list, i), id = newId(); for (let k = i + 1; k <= to; k++) list[k].ss = id; }
  else {
    const id = newId(), a = superset(list, i)?.from ?? i, b = superset(list, i + 1)?.to ?? i + 1;
    for (let k = a; k <= b; k++) list[k].ss = id;
  }
  cleanSupersets(list);
}
export function cleanSupersets(list) { list.map((_, i) => superset(list, i)).forEach((s, i) => { if (!s) delete list[i].ss; }); return list; }
// Après une série : l'exercice suivant du superset, sans repos ; à la fin du tour, repos puis retour au premier.
export function afterSet(list, i) {
  const s = superset(list, i), open = (k) => list[k].sets.some((q) => !q.done);
  if (!s) return { next: i, rest: true };
  for (let k = i + 1; k <= s.to; k++) if (open(k)) return { next: k, rest: false };
  for (let k = s.from; k <= s.to; k++) if (open(k)) return { next: k, rest: true };
  return { next: i, rest: true };
}

export const cardioMin = (session) => session.ex.reduce((t, x) => t + doneSets(x).reduce((a, s) => a + (Number(s.min) || 0), 0), 0);

// Séance à suivre : le planning s'il existe, sinon la suivante dans l'ordre des séances types.
export function nextRoutine({ routines, sessions, plan }, today) {
  if (!routines.length) return null;
  const find = (id) => routines.find((r) => r.id === id);
  if (Object.values(plan || {}).some(find)) {
    for (let i = 0; i <= 7; i++) {
      const k = shiftDay(today, i), r = find(plan[fromKey(k).getDay()]);
      if (r && !(i === 0 && sessions.some((s) => s.date === today && s.rid === r.id))) return { r, day: k, planned: true };
    }
  }
  for (let i = sessions.length - 1; i >= 0; i--) {
    const j = routines.findIndex((r) => (sessions[i].rid ? r.id === sessions[i].rid : r.name === sessions[i].name));
    if (j >= 0) return { r: routines[(j + 1) % routines.length], day: today, planned: false };
  }
  return { r: routines[0], day: today, planned: false };
}

// Bilan entre deux dates incluses.
export function recap(sessions, from, to, groupOf) {
  const out = { n: 0, volume: 0, cardio: 0, sets: {} };
  for (const s of sessions) {
    if (s.date < from || s.date > to) continue;
    out.n++; out.volume += volume(s); out.cardio += cardioMin(s);
    for (const x of s.ex) { const g = groupOf(x.name); if (g !== 'Cardio') out.sets[g] = (out.sets[g] || 0) + doneSets(x).length; }
  }
  return out;
}

const best = (x) => Math.max(0, ...x.sets.map((q) => e1rm(q.kg, q.reps) || 0));
// Exercices dont la force estimée dépasse tout ce qui a été fait avant.
export function records(session, before) {
  return session.ex.filter((x) => {
    const old = Math.max(0, ...before.flatMap((s) => s.ex.filter((y) => y.name === x.name).map(best)));
    return old > 0 && best(x) > old + 1e-6;
  }).map((x) => x.name);
}

// Un tampon par record : meilleure série de chaque exercice qui bat tout l'historique précédent.
export function stamps(sessions) {
  const max = new Map(), out = [];
  for (const s of sessions) {
    const now = new Map();
    for (const x of s.ex) for (const q of x.sets) {
      const v = e1rm(q.kg, q.reps) || 0;
      if (v > (now.get(x.name)?.v || 0)) now.set(x.name, { v, kg: q.kg, reps: q.reps });
    }
    for (const [name, b] of now) {
      const old = max.get(name) || 0;
      if (old > 0 && b.v > old + 1e-6) out.push({ id: s.id, date: s.date, name, kg: b.kg, reps: b.reps });
      max.set(name, Math.max(old, b.v));
    }
  }
  return out;
}

// Fichier agenda : un rendez-vous hebdomadaire par jour prévu.
export function calendar({ plan, routines, time = '18:00' }, today, stamp) {
  const esc = (s) => s.replace(/([\\;,])/g, '\\$1').replace(/\s+/g, ' ');
  const ev = [];
  for (let i = 0; i < 7; i++) {
    const k = shiftDay(today, i), wd = fromKey(k).getDay(), r = routines.find((x) => x.id === plan[wd]);
    if (r) ev.push('BEGIN:VEVENT', `UID:fonte-jour-${wd}@fonte`, `DTSTAMP:${stamp}`, `DTSTART:${k.replaceAll('-', '')}T${time.replace(':', '')}00`, 'DURATION:PT1H', 'RRULE:FREQ=WEEKLY', `SUMMARY:${esc(`Muscu : ${r.name}`)}`, 'END:VEVENT');
  }
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fonte//FR', ...ev, 'END:VCALENDAR', ''].join('\r\n');
}

// Produit Open Food Facts -> aliment ; null si les calories sont inconnues.
export function offToFood(p) {
  const n = p?.nutriments || {};
  const kj = Number(n['energy-kj_100g']);
  let kcal = Number(n['energy-kcal_100g']);
  if (n['energy-kcal_100g'] == null || !Number.isFinite(kcal)) kcal = n['energy-kj_100g'] != null && Number.isFinite(kj) ? kj / 4.184 : NaN;
  const name = String(p?.product_name_fr || p?.product_name || '').trim();
  if (!Number.isFinite(kcal) || kcal < 0 || kcal > 950 || !name) return null;
  const brand = String((Array.isArray(p.brands) ? p.brands[0] : String(p.brands || '').split(',')[0]) || '')
    .replace(/^xx:/, '').trim();
  const v = (k) => Math.max(0, Number(n[k + '_100g']) || 0);
  const serving = Number(p.serving_quantity);
  return {
    name: brand && !name.toLowerCase().includes(brand.toLowerCase()) ? `${name}, ${brand}` : name,
    b: { kcal: Math.round(kcal), p: v('proteins'), c: v('carbohydrates'), f: v('fat') },
    u: serving > 0 && serving < 2000 ? ['portion', serving] : undefined,
    src: 'off',
  };
}

export const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
// Le moteur d'Open Food Facts ignore presque la marque (rangée à part, avec sa casse) : chaque mot est cherché aussi dedans.
export const offQuery = (q) => q.toLowerCase().split(/[^\p{L}\p{N}%]+/u).filter(Boolean).map((w) => {
  if (w.length < 3 || /[\d%]/.test(w)) return w;
  const forms = new Set([w, fold(w)].flatMap((x) => [x, x[0].toUpperCase() + x.slice(1), x.toUpperCase()]));
  return `(${w} OR ${[...forms].map((x) => `brands:*${x}*`).join(' OR ')})`;
}).join(' ');
// Résultats Open Food Facts : d'abord les produits dont le nom ou la marque contient tous les mots, puis les plus scannés.
// Un produit sans calories reste visible (b: null), à la fin.
export function offRank(hits, q) {
  const words = (s) => fold(s).split(/[^\p{L}\p{N}%]+/u).filter(Boolean), stem = (w) => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
  const want = words(q).filter((w) => w.length > 2).map(stem), seen = new Set(), out = [];
  for (const p of hits) {
    const name = String(p?.product_name_fr || p?.product_name || '').trim(); if (!name) continue;
    // La marque tapée passe devant les autres marques du produit.
    const near = (b) => want.filter((w) => words(b).some((h) => h.startsWith(w))).length;
    const brands = [].concat(p.brands || []).map((b) => String(b).replace(/^xx:/, '')).sort((a, b) => near(b) - near(a)), have = words(`${name} ${brands.join(' ')}`);
    const f = offToFood({ ...p, brands }) || { ...offToFood({ ...p, brands, nutriments: { 'energy-kcal_100g': 0 } }), b: null };
    const key = `${fold(f.name)}|${f.b?.kcal}`; if (seen.has(key)) continue; seen.add(key);
    out.push({ f, hit: want.filter((w) => have.some((h) => h.startsWith(w))).length, n: Number(p.unique_scans_n) || 0 });
  }
  return out.sort((a, b) => !a.f.b - !b.f.b || b.hit - a.hit || b.n - a.n).map((x) => x.f);
}
// Tous les mots doivent être présents ; le pluriel est toléré. Un mot entier passe avant un début
// de mot, et un aliment courant avant les autres.
export function searchFoods(list, q) {
  const words = fold(q).split(/[^\p{L}\p{N}%]+/u).filter(Boolean);
  if (!words.length) return [];
  const scoreWord = (n, w) => {
    const at = (x) => (new RegExp(`(^|[^\\p{L}])${x}($|[^\\p{L}])`, 'u').test(n) ? 3 : new RegExp(`(^|[^\\p{L}])${x}`, 'u').test(n) ? 2 : 0);
    const bare = w.length > 3 && /[sx]$/.test(w) ? w.slice(0, -1) : null;
    return Math.max(at(w), bare ? at(bare) : 0) || (w.length > 3 && n.includes(w) ? 1 : 0);
  };
  const out = [];
  for (const f of list) {
    const n = f.k || fold(f.name);
    let s = 0;
    for (const w of words) { const x = scoreWord(n, w); if (!x) { s = 0; break; } s += x; }
    if (s) out.push({ f, s: s + (f.own ? 6 : f.top ? 5 : 0) + (fold(f.name).startsWith(words[0]) ? 2 : 0) });
  }
  return out.sort((a, b) => b.s - a.s || a.f.name.length - b.f.name.length).map(({ f }) => f);
}

export const emptyState = () => ({
  v: 1, goals: null, profile: null, days: {}, favs: [], weights: {},
  routines: [
    { id: 'push', name: 'Push', ex: [['Développé couché', 4], ['Développé incliné haltères', 3], ['Développé militaire', 3], ['Élévations latérales', 3], ['Extension triceps poulie', 3]] },
    { id: 'pull', name: 'Pull', ex: [['Tractions', 4], ['Rowing barre', 4], ['Tirage vertical', 3], ['Curl haltères', 3], ['Face pull', 3]] },
    { id: 'legs', name: 'Jambes', ex: [['Squat', 4], ['Soulevé de terre roumain', 3], ['Presse à cuisses', 3], ['Leg curl', 3], ['Mollets debout', 4]] },
  ].map((r) => ({ ...r, ex: r.ex.map(([name, sets]) => ({ name, sets })) })),
  sessions: [], active: null, rest: 90, ring: true, bar: 20, lo: 8, hi: 12, lastExport: null,
  gyms: [], gym: null, notes: {}, plan: {}, time: '18:00',
});

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
// Vérifie une sauvegarde avant de remplacer les données.
export function readBackup(text) {
  let d;
  try { d = JSON.parse(text); } catch { throw new Error("Ce fichier n'est pas une sauvegarde Fonte."); }
  const okEntry = (e) => isObj(e) && typeof e.name === 'string' && (isObj(e.b) || isObj(e.v));
  const okSession = (s) => isObj(s) && typeof s.date === 'string' && Array.isArray(s.ex) &&
    s.ex.every((x) => isObj(x) && typeof x.name === 'string' && Array.isArray(x.sets) && x.sets.every(isObj));
  const ok = isObj(d) && d.v === 1 && isObj(d.days) && isObj(d.weights) &&
    Object.values(d.days).every((l) => Array.isArray(l) && l.every(okEntry)) &&
    Array.isArray(d.favs) && d.favs.every(okEntry) &&
    Array.isArray(d.sessions) && d.sessions.every(okSession) &&
    Array.isArray(d.routines) && d.routines.every((r) => isObj(r) && Array.isArray(r.ex) && r.ex.every(isObj)) &&
    (d.active == null || okSession(d.active)) && (d.goals == null || isObj(d.goals)) &&
    (d.gyms == null || (Array.isArray(d.gyms) && d.gyms.every((g) => typeof g === 'string'))) &&
    (d.notes == null || isObj(d.notes)) && (d.plan == null || isObj(d.plan)) &&
    (d.time == null || /^\d\d:\d\d$/.test(d.time));
  if (!ok) throw new Error("Ce fichier n'est pas une sauvegarde Fonte.");
  return { ...emptyState(), ...d };
}
