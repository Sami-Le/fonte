import * as C from './core.js';
import { FOODS, EXERCISES, isBar, refOf } from './foods.js';
import * as db from './store.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 0) => (Number(n) || 0).toLocaleString('fr-FR', { maximumFractionDigits: d });
const dec = (n) => (n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ','));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const dateFr = (k, o = { day: 'numeric', month: 'short' }) => C.fromKey(k).toLocaleDateString('fr-FR', o);
const I = {
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4"/>', bar: '<path d="M2 12h20M6 6v12M9 8v8M18 6v12M15 8v8"/>',
  chart: '<path d="M4 19h16M5 15l4-5 4 3 6-8"/>', gear: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
  star: '<path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8z"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>',
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

let S = C.emptyState();
let apiKey = '';
let view = 'jour';
let day = C.dayKey();
let lastToday = day;
let chartEx = null;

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
const TABS = [['jour', 'Journal', 'book'], ['muscu', 'Muscu', 'bar'], ['progres', 'Progrès', 'chart'], ['reglages', 'Réglages', 'gear']];
function render() {
  $('#app').innerHTML = { jour: vJour, muscu: vMuscu, progres: vProgres, reglages: vReglages }[view]();
  $('#nav').innerHTML = TABS.map(([id, n, i]) => `<button data-a="go" data-v="${id}" ${view === id ? 'aria-current="page"' : ''}>${ic(i)}${n}</button>`).join('');
  drawRest();
}

function vJour() {
  const list = S.days[day] || [], t = C.total(list), g = S.goals;
  const isToday = day === C.dayKey();
  const title = isToday ? 'Aujourd’hui' : day === C.shiftDay(C.dayKey(), -1) ? 'Hier' : cap(dateFr(day, { weekday: 'long', day: 'numeric', month: 'long' }));
  const scale = Math.max(g?.kcal || 2000, t.kcal);
  const per = C.MEALS.map((m) => ({ ...m, list: list.filter((e) => e.meal === m.id) })).map((m) => ({ ...m, kcal: C.total(m.list).kcal }));
  const left = g ? Math.round(g.kcal - t.kcal) : 0;
  const macro = (n, v, goal) => `<div><span class="small soft">${n}</span><br><b>${fmt(v)}</b>${goal ? ` / ${fmt(goal)}` : ''} g${goal ? `<div class="meter"><i style="width:${Math.min(100, (v / goal) * 100)}%"></i></div>` : ''}</div>`;
  return `<div class="top"><button class="icon" data-a="day" data-n="-1" aria-label="Jour précédent">${ic('left')}</button><h1>${title}</h1>
    <button class="icon" data-a="day" data-n="1" aria-label="Jour suivant" ${isToday ? 'disabled style="visibility:hidden"' : ''}>${ic('right')}</button></div>
  <section class="load"><div class="head"><div><div class="big">${fmt(t.kcal)}</div><span class="soft">${g ? `sur ${fmt(g.kcal)} kcal` : 'kcal'}</span></div>
    ${g ? `<div class="left"><b>${fmt(Math.abs(left))} kcal</b><br><span class="soft">${left >= 0 ? 'restantes' : 'au-dessus'}</span></div>` : ''}</div>
  <div class="barbell" role="img" aria-label="${per.map((m) => `${m.name} ${fmt(m.kcal)} kcal`).join(', ')}"><div class="track">
    ${per.filter((m) => m.kcal > 0).map((m) => { const w = (m.kcal / scale) * 100; return `<div class="plate ${m.color}" style="width:${w}%">${w > 13 ? fmt(m.kcal) : ''}</div>`; }).join('')}
    ${g && t.kcal > g.kcal ? `<div class="goal" style="left:${(g.kcal / scale) * 100}%"></div>` : ''}</div></div>
  <div class="macros">${macro('Protéines', t.p, g?.p)}${macro('Glucides', t.c, g?.c)}${macro('Lipides', t.f, g?.f)}</div></section>
  ${g ? '' : `<div class="block"><h2>Fixe ton objectif</h2><p class="soft">La barre se remplira selon tes calories du jour.</p><button class="btn main wide" style="margin-top:12px" data-a="goals">Calculer mon objectif</button></div>`}
  ${per.map((m) => `<section class="meal"><header><span class="sw ${m.color}"></span><h2>${m.name}</h2>${m.kcal ? `<span class="soft">${fmt(m.kcal)} kcal</span>` : ''}
    <button class="icon" data-a="add" data-meal="${m.id}" aria-label="Ajouter à ${m.name}">${ic('plus')}</button></header>
    ${m.list.map((e) => { const x = C.macros(e); return `<button class="item" data-a="entry" data-id="${esc(e.id)}"><span>${esc(e.name)}<small>${e.b ? `${fmt(e.g)} g, ` : ''}${fmt(x.p)} g de protéines</small></span><b>${fmt(x.kcal)}</b></button>`; }).join('')}</section>`).join('')}`;
}

function vMuscu() {
  if (S.active) return vSession();
  return `<div class="top"><h1>Muscu</h1></div>
  ${S.routines.map((r) => `<section class="block"><div class="exh"><h2>${esc(r.name)}</h2><button class="icon" data-a="routine" data-id="${esc(r.id)}" aria-label="Modifier ${esc(r.name)}">${ic('dots')}</button></div>
    <p class="soft" style="margin-bottom:12px">${r.ex.map((x) => esc(x.name)).join(', ') || 'Aucun exercice'}</p><button class="btn main wide" data-a="start" data-id="${esc(r.id)}">Démarrer</button></section>`).join('')}
  <div class="row" style="margin-top:12px"><button class="btn" data-a="routine">Créer une séance type</button><button class="btn" data-a="start">Séance libre</button></div>
  <h2 class="sect">Séances passées</h2>
  ${S.sessions.length ? `<section class="block list">${S.sessions.map((s, i) => [s, i]).slice(-30).reverse().map(([s, i]) => `<button class="item" data-a="past" data-i="${i}"><span>${esc(s.name)}<small>${dateFr(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}</small></span><b>${fmt(C.volume(s))} kg</b></button>`).join('')}</section>`
    : '<p class="soft">Ta première séance terminée s’affichera ici, avec le poids total soulevé.</p>'}`;
}

const plateCls = { 25: 'red', 20: 'blue', 15: 'yellow', 10: 'green', 5: 'white', 2.5: 'iron', 1.25: 'iron' };
const plateH = { 25: 64, 20: 64, 15: 58, 10: 52, 5: 42, 2.5: 34, 1.25: 28 };
function rack(kg) {
  if (!kg) return '';
  const r = C.platesFor(kg, S.bar);
  if (!r) return `<p class="small soft" style="margin-top:8px">Moins que la barre (${dec(S.bar)} kg)</p>`;
  return `<div class="rack" role="img" aria-label="Par côté : ${r.plates.map(dec).join(', ') || 'rien'}">${r.plates.map((p) => `<div class="plate ${plateCls[p]}" style="height:${plateH[p]}px">${dec(p)}</div>`).join('')}</div>
  <p class="small soft">${r.plates.length ? `Par côté, barre de ${dec(S.bar)} kg` : 'Barre à vide'}${r.missing ? `. Il manque ${dec(r.missing)} kg, impossible avec ces disques` : ''}</p>`;
}
const rackKg = (x, prev) => { const i = x.sets.findIndex((s) => !s.done); const j = i < 0 ? x.sets.length - 1 : i; return x.sets[j]?.kg ?? prev?.[Math.min(j, prev.length - 1)]?.kg; };
function vSession() {
  const a = S.active;
  return `<div class="top"><div><h1>${esc(a.name)}</h1><span class="soft" id="elapsed">${elapsed()}</span></div><button class="btn main" data-a="finish">Terminer</button></div>
  ${a.ex.map((x, i) => { const prev = C.lastPerf(S.sessions, x.name);
    return `<section class="block"><div class="exh"><h2>${esc(x.name)}</h2><button class="icon" data-a="exmenu" data-i="${i}" aria-label="Options de ${esc(x.name)}">${ic('dots')}</button></div>
    ${isBar(x.name) ? `<div id="rack${i}">${rack(rackKg(x, prev))}</div>` : ''}
    <div class="set h"><span></span><span>kg</span><span>répétitions</span><span></span></div>
    ${x.sets.map((s, j) => { const p = prev?.[Math.min(j, prev.length - 1)]; return `<div class="set ${s.done ? 'done' : ''}"><span class="n">${j + 1}</span>
      <input inputmode="decimal" data-ex="${i}" data-set="${j}" data-f="kg" value="${dec(s.kg)}" placeholder="${p ? dec(p.kg) : ''}" aria-label="Charge, série ${j + 1}" autocomplete="off">
      <input inputmode="numeric" data-ex="${i}" data-set="${j}" data-f="reps" value="${dec(s.reps)}" placeholder="${p ? dec(p.reps) : ''}" aria-label="Répétitions, série ${j + 1}" autocomplete="off">
      <button class="check" data-a="check" data-ex="${i}" data-set="${j}" aria-pressed="${!!s.done}" aria-label="Valider la série ${j + 1}">${ic('check')}</button></div>`; }).join('')}
    <button class="link" data-a="addset" data-i="${i}">Ajouter une série</button></section>`; }).join('')}
  <button class="btn wide" style="margin-top:12px" data-a="pickex" data-to="active">Ajouter un exercice</button>
  <button class="link danger" style="margin-top:12px" data-a="discard">Abandonner la séance</button>`;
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
  ${ticks.map((v) => `<line class="grid" x1="${PL}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${PL - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v, 1)}</text>`).join('')}
  ${marks}${ref ? `<line class="ref" x1="${PL}" x2="${W}" y1="${Y(ref)}" y2="${Y(ref)}"/>` : ''}
  <text x="${last ? PL : xs[0]}" y="${H - 5}" ${last ? '' : 'text-anchor="middle"'}>${dateFr(pts[0].x)}</text>${last ? `<text x="${W}" y="${H - 5}" text-anchor="end">${dateFr(pts[last].x)}</text>` : ''}${hits}</svg>
  <details><summary>Voir les valeurs</summary><table>${pts.map((p) => `<tr><td>${dateFr(p.x, { day: 'numeric', month: 'long' })}</td><td>${p.y == null ? '–' : `${fmt(p.y, d)} ${unit}`}</td></tr>`).reverse().join('')}</table></details>`;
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
  return `<div class="top"><h1>Progrès</h1></div>
  <section class="block"><div class="exh"><h2>Poids</h2><button class="btn" data-a="weigh">Me peser</button></div>${recent.length ? chart('w', 'line', recent, 'kg', 1) : '<p class="soft">Note ton poids une à deux fois par semaine pour voir la tendance.</p>'}</section>
  <section class="block"><h2>Calories, 14 derniers jours</h2>${days.some((p) => p.y != null) ? `${logged.length ? `<p class="soft">Moyenne des jours notés, sans aujourd’hui : ${fmt(logged.reduce((a, p) => a + p.y, 0) / logged.length)} kcal${S.goals ? `. Pointillés : objectif de ${fmt(S.goals.kcal)}` : ''}</p>` : ''}${chart('k', 'bar', days, 'kcal', 0, S.goals?.kcal)}` : '<p class="soft">Ajoute un repas dans le journal pour remplir ce graphique.</p>'}</section>
  <section class="block"><h2>Force</h2>${names.length ? `<label class="f">Exercice<select id="chartEx">${names.map((n) => `<option ${n === chartEx ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
    <p class="soft small" style="margin:10px 0">Charge maximale estimée sur une répétition, d’après ta meilleure série du jour (12 répétitions ou moins).</p>${chart('e', 'line', [...perf[chartEx]].map(([x, y]) => ({ x, y })), 'kg', 1)}` : '<p class="soft">Termine une séance avec des charges pour suivre ta force.</p>'}</section>`;
}

function vReglages() {
  const g = S.goals;
  return `<div class="top"><h1>Réglages</h1></div>
  <section class="block"><h2>Objectif du jour</h2><p style="margin-bottom:12px">${g ? `${fmt(g.kcal)} kcal, ${fmt(g.p)} g de protéines, ${fmt(g.c)} g de glucides, ${fmt(g.f)} g de lipides` : '<span class="soft">Pas encore fixé</span>'}</p><button class="btn wide" data-a="goals">${g ? 'Modifier l’objectif' : 'Fixer l’objectif'}</button></section>
  <section class="block"><h2>Séance</h2><div class="g2"><label class="f">Repos (secondes)<input id="set-rest" inputmode="numeric" value="${dec(S.rest)}"></label><label class="f">Poids de la barre (kg)<input id="set-bar" inputmode="decimal" value="${dec(S.bar)}"></label></div></section>
  <section class="block"><h2>Analyse par photo</h2><p class="soft" style="margin-bottom:12px">${apiKey ? 'Une clé API est enregistrée sur ce téléphone.' : 'Demande une clé API Anthropic. Chaque photo est facturée sur ton compte API, quelques centimes au plus en général.'} La photo part chez Anthropic pour être analysée.</p><button class="btn wide" data-a="key">${apiKey ? 'Changer la clé' : 'Ajouter ma clé'}</button></section>
  <section class="block"><h2>Sauvegarde</h2><p class="soft" style="margin-bottom:12px">Tes données restent sur ce téléphone. Exporte-les de temps en temps : effacer les données de Chrome les supprime. ${S.lastExport ? `Dernier export le ${dateFr(S.lastExport, { day: 'numeric', month: 'long' })}.` : 'Aucun export pour l’instant.'}</p>
    <div class="row"><button class="btn" data-a="export">Exporter</button><label class="btn file">Importer<input type="file" id="import" accept=".json,application/json"></label></div></section>
  <p class="small soft" style="margin-top:20px">Aliments de base : table Ciqual 2025, Anses, licence CC BY 4.0, valeurs arrondies et quelques noms simplifiés. Les poids par portion sont des moyennes. Produits scannés et recherche en ligne : Open Food Facts, licence ODbL.</p>`;
}

/* ---------- Feuille ---------- */
const dlg = $('#sheet');
let sh = null; // contexte de la feuille ouverte
function sheet(title, body, ctx = {}) {
  stopCam();
  sh = ctx;
  dlg.innerHTML = `<div class="sheet"><div class="top"><h1 id="sh-t" style="font-size:1.35rem">${esc(title)}</h1><button class="icon" data-a="close" aria-label="Fermer">${ic('x')}</button></div>${body}</div>`;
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
const foodBtn = (f, i) => { const k = f.v ? `${fmt(f.v.kcal)} kcal` : `${fmt(f.b.kcal)} kcal`; return `<button class="item" data-a="food" data-i="${i}"><span>${esc(f.name)}<small>${f.v ? 'Saisie rapide' : `Pour 100 g, ${fmt(f.b.p, 1)} g de protéines`}</small></span><b>${k}</b></button>`; };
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
const FIELDS = 'code,product_name,product_name_fr,brands,nutriments,serving_quantity';
async function searchOff() {
  const ctx = sh, q = $('#q').value.trim(); if (!q) return;
  const box = $('#res'); box.innerHTML = '<p class="soft" role="status">Recherche dans Open Food Facts…</p>';
  const still = () => sh === ctx && $('#q')?.value.trim() === q;
  try {
    const d = await getJson(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(q.replace(/[^\p{L}\p{N}\s%]/gu, ' '))}&langs=fr&page_size=30&fields=${FIELDS}`);
    if (!still()) return;
    const l = (d?.hits || []).map(C.offToFood).filter(Boolean); ctx.foods = l;
    box.innerHTML = l.map(foodBtn).join('') || '<p>Aucun produit trouvé. Essaie un autre mot, ou la saisie rapide.</p>';
  } catch { if (still()) box.innerHTML = '<p>Open Food Facts ne répond pas. Vérifie ta connexion et relance la recherche.</p><button class="btn wide" style="margin-top:12px" data-a="off">Relancer</button>'; }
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
  <div>${r.ex.map((x, i) => `<div class="pick" style="grid-template-columns:1fr 76px 48px"><span>${esc(x.name)}</span><input inputmode="numeric" data-rs="${i}" value="${dec(x.sets)}" aria-label="Séries de ${esc(x.name)}"><button type="button" class="icon" data-a="rmex" data-i="${i}" aria-label="Retirer ${esc(x.name)}">${ic('x')}</button></div>`).join('') || '<p class="soft">Ajoute les exercices de cette séance.</p>'}</div>
  ${r.ex.length ? '<p class="small soft">Le nombre indique les séries prévues.</p>' : ''}<button type="button" class="btn wide" data-a="pickex" data-to="routine">Ajouter un exercice</button><button class="btn main wide">Enregistrer</button>${r.isNew ? '' : '<button type="button" class="link danger" data-a="delroutine">Supprimer cette séance type</button>'}</form>`, { kind: 'routine', r });
}
function keepRoutine() { sh.r.name = $('#rn').value; dlg.querySelectorAll('[data-rs]').forEach((i) => { sh.r.ex[i.dataset.rs].sets = Math.min(20, Math.max(1, Math.round(C.num(i.value) || 3))); }); return sh.r; }
function exSheet(to, r) {
  const own = new Set(S.sessions.flatMap((s) => s.ex.map((x) => x.name)).concat(S.routines.flatMap((q) => q.ex.map((x) => x.name))));
  for (const g of EXERCISES) for (const x of g.list) own.delete(x.name);
  const groups = [...(own.size ? [{ group: 'Mes exercices', list: [...own].map((name) => ({ name })) }] : []), ...EXERCISES];
  sheet('Choisir un exercice', `<form data-s="newex"><input id="exq" type="search" placeholder="Chercher ou créer" aria-label="Exercice" autocomplete="off"></form><button class="btn wide" id="mkex" data-a="mkex" hidden></button><div id="exl">${groups.map((g) => `<section><h2 style="margin:10px 0 2px">${g.group}</h2>${g.list.map((x) => `<button class="item" data-a="ex" data-n="${esc(x.name)}"><span>${esc(x.name)}</span></button>`).join('')}</section>`).join('')}</div>`, { kind: 'ex', to, r });
}
function choose(name) {
  name = name.trim().slice(0, 60); if (!name) return;
  if (sh.to === 'routine') { const r = sh.r; r.ex.push({ name, sets: 3 }); routineSheet(r); return; }
  S.active.ex.push({ name, sets: blank(C.lastPerf(S.sessions, name)?.length || 3) }); save(); closeSheet(); render();
}
const blank = (n) => Array.from({ length: n }, () => ({ kg: null, reps: null, done: false }));

/* ---------- Repos ---------- */
let audio, wake;
async function keepAwake() { if (S.active && !document.hidden && (!wake || wake.released)) wake = await navigator.wakeLock?.request('screen').catch(() => null); if (!S.active) { wake?.release(); wake = null; } }
function beep() {
  if (!audio) return;
  for (const t of [0, .25, .5]) { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g).connect(audio.destination); o.start(audio.currentTime + t); o.stop(audio.currentTime + t + .14); }
}
function drawRest() {
  const end = S.active?.restEnd, box = $('#rest'), on = !!end;
  document.body.classList.toggle('resting', on); box.hidden = !on;
  if (!on) { box.innerHTML = ''; return; }
  const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  if (!box.innerHTML) box.innerHTML = `<div><span>Repos</span><strong role="timer"></strong><button data-a="rest" data-n="-15">−15 s</button><button data-a="rest" data-n="15">+15 s</button><button data-a="rest" data-n="0">Passer</button></div>`;
  $('strong', box).textContent = txt;
  if (!s) { const late = Date.now() - end > 5000; S.active.restEnd = null; save(); drawRest(); if (!late) { beep(); navigator.vibrate?.([200, 100, 200, 100, 300]); toast('Repos terminé, série suivante.'); } }
}
setInterval(() => {
  if (S.active) { drawRest(); const e = $('#elapsed'); if (e) e.textContent = elapsed(); }
}, 500);

/* ---------- Actions ---------- */
const act = {
  go: (d) => { view = d.v; render(); scrollTo(0, 0); },
  day: (d) => { const k = C.shiftDay(day, +d.n); if (k <= C.dayKey()) { day = k; render(); } },
  add: (d) => addSheet('chercher', d.meal),
  mode: (d) => addSheet(d.m, sh.meal),
  close: closeSheet,
  off: searchOff,
  food: (d) => { const f = sh.foods[d.i]; if (f.v) { const { id, meal, own, ...e } = f; put({ ...e, meal: sh.meal }); closeSheet(); render(); toast(`Ajouté : ${f.name}`); } else portionSheet(f, sh.meal); },
  qty: (d) => { $('#g').value = dec(+d.g); sumUp(); },
  entry: (d) => {
    const e = S.days[day].find((x) => x.id === d.id); if (!e) return;
    if (e.b) return portionSheet(e, e.meal, e.id);
    sheet('Modifier', `<form data-s="quick" class="sheet" style="padding:0">${quickFields(e)}${mealSel(e.meal)}<label class="row"><input type="checkbox" id="fav" ${S.favs.some((x) => x.name === e.name) ? 'checked' : ''}>Garder dans mes favoris</label><button class="btn main wide">Enregistrer</button><button type="button" class="link danger" data-a="del">Supprimer du journal</button></form>`, { kind: 'quick', id: e.id, day });
  },
  del: () => { S.days[sh.day] = S.days[sh.day].filter((x) => x.id !== sh.id); if (!S.days[sh.day].length) delete S.days[sh.day]; save(); closeSheet(); render(); toast('Supprimé du journal'); },
  goals: goalSheet,
  start: (d) => {
    const r = S.routines.find((x) => x.id === d.id);
    S.active = { id: C.uid(), name: r?.name || 'Séance libre', date: C.dayKey(), start: Date.now(), ex: (r?.ex || []).map((x) => ({ name: x.name, sets: blank(x.sets) })), restEnd: null };
    save(); render(); scrollTo(0, 0); keepAwake();
  },
  check: (d) => {
    const x = S.active.ex[d.ex], s = x.sets[d.set], prev = C.lastPerf(S.sessions, x.name), p = prev?.[Math.min(d.set, prev.length - 1)];
    if (s.done) { s.done = false; }
    else {
      s.kg ??= p?.kg ?? null; s.reps ??= p?.reps ?? null;
      if (!s.reps) return toast('Entre le nombre de répétitions.');
      s.done = true;
      const nx = x.sets[+d.set + 1]; if (nx && !nx.done && nx.kg == null && !prev) nx.kg = s.kg;
      audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
      S.active.restEnd = S.rest > 0 ? Date.now() + S.rest * 1000 : null;
    }
    save(); render();
  },
  rest: (d) => { const a = S.active; if (!a?.restEnd) return; a.restEnd = +d.n ? Math.max(Date.now(), a.restEnd + d.n * 1000) : null; save(); drawRest(); },
  addset: (d) => { const s = S.active.ex[d.i].sets, l = s.at(-1); s.push({ kg: l?.kg ?? null, reps: null, done: false }); save(); render(); },
  exmenu: (d) => sheet(S.active.ex[d.i].name, `<button class="btn wide" data-a="mv" data-i="${d.i}" data-n="-1" ${+d.i ? '' : 'disabled'}>Monter</button><button class="btn wide" data-a="mv" data-i="${d.i}" data-n="1" ${+d.i < S.active.ex.length - 1 ? '' : 'disabled'}>Descendre</button><button class="btn wide" data-a="rmset" data-i="${d.i}">Retirer la dernière série</button><button class="btn wide danger" data-a="rmactive" data-i="${d.i}">Retirer l’exercice</button>`, { kind: 'menu' }),
  mv: (d) => { const l = S.active.ex, i = +d.i, j = i + +d.n; [l[i], l[j]] = [l[j], l[i]]; save(); closeSheet(); render(); },
  rmset: (d) => { const l = S.active.ex[d.i].sets; if (l.length > 1) l.pop(); save(); closeSheet(); render(); },
  rmactive: (d) => { S.active.ex.splice(d.i, 1); save(); closeSheet(); render(); },
  pickex: (d) => exSheet(d.to, d.to === 'routine' ? keepRoutine() : null),
  ex: (d) => choose(d.n),
  mkex: () => choose($('#exq').value),
  finish: () => {
    const a = S.active, ex = a.ex.map((x) => ({ name: x.name, sets: C.doneSets(x).map(({ kg, reps }) => ({ kg, reps, done: true })) })).filter((x) => x.sets.length);
    if (!ex.length) return toast('Valide au moins une série avant de terminer.');
    const left = a.ex.reduce((n, x) => n + x.sets.filter((s) => !s.done).length, 0);
    if (left && !confirm(`${left} série${left > 1 ? 's' : ''} non validée${left > 1 ? 's' : ''} ne ser${left > 1 ? 'ont' : 'a'} pas gardée${left > 1 ? 's' : ''}. Terminer la séance ?`)) return;
    S.sessions.push({ id: a.id, name: a.name, date: a.date, start: a.start, end: Date.now(), ex });
    S.active = null; save(); flush(); render(); scrollTo(0, 0); keepAwake(); toast('Séance enregistrée');
  },
  discard: () => { if (confirm('Abandonner cette séance ? Les séries saisies seront perdues.')) { S.active = null; save(); render(); keepAwake(); } },
  past: (d) => { const s = S.sessions[d.i]; sheet(s.name, `<p class="soft">${dateFr(s.date, { weekday: 'long', day: 'numeric', month: 'long' })}${s.end ? `, ${Math.max(1, Math.round((s.end - s.start) / 60000))} min` : ''}, ${fmt(C.volume(s))} kg soulevés</p>${s.ex.map((x) => `<div><h2>${esc(x.name)}</h2><p>${x.sets.map((q) => `${q.kg ? `${dec(+q.kg)} kg × ` : ''}${fmt(q.reps)}${q.kg ? '' : ' rép.'}`).join(', ')}</p></div>`).join('')}<button class="link danger" data-a="delpast" data-id="${esc(s.id)}">Supprimer cette séance</button>`, { kind: 'past' }); },
  delpast: (d) => { if (confirm('Supprimer définitivement cette séance ?')) { S.sessions = S.sessions.filter((s) => s.id !== d.id); save(); closeSheet(); render(); } },
  routine: (d) => { const r = S.routines.find((x) => x.id === d.id); routineSheet(r ? structuredClone(r) : { id: C.uid(), name: '', ex: [], isNew: true }); },
  rmex: (d) => { const r = keepRoutine(); r.ex.splice(d.i, 1); routineSheet(r); },
  delroutine: () => { if (confirm('Supprimer cette séance type ? Tes séances passées restent.')) { S.routines = S.routines.filter((x) => x.id !== sh.r.id); save(); closeSheet(); render(); } },
  weigh: () => { const k = Object.keys(S.weights).sort().at(-1); sheet('Me peser', `<form data-s="weigh" class="sheet" style="padding:0"><div class="g2"><label class="f">Poids (kg)<input id="kg" inputmode="decimal" value="${dec(S.weights[C.dayKey()])}" placeholder="${dec(S.weights[k])}"></label><label class="f">Date<input id="kd" type="date" value="${C.dayKey()}" max="${C.dayKey()}"></label></div><button class="btn main wide">Enregistrer</button></form>${k ? `<div><h2>Dernières pesées</h2>${Object.keys(S.weights).sort().reverse().slice(0, 8).map((x) => `<div class="exh"><span style="flex:1">${dateFr(x, { day: 'numeric', month: 'long' })}</span><b>${dec(S.weights[x])} kg</b><button class="icon" data-a="delw" data-k="${esc(x)}" aria-label="Supprimer cette pesée">${ic('x')}</button></div>`).join('')}</div>` : ''}`, { kind: 'weigh' }); },
  delw: (d) => { delete S.weights[d.k]; save(); render(); act.weigh(); },
  key: () => sheet('Clé API Anthropic', `<p>Crée une clé sur platform.claude.com, puis colle-la ici. Fixe une limite de dépense dans ton compte.</p><p class="soft small">Elle est gardée sur ce téléphone, sans chiffrement, et n’est envoyée qu’à Anthropic. Elle n’est pas incluse dans l’export.</p><form data-s="key" class="sheet" style="padding:0"><label class="f">Clé<input id="key" type="password" autocomplete="off" placeholder="sk-ant-…"></label><button class="btn main wide">Enregistrer la clé</button></form>${apiKey ? '<button class="link danger" data-a="delkey">Supprimer la clé</button>' : ''}`, { kind: 'key' }),
  delkey: async () => { await db.set('key', undefined); apiKey = ''; closeSheet(); render(); toast('Clé supprimée'); },
  export: async () => {
    const f = new File([JSON.stringify({ ...S, lastExport: C.dayKey() })], `fonte-${C.dayKey()}.json`, { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(f), download: f.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    S.lastExport = C.dayKey(); save(); render(); toast('Sauvegarde dans Téléchargements');
  },
};
const submit = {
  off: searchOff,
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
  newex: () => { const b = $('#mkex'); if (!b.hidden) choose($('#exq').value); },
  weigh: () => { const kg = C.num($('#kg').value), k = $('#kd').value; if (!(kg >= 30 && kg <= 350) || !k || k > C.dayKey()) return toast('Entre un poids en kg et une date passée.'); S.weights[k] = kg; save(); closeSheet(); render(); toast('Poids enregistré'); },
  key: async () => { const k = $('#key').value.trim(); if (!k.startsWith('sk-ant-')) return toast('Une clé Anthropic commence par sk-ant-.'); await db.set('key', k); apiKey = k; closeSheet(); render(); toast('Clé enregistrée'); },
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) return void act[b.dataset.a](b.dataset);
  const h = e.target.closest('.hit'); if (h) { const { chart: id, k } = h.dataset; $(`#r-${id}`).textContent = charts[id][k]; const svg = $(`#c-${id}`); svg.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); svg.querySelector(`[data-k="${k}"]:not(.hit)`)?.classList.add('on'); }
});
document.addEventListener('submit', (e) => { e.preventDefault(); submit[e.target.dataset.s](e.target); });
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset;
  if (d.f) { const x = S.active.ex[d.ex], n = C.num(t.value); x.sets[d.set][d.f] = d.f === 'reps' && n != null ? Math.round(n) : n; save(); if (d.f === 'kg' && isBar(x.name)) $(`#rack${d.ex}`).innerHTML = rack(rackKg(x, C.lastPerf(S.sessions, x.name))); }
  else if (t.id === 'q') showFoods(t.value);
  else if (t.id === 'g') sumUp();
  else if (d.pg) $(`#pk${d.pg}`).textContent = `${fmt(C.macros({ ...sh.found[d.pg], g: C.num(t.value) ?? 0 }).kcal)} kcal`;
  else if (t.id === 'exq') {
    const q = C.fold(t.value.trim()); let exact = false;
    dlg.querySelectorAll('#exl section').forEach((s) => { let n = 0; s.querySelectorAll('.item').forEach((b) => { const nm = C.fold(b.dataset.n); exact ||= nm === q; b.hidden = !nm.includes(q); n += !b.hidden; }); s.hidden = !n; });
    const b = $('#mkex'); b.hidden = !q || exact; b.textContent = `Créer « ${t.value.trim()} »`;
  }
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.id === 'chartEx') { chartEx = t.value; render(); }
  else if (t.id === 'set-rest') { const n = C.num(t.value); if (n != null && n <= 900) { S.rest = Math.round(n); save(); } t.value = dec(S.rest); }
  else if (t.id === 'set-bar') { const n = C.num(t.value); if (n != null && n <= 50) { S.bar = n; save(); } t.value = dec(S.bar); }
  else if ('photo' in t.dataset) { const f = t.files[0]; t.value = ''; pickPhoto(f); }
  else if (t.id === 'import') {
    const f = t.files[0]; t.value = ''; if (!f) return;
    try { const d = C.readBackup(await f.text()); if (!confirm('Remplacer toutes les données de ce téléphone par cette sauvegarde ?')) return; S = d; save(); await flush(); render(); toast('Sauvegarde importée'); } catch (x) { toast(x.message); }
  }
});
document.addEventListener('visibilitychange', async () => {
  if (document.hidden) return void flush();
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
      if (dlg.open || S.active || document.activeElement?.matches('input, select')) return;
      await flush(); if (!dirty) location.reload();
    }, { once: true });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
