import { startRing, stopRing, ringing } from './ring.js';
import * as C from './core.js';
import { FOODS, refOf } from './foods.js';
import { EXERCISES, exo, isBar, isCardio, isMachine, groupOf, stepOf, alternatives, exoKey, matches } from './exercises.js';
import * as db from './store.js';
import { scene, plane, ribbon, stamp, target, barbell, confetti } from './art.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 0) => (Number(n) || 0).toLocaleString('fr-FR', { maximumFractionDigits: d });
const dec = (n) => (n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ','));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const dateFr = (k, o = { day: 'numeric', month: 'short' }) => C.fromKey(k).toLocaleDateString('fr-FR', o);
const I = {
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4"/>', bar: '<path d="M2 12h20M6 6v12M9 8v8M18 6v12M15 8v8"/>',
  chart: '<path d="M4 19h16M5 15l4-5 4 3 6-8"/>', gear: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>', wrench: '<path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5L15 12l-3-3z"/>',
  back: '<path d="M7 19c6 1 11-3 9-10M11 10l5-6 4 7z"/>', clock: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 2.5h4"/>',
  star: '<path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8z"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>',
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

let S = C.emptyState();
let apiKey = '';
let view = 'jour';
let day = C.dayKey();
let lastToday = day;
let chartEx = null;
let span = 'semaine';
let briefId = null; // séance type affichée avant de démarrer
let focEx = null, focSet = null; // exercice et série affichés pendant la séance

/* ---------- Enregistrement ---------- */
let dirty = false, timer, writing = Promise.resolve();
function save() { dirty = true; clearTimeout(timer); timer = setTimeout(flush, 250); }
function flush() {
  if (!dirty) return writing;
  dirty = false; clearTimeout(timer);
  const copy = structuredClone(S);
  writing = writing.then(() => db.set('state', copy)).catch(() => { dirty = true; toast('Enregistrement impossible. Vérifie l’espace libre du téléphone.'); });
  return writing;
}
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }

/* ---------- Écrans ---------- */
const TABS = [['jour', 'Journal', 'target'], ['muscu', 'Muscu', 'bar'], ['progres', 'Progrès', 'chart'], ['reglages', 'Réglages', 'wrench']];
function render() {
  const app = $('#app'), tab = view === 'fiche' ? 'muscu' : view;
  app.classList.remove('in');
  app.innerHTML = { jour: vJour, muscu: vMuscu, fiche: vFiche, progres: vProgres, reglages: vReglages }[view]();
  $('#nav').innerHTML = TABS.map(([id, n, i]) => `<button data-a="go" data-v="${id}" aria-label="${n}" ${tab === id ? 'aria-current="page"' : ''}>${ic(i)}<span class="w">${n}</span></button>`).join('');
  document.body.classList.toggle('live', !!S.active && tab === 'muscu');
  drawRest();
}
/* Changement d'écran : éclair sur le choix, départ vers le haut, arrivée du nouvel écran */
const still = matchMedia('(prefers-reduced-motion: reduce)');
let moving = false, inT;
function travel(change, b) {
  if (moving) return;
  const app = $('#app'), go = () => { change(); render(); scrollTo(0, 0); };
  if (still.matches) return go();
  const p = b && app.contains(b) ? b : null, wait = p ? 180 : 0;
  moving = true; p?.classList.add('flash');
  setTimeout(() => { p?.classList.remove('flash'); app.classList.add('out'); }, wait);
  setTimeout(() => { moving = false; app.classList.remove('out'); go(); app.classList.add('in'); clearTimeout(inT); inT = setTimeout(() => app.classList.remove('in'), 800); }, wait + 190);
}
function say(t) {
  if (still.matches) return;
  document.querySelectorAll('.say').forEach((x) => x.remove());
  const d = Object.assign(document.createElement('div'), { className: 'say', innerHTML: `<b class="w">${t}</b>` });
  d.setAttribute('aria-hidden', 'true'); document.body.append(d); setTimeout(() => d.remove(), 1100);
}
const rib = (icon, title, end = '') => `<div class="rib">${ribbon}<span class="em">${ic(icon)}</span><h1>${title}</h1><div class="end">${end}</div></div>`;

/* La cible du jour : chaque repas remplit une part de l'objectif */
function disc(per, kcal, goal) {
  const scale = Math.max(goal || 2000, kcal), over = goal && kcal > goal, left = goal ? Math.round(goal - kcal) : 0;
  return target(per.filter((m) => m.kcal > 0).map((m) => ({ id: m.id, share: m.kcal / scale })), over ? goal / scale : 0, fmt(kcal),
    goal ? (over ? `${fmt(-left)} au-dessus` : `reste ${fmt(left)} kcal`) : 'kcal',
    `${fmt(kcal)} kcal${goal ? ` sur ${fmt(goal)}, ${fmt(Math.abs(left))} ${over ? 'au-dessus' : 'restantes'}` : ''}. ${per.map((m) => `${m.name} ${fmt(m.kcal)}`).join(', ')}`);
}

function vJour() {
  const list = S.days[day] || [], t = C.total(list), g = S.goals;
  const isToday = day === C.dayKey();
  const title = isToday ? 'Aujourd’hui' : day === C.shiftDay(C.dayKey(), -1) ? 'Hier' : cap(dateFr(day, { weekday: 'short', day: 'numeric', month: 'short' }));
  const per = C.MEALS.map((m) => ({ ...m, kcal: C.total(list.filter((e) => e.meal === m.id)).kcal }));
  const macro = (n, v, goal) => `<div><span class="b">${n}</span><div class="cell"><b class="w n">${fmt(v)}</b>${goal ? ` / ${fmt(goal)}` : ''} g${goal ? `<i class="meter" style="--w:${Math.min(100, (v / goal) * 100)}%"></i>` : ''}</div></div>`;
  const now = isToday ? C.defaultMeal() : null;
  const tile = (id, d) => { const m = per.find((x) => x.id === id); return `<section class="til fly ${id === now ? 'now' : ''}" style="--t:${d}s"><button class="open" ${m.kcal ? 'data-a="meal"' : 'data-a="add"'} data-meal="${id}"><h2><i class="${id}"></i>${m.name}</h2><span class="art">${scene(id)}</span><span class="kc w">${m.kcal ? `${fmt(m.kcal)} <small>kcal</small>` : ''}</span></button><button class="plus" data-a="add" data-meal="${id}" aria-label="Ajouter à ${m.name}">${ic('plus')}</button></section>`; };
  return `${rib('target', title, `<button class="icon" data-a="day" data-n="-1" aria-label="Jour précédent">${ic('left')}</button><button class="icon" data-a="day" data-n="1" aria-label="Jour suivant" ${isToday ? 'disabled style="visibility:hidden"' : ''}>${ic('right')}</button>`)}
  <div class="drop">${disc(per, t.kcal, g?.kcal)}</div>
  <div class="pan drop"><div class="mac">${macro('Protéines', t.p, g?.p)}${macro('Glucides', t.c, g?.c)}${macro('Lipides', t.f, g?.f)}</div></div>
  ${g ? '' : `<div class="block"><h2>Fixe ton objectif</h2><p class="soft">La cible se remplira selon tes calories du jour.</p><button class="btn main wide" style="margin-top:12px" data-a="goals">Calculer mon objectif</button></div>`}
  ${isToday ? nextCard() : ''}
  <div class="tiles">${tile('matin', .14)}${tile('midi', .08)}</div><div class="flight">${plane}</div><div class="tiles">${tile('snack', .2)}${tile('soir', .12)}</div>`;
}
function mealSheet(meal) {
  const l = (S.days[day] || []).filter((e) => e.meal === meal), t = C.total(l);
  sheet(C.MEALS.find((m) => m.id === meal).name, `<div class="sum"><b>${fmt(t.kcal)} kcal</b><span>P ${fmt(t.p)} g, G ${fmt(t.c)} g, L ${fmt(t.f)} g</span></div>
  <div class="list">${l.map((e) => { const x = C.macros(e); return `<button class="item" data-a="entry" data-id="${esc(e.id)}"><span>${esc(e.name)}<small>${e.b ? `${fmt(e.g)} g, ` : ''}${fmt(x.p)} g de protéines</small></span><b>${fmt(x.kcal)}</b></button>`; }).join('')}</div>
  <button class="btn main wide" data-a="add" data-meal="${meal}">Ajouter un aliment</button>`, { kind: 'meal' });
}

/* Séance à suivre */
const dayName = (k) => (k === C.dayKey() ? 'Aujourd’hui' : k === C.shiftDay(C.dayKey(), 1) ? 'Demain' : cap(dateFr(k, { weekday: 'long' })));
const nEx = (r) => `${r.ex.length} exercice${r.ex.length > 1 ? 's' : ''}`;
const length = (r) => `${Math.max(5, Math.round((r.ex.reduce((t, x) => t + x.sets, 0) * (S.rest + 45)) / 300) * 5)}&nbsp;min`;
// Vignette selon le groupe le plus travaillé
function artOf(ex) {
  const n = {}; for (const x of ex) { const g = groupOf(x.name); n[g] = (n[g] || 0) + (Number(x.sets) || 1); }
  const g = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
  return scene(g === 'Cardio' ? 'cardio' : g === 'Dos' ? 'pull' : /jambe|fess|moll|quad|isch/i.test(g || '') ? 'legs' : 'push');
}
const bigrow = (r, sub, tab = '', d = 0) => `<button class="bigrow fly" style="--t:${d}s" data-a="brief" data-id="${esc(r.id)}"><span class="th">${artOf(r.ex)}</span><span><b class="p">${esc(r.name)}</b><small>${sub}</small></span>${tab ? `<span class="tab">${tab}</span>` : ''}</button>`;
function nextCard() {
  if (S.active) return `<button class="bigrow fly" data-a="go" data-v="muscu"><span class="th">${artOf(S.active.ex.map((x) => ({ name: x.name, sets: x.sets.length })))}</span><span><b class="p">${esc(S.active.name)}</b><small>Reprendre la séance</small></span><span class="tab">En cours</span></button>`;
  const n = C.nextRoutine(S, C.dayKey());
  return n ? bigrow(n.r, `${nEx(n.r)}, environ ${length(n.r)}`, n.planned ? dayName(n.day) : 'À suivre') : '';
}
function weekStrip() {
  const t = C.dayKey(), w = C.weekStart(t);
  return `<div class="pan drop"><ol class="week">${Array.from({ length: 7 }, (_, i) => C.shiftDay(w, i)).map((k) => {
    const done = S.sessions.some((s) => s.date === k), r = S.routines.find((x) => x.id === S.plan[C.fromKey(k).getDay()]);
    return `<li class="${done ? 'done' : r && k >= t ? 'plan' : ''}" ${k === t ? 'aria-current="date"' : ''}><span aria-hidden="true">${dateFr(k, { weekday: 'narrow' })}</span><b aria-hidden="true">${done ? ic('check') : C.fromKey(k).getDate()}</b><span class="vh">${dateFr(k, { weekday: 'long', day: 'numeric' })}${done ? ', séance faite' : r && k >= t ? `, ${esc(r.name)} prévu` : ''}</span></li>`;
  }).join('')}</ol></div>`;
}
const sessSum = (s) => { const v = C.volume(s), m = C.cardioMin(s); return v ? `${fmt(v)} kg` : m ? `${fmt(m)} min` : ''; };

function vMuscu() {
  if (S.active) return vSession();
  const next = C.nextRoutine(S, C.dayKey()), l = next ? [next.r, ...S.routines.filter((r) => r !== next.r)] : S.routines;
  return `${rib('bar', 'Muscu')}${weekStrip()}
  ${l.map((r, i) => bigrow(r, `${nEx(r)}, environ ${length(r)}`, r === next?.r ? (next.planned ? dayName(next.day) : 'À suivre') : '', i * .05)).join('')}
  <button class="bigrow q fly" style="--t:.15s" data-a="start"><b class="p">Séance libre</b></button>
  <button class="bigrow q fly" style="--t:.2s" data-a="routine"><b class="p">Créer une séance type</b></button>
  <button class="bigrow q fly" style="--t:.25s" data-a="plan"><b class="p">${Object.keys(S.plan).length ? 'Modifier mon planning' : 'Planifier ma semaine'}</b></button>
  <section class="block list"><h2>Séances passées</h2>
  ${S.sessions.length ? S.sessions.map((s, i) => [s, i]).slice(-30).reverse().map(([s, i]) => `<button class="item" data-a="past" data-i="${i}"><span>${esc(s.name)}<small>${dateFr(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}</small></span><b>${sessSum(s)}</b></button>`).join('')
    : '<p class="soft">Ta première séance terminée s’affichera ici, avec le poids total soulevé.</p>'}</section>`;
}
/* Fiche d'une séance type, avant de démarrer */
function vFiche() {
  const r = S.routines.find((x) => x.id === briefId);
  if (S.active || !r) { view = 'muscu'; return vMuscu(); }
  return `${rib('bar', esc(r.name))}
  <section class="pan drop"><h2>${nEx(r)}, environ ${length(r)}</h2>${r.ex.map((x, i) => { const t = refSets(x.name)?.[0]; return `<div class="rk"><span>${i + 1}</span><span>${esc(x.name)}${C.superset(r.ex, i) ? ' <b class="ss">Superset</b>' : ''}${t ? `<br><small class="soft">Vise ${setTxt(t)}</small>` : ''}</span><b>${isCardio(x.name) ? 'cardio' : `${x.sets} série${x.sets > 1 ? 's' : ''}`}</b></div>`; }).join('')}</section>
  <button class="fr valid fly" data-a="start" data-id="${esc(r.id)}"><b class="p">C’est parti</b></button>
  <button class="bigrow q fly" style="--t:.05s" data-a="routine" data-id="${esc(r.id)}"><b class="p">Modifier la séance</b></button>
  <button class="key fr" data-a="go" data-v="muscu">${ic('back')}<span class="w">Retour</span></button>`;
}

function rack(kg) {
  if (!kg) return '';
  const r = C.platesFor(kg, S.bar);
  if (!r) return `<p>Moins que la barre (${dec(S.bar)} kg)</p>`;
  return `${barbell(r.plates, `Par côté : ${r.plates.map(dec).join(', ') || 'rien'}`)}<p>${r.plates.length ? `Par côté, barre de ${dec(S.bar)} kg` : 'Barre à vide'}${r.missing ? `. Il manque ${dec(r.missing)} kg, impossible avec ces disques` : ''}</p>`;
}
const perfOf = (name) => C.lastPerf(S.sessions, name, isMachine(name) ? S.active?.gym ?? S.gym : null);
const goalOf = (name) => (isCardio(name) ? null : C.targets(perfOf(name), { lo: S.lo, hi: S.hi, step: stepOf(name) }));
const at = (l, j) => l?.[Math.min(j, l.length - 1)];
const setTxt = (q) => (q.min ? `${dec(q.min)} min${q.km ? `, ${dec(q.km)} km` : ''}` : q.kg ? `${dec(+q.kg)} kg × ${fmt(q.reps)}` : `${fmt(q.reps)} rép.`);
// À charge égale : « 60 kg × 12, 11, 10 »
const setsTxt = (l) => l.map((q, i) => (i && q.kg && +q.kg === +l[i - 1].kg ? fmt(q.reps) : setTxt(q))).join(', ');
const noteKey = (name) => `${S.active?.gym ?? S.gym ?? ''}|${name}`;
const WHY = { plus: 'Tu as atteint le haut de la fourchette, on charge.', reps: 'Vise une répétition de plus.', pareil: 'C’était dur : refais la même chose proprement.', moins: 'C’était trop lourd, on allège un peu.' };
function goalLine(name) {
  const p = perfOf(name); if (!p) return '';
  const away = isMachine(name) && S.active.gym && p.gym !== S.active.gym ? ` (${p.gym ? `à ${esc(p.gym)}` : 'salle non notée'})` : '';
  const t = goalOf(name), top = t?.sets.reduce((a, q) => ((q.kg || 0) > (a.kg || 0) ? q : a));
  return `<p class="aim">${t ? `<b>Objectif : ${setTxt(top)}</b><br>${WHY[t.kind]}<br>` : ''}<span class="soft small">Dernière fois${away} : ${setsTxt(p.sets)}</span></p>`;
}
const refSets = (name) => (isCardio(name) ? perfOf(name)?.sets : goalOf(name)?.sets);
function focus() {
  const l = S.active.ex, open = l.findIndex((x) => x.sets.some((s) => !s.done));
  const i = focEx != null && l[focEx] ? focEx : open < 0 ? l.length - 1 : open;
  const sets = l[i]?.sets || [], next = sets.findIndex((s) => !s.done);
  return { i, j: focSet != null && sets[focSet] ? focSet : next < 0 ? sets.length - 1 : next };
}
const fit = (v) => `--n:${Math.max(3, String(v).length)}`;
function vFocus() {
  const a = S.active, { i, j } = focus(), x = a.ex[i], cardio = isCardio(x.name), ref = refSets(x.name), s = x.sets[j], p = at(ref, j), note = S.notes[noteKey(x.name)];
  const [f1, f2, u1, u2, l1, l2] = cardio ? ['min', 'km', 'minutes', 'km', 'Minutes', 'Kilomètres'] : ['kg', 'reps', 'kg', 'répétitions', 'Charge en kg', 'Répétitions'];
  const field = (f, u, l) => { const v = dec(s[f]), ph = p?.[f] ? dec(p[f]) : '0'; return `<div class="dial ${f === f1 ? 'big' : ''}"><button class="pm" data-a="step" data-f="${f}" data-n="-1" aria-label="Moins, ${l.toLowerCase()}">${ic('minus')}</button>
    <label><input inputmode="${f === 'reps' ? 'numeric' : 'decimal'}" data-ex="${i}" data-set="${j}" data-f="${f}" value="${v}" placeholder="${ph}" style="${fit(v || ph)}" aria-label="${l}, série ${j + 1}" autocomplete="off"><span class="w">${u}</span></label>
    <button class="pm" data-a="step" data-f="${f}" data-n="1" aria-label="Plus, ${l.toLowerCase()}">${ic('plus')}</button></div>`; };
  const left = a.ex.findIndex((y, k) => k !== i && y.sets.some((q) => !q.done)), full = x.sets.every((q) => q.done);
  const vol = C.volume({ ex: [x] }), ss = C.superset(a.ex, i);
  return `<section class="focus"><div class="band"><h2>${esc(x.name)}</h2><button class="icon" data-a="exmenu" data-i="${i}" aria-label="Options de ${esc(x.name)}">${ic('dots')}</button>
  ${ss ? `<p class="small"><b class="ss">Superset ${ss.pos} sur ${ss.n}</b> ${i < ss.to ? `Enchaîne avec ${esc(a.ex[i + 1].name)}` : 'Repos après cette série'}</p>` : ''}  ${goalLine(x.name)}${note ? `<p class="small">Réglage : ${esc(note)}</p>` : ''}</div>
  ${field(f1, u1, l1)}${isBar(x.name) ? `<div id="rack">${rack(s.kg ?? p?.kg)}</div>` : ''}${field(f2, u2, l2)}
  <div class="pan score"><header><span>Séries</span><span>${vol ? `${fmt(vol)} kg soulevés` : ''}</span></header><div class="sets">${x.sets.map((q, k) => { const g = at(ref, k), v = q[f2 === 'reps' ? 'reps' : 'min'] ?? g?.[f2 === 'reps' ? 'reps' : 'min'], w = cardio ? null : q.kg ?? g?.kg; return `<button data-a="set" data-ex="${i}" data-set="${k}" class="${q.done ? 'done' : ''}" ${k === j ? 'aria-current="step"' : ''} aria-label="Série ${k + 1}${v ? `, ${dec(v)} ${cardio ? 'minutes' : 'répétitions'}` : ''}${w ? ` à ${dec(w)} kg` : ''}${q.done ? ', validée' : ''}"><b>${v ? dec(v) : k + 1}</b><small>${q.done ? 'fait' : w ? `${dec(w)} kg` : v ? (cardio ? 'min' : 'rép.') : 'série'}</small></button>`; }).join('')}<button class="more" data-a="addset" data-i="${i}" aria-label="Ajouter une série">${ic('plus')}</button></div></div>
  ${full ? (left >= 0 ? `<button class="fr valid" data-a="focus" data-i="${left}"><b class="p">Exercice suivant</b></button>` : '<button class="fr valid" data-a="finish"><b class="p">Terminer la séance</b></button>')
    : s.done ? `<button class="fr valid" data-a="check" data-ex="${i}" data-set="${j}"><b class="p">Rouvrir la série ${j + 1}</b></button>` : `<button class="fr valid" data-a="check" data-ex="${i}" data-set="${j}"><b class="p">Valider la série ${j + 1}</b></button>`}
  <div class="duo"><button class="btn" data-a="swap" data-i="${i}">Remplacer</button>${exo(x.name) ? `<button class="btn" data-a="how" data-n="${esc(x.name)}">Technique</button>` : ''}</div></section>`;
}
function vSession() {
  const a = S.active, n = a.ex.length, { i } = focus();
  return `<div class="hud"><div class="stg"><h1>${esc(a.name)}</h1>${n ? `<div role="img" aria-label="Exercice ${i + 1} sur ${n}">${a.ex.map((x, k) => `<i class="${x.sets.every((q) => q.done) ? 'ok' : ''} ${k === i ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div><div class="end"><span class="time">${ic('clock')}<span id="elapsed">${elapsed()}</span></span></div></div>
  ${n ? vFocus() : '<p class="note">Ajoute ton premier exercice pour commencer.</p>'}
  ${n > 1 ? `<section class="block list"><h2>Tous les exercices</h2>${a.ex.map((x, k) => { const d = x.sets.filter((s) => s.done).length, t = refSets(x.name); return `<button class="item" data-a="focus" data-i="${k}" ${k === i ? 'aria-current="true"' : ''}><span>${esc(x.name)}<small>${C.superset(a.ex, k) ? '<b class="ss">Superset</b> ' : ''}${d === x.sets.length ? 'Terminé' : `${d} série${d > 1 ? 's' : ''} sur ${x.sets.length}${t ? `, vise ${setTxt(t[0])}` : ''}`}</small></span>${d === x.sets.length ? ic('check') : ''}</button>`; }).join('')}</section>` : ''}
  <button class="bigrow q" data-a="pickex" data-to="active"><b class="p">Ajouter un exercice</b></button>
  <button class="bigrow q" data-a="gyms"><b class="p">${a.gym ? `Salle : ${esc(a.gym)}` : 'Indiquer ma salle'}</b></button>
  ${n ? '<button class="bigrow q" data-a="finish"><b class="p">Terminer la séance</b></button>' : ''}
  <button class="key fr red" data-a="discard">${ic('x')}<span class="w">Abandonner</span></button>`;
}
const elapsed = () => { const m = Math.max(0, Math.floor((Date.now() - S.active.start) / 60000)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };

/* ---------- Graphiques ---------- */
const W = 340, H = 170, PL = 40, PB = 24, PT = 10;
const charts = {};
function nice(lo, hi) {
  const span = hi - lo || 1, raw = span / 3, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw);
  const a = Math.floor(lo / step) * step, out = [];
  for (let v = a; ; v += step) { out.push(Math.round(v * 1000) / 1000); if (v >= hi - 1e-9) break; }
  return out;
}
function chart(id, kind, pts, unit, d, ref) {
  charts[id] = pts.map((p) => `${cap(dateFr(p.x, { weekday: 'short', day: 'numeric', month: 'short' }))} : ${p.y == null ? 'rien de noté' : `${fmt(p.y, d)} ${unit}`}`);
  const ys = pts.map((p) => p.y).filter((y) => y != null); if (ref) ys.push(ref);
  const ticks = kind === 'bar' ? nice(0, Math.max(...ys, 1)) : nice(Math.min(...ys) - .5, Math.max(...ys) + .5);
  const lo = ticks[0], hi = ticks.at(-1), Y = (v) => PT + (H - PT - PB) * (1 - (v - lo) / (hi - lo));
  const t0 = +C.fromKey(pts[0].x), t1 = +C.fromKey(pts.at(-1).x), iw = W - PL - 10;
  const slot = iw / pts.length;
  const X = (p, i) => kind === 'bar' ? PL + slot * (i + .5) : t1 === t0 ? PL + iw / 2 : PL + 6 + (iw - 12) * ((+C.fromKey(p.x) - t0) / (t1 - t0));
  const xs = pts.map(X), last = pts.length - 1;
  const bw = Math.min(16, slot - 3);
  const marks = kind === 'bar'
    ? pts.map((p, i) => p.y ? `<path class="bar" data-k="${i}" d="M${xs[i] - bw / 2} ${Y(0)}V${Math.min(Y(0), Y(p.y) + 4)}q0-4 4-4h${bw - 8}q4 0 4 4V${Y(0)}z"/>` : '').join('')
    : `<path class="ln" d="${pts.map((p, i) => `${i ? 'L' : 'M'}${xs[i].toFixed(1)} ${Y(p.y).toFixed(1)}`).join('')}"/>` + pts.map((p, i) => `<circle class="dot" data-k="${i}" cx="${xs[i]}" cy="${Y(p.y)}" r="${pts.length > 40 && i !== last ? 0 : 5}"/>`).join('');
  const hits = xs.map((x, i) => { const a = i ? (xs[i - 1] + x) / 2 : PL, b = i < last ? (xs[i + 1] + x) / 2 : W; return `<rect class="hit" data-chart="${id}" data-k="${i}" x="${a}" y="0" width="${Math.max(1, b - a)}" height="${H}"/>`; }).join('');
  return `<p class="read" id="r-${id}">${charts[id][last]}</p>
  <svg class="chart" id="c-${id}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Graphique. Les valeurs sont dans le tableau qui suit.">
  ${ticks.slice(1).map((v, i) => `<rect class="b${i % 3}" x="${PL}" y="${Y(v)}" width="${W - PL}" height="${Y(ticks[i]) - Y(v)}"/>`).join('')}${ticks.map((v) => `<line class="grid" x1="${PL}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${PL - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v, 1)}</text>`).join('')}
  ${marks}${ref ? `<line class="ref" x1="${PL}" x2="${W}" y1="${Y(ref)}" y2="${Y(ref)}"/>` : ''}
  <text x="${last ? PL : xs[0]}" y="${H - 5}" ${last ? '' : 'text-anchor="middle"'}>${dateFr(pts[0].x)}</text>${last ? `<text x="${W}" y="${H - 5}" text-anchor="end">${dateFr(pts[last].x)}</text>` : ''}${hits}</svg>
  <details><summary>Voir les valeurs</summary><table>${pts.map((p) => `<tr><td>${dateFr(p.x, { day: 'numeric', month: 'long' })}</td><td>${p.y == null ? '–' : `${fmt(p.y, d)} ${unit}`}</td></tr>`).reverse().join('')}</table></details>`;
}

function vRecap() {
  const t = C.dayKey(), month = span === 'mois';
  const from = month ? `${t.slice(0, 8)}01` : C.weekStart(t), prevTo = C.shiftDay(from, -1), prevFrom = month ? `${prevTo.slice(0, 8)}01` : C.weekStart(prevTo);
  const a = C.recap(S.sessions, from, t, groupOf), b = C.recap(S.sessions, prevFrom, prevTo, groupOf);
  const cell = (n, k, u) => `<div><span class="small soft">${n}</span><br><b>${fmt(a[k])}</b>${u}<br><span class="small soft">Avant : ${fmt(b[k])}</span></div>`;
  const g = Object.entries(a.sets).sort((x, y) => y[1] - x[1]);
  return `<section class="block"><h2>Bilan</h2><div class="tabs" style="margin-bottom:14px">${[['semaine', 'Cette semaine'], ['mois', 'Ce mois-ci']].map(([id, n]) => `<button data-a="span" data-v="${id}" aria-pressed="${id === span}">${n}</button>`).join('')}</div>
  <div class="sums">${cell('Séances', 'n', '')}${cell('Soulevé', 'volume', ' kg')}${cell('Cardio', 'cardio', ' min')}</div>
  ${g.length ? `<h3 style="margin:16px 0 4px">Séries par muscle</h3><div class="mus">${g.map(([n, v]) => `<div><span>${esc(n)}</span><p aria-hidden="true">${'<i></i>'.repeat(Math.min(v, 40))}</p><b>${v}</b></div>`).join('')}</div>` : ''}</section>`;
}
/* Poids soulevé par semaine : une pile de disques */
function vPile() {
  const w0 = C.weekStart(C.dayKey()), l = Array.from({ length: 6 }, (_, i) => C.shiftDay(w0, (i - 5) * 7)).map((k) => ({ k, v: C.recap(S.sessions, k, C.shiftDay(k, 6), groupOf).volume }));
  const max = Math.max(...l.map((p) => p.v)); if (!max) return '';
  const unit = [50, 100, 250, 500, 1000, 2500, 5000].find((u) => max / u <= 18) || 10000;
  return `<section class="block"><h2>Soulevé cette semaine</h2><p class="huge">${fmt(l[5].v)} kg</p><div class="pile" role="img" aria-label="${l.map((p) => `Semaine du ${dateFr(p.k)} : ${fmt(p.v)} kg`).join(', ')}">${l.map((p) => `<div><span>${p.v ? fmt(p.v) : ''}</span>${'<i></i>'.repeat(p.v ? Math.max(1, Math.round(p.v / unit)) : 0)}<small>${dateFr(p.k, { day: 'numeric', month: 'numeric' })}</small></div>`).join('')}</div><p class="small soft">Un disque vaut ${fmt(unit)} kg. Chaque pile commence le lundi indiqué.</p></section>`;
}

/* Tampons : un par record battu, recalculés depuis l'historique */
function vStamps() {
  const l = C.stamps(S.sessions).reverse(), one = (x) => `<li>${stamp}<b>${esc(x.name)}</b>${dec(x.kg)} kg × ${fmt(x.reps)}<br><span class="soft">${dateFr(x.date)}</span></li>`;
  return `<section class="block"><h2>Mes tampons${l.length ? ` : ${l.length}` : ''}</h2>${l.length ? `<ul class="stamps album">${l.slice(0, 6).map(one).join('')}</ul>${l.length > 6 ? `<details><summary>Voir tous les tampons</summary><ul class="stamps album">${l.slice(6).map(one).join('')}</ul></details>` : ''}` : '<p class="soft">Bats un record sur un exercice pour gagner ton premier tampon.</p>'}</section>`;
}
function vTop() {
  const top = {};
  for (const s of S.sessions) for (const x of s.ex) for (const q of x.sets) if (q.kg && q.reps && (!top[x.name] || q.kg > top[x.name].kg || (q.kg === top[x.name].kg && q.reps > top[x.name].reps))) top[x.name] = q;
  const l = Object.entries(top).sort((a, b) => b[1].kg - a[1].kg).slice(0, 5);
  return l.length ? `<section class="pan drop" style="margin-top:14px"><h2>Mes charges les plus lourdes</h2>${l.map(([n, q], i) => `<div class="rk ${i ? '' : 'one'}"><span>${i + 1}</span><span>${esc(n)}</span><b>${setTxt(q)}</b></div>`).join('')}</section>` : '';
}

function vProgres() {
  const w = Object.keys(S.weights).sort().map((x) => ({ x, y: S.weights[x] }));
  const today = C.dayKey();
  const days = Array.from({ length: 14 }, (_, i) => C.shiftDay(today, i - 13)).map((x) => ({ x, y: S.days[x]?.length ? C.total(S.days[x]).kcal : null }));
  const logged = days.filter((p) => p.y != null && p.x !== today);
  const perf = {};
  for (const s of S.sessions) for (const x of s.ex) {
    const best = Math.max(0, ...x.sets.map((q) => C.e1rm(q.kg, q.reps) || 0));
    if (best) { const m = (perf[x.name] ??= new Map()); m.set(s.date, Math.max(best, m.get(s.date) || 0)); }
  }
  const names = Object.keys(perf).sort((a, b) => a.localeCompare(b, 'fr'));
  if (!names.includes(chartEx)) chartEx = names.toSorted((a, b) => perf[b].size - perf[a].size)[0];
  const cut = C.shiftDay(today, -180);
  const recent = w.filter((p) => p.x >= cut);
  return `${rib('chart', 'Progrès')}
  ${vPile()}${vRecap()}${vStamps()}${vTop()}
  <section class="block"><div class="exh"><h2>Poids</h2><button class="btn" data-a="weigh">Me peser</button></div>${recent.length ? chart('w', 'line', recent, 'kg', 1) : '<p class="soft">Note ton poids une à deux fois par semaine pour voir la tendance.</p>'}</section>
  <section class="block"><h2>Calories, 14 derniers jours</h2>${days.some((p) => p.y != null) ? `${logged.length ? `<p class="soft">Moyenne des jours notés, sans aujourd’hui : ${fmt(logged.reduce((a, p) => a + p.y, 0) / logged.length)} kcal${S.goals ? `. Pointillés : objectif de ${fmt(S.goals.kcal)}` : ''}</p>` : ''}${chart('k', 'bar', days, 'kcal', 0, S.goals?.kcal)}` : '<p class="soft">Ajoute un repas dans le journal pour remplir ce graphique.</p>'}</section>
  <section class="block"><h2>Force</h2>${names.length ? `<label class="f">Exercice<select id="chartEx">${names.map((n) => `<option ${n === chartEx ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
    <p class="soft small" style="margin:10px 0">Charge maximale estimée sur une répétition, d’après ta meilleure série du jour (12 répétitions ou moins).</p>${chart('e', 'line', [...perf[chartEx]].map(([x, y]) => ({ x, y })), 'kg', 1)}` : '<p class="soft">Termine une séance avec des charges pour suivre ta force.</p>'}</section>`;
}

function vReglages() {
  const g = S.goals;
  return `${rib('wrench', 'Réglages')}
  <section class="block"><h2>Objectif du jour</h2><p style="margin-bottom:12px">${g ? `${fmt(g.kcal)} kcal, ${fmt(g.p)} g de protéines, ${fmt(g.c)} g de glucides, ${fmt(g.f)} g de lipides` : '<span class="soft">Pas encore fixé</span>'}</p><button class="btn wide" data-a="goals">${g ? 'Modifier l’objectif' : 'Fixer l’objectif'}</button></section>
  <section class="block"><h2>Séance</h2><div class="g2"><label class="f">Repos (secondes)<input id="set-rest" inputmode="numeric" value="${dec(S.rest)}"></label><label class="f">Poids de la barre (kg)<input id="set-bar" inputmode="decimal" value="${dec(S.bar)}"></label><label class="f">Répétitions, minimum<input id="set-lo" inputmode="numeric" value="${dec(S.lo)}"></label><label class="f">Répétitions, maximum<input id="set-hi" inputmode="numeric" value="${dec(S.hi)}"></label></div><p class="small soft" style="margin:10px 0 12px">Quand toutes tes séries atteignent le maximum, Fonte propose plus lourd.</p><label class="f">Sonnerie hors de Fonte<select id="set-ring">${[['sur', 'Fiable, coupe la musique'], ['depart', 'Seulement en quittant Fonte'], ['', 'Non']].map(([v, n]) => `<option value="${v}" ${(ringMode() || '') === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label><p class="small soft" style="margin:6px 0 12px">« Fiable » lance le son dès que tu valides ta série : ta musique se met en pause.${S.ringLog ? `<br><b>Dernière sonnerie, ${dateFr(C.dayKey(new Date(S.ringLog.t)))} à ${new Date(S.ringLog.t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} :</b> ${RINGS[S.ringLog.r]}` : ''}</p><button class="btn wide" data-a="gyms">Mes salles</button></section>
  <section class="block"><h2>Analyse par photo</h2><p class="soft" style="margin-bottom:12px">${apiKey ? 'Une clé API est enregistrée sur ce téléphone.' : 'Demande une clé API Anthropic. Chaque photo est facturée sur ton compte API, quelques centimes au plus en général.'} La photo part chez Anthropic pour être analysée.</p><button class="btn wide" data-a="key">${apiKey ? 'Changer la clé' : 'Ajouter ma clé'}</button></section>
  <section class="block"><h2>Sauvegarde</h2><p class="soft" style="margin-bottom:12px">Tes données restent sur ce téléphone. Exporte-les de temps en temps : effacer les données de Chrome les supprime. ${S.lastExport ? `Dernier export le ${dateFr(S.lastExport, { day: 'numeric', month: 'long' })}.` : 'Aucun export pour l’instant.'}</p>
    <div class="row"><button class="btn" data-a="export">Exporter</button><label class="btn file">Importer<input type="file" id="import" accept=".json,application/json"></label></div></section>
  <p class="small note">Aliments de base : table Ciqual 2025, Anses, licence CC BY 4.0, valeurs arrondies et quelques noms simplifiés. Les poids par portion sont des moyennes. Produits scannés et recherche en ligne : Open Food Facts, licence ODbL. Les fiches d’exercices sont des repères généraux : en cas de douleur, arrête et demande l’avis d’un professionnel.</p>`;
}

/* ---------- Feuille ---------- */
const dlg = $('#sheet');
let sh = null; // contexte de la feuille ouverte
function sheet(title, body, ctx = {}) {
  stopCam();
  sh = ctx;
  dlg.innerHTML = `<div class="sheet"><div class="top"><h1 id="sh-t" style="font-size:1.25rem">${esc(title)}</h1><button class="icon" data-a="close" aria-label="Fermer">${ic('x')}</button></div>${body}</div>`;
  dlg.setAttribute('aria-labelledby', 'sh-t');
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const closeSheet = () => dlg.close();
dlg.addEventListener('close', () => { if (dlg.open) return; stopCam(); if (sh?.url) URL.revokeObjectURL(sh.url); sh = null; dlg.innerHTML = ''; });
dlg.addEventListener('click', (e) => { if (e.target === dlg) closeSheet(); });

const mealSel = (m) => `<label class="f">Repas<select id="meal">${C.MEALS.map((x) => `<option value="${x.id}" ${x.id === m ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>`;
const MODES = [['chercher', 'Chercher'], ['scan', 'Scanner'], ['rapide', 'Rapide'], ['photo', 'Photo']];
function addSheet(mode, meal) {
  const tabs = `<div class="tabs">${MODES.map(([id, n]) => `<button data-a="mode" data-m="${id}" aria-pressed="${id === mode}">${n}</button>`).join('')}</div>`;
  const body = {
    chercher: () => `<form data-s="off" class="row"><input id="q" type="search" enterkeyhint="search" placeholder="Poulet, riz, skyr…" aria-label="Aliment" autocomplete="off"></form><div id="res" class="list"></div>`,
    scan: () => `<div id="cam"></div><p id="scanmsg" class="soft" role="status">Ouverture de l’appareil photo…</p><form data-s="code" class="row"><input id="code" inputmode="numeric" placeholder="Ou tape le code-barres" aria-label="Code-barres" autocomplete="off"><button class="btn" style="flex:none">Trouver</button></form>`,
    rapide: () => `<form data-s="quick" class="sheet" style="padding:0">${quickFields()}${mealSel(meal)}<label class="row"><input type="checkbox" id="fav">Garder dans mes favoris</label><button class="btn main wide">Ajouter</button></form>`,
    photo: () => apiKey ? `<div class="row"><label class="btn main file">Prendre une photo<input type="file" accept="image/*" capture="environment" data-photo></label><label class="btn file">Galerie<input type="file" accept="image/*" data-photo></label></div><div id="photo"><p class="soft">Photographie le plat de dessus, en entier. Le résultat est une estimation, à corriger avant d’ajouter.</p></div>`
      : `<p>L’analyse par photo demande une clé API Anthropic, facturée à l’usage.</p><button class="btn main wide" data-a="key">Ajouter ma clé</button>`,
  }[mode]();
  sheet('Ajouter', tabs + body, { kind: 'add', mode, meal, foods: [] });
  if (mode === 'chercher') showFoods('');
  if (mode === 'scan') startCam();
}
const quickFields = (e = {}) => `<label class="f">Nom<input id="qn" value="${esc(e.name || '')}" placeholder="Repas au restaurant" autocomplete="off"></label><label class="f">Calories (kcal)<input id="qk" inputmode="decimal" value="${dec(e.v?.kcal)}" autocomplete="off"></label>
  <div class="g3"><label class="f">Protéines (g)<input id="qp" inputmode="decimal" value="${dec(e.v?.p)}"></label><label class="f">Glucides (g)<input id="qc" inputmode="decimal" value="${dec(e.v?.c)}"></label><label class="f">Lipides (g)<input id="qf" inputmode="decimal" value="${dec(e.v?.f)}"></label></div>`;
function readQuick() {
  const [p, c, f] = ['qp', 'qc', 'qf'].map((i) => C.num($('#' + i).value) ?? 0);
  const kcal = C.num($('#qk').value) ?? (p || c || f ? C.kcalOf(p, c, f) : null);
  if (kcal == null) { toast('Entre les calories ou les macros.'); return null; }
  return { name: $('#qn').value.trim() || 'Saisie rapide', v: { kcal, p, c, f } };
}
const foodBtn = (f, i) => { if (!f.v && !f.b) return `<button class="item" data-a="food" data-i="${i}"><span>${esc(f.name)}<small>Calories absentes, à recopier de l’étiquette</small></span></button>`; const k = f.v ? `${fmt(f.v.kcal)} kcal` : `${fmt(f.b.kcal)} kcal`; return `<button class="item" data-a="food" data-i="${i}"><span>${esc(f.name)}<small>${f.v ? 'Saisie rapide' : `Pour 100 g, ${fmt(f.b.p, 1)} g de protéines`}</small></span><b>${k}</b></button>`; };
function recents() {
  const seen = new Set(S.favs.map((f) => f.name)), out = [];
  for (const k of Object.keys(S.days).sort().reverse().slice(0, 21)) for (const e of [...S.days[k]].reverse()) if (!seen.has(e.name) && out.length < 12) { seen.add(e.name); out.push(e); }
  return out;
}
function showFoods(q) {
  // Favoris et récents reprennent les valeurs Ciqual actuelles ; le journal, lui, ne change pas.
  const own = [...S.favs, ...recents()].map((f) => { const ref = refOf(f); return { ...f, ...(ref ? { b: ref.b, k: ref.k } : {}), own: true }; });
  if (!q.trim()) {
    const r = own.slice(S.favs.length); sh.foods = own;
    const sec = (t, l, o) => l.length ? `<h2 style="margin:8px 0 2px">${t}</h2>${l.map((f, i) => foodBtn(f, i + o)).join('')}` : '';
    $('#res').innerHTML = own.length ? sec('Favoris', S.favs, 0) + sec('Récents', r, S.favs.length) : '<p class="soft">Tes favoris et aliments récents apparaîtront ici.</p>';
    return;
  }
  const names = new Set(), l = C.searchFoods([...own, ...FOODS], q).filter((f) => !names.has(f.name) && names.add(f.name)).slice(0, 40);
  sh.foods = l;
  $('#res').innerHTML = (l.map(foodBtn).join('') || '<p class="soft">Aucun aliment de base à ce nom.</p>') + `<button class="btn wide" style="margin-top:12px" data-a="off">Chercher « ${esc(q.trim())} » dans les produits du commerce</button>`;
}
async function getJson(url) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try { const r = await fetch(url, { signal: c.signal, credentials: 'omit' }); if (r.status === 404) return null; if (!r.ok) throw new Error(); return await r.json(); } finally { clearTimeout(t); }
}
const FIELDS = 'code,product_name,product_name_fr,brands,nutriments,serving_quantity,unique_scans_n';
// Deux classements réunis : les produits les plus scannés et les noms les plus proches.
async function offPage(q, page) {
  const url = (sort) => `https://search.openfoodfacts.org/search?q=${encodeURIComponent(C.offQuery(q))}&langs=fr,en&page_size=50&page=${page}${sort}&fields=${FIELDS}`;
  const l = await Promise.allSettled([getJson(url('&sort_by=-unique_scans_n')), getJson(url(''))]), ok = l.filter((x) => x.status === 'fulfilled').map((x) => x.value);
  if (!ok.length) throw new Error();
  return { hits: ok.flatMap((d) => d?.hits || []), more: ok.some((d) => (d?.page_count || 0) > page) };
}
async function searchOff(d) {
  const ctx = sh, q = $('#q').value.trim(); if (!q) return;
  const box = $('#res'), next = d?.more ? ctx.off : null, still = () => sh === ctx && $('#q')?.value.trim() === q;
  if (next) { const b = box.querySelector('[data-more]'); b.disabled = true; b.textContent = 'Recherche…'; }
  else box.innerHTML = '<p class="soft" role="status">Recherche dans Open Food Facts…</p>';
  try {
    const page = next ? next.page + 1 : 1; let term = next?.term || q.replace(/[^\p{L}\p{N}\s%]/gu, ' ').replace(/\s+/g, ' ').trim(), near = !!next?.near;
    let r = await offPage(term, page); if (!still()) return;
    if (!next && !r.hits.length) {
      // Aucun produit avec tous les mots : on réessaie en retirant un mot à la fois.
      const w = term.split(' ');
      if (w.length > 1 && w.length < 6) {
        const l = await Promise.allSettled(w.map((_, i) => offPage(w.filter((_, k) => k !== i).join(' '), 1))); if (!still()) return;
        r = { hits: l.flatMap((x) => x.value?.hits || []), more: false }; near = r.hits.length > 0;
      }
    }
    const old = next ? ctx.foods : [], names = new Set(old.map((f) => f.name + f.b?.kcal));
    const l = [...old, ...C.offRank(r.hits, q).filter((f) => !names.has(f.name + f.b?.kcal))]; ctx.foods = l; ctx.off = { page, term, near };
    box.innerHTML = l.length ? (near ? '<p class="soft">Aucun produit avec tous ces mots. Voici les plus proches.</p>' : '') + l.map(foodBtn).join('') + (r.more ? '<button class="btn wide" style="margin-top:12px" data-a="off" data-more="1">Voir plus de produits</button>' : '')
      : '<p>Aucun produit trouvé. Essaie un autre mot, le code-barres, ou la saisie rapide.</p>';
  } catch {
    if (!still()) return;
    if (next) { const b = box.querySelector('[data-more]'); b.disabled = false; b.textContent = 'Pas de réponse, réessayer'; return; }
    box.innerHTML = '<p>Open Food Facts ne répond pas. Vérifie ta connexion et relance la recherche.</p><button class="btn wide" style="margin-top:12px" data-a="off">Relancer</button>';
  }
}
async function lookup(code) {
  const ctx = sh; code = code.replace(/\D/g, '');
  const say = (m) => { if (sh === ctx && $('#scanmsg')) $('#scanmsg').textContent = m; };
  if (code.length < 8) { say('Un code-barres a au moins 8 chiffres.'); return false; }
  say(`Recherche du produit ${code}…`);
  try {
    const d = await getJson(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${FIELDS}`);
    if (sh !== ctx) return true;
    const f = d?.product && C.offToFood(d.product);
    if (f) { portionSheet(f, ctx.meal); return true; }
    say(d?.product ? 'Produit trouvé, mais sans ses calories. Utilise la saisie rapide avec l’étiquette.' : 'Produit inconnu d’Open Food Facts. Utilise la saisie rapide avec l’étiquette.');
  } catch { say('Open Food Facts ne répond pas. Vérifie ta connexion et réessaie.'); }
  return false;
}

/* Portion : ajout ou modification d'un aliment pesé */
function portionSheet(f, meal, id) {
  const g = f.g || f.u?.[1] || 100;
  const ref = refOf(f), from = ref ? `Ciqual 2025 (Anses), « ${ref.official} »` : f.src === 'off' ? 'Open Food Facts' : f.src === 'ia' ? 'estimation d’après photo' : '';
  const u = f.u ? [[f.u[0], f.u[1]], [`2 × ${f.u[0]}`, f.u[1] * 2]] : [];
  sheet(f.name, `<p class="soft">Pour 100 g : ${fmt(f.b.kcal)} kcal, protéines ${fmt(f.b.p, 1)} g, glucides ${fmt(f.b.c, 1)} g, lipides ${fmt(f.b.f, 1)} g${from ? `<br><span class="small">Source : ${esc(from)}</span>` : ''}</p>
  <form data-s="portion" class="sheet" style="padding:0"><label class="f">Quantité (g ou ml)<input id="g" inputmode="decimal" value="${dec(g)}" autocomplete="off"></label>
  <div class="chips">${[...u.map(([n, v]) => [`${n} (${dec(v)} g)`, v]), ['100 g', 100], ['150 g', 150], ['200 g', 200]].map(([n, v]) => `<button type="button" data-a="qty" data-g="${v}">${esc(n)}</button>`).join('')}</div>
  <div class="sum" aria-live="polite" id="sum"></div>${mealSel(meal)}<label class="row"><input type="checkbox" id="fav" ${S.favs.some((x) => x.name === f.name) ? 'checked' : ''}>Garder dans mes favoris</label>
  <button class="btn main wide">${id ? 'Enregistrer' : 'Ajouter'}</button>${id ? '<button type="button" class="link danger" data-a="del">Supprimer du journal</button>' : ''}</form>`, { kind: 'portion', food: f, id, day });
  sumUp();
}
function sumUp() { const m = C.macros({ b: sh.food.b, g: C.num($('#g').value) ?? 0 }); $('#sum').innerHTML = `<b>${fmt(m.kcal)} kcal</b><span class="soft">P ${fmt(m.p)} g, G ${fmt(m.c)} g, L ${fmt(m.f)} g</span>`; }
function setFav(e, on) {
  const { id, meal, ...f } = e;
  S.favs = S.favs.filter((x) => x.name !== f.name);
  if (on) S.favs.unshift(f);
}
function put(entry, id, k = day) {
  const l = (S.days[k] ??= []), i = l.findIndex((x) => x.id === id);
  if (i >= 0) l[i] = { ...entry, id }; else l.push({ ...entry, id: C.uid() });
  save();
}

/* Appareil photo */
let cam = null;
function stopCam() { if (cam) { cam.stop = true; cam.stream?.getTracks().forEach((t) => t.stop()); cam = null; } }
async function startCam() {
  const me = (cam = { stop: false }), msg = (m) => { if (!me.stop && $('#scanmsg')) $('#scanmsg').textContent = m; };
  let det;
  try { const f = await window.BarcodeDetector?.getSupportedFormats(); const want = ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter((x) => f?.includes(x)); if (want.length) det = new BarcodeDetector({ formats: want }); } catch { /* non disponible */ }
  if (!det || !navigator.mediaDevices?.getUserMedia) return msg('Ce navigateur ne lit pas les codes-barres. Tape les chiffres du code.');
  try { me.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false }); }
  catch (e) { return msg(e.name === 'NotAllowedError' ? 'Autorise l’appareil photo dans les réglages du site, ou tape le code.' : 'Appareil photo indisponible. Tape le code.'); }
  if (me.stop) return me.stream.getTracks().forEach((t) => t.stop());
  const v = document.createElement('video'); v.playsInline = v.muted = true; v.srcObject = me.stream; $('#cam').append(v);
  await v.play().catch(() => {}); msg('Place le code-barres au centre de l’image.');
  let tried = null;
  while (!me.stop) {
    let code; try { code = (await det.detect(v))[0]?.rawValue; } catch { /* image pas prête */ }
    if (me.stop) return;
    if (code && code !== tried) { tried = code; navigator.vibrate?.(60); if (await lookup(code)) return; }
    await new Promise((r) => setTimeout(r, 200));
  }
}

/* Photo analysée */
async function pickPhoto(file) {
  if (!file) return;
  const ctx = sh;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
    const cv = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height); bmp.close();
    if (sh !== ctx) return;
    ctx.img = cv.toDataURL('image/jpeg', .85);
  } catch { return toast('Image illisible. Choisis-en une autre.'); }
  $('#photo').innerHTML = `<img class="shot" src="${ctx.img}" alt="Photo du repas"><form data-s="analyse" class="sheet" style="padding:12px 0 0"><label class="f">Précision (facultatif)<input id="note" placeholder="200 g de riz, sauce à part" autocomplete="off"></label><button class="btn main wide">Analyser la photo</button></form><div id="ai"></div>`;
}
async function analysePhoto(btn) {
  const ctx = sh; btn.disabled = true; btn.textContent = 'Analyse en cours…'; $('#ai').innerHTML = '';
  try {
    const { analyse } = await import('./ai.js');
    const l = await analyse(apiKey, ctx.img.split(',')[1], $('#note').value.trim().slice(0, 300));
    if (sh !== ctx) return;
    ctx.found = l;
    $('#ai').innerHTML = l.length ? `<form data-s="addphoto" class="sheet" style="padding:12px 0 0"><h2>Estimation à vérifier</h2><div>${l.map((f, i) => `<div class="pick"><input type="checkbox" checked data-pick="${i}" aria-label="Garder ${esc(f.name)}"><span>${esc(f.name)}<br><small class="soft" id="pk${i}">${fmt(C.macros(f).kcal)} kcal</small></span><input inputmode="decimal" data-pg="${i}" value="${dec(f.g)}" aria-label="Grammes de ${esc(f.name)}"></div>`).join('')}</div><p class="small soft">Quantités en grammes.</p>${mealSel(ctx.meal)}<button class="btn main wide">Ajouter au journal</button></form>` : '<p style="margin-top:12px">Aucun aliment reconnu. Essaie une photo plus nette.</p>';
  } catch (e) { if (sh === ctx) $('#ai').innerHTML = `<p class="danger" role="alert" style="margin-top:12px">${esc(navigator.onLine ? e.message : 'Pas de connexion. Réessaie avec du réseau.')}</p>`; }
  if (sh === ctx) { btn.disabled = false; btn.textContent = 'Relancer l’analyse'; }
}

/* Objectif */
function goalSheet() {
  const p = S.profile || {}, g = S.goals || {}, w = p.w ?? S.weights[Object.keys(S.weights).sort().at(-1)];
  const opt = (l, v) => l.map(([k, n]) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${n}</option>`).join('');
  sheet('Objectif du jour', `<form data-s="calc" class="sheet" style="padding:0"><div class="g2"><label class="f">Sexe (pour le calcul)<select id="sex">${opt([['h', 'Homme'], ['f', 'Femme']], p.sex)}</select></label><label class="f">Âge<input id="age" inputmode="numeric" value="${dec(p.age)}"></label>
    <label class="f">Taille (cm)<input id="h" inputmode="decimal" value="${dec(p.h)}"></label><label class="f">Poids (kg)<input id="w" inputmode="decimal" value="${dec(w)}"></label></div>
    <label class="f">Activité, sport compris<select id="act">${opt([[1.2, 'Assis, peu de sport'], [1.375, '1 à 3 séances par semaine'], [1.55, '3 à 5 séances par semaine'], [1.725, '6 séances et plus, ou métier physique']], p.act ?? 1.55)}</select></label>
    <label class="f">But<select id="aim">${opt([['maintien', 'Garder mon poids'], ['seche', 'Perdre du gras (environ −15 %)'], ['masse', 'Prendre du muscle (environ +10 %)']], p.aim)}</select></label><button class="btn wide">Calculer</button></form>
  <form data-s="goals" class="sheet" style="padding:0"><label class="f">Calories (kcal)<input id="gk" inputmode="numeric" value="${dec(g.kcal)}"></label><div class="g3"><label class="f">Protéines (g)<input id="gp" inputmode="numeric" value="${dec(g.p)}"></label><label class="f">Glucides (g)<input id="gc" inputmode="numeric" value="${dec(g.c)}"></label><label class="f">Lipides (g)<input id="gf" inputmode="numeric" value="${dec(g.f)}"></label></div>
    <p class="small soft">Le calcul donne un point de départ. Ajuste-le selon l’évolution de ton poids sur deux à trois semaines.</p><button class="btn main wide">Enregistrer l’objectif</button></form>`, { kind: 'goals' });
}

/* Séances types */
function routineSheet(r) {
  sheet(r.isNew ? 'Nouvelle séance type' : 'Modifier la séance', `<form data-s="routine" class="sheet" style="padding:0"><label class="f">Nom<input id="rn" value="${esc(r.name)}" placeholder="Haut du corps" autocomplete="off"></label>
  <div>${r.ex.map((x, i) => `<div class="pick" style="grid-template-columns:1fr 76px 48px"><span>${esc(x.name)}</span><input inputmode="numeric" data-rs="${i}" value="${dec(x.sets)}" aria-label="Séries de ${esc(x.name)}"><button type="button" class="icon" data-a="rmex" data-i="${i}" aria-label="Retirer ${esc(x.name)}">${ic('x')}</button></div>${r.ex[i + 1] ? `<button type="button" class="lnk" data-a="ssr" data-i="${i}" aria-pressed="${!!x.ss && x.ss === r.ex[i + 1].ss}">${x.ss && x.ss === r.ex[i + 1].ss ? 'En superset, séparer' : 'Lier en superset'}</button>` : ''}`).join('') || '<p class="soft">Ajoute les exercices de cette séance.</p>'}</div>
  ${r.ex.length ? '<p class="small soft">Le nombre indique les séries prévues. En superset, tu enchaînes les exercices et tu te reposes à la fin du tour.</p>' : ''}<button type="button" class="btn wide" data-a="pickex" data-to="routine">Ajouter un exercice</button><button class="btn main wide">Enregistrer</button>${r.isNew ? '' : '<button type="button" class="link danger" data-a="delroutine">Supprimer cette séance type</button>'}</form>`, { kind: 'routine', r });
}
function keepRoutine() { sh.r.name = $('#rn').value; dlg.querySelectorAll('[data-rs]').forEach((i) => { sh.r.ex[i.dataset.rs].sets = Math.min(20, Math.max(1, Math.round(C.num(i.value) || 3))); }); return sh.r; }
function exSheet(to, r, i) {
  const own = new Set(S.sessions.flatMap((s) => s.ex.map((x) => x.name)).concat(S.routines.flatMap((q) => q.ex.map((x) => x.name))));
  for (const g of EXERCISES) for (const x of g.list) own.delete(x.name);
  const groups = [...(own.size ? [{ group: 'Mes exercices', list: [...own].map((name) => ({ name })) }] : []), ...EXERCISES];
  sheet('Choisir un exercice', `<form data-s="newex"><input id="exq" type="search" placeholder="Chercher ou créer" aria-label="Exercice" autocomplete="off"></form><div class="chips" id="exg">${groups.map((g, k) => `<button data-a="exgroup" data-k="${k}">${g.group}</button>`).join('')}</div><p class="soft" id="exn" hidden>Aucun exercice trouvé. Essaie avec moins de mots, ou crée-le.</p><div id="exl">${groups.map((g) => `<section><h2 style="margin:10px 0 2px">${g.group}</h2>${g.list.map((x) => `<button class="item" data-a="ex" data-n="${esc(x.name)}"><span>${esc(x.name)}</span></button>`).join('')}</section>`).join('')}</div><button class="btn wide" id="mkex" data-a="mkex" hidden></button>`, { kind: 'ex', to, r, i });
}
function choose(name) {
  name = name.trim().replace(/\s+/g, ' ').slice(0, 60); if (!name) return;
  if (sh.to === 'routine') { const r = sh.r; r.ex.push({ name, sets: isCardio(name) ? 1 : 3 }); routineSheet(r); return; }
  if (sh.to === 'swap') return swapTo(sh.i, name);
  S.active.ex.push({ name, sets: blank(isCardio(name) ? 1 : perfOf(name)?.sets.length || 3) }); focEx = S.active.ex.length - 1; focSet = null; save(); closeSheet(); render();
}
// Les séries déjà validées restent sur l'ancien exercice ; le nouveau reprend celles qui restent.
function swapTo(i, name) {
  const l = S.active.ex, done = C.doneSets(l[i]), left = isCardio(name) ? 1 : Math.max(1, l[i].sets.length - done.length), old = l[i].name;
  const nx = { name, sets: blank(left), ...(l[i].ss ? { ss: l[i].ss } : {}) };
  if (done.length) l.splice(i, 1, { ...l[i], sets: done }, nx); else l[i] = nx;
  focEx = done.length ? i + 1 : i; focSet = null;
  save(); closeSheet(); render(); toast(`${name} remplace ${old}`);
}
/* Fin de séance : bandeau, confettis et tampons, puis le bilan */
function celebrate(id) {
  const w = $('#win'), won = C.stamps(S.sessions).filter((x) => x.id === id), one = won[0];
  w.innerHTML = `<div>${still.matches ? '' : confetti(34)}<div class="wb"><h1 class="gold" id="win-t">Séance<br>terminée</h1></div>${one ? `<section class="card"><div><h2>${won.length > 1 ? `${won.length} tampons gagnés !` : 'Tampon gagné !'}<br>Nouveau record</h2><p style="margin-top:8px">${won.length > 1 ? won.map((x) => esc(x.name)).join(', ') : `${esc(one.name)}<br>${dec(one.kg)} kg × ${fmt(one.reps)}`}</p></div>${stamp}</section>` : ''}<button class="btn wide" style="min-height:62px;font-size:1.3rem" data-a="won">Voir le bilan</button></div>`;
  w.onclose = () => { w.innerHTML = ''; summary(id); };
  w.showModal();
}
const FEEL = [['facile', 'Facile'], ['bien', 'Bien'], ['dur', 'Trop dur']];
function summary(id) {
  const i = S.sessions.findIndex((x) => x.id === id), s = S.sessions[i]; if (!s) return;
  const before = S.sessions.slice(0, i), rec = C.records(s, before), v = C.volume(s), m = C.cardioMin(s);
  const last = s.rid && before.findLast((x) => x.rid === s.rid), d = last ? v - C.volume(last) : 0;
  const next = s.ex.filter((x) => !isCardio(x.name)).map((x) => { const t = C.targets({ sets: x.sets, feel: s.feel }, { lo: S.lo, hi: S.hi, step: stepOf(x.name) }); return [x.name, t.sets.reduce((a, q) => ((q.kg || 0) > (a.kg || 0) ? q : a))]; });
  sheet('Séance terminée', `<p>${Math.max(1, Math.round((s.end - s.start) / 60000))} min${v ? `, ${fmt(v)} kg soulevés` : ''}${m ? `, ${fmt(m)} min de cardio` : ''}.${last && v ? ` ${d ? `${fmt(Math.abs(d))} kg de ${d > 0 ? 'plus' : 'moins'} que la dernière fois.` : 'Autant que la dernière fois.'}` : ''}</p>
  ${rec.length ? `<p><b>Record battu :</b> ${rec.map(esc).join(', ')}</p>` : ''}
  ${next.length ? `<div><h2 style="margin-bottom:8px">C’était comment ?</h2><div class="tabs">${FEEL.map(([k, n]) => `<button data-a="feel" data-k="${k}" data-id="${esc(id)}" aria-pressed="${s.feel === k}">${n}</button>`).join('')}</div></div>
  <div><h2>La prochaine fois</h2><table>${next.map(([n, q]) => `<tr><td>${esc(n)}</td><td>${setTxt(q)}</td></tr>`).join('')}</table></div>` : ''}<button class="btn main wide" data-a="close">Fermer</button>`, { kind: 'summary' });
}
function gymSheet() {
  const cur = S.active ? S.active.gym : S.gym;
  sheet('Mes salles', `<p class="soft">Les machines varient d’une salle à l’autre. Fonte retient tes charges et tes réglages pour chacune.</p>
  <div>${S.gyms.map((g, i) => `<div class="exh"><button class="item" style="border:0" data-a="gym" data-i="${i}" aria-pressed="${g === cur}"><span>${esc(g)}</span>${g === cur ? ic('check') : ''}</button><button class="icon" data-a="delgym" data-i="${i}" aria-label="Retirer ${esc(g)}">${ic('x')}</button></div>`).join('')}</div>
  <form data-s="gym" class="row"><input id="gymn" placeholder="Nom de la salle" aria-label="Nom de la salle" maxlength="40" autocomplete="off"><button class="btn" style="flex:none">Ajouter</button></form>`, { kind: 'gyms' });
}
function planSheet() {
  const days = [1, 2, 3, 4, 5, 6, 0], names = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  sheet('Ma semaine', `<form data-s="plan" class="sheet" style="padding:0"><p class="soft">Sans planning, Fonte propose tes séances à tour de rôle.</p>${days.map((d) => `<label class="day"><span>${names[d]}</span><select data-wd="${d}"><option value="">Repos</option>${S.routines.map((r) => `<option value="${esc(r.id)}" ${S.plan[d] === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>`).join('')}
  <label class="day"><span>Heure</span><input type="time" id="ptime" value="${esc(S.time)}"></label><button class="btn main wide">Enregistrer</button><button type="button" class="btn wide" data-a="ics">Enregistrer et ajouter à mon agenda</button><p class="small soft">Fonte crée un fichier à ouvrir avec ton application d’agenda. Si tu changes le planning, supprime d’abord les anciens rendez-vous.</p></form>`, { kind: 'plan' });
}
function readPlan() {
  S.plan = Object.fromEntries([...dlg.querySelectorAll('[data-wd]')].filter((x) => x.value).map((x) => [x.dataset.wd, x.value]));
  if ($('#ptime').value) S.time = $('#ptime').value;
  save();
}
function download(text, name, type) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new File([text], name, { type })), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
const blank = (n) => Array.from({ length: n }, () => ({ kg: null, reps: null, done: false }));

/* ---------- Repos ---------- */
let audio, wake;
async function keepAwake() { if (S.active && !document.hidden && (!wake || wake.released)) wake = await navigator.wakeLock?.request('screen').catch(() => null); if (!S.active) { wake?.release(); wake = null; } }
function beep() {
  if (!audio) return;
  for (const t of [0, .25, .5]) { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g).connect(audio.destination); o.start(audio.currentTime + t); o.stop(audio.currentTime + t + .14); }
}
// 'sur' : le son part dès la série validée. 'depart' : seulement en quittant Fonte. false : jamais.
const ringMode = () => (S.ring === true ? 'sur' : S.ring);
const RINGS = { ok: 'elle a joué jusqu’au bout.', coupe: 'une autre app ou une pause a coupé le son.', bloque: 'Android a refusé de lancer le son.', veille: 'Android a mis Fonte en veille avant la fin.' };
const ringLog = (r) => { S.ringLog = { t: Date.now(), r }; save(); };
function armRing(leaving) {
  const left = ((S.active?.restEnd || 0) - Date.now()) / 1000;
  if (ringMode() === 'sur' ? !leaving : ringMode() && leaving) startRing(left, nextName(), ringLog);
}
// Demandé une seule fois, au premier repos.
function askNotif() { if (S.ring && !S.asked && 'Notification' in window && Notification.permission === 'default') { S.asked = true; save(); Notification.requestPermission().catch(() => {}); } }
const nextName = () => (S.active?.ex.length ? S.active.ex[focus().i].name : '');
async function notifyRest() {
  if (!S.ring || !('Notification' in window) || Notification.permission !== 'granted') return;
  const reg = await navigator.serviceWorker?.getRegistration();
  reg?.showNotification('Repos terminé', { body: nextName() ? `À toi : ${nextName()}` : 'Série suivante', tag: 'repos', renotify: true, vibrate: [300, 120, 300, 120, 500], icon: 'icon-192.png' }).catch(() => {});
}
async function clearNotif() { const reg = await navigator.serviceWorker?.getRegistration(); (await reg?.getNotifications?.({ tag: 'repos' }))?.forEach((n) => n.close()); }
function drawRest() {
  const end = S.active?.restEnd, box = $('#rest'), on = !!end;
  document.body.classList.toggle('resting', on); box.hidden = !on;
  if (!on) { box.innerHTML = ''; return; }
  const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  if (!box.innerHTML) box.innerHTML = `<div><span>Repos</span><strong role="timer"></strong><button data-a="rest" data-n="-15">−15 s</button><button data-a="rest" data-n="15">+15 s</button><button data-a="rest" data-n="0">Passer</button></div>`;
  $('strong', box).textContent = txt;
  if (!s) { const late = Date.now() - end > 5000; S.active.restEnd = null; save(); drawRest(); if (late && ringMode() && ringing()) { stopRing(); ringLog('veille'); } if (document.hidden && Date.now() - end < 60000) notifyRest(); if (!late) { if (!ringing()) beep(); navigator.vibrate?.([200, 100, 200, 100, 300]); toast('Repos terminé, série suivante.'); } }
}
setInterval(() => {
  if (S.active) { drawRest(); const e = $('#elapsed'); if (e) e.textContent = elapsed(); }
}, 500);

/* ---------- Actions ---------- */
const act = {
  go: (d, b) => { if (view === d.v) return scrollTo({ top: 0, behavior: 'smooth' }); travel(() => { view = d.v; }, b); },
  brief: (d, b) => travel(() => { briefId = d.id; view = 'fiche'; }, b),
  meal: (d) => mealSheet(d.meal),
  day: (d) => { const k = C.shiftDay(day, +d.n); if (k <= C.dayKey()) { day = k; render(); } },
  add: (d) => addSheet('chercher', d.meal),
  mode: (d) => addSheet(d.m, sh.meal),
  close: closeSheet,
  off: searchOff,
  food: (d) => { const f = sh.foods[d.i]; if (!f.v && !f.b) { addSheet('rapide', sh.meal); $('#qn').value = f.name; $('#qk').focus(); } else if (f.v) { const { id, meal, own, ...e } = f; put({ ...e, meal: sh.meal }); closeSheet(); render(); toast(`Ajouté : ${f.name}`); } else portionSheet(f, sh.meal); },
  qty: (d) => { $('#g').value = dec(+d.g); sumUp(); },
  entry: (d) => {
    const e = S.days[day].find((x) => x.id === d.id); if (!e) return;
    if (e.b) return portionSheet(e, e.meal, e.id);
    sheet('Modifier', `<form data-s="quick" class="sheet" style="padding:0">${quickFields(e)}${mealSel(e.meal)}<label class="row"><input type="checkbox" id="fav" ${S.favs.some((x) => x.name === e.name) ? 'checked' : ''}>Garder dans mes favoris</label><button class="btn main wide">Enregistrer</button><button type="button" class="link danger" data-a="del">Supprimer du journal</button></form>`, { kind: 'quick', id: e.id, day });
  },
  del: () => { S.days[sh.day] = S.days[sh.day].filter((x) => x.id !== sh.id); if (!S.days[sh.day].length) delete S.days[sh.day]; save(); closeSheet(); render(); toast('Supprimé du journal'); },
  goals: goalSheet,
  start: (d, b) => travel(() => {
    const r = S.routines.find((x) => x.id === d.id);
    S.active = { id: C.uid(), name: r?.name || 'Séance libre', rid: r?.id, gym: S.gym, date: C.dayKey(), start: Date.now(), ex: (r?.ex || []).map((x) => ({ name: x.name, sets: blank(x.sets), ...(x.ss ? { ss: x.ss } : {}) })), restEnd: null };
    focEx = focSet = null; view = 'muscu'; save(); keepAwake(); say('Prêt ?');
  }, b),
  check: (d) => {
    const x = S.active.ex[d.ex], s = x.sets[d.set], cardio = isCardio(x.name), goal = cardio ? perfOf(x.name)?.sets : goalOf(x.name)?.sets, p = at(goal, +d.set);
    focEx = +d.ex; focSet = null;
    if (s.done) { s.done = false; focSet = +d.set; }
    else if (cardio) {
      s.min ??= p?.min ?? null;
      if (!s.min) return toast('Entre la durée en minutes.');
      s.done = true;
    } else {
      s.kg ??= p?.kg ?? null; s.reps ??= p?.reps ?? null;
      if (!s.reps) return toast('Entre le nombre de répétitions.');
      s.done = true;
      const nx = x.sets[+d.set + 1]; if (nx && !nx.done && nx.kg == null && !goal) nx.kg = s.kg;
    }
    let go = null;
    if (s.done) {
      go = C.afterSet(S.active.ex, +d.ex); focEx = go.next;
      const inSet = !!C.superset(S.active.ex, +d.ex);
      if (!go.rest) { S.active.restEnd = null; stopRing(); }
      else if (!cardio || inSet) {
        audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
        S.active.restEnd = S.rest > 0 ? Date.now() + S.rest * 1000 : null;
        armRing(); askNotif();
      }
    }
    save(); render();
    if (go && !go.rest) { say('Enchaîne !'); scrollTo(0, 0); }
    else if (s.done) { const left = x.sets.filter((q) => !q.done).length; say(!left ? 'Exercice<br>terminé !' : left === 1 ? 'Plus qu’une !' : ['Bien joué !', 'Solide !', 'Continue !'][d.set % 3]); }
  },
  rest: (d) => { const a = S.active; if (!a?.restEnd) return; a.restEnd = +d.n ? Math.max(Date.now(), a.restEnd + d.n * 1000) : null; save(); if (a.restEnd > Date.now()) armRing(); else stopRing(); drawRest(); },
  step: (d) => {
    const { i, j } = focus(), x = S.active.ex[i], s = x.sets[j], f = d.f, p = at(refSets(x.name), j)?.[f];
    const by = { kg: stepOf(x.name), reps: 1, min: 1, km: .5 }[f], from = s[f] ?? p ?? (f === 'kg' && isBar(x.name) ? S.bar - by : 0);
    s[f] = Math.max(0, Math.round((from + d.n * by) * 100) / 100); save(); render();
    $(`[data-a=step][data-f=${f}][data-n="${d.n}"]`)?.focus({ preventScroll: true });
  },
  set: (d) => { const cur = focus(), s = S.active.ex[d.ex].sets[d.set]; if (s.done || cur.j === +d.set) return act.check(d); focSet = +d.set; render(); },
  focus: (d) => { focEx = +d.i; focSet = null; render(); scrollTo(0, 0); },
  addset: (d) => { focSet = null; const s = S.active.ex[d.i].sets, l = s.at(-1); s.push({ kg: l?.kg ?? null, reps: null, done: false }); save(); render(); },
  exmenu: (d) => sheet(S.active.ex[d.i].name, `<form data-s="note" class="sheet" style="padding:0"><label class="f">Réglage ou machine${S.active.gym ? `, ${esc(S.active.gym)}` : ''}<input id="xnote" maxlength="80" value="${esc(S.notes[noteKey(S.active.ex[d.i].name)])}" placeholder="Siège cran 4, machine du fond" autocomplete="off"></label><button class="btn main wide">Enregistrer le réglage</button></form>${S.active.ex[+d.i + 1] ? `<button class="btn wide" data-a="ss" data-i="${d.i}">${S.active.ex[d.i].ss && S.active.ex[d.i].ss === S.active.ex[+d.i + 1].ss ? 'Séparer de' : 'Superset avec'} ${esc(S.active.ex[+d.i + 1].name)}</button>` : ''}<button class="btn wide" data-a="mv" data-i="${d.i}" data-n="-1" ${+d.i ? '' : 'disabled'}>Monter</button><button class="btn wide" data-a="mv" data-i="${d.i}" data-n="1" ${+d.i < S.active.ex.length - 1 ? '' : 'disabled'}>Descendre</button><button class="btn wide" data-a="rmset" data-i="${d.i}">Retirer la dernière série</button><button class="btn wide danger" data-a="rmactive" data-i="${d.i}">Retirer l’exercice</button>`, { kind: 'menu', name: S.active.ex[d.i].name }),
  mv: (d) => { const l = S.active.ex, i = +d.i, j = i + +d.n; [l[i], l[j]] = [l[j], l[i]]; focEx = j; C.cleanSupersets(l); save(); closeSheet(); render(); },
  rmset: (d) => { const l = S.active.ex[d.i].sets; if (l.length > 1) l.pop(); focSet = null; save(); closeSheet(); render(); },
  rmactive: (d) => { S.active.ex.splice(d.i, 1); C.cleanSupersets(S.active.ex); focEx = focSet = null; save(); closeSheet(); render(); },
  pickex: (d) => exSheet(d.to, d.to === 'routine' ? keepRoutine() : null),
  ex: (d) => choose(d.n),
  exgroup: (d) => dlg.querySelectorAll('#exl section')[d.k].scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }),
  mkex: () => choose($('#exq').value),
  finish: () => {
    const a = S.active, ex = a.ex.map((x) => ({ name: x.name, sets: C.doneSets(x).map(({ kg, reps, min, km }) => (isCardio(x.name) ? { min, km: km ?? null, done: true } : { kg, reps, done: true })), ...(x.ss ? { ss: x.ss } : {}) })).filter((x) => x.sets.length); C.cleanSupersets(ex);
    if (!ex.length) return toast('Valide au moins une série avant de terminer.');
    const left = a.ex.reduce((n, x) => n + x.sets.filter((s) => !s.done).length, 0);
    if (left && !confirm(`${left} série${left > 1 ? 's' : ''} non validée${left > 1 ? 's' : ''} ne ser${left > 1 ? 'ont' : 'a'} pas gardée${left > 1 ? 's' : ''}. Terminer la séance ?`)) return;
    S.sessions.push({ id: a.id, name: a.name, ...(a.rid ? { rid: a.rid } : {}), ...(a.gym ? { gym: a.gym } : {}), date: a.date, start: a.start, end: Date.now(), ex });
    S.active = null; stopRing(); save(); flush(); render(); scrollTo(0, 0); keepAwake(); celebrate(a.id);
  },
  won: () => $('#win').close(),
  feel: (d) => { const s = S.sessions.find((x) => x.id === d.id); s.feel = s.feel === d.k ? undefined : d.k; save(); summary(d.id); },
  how: (d) => { const x = exo(d.n); sheet(x.name, `<div><h2>Exécution</h2><p>${esc(x.how)}</p></div><div><h2>Erreur fréquente</h2><p>${esc(x.error)}</p></div><div><h2>Conseil</h2><p>${esc(x.tip)}</p></div>`, { kind: 'how' }); },
  swap: (d) => { const x = S.active.ex[d.i], l = alternatives(x.name); if (!l.length) return exSheet('swap', null, +d.i);
    sheet('Remplacer', `<p class="soft">À la place de : ${esc(x.name)}. Tes séries validées sont gardées.</p><div class="list">${l.map((y) => `<button class="item" data-a="swapto" data-i="${d.i}" data-n="${esc(y.name)}"><span>${esc(y.name)}<small>${{ barre: 'Barre', libre: 'Haltères', machine: 'Machine ou poulie', corps: 'Poids du corps', cardio: 'Cardio' }[y.kind]}${y.move === exo(x.name).move ? ', même mouvement' : ''}</small></span></button>`).join('')}</div><button class="btn wide" data-a="swapall" data-i="${d.i}">Voir tous les exercices</button>`, { kind: 'swap' }); },
  swapto: (d) => swapTo(+d.i, d.n),
  swapall: (d) => exSheet('swap', null, +d.i),
  gyms: gymSheet,
  gym: (d) => { const g = S.gyms[d.i], cur = S.active ? S.active.gym : S.gym; S.gym = g === cur ? null : g; if (S.active) S.active.gym = S.gym; save(); closeSheet(); render(); },
  delgym: (d) => { const [g] = S.gyms.splice(d.i, 1); if (S.gym === g) S.gym = null; if (S.active?.gym === g) S.active.gym = null; save(); render(); gymSheet(); },
  plan: planSheet,
  ics: () => { readPlan(); if (!Object.keys(S.plan).length) return toast('Choisis au moins un jour.'); download(C.calendar(S, C.dayKey(), new Date().toISOString().replace(/[-:]|\.\d+/g, '')), 'fonte-seances.ics', 'text/calendar'); closeSheet(); render(); toast('Ouvre le fichier téléchargé avec ton agenda.'); },
  span: (d) => { span = d.v; render(); },
  discard: () => { if (confirm('Abandonner cette séance ? Les séries saisies seront perdues.')) { S.active = null; stopRing(); save(); render(); keepAwake(); } },
  past: (d) => { const s = S.sessions[d.i]; sheet(s.name, `<p class="soft">${dateFr(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}${s.end ? `, ${Math.max(1, Math.round((s.end - s.start) / 60000))} min` : ''}, ${sessSum(s)}${s.gym ? `, ${esc(s.gym)}` : ''}</p>${s.ex.map((x) => `<div><h2>${esc(x.name)}</h2><p>${setsTxt(x.sets)}</p></div>`).join('')}<button class="link danger" data-a="delpast" data-id="${esc(s.id)}">Supprimer cette séance</button>`, { kind: 'past' }); },
  delpast: (d) => { if (confirm('Supprimer définitivement cette séance ?')) { S.sessions = S.sessions.filter((s) => s.id !== d.id); save(); closeSheet(); render(); } },
  routine: (d) => { const r = S.routines.find((x) => x.id === d.id); routineSheet(r ? structuredClone(r) : { id: C.uid(), name: '', ex: [], isNew: true }); },
  rmex: (d) => { const r = keepRoutine(); r.ex.splice(d.i, 1); C.cleanSupersets(r.ex); routineSheet(r); },
  ssr: (d) => { const r = keepRoutine(); C.toggleSuperset(r.ex, +d.i, C.uid); routineSheet(r); $(`[data-a=ssr][data-i="${d.i}"]`)?.focus(); },
  ss: (d) => { const l = S.active.ex, i = +d.i; C.toggleSuperset(l, i, C.uid); save(); closeSheet(); render(); toast(l[i].ss && l[i].ss === l[i + 1].ss ? 'Superset créé : repos à la fin du tour.' : 'Exercices séparés'); },
  delroutine: () => { if (confirm('Supprimer cette séance type ? Tes séances passées restent.')) { S.routines = S.routines.filter((x) => x.id !== sh.r.id); for (const k in S.plan) if (S.plan[k] === sh.r.id) delete S.plan[k]; save(); closeSheet(); render(); } },
  weigh: () => { const k = Object.keys(S.weights).sort().at(-1); sheet('Me peser', `<form data-s="weigh" class="sheet" style="padding:0"><div class="g2"><label class="f">Poids (kg)<input id="kg" inputmode="decimal" value="${dec(S.weights[C.dayKey()])}" placeholder="${dec(S.weights[k])}"></label><label class="f">Date<input id="kd" type="date" value="${C.dayKey()}" max="${C.dayKey()}"></label></div><button class="btn main wide">Enregistrer</button></form>${k ? `<div><h2>Dernières pesées</h2>${Object.keys(S.weights).sort().reverse().slice(0, 8).map((x) => `<div class="exh"><span style="flex:1">${dateFr(x, { day: 'numeric', month: 'long' })}</span><b>${dec(S.weights[x])} kg</b><button class="icon" data-a="delw" data-k="${esc(x)}" aria-label="Supprimer cette pesée">${ic('x')}</button></div>`).join('')}</div>` : ''}`, { kind: 'weigh' }); },
  delw: (d) => { delete S.weights[d.k]; save(); render(); act.weigh(); },
  key: () => sheet('Clé API Anthropic', `<p>Crée une clé sur platform.claude.com, puis colle-la ici. Fixe une limite de dépense dans ton compte.</p><p class="soft small">Elle est gardée sur ce téléphone, sans chiffrement, et n’est envoyée qu’à Anthropic. Elle n’est pas incluse dans l’export.</p><form data-s="key" class="sheet" style="padding:0"><label class="f">Clé<input id="key" type="password" autocomplete="off" placeholder="sk-ant-…"></label><button class="btn main wide">Enregistrer la clé</button></form>${apiKey ? '<button class="link danger" data-a="delkey">Supprimer la clé</button>' : ''}`, { kind: 'key' }),
  delkey: async () => { await db.set('key', undefined); apiKey = ''; closeSheet(); render(); toast('Clé supprimée'); },
  export: async () => {
    download(JSON.stringify({ ...S, lastExport: C.dayKey() }), `fonte-${C.dayKey()}.json`, 'application/json');
    S.lastExport = C.dayKey(); save(); render(); toast('Sauvegarde dans Téléchargements');
  },
};
const submit = {
  off: () => searchOff(),
  code: () => lookup($('#code').value),
  quick: () => { const q = readQuick(); if (!q) return; const { id, day: k } = sh; put({ ...q, meal: $('#meal').value }, id, k); setFav(q, $('#fav').checked); closeSheet(); render(); toast(id ? 'Enregistré' : `Ajouté : ${q.name}`); },
  portion: () => {
    const g = C.num($('#g').value); if (!g || g > 5000) return toast('Entre une quantité entre 1 et 5 000 g.');
    const { food, id, day: k } = sh, e = { name: food.name, b: food.b, g, ...(food.u ? { u: food.u } : {}), ...(food.src ? { src: food.src } : {}) };
    put({ ...e, meal: $('#meal').value }, id, k); setFav(e, $('#fav').checked); closeSheet(); render(); toast(id ? 'Enregistré' : `Ajouté : ${e.name}`);
  },
  analyse: (f) => analysePhoto($('button', f)),
  addphoto: () => { let n = 0; dlg.querySelectorAll('[data-pick]:checked').forEach((c) => { const f = sh.found[c.dataset.pick], g = C.num($(`[data-pg="${c.dataset.pick}"]`).value); if (g) { put({ ...f, g, meal: $('#meal').value }); n++; } }); if (!n) return toast('Coche au moins un aliment.'); closeSheet(); render(); toast(`${n} aliment${n > 1 ? 's' : ''} ajouté${n > 1 ? 's' : ''}`); },
  calc: () => {
    const p = { sex: $('#sex').value, age: C.num($('#age').value), h: C.num($('#h').value), w: C.num($('#w').value), act: +$('#act').value, aim: $('#aim').value };
    if (!(p.age >= 12 && p.age <= 110 && p.h >= 100 && p.h <= 250 && p.w >= 30 && p.w <= 350)) return toast('Vérifie l’âge, la taille en cm et le poids en kg.');
    S.profile = p; save(); const g = C.goalsFrom(p); $('#gk').value = g.kcal; $('#gp').value = g.p; $('#gc').value = g.c; $('#gf').value = g.f; $('#gk').scrollIntoView({ block: 'center' });
    if (p.age < 18 && p.aim !== 'maintien') toast('Avant 18 ans, le calcul reste au maintien. Vois un médecin pour ajuster.');
  },
  goals: () => { const [kcal, p, c, f] = ['gk', 'gp', 'gc', 'gf'].map((i) => C.num($('#' + i).value)); if (!kcal) return toast('Entre un objectif de calories.'); S.goals = { kcal, p: p || 0, c: c || 0, f: f || 0 }; save(); closeSheet(); render(); toast('Objectif enregistré'); },
  routine: () => { const { isNew, ...r } = keepRoutine(); r.name = r.name.trim(); if (!r.name) return toast('Donne un nom à la séance.'); if (!r.ex.length) return toast('Ajoute au moins un exercice.'); const i = S.routines.findIndex((x) => x.id === r.id); if (i < 0) S.routines.push(r); else S.routines[i] = r; save(); closeSheet(); render(); toast('Séance type enregistrée'); },
  note: () => { const k = noteKey(sh.name), v = $('#xnote').value.trim(); if (v) S.notes[k] = v; else delete S.notes[k]; save(); closeSheet(); render(); },
  gym: () => { const g = $('#gymn').value.trim(); if (!g) return toast('Donne un nom à la salle.'); if (!S.gyms.includes(g)) S.gyms.push(g); S.gym = g; if (S.active) S.active.gym = g; save(); closeSheet(); render(); },
  plan: () => { readPlan(); closeSheet(); render(); toast('Planning enregistré'); },
  newex: () => { const l = dlg.querySelectorAll('#exl .item:not([hidden])'); if (l.length === 1) choose(l[0].dataset.n); else if (!l.length) choose($('#exq').value); else $('#exq').blur(); },
  weigh: () => { const kg = C.num($('#kg').value), k = $('#kd').value; if (!(kg >= 30 && kg <= 350) || !k || k > C.dayKey()) return toast('Entre un poids en kg et une date passée.'); S.weights[k] = kg; save(); closeSheet(); render(); toast('Poids enregistré'); },
  key: async () => { const k = $('#key').value.trim(); if (!k.startsWith('sk-ant-')) return toast('Une clé Anthropic commence par sk-ant-.'); await db.set('key', k); apiKey = k; closeSheet(); render(); toast('Clé enregistrée'); },
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) return void act[b.dataset.a](b.dataset, b);
  const h = e.target.closest('.hit'); if (h) { const { chart: id, k } = h.dataset; $(`#r-${id}`).textContent = charts[id][k]; const svg = $(`#c-${id}`); svg.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); svg.querySelector(`[data-k="${k}"]:not(.hit)`)?.classList.add('on'); }
});
document.addEventListener('submit', (e) => { e.preventDefault(); submit[e.target.dataset.s](e.target); });
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset;
  if (d.f) { const x = S.active.ex[d.ex], n = C.num(t.value); x.sets[d.set][d.f] = d.f === 'reps' && n != null ? Math.round(n) : n; save(); t.style.cssText = fit(t.value || t.placeholder); if (d.f === 'kg' && isBar(x.name)) { const kg = n ?? at(refSets(x.name), +d.set)?.kg; $('#rack').innerHTML = rack(kg); } }
  else if (t.id === 'q') showFoods(t.value);
  else if (t.id === 'g') sumUp();
  else if (d.pg) $(`#pk${d.pg}`).textContent = `${fmt(C.macros({ ...sh.found[d.pg], g: C.num(t.value) ?? 0 }).kcal)} kcal`;
  else if (t.id === 'exq') {
    const q = C.fold(t.value.trim().replace(/\s+/g, ' ')); let exact = false, found = 0;
    dlg.querySelectorAll('#exl section').forEach((s) => { let n = 0; s.querySelectorAll('.item').forEach((b) => { exact ||= C.fold(b.dataset.n) === q; b.hidden = !!q && !matches(exoKey(b.dataset.n), q); n += !b.hidden; }); s.hidden = !n; found += n; });
    $('#exg').hidden = !!q; $('#exn').hidden = !!found;
    const b = $('#mkex'); b.hidden = !q || exact; b.textContent = `Créer « ${t.value.trim()} »`;
  }
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.id === 'chartEx') { chartEx = t.value; render(); }
  else if (t.id === 'set-rest') { const n = C.num(t.value); if (n != null && n <= 900) { S.rest = Math.round(n); save(); } t.value = dec(S.rest); }
  else if (t.id === 'set-ring') { S.ring = t.value || false; if (S.ring) { S.asked = false; askNotif(); } save(); }
  else if (t.id === 'set-bar') { const n = C.num(t.value); if (n != null && n <= 50) { S.bar = n; save(); } t.value = dec(S.bar); }
  else if (t.id === 'set-lo' || t.id === 'set-hi') { const n = Math.round(C.num(t.value) ?? 0), k = t.id.slice(4); if (n >= 1 && n <= 50 && (k === 'lo' ? n < S.hi : n > S.lo)) { S[k] = n; save(); } else toast('Le minimum doit rester sous le maximum.'); t.value = dec(S[k]); }
  else if ('photo' in t.dataset) { const f = t.files[0]; t.value = ''; pickPhoto(f); }
  else if (t.id === 'import') {
    const f = t.files[0]; t.value = ''; if (!f) return;
    try { const d = C.readBackup(await f.text()); if (!confirm('Remplacer toutes les données de ce téléphone par cette sauvegarde ?')) return; S = d; save(); await flush(); render(); toast('Sauvegarde importée'); } catch (x) { toast(x.message); }
  }
});
document.addEventListener('visibilitychange', async () => {
  if (document.hidden) { if (S.active?.restEnd > Date.now()) armRing(true); return void flush(); }
  if (ringMode() !== 'sur') stopRing(); if (S.active) audio?.resume(); clearNotif().catch(() => {});
  const now = C.dayKey(); if (now !== lastToday) { if (day === lastToday) day = now; lastToday = now; if (!dlg.open) render(); }
  keepAwake();
});
addEventListener('pagehide', flush);

(async () => {
  try { S = { ...S, ...(await db.get('state')) }; apiKey = (await db.get('key')) || ''; }
  catch { $('#app').innerHTML = '<h1>Tes données sont illisibles</h1><p style="margin-top:12px">Le navigateur bloque le stockage. Quitte la navigation privée, puis rouvre Fonte.</p>'; return; }
  if (S.active) view = 'muscu';
  render(); keepAwake();
  navigator.storage?.persist?.();
  if ('serviceWorker' in navigator) {
    // Nouvelle version prête : on recharge, sauf si une saisie ou une séance est en cours.
    if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', async () => {
      if (dlg.open || $('#win').open || S.active || document.activeElement?.matches('input, select')) return;
      await flush(); if (!dirty) location.reload();
    }, { once: true });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
