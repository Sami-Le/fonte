import { track } from '../src/ring.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../src/core.js';
import { FOODS, refOf } from '../src/foods.js';
import { EXERCISES, alternatives, groupOf, exoKey, matches, stepOf } from '../src/exercises.js';

test('nombres avec virgule', () => {
  assert.equal(c.num('82,5'), 82.5); assert.equal(c.num(''), null); assert.equal(c.num('-3'), null); assert.equal(c.num('abc'), null); assert.equal(c.num('0'), 0);
});
test('changement de jour, y compris heure d’été', () => {
  assert.equal(c.shiftDay('2026-12-31', 1), '2027-01-01');
  assert.equal(c.shiftDay('2026-03-29', 1), '2026-03-30');
  assert.equal(c.shiftDay('2026-03-01', -1), '2026-02-28');
});
test('totaux : aliments pesés et saisie directe', () => {
  const t = c.total([{ g: 200, b: { kcal: 135, p: 2.8, c: 29, f: .3 } }, { v: { kcal: 100, p: 10, c: 0, f: 0 } }]);
  assert.equal(Math.round(t.kcal), 370); assert.equal(Math.round(t.p * 10) / 10, 15.6);
});
test('disques', () => {
  assert.deepEqual(c.platesFor(100, 20), { plates: [25, 15], missing: 0 });
  assert.deepEqual(c.platesFor(82.5, 20), { plates: [25, 5, 1.25], missing: 0 });
  assert.deepEqual(c.platesFor(20, 20), { plates: [], missing: 0 });
  assert.equal(c.platesFor(21, 20).missing, 1); assert.equal(c.platesFor(10, 20), null);
});
test('1RM', () => { assert.equal(c.e1rm(100, 1), 100); assert.equal(Math.round(c.e1rm(100, 5)), 117); assert.equal(c.e1rm(50, 20), null); });
test('objectifs : jamais sous le métabolisme de base, pas de déficit pour un mineur', () => {
  const o = { sex: 'h', age: 30, h: 180, w: 80, act: 1.2 };
  assert.ok(c.goalsFrom({ ...o, aim: 'seche' }).kcal >= 1780);
  assert.equal(c.goalsFrom({ ...o, age: 16, aim: 'seche' }).kcal, c.goalsFrom({ ...o, age: 16, aim: 'maintien' }).kcal);
});
test('Open Food Facts', () => {
  assert.equal(c.offToFood({ product_name: 'X', nutriments: {} }), null);
  assert.equal(c.offToFood({ product_name: 'X', nutriments: { 'energy-kj_100g': 418.4 } }).b.kcal, 100);
  assert.equal(c.offToFood({ product_name: 'Eau', nutriments: { 'energy-kcal_100g': 0 } }).b.kcal, 0);
  assert.equal(c.offToFood({ product_name: 'Skyr', brands: ['xx:Netto'], nutriments: { 'energy-kcal_100g': 52 } }).name, 'Skyr, Netto');
});
test('table Ciqual : tous les aliments courants existent et les valeurs sont lisibles', () => {
  assert.ok(FOODS.length > 3300);
  assert.equal(FOODS.filter((f) => f.top).length, 102);
  assert.equal(new Set(FOODS.map((f) => f.name)).size, FOODS.length);
  for (const f of FOODS) for (const v of Object.values(f.b)) assert.ok(Number.isFinite(v) && v >= 0 && v <= 905, f.name);
  assert.deepEqual(FOODS.find((f) => f.name === 'Riz blanc cuit').b.kcal, 155);
});
test('recherche : l’aliment courant d’abord, accents, pluriels, œ', () => {
  const first = (q) => c.searchFoods(FOODS, q)[0]?.name;
  for (const [q, n] of [['riz', 'Riz blanc cru|Riz blanc cuit'], ['oeuf', 'Œuf dur|Œuf entier'], ['bananes', 'Banane'], ['pates', 'Pâtes crues|Pâtes cuites'], ['blanc poulet', 'Blanc de poulet cuit'], ['steak haché', 'Steak haché 5 % cuit'], ['lentille', 'Lentilles cuites'], ['pomme', 'Pomme'], ['lait', 'Lait entier'], ['pain', 'Pain complet|Pain de mie'], ['epinard', 'Épinards cuits']])
    assert.ok(n.split('|').includes(first(q)), `${q} -> ${first(q)}`);
  assert.ok(c.searchFoods(FOODS, 'canard').length > 5);
  assert.equal(c.searchFoods(FOODS, 'zzz').length, 0);
});
test('les autres origines ne sont pas confondues avec Ciqual', () => {
  assert.equal(refOf({ name: 'Banane', b: {} }).code, '13005');
  assert.equal(refOf({ name: 'Banane', b: {}, src: 'off' }), undefined);
  assert.equal(refOf({ name: 'Banane', v: {} }), undefined);
});
test('exercices uniques et séances types connues', () => {
  const all = EXERCISES.flatMap((g) => g.list.map((x) => x.name));
  assert.equal(new Set(all).size, all.length);
  for (const r of c.emptyState().routines) for (const x of r.ex) assert.ok(all.includes(x.name), x.name);
});
test('sauvegarde', () => {
  const s = c.emptyState(); assert.deepEqual(c.readBackup(JSON.stringify(s)), s);
  for (const bad of ['x', '{}', 'null', JSON.stringify({ ...s, sessions: [{}] })]) assert.throws(() => c.readBackup(bad));
});

test('fiches complètes et remplacements pertinents', () => {
  for (const g of EXERCISES) for (const x of g.list) {
    assert.ok(x.kind && x.move && x.how && x.error && x.tip, x.name);
    assert.ok(alternatives(x.name).length >= 2, x.name);
    assert.ok(!alternatives(x.name).includes(x));
  }
  assert.equal(alternatives('Développé couché')[0].move, 'pousser');
  assert.deepEqual(alternatives('inconnu'), []);
});
const S3 = (kg, ...reps) => reps.map((r) => ({ kg, reps: r, done: true }));
test('surcharge progressive', () => {
  const t = (sets, feel) => c.targets({ sets, feel }, { lo: 8, hi: 12, step: 2.5 });
  assert.equal(t(S3(60, 12, 12, 12)).kind, 'plus'); assert.deepEqual(t(S3(60, 12, 12, 12)).sets[0], { kg: 62.5, reps: 8 });
  assert.deepEqual(t(S3(60, 10, 9, 8)).sets.map((s) => [s.kg, s.reps]), [[60, 11], [60, 10], [60, 9]]);
  assert.equal(t(S3(60, 12, 10, 10)).kind, 'reps'); assert.equal(t(S3(60, 12, 10, 10)).sets[0].reps, 12);
  assert.equal(t(S3(60, 10, 10, 10), 'facile').kind, 'plus'); assert.equal(t(S3(60, 10, 10, 10), 'dur').kind, 'pareil');
  assert.deepEqual(t(S3(60, 6, 6), 'dur').sets[0], { kg: 57.5, reps: 8 });
  assert.deepEqual(t(S3(null, 12, 12)).sets[0], { kg: null, reps: 13 });
  // montée en charge : seule la série la plus lourde progresse
  assert.deepEqual(t([...S3(40, 12), ...S3(60, 12)]).sets.map((s) => s.kg), [40, 62.5]);
  assert.equal(c.targets(null), null);
});
test('même salle d’abord', () => {
  const l = [{ gym: 'A', ex: [{ name: 'X', sets: S3(50, 8) }] }, { gym: 'B', ex: [{ name: 'X', sets: S3(70, 8) }] }];
  assert.equal(c.lastPerf(l, 'X', 'A').sets[0].kg, 50); assert.equal(c.lastPerf(l, 'X').sets[0].kg, 70); assert.equal(c.lastPerf(l, 'X', 'C').sets[0].kg, 70);
});
test('séance à suivre : rotation puis planning', () => {
  const { routines } = c.emptyState(), n = (sessions, plan = {}) => c.nextRoutine({ routines, sessions, plan }, '2026-12-22');
  assert.equal(n([]).r.id, 'push'); assert.equal(n([{ name: 'Push' }]).r.id, 'pull'); assert.equal(n([{ rid: 'legs' }]).r.id, 'push');
  const plan = { 2: 'legs', 4: 'push' }; // mardi, jeudi ; le 22 est un mardi
  assert.equal(n([], plan).r.id, 'legs'); assert.deepEqual([n([{ rid: 'legs', date: '2026-12-22' }], plan).r.id, n([{ rid: 'legs', date: '2026-12-22' }], plan).day], ['push', '2026-12-24']);
  assert.equal(n([], { 1: 'supprimée' }).planned, false); assert.equal(c.nextRoutine({ routines: [], sessions: [] }, '2026-12-22'), null);
});
test('bilans, records et cardio', () => {
  assert.equal(c.weekStart('2026-12-27'), '2026-12-21'); assert.equal(c.weekStart('2026-12-21'), '2026-12-21');
  const a = { date: '2026-12-15', ex: [{ name: 'Squat', sets: S3(100, 5) }] };
  const b = { date: '2026-12-22', ex: [{ name: 'Squat', sets: S3(105, 5) }, { name: 'Vélo', sets: [{ min: 20, km: 8, done: true }] }] };
  assert.deepEqual(c.recap([a, b], '2026-12-21', '2026-12-27', groupOf), { n: 1, volume: 525, cardio: 20, sets: { Jambes: 1 } });
  assert.deepEqual(c.records(b, [a]), ['Squat']); assert.deepEqual(c.records(a, []), []);
});
test('agenda', () => {
  const t = c.calendar({ plan: { 2: 'a' }, routines: [{ id: 'a', name: 'Haut, bas; test' }], time: '07:30' }, '2026-12-23', '20261222T000000Z');
  assert.match(t, /DTSTART:20261229T073000\r\n/); assert.match(t, /SUMMARY:Muscu : Haut\\, bas\\; test\r\n/); assert.equal(t.match(/BEGIN:VEVENT/g).length, 1);
});
test('ancienne sauvegarde sans les nouveaux champs', () => {
  const { gyms, gym, notes, plan, time, lo, hi, ...old } = c.emptyState(); assert.deepEqual(c.readBackup(JSON.stringify(old)), c.emptyState());
  assert.throws(() => c.readBackup(JSON.stringify({ ...old, gyms: [3] })));
});
test('tampons : un par record, mêmes règles que le bilan', () => {
  const s = (id, kg, reps) => ({ id, date: `2026-01-0${id}`, ex: [{ name: 'Squat', sets: [{ kg, reps, done: true }] }] });
  const l = [s(1, 100, 5), s(2, 100, 5), s(3, 105, 5), s(4, 90, 5), s(5, 105, 6)];
  assert.deepEqual(c.stamps(l).map((x) => x.id), [3, 5]);
  l.forEach((x, i) => assert.equal(c.stamps(l).filter((y) => y.id === x.id).length, c.records(x, l.slice(0, i)).length));
  assert.deepEqual(c.stamps([]), []);
});
test('recherche d’exercices : mots dans le désordre, sans accents, pluriels, autres noms', () => {
  const find = (q) => EXERCISES.flatMap((g) => g.list.map((x) => x.name)).filter((n) => matches(exoKey(n), q));
  for (const [q, n] of [['tirage unilateral  poulie haute', 'Tirage unilatéral poulie haute'], ['poulie haute tirage un bras', 'Tirage unilatéral poulie haute'], ['tirages unilatéraux', 'Tirage unilatéral poulie basse'], ['lat pulldown', 'Tirage vertical'], ['bench press', 'Développé couché'], ['elevation laterale poulie', 'Élévations latérales poulie'], ['curl à la poulie', 'Curl poulie basse'], ['planche', 'Gainage'], ['developpe couche machine', 'Développé couché machine']]) assert.ok(find(q).includes(n), `${q} → ${find(q)}`);
  assert.deepEqual(find('zzz'), []);
  assert.ok(matches(exoKey('Mon exo maison'), 'maison'));
  for (const g of EXERCISES) for (const x of g.list) assert.ok(x.alias !== undefined && find(x.name).includes(x.name), x.name);
  assert.equal(stepOf('Curl barre EZ'), 2.5); assert.equal(stepOf('Curl haltères'), 2);
});
test('Open Food Facts : le bon nom d’abord, puis le plus scanné, sans calories à la fin', () => {
  const p = (product_name, brand, kcal, unique_scans_n) => ({ product_name, brands: [`xx:${brand}`], nutriments: kcal == null ? {} : { 'energy-kcal_100g': kcal }, unique_scans_n });
  const l = c.offRank([p('Yaourt vanille', 'La Laitière'), p('Skyr vanille', 'Siggis', 80, 199), p('Yaourts vanille', 'La Laitière', 110, 5), p('Le yaourt à la vanille', 'La Laitière', 108, 83), p('Le yaourt à la vanille', 'La Laitière', 108, 2), p('', 'X', 50, 9)], 'la laitiere yaourt vanille');
  assert.deepEqual(l.map((f) => f.name), ['Le yaourt à la vanille, La Laitière', 'Yaourts vanille, La Laitière', 'Skyr vanille, Siggis', 'Yaourt vanille, La Laitière']);
  assert.equal(l.at(-1).b, null);
  assert.equal(c.offRank([{ ...p('Crème dessert chocolat', '', 80), brands: ['xx:milbona', 'xx:Envia'] }], 'creme dessert envia')[0].name, 'Crème dessert chocolat, Envia');
  assert.equal(c.offQuery('Yaourt 0% de Nestlé'), '(yaourt OR brands:*yaourt* OR brands:*Yaourt* OR brands:*YAOURT*) 0% de (nestlé OR brands:*nestlé* OR brands:*Nestlé* OR brands:*NESTLÉ* OR brands:*nestle* OR brands:*Nestle* OR brands:*NESTLE*)');
});
test('superset : enchaîner, repos en fin de tour, lier et séparer', () => {
  let n = 0; const id = () => `s${++n}`, ex = (k) => ({ name: 'x', sets: Array.from({ length: k }, () => ({ done: false })) }), l = [ex(2), ex(3), ex(2)];
  assert.deepEqual(c.afterSet(l, 0), { next: 0, rest: true });
  c.toggleSuperset(l, 0, id);
  assert.deepEqual(c.superset(l, 1), { from: 0, to: 1, pos: 2, n: 2 }); assert.equal(c.superset(l, 2), null);
  const seen = []; let i = 0;
  while (l[0].sets.concat(l[1].sets).some((s) => !s.done)) { l[i].sets.find((s) => !s.done).done = true; const a = c.afterSet(l, i); seen.push(`${i}${a.rest ? 'R' : ''}`); i = a.next; }
  assert.deepEqual(seen, ['0', '1R', '0', '1R', '1R']);
  c.toggleSuperset(l, 1, id); assert.equal(c.superset(l, 0).n, 3);
  c.toggleSuperset(l, 0, id); assert.equal(l[0].ss, undefined); assert.equal(c.superset(l, 1).n, 2);
  c.toggleSuperset(l, 1, id); assert.ok(l.every((x) => !x.ss));
});
test('sonnerie : silence pendant le repos, puis les bips', () => {
  const b = track(10), v = new DataView(b.buffer);
  assert.equal(b.length, 44 + 13 * 8000); assert.equal(v.getUint32(40, true), 13 * 8000);
  assert.ok(b.subarray(44, 44 + 80000).every((x) => x === 128));
  assert.ok(Math.max(...b.subarray(44 + 80000, 44 + 81200)) > 220);
});
