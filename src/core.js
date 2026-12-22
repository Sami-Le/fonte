// Logique pure : aucune dépendance au navigateur, testée dans test/core.test.js

export const MEALS = [
  { id: 'matin', name: 'Petit-déjeuner', color: 'yellow' },
  { id: 'midi', name: 'Déjeuner', color: 'red' },
  { id: 'soir', name: 'Dîner', color: 'blue' },
  { id: 'snack', name: 'Collations', color: 'green' },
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

export function lastPerf(sessions, name) {
  for (let i = sessions.length - 1; i >= 0; i--) {
    const x = sessions[i].ex.find((e) => e.name === name);
    if (x && x.sets.length) return x.sets;
  }
  return null;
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
  sessions: [], active: null, rest: 90, bar: 20, lastExport: null,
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
    (d.active == null || okSession(d.active)) && (d.goals == null || isObj(d.goals));
  if (!ok) throw new Error("Ce fichier n'est pas une sauvegarde Fonte.");
  return { ...emptyState(), ...d };
}
