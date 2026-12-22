import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../src/core.js';
import { FOODS, EXERCISES, refOf } from '../src/foods.js';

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
