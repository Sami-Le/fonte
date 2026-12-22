// Fiches rédigées pour Fonte (repères généraux, pas un avis médical).
// type nom|mouvement|exécution|erreur fréquente|conseil
// type : * barre, + haltères ou poids libre, = machine ou poulie, ~ poids du corps, @ cardio
const RAW = {
  Pectoraux: `*Développé couché|pousser|Omoplates serrées, pieds au sol. Descends la barre vers le bas des pectoraux, puis pousse.|Coudes ouverts à 90° ou barre qui rebondit.|Garde les coudes à environ 45 à 70° du buste.
*Développé incliné barre|pousser|Banc à environ 30°. Descends vers le haut des pectoraux, puis pousse à la verticale.|Banc trop relevé : les épaules prennent tout.|Prends moins lourd qu'au développé couché.
+Développé couché haltères|pousser|Descends les haltères de chaque côté de la poitrine, avant-bras verticaux, puis pousse.|Laisser les haltères partir vers l'extérieur.|Cale les haltères sur les cuisses pour t'installer.
+Développé incliné haltères|pousser|Banc à environ 30°, omoplates serrées. Descends sous contrôle et pousse.|Creuser fortement le bas du dos.|Marque un léger arrêt en bas.
=Écarté poulie|écarter|Coudes à peine fléchis, rapproche les mains devant toi en arc de cercle.|Plier les coudes et transformer le geste en poussée.|Charge légère, serre une seconde devant.
=Pec deck|écarter|Dos collé au dossier, rapproche les bras sans à-coup.|Reculer trop loin les épaules au retour.|Règle le siège pour avoir les mains à hauteur de poitrine.
~Dips|pousser|Penche un peu le buste, descends jusqu'à avoir les bras à peu près parallèles au sol, remonte.|Descendre trop bas ou hausser les épaules.|Utilise une machine assistée si tu fais moins de 5 répétitions.
~Pompes|pousser|Corps gainé, mains un peu plus larges que les épaules, poitrine près du sol.|Bassin qui tombe.|Surélève les mains pour faciliter, les pieds pour durcir.`,
  Dos: `~Tractions|tirer vertical|Pars bras tendus, baisse les épaules, amène la poitrine vers la barre.|Se balancer ou s'arrêter à mi-course.|Un élastique aide à garder l'amplitude complète.
*Rowing barre|tirer horizontal|Buste penché, dos plat, tire la barre vers le nombril.|Redresser le buste à chaque répétition.|Si le dos s'arrondit, baisse la charge.
+Rowing haltère|tirer horizontal|Une main en appui, tire l'haltère vers la hanche.|Tourner le buste pour lancer la charge.|Laisse l'épaule s'étirer en bas.
=Tirage vertical|tirer vertical|Buste presque droit, tire la barre vers le haut de la poitrine.|Tirer derrière la nuque ou se jeter en arrière.|Pense à descendre les coudes, pas les mains.
=Tirage horizontal|tirer horizontal|Dos droit, tire la poignée vers le nombril et serre les omoplates.|Se balancer d'avant en arrière.|Contrôle le retour pendant deux secondes.
*Soulevé de terre|charnière|Barre contre les tibias, dos plat, pousse le sol puis verrouille les hanches.|Arrondir le dos ou éloigner la barre.|Arrête la série dès que le dos bouge.
=Pull-over poulie|tirer vertical|Bras presque tendus, amène la barre vers les cuisses.|Plier les coudes et tirer avec les triceps.|Penche légèrement le buste.
~Extension lombaire|charnière|Plie aux hanches, remonte jusqu'à aligner le corps.|Se cambrer en haut.|Serre les fessiers en montant.`,
  Épaules: `*Développé militaire|pousser vertical|Debout, abdos serrés, pousse la barre au-dessus de la tête.|Cambrer pour finir la répétition.|Serre les fessiers pour bloquer le bassin.
+Développé haltères assis|pousser vertical|Dos calé, pousse les haltères de la hauteur des oreilles jusqu'en haut.|Décoller le dos du dossier.|Garde les coudes légèrement devant toi.
+Élévations latérales|élever|Bras à peine fléchis, monte sur les côtés jusqu'à la hauteur des épaules.|Prendre trop lourd et lancer avec le buste.|Descends lentement.
+Oiseau|arrière épaule|Buste penché, écarte les bras sur les côtés.|Tirer avec le dos en serrant fort les omoplates.|Charge légère et séries longues.
=Face pull|arrière épaule|Corde à hauteur du visage, tire vers le front en écartant les mains.|Tirer trop bas ou se pencher en arrière.|Finis avec les mains à côté des oreilles.
*Shrugs barre|trapèzes|Bras tendus, monte les épaules vers les oreilles.|Faire rouler les épaules.|Tiens une seconde en haut.`,
  Bras: `*Curl barre|biceps|Coudes près du corps, monte la barre sans bouger le buste.|Se balancer pour lancer la barre.|Descends en deux à trois secondes.
+Curl haltères|biceps|Paumes vers le haut, monte sans avancer les coudes.|Raccourcir la descente.|Alterne les bras si la prise fatigue.
+Curl marteau|biceps|Paumes face à face, coudes fixes.|Avancer les épaules.|Travaille aussi les avant-bras.
=Curl pupitre|biceps|Bras à plat sur le pupitre, monte puis descends sous contrôle.|Tendre le coude brutalement en bas.|Prends plus léger qu'au curl debout.
=Extension triceps poulie|triceps|Coudes collés au corps, tends les bras vers le bas.|Laisser les coudes avancer.|Avec une corde, écarte les mains en bas.
*Barre au front|triceps|Allongé, plie les coudes pour descendre la barre vers le front, puis tends.|Écarter les coudes.|Descends un peu derrière la tête si les coudes te gênent.
+Extension nuque haltère|triceps|Descends l'haltère derrière la tête, coudes vers le haut, puis tends.|Cambrer le bas du dos.|Assieds-toi contre un dossier.`,
  Jambes: `*Squat|squat|Pieds à largeur d'épaules, descends en gardant le dos ferme et les talons au sol.|Genoux qui rentrent ou talons qui décollent.|Règle les sécurités du rack avant de charger.
*Front squat|squat|Barre sur l'avant des épaules, coudes hauts, buste droit.|Laisser tomber les coudes.|Commence nettement plus léger qu'au squat.
*Soulevé de terre roumain|charnière|Genoux à peine fléchis, recule les hanches, barre près des jambes.|Descendre en arrondissant le dos.|Arrête-toi quand l'arrière des cuisses tire bien.
=Presse à cuisses|squat|Pieds à plat, descends sans décoller le bassin, puis pousse.|Verrouiller sèchement les genoux.|Réduis l'amplitude si le bas du dos se décolle.
+Fentes haltères|squat|Grand pas, descends le genou arrière vers le sol, pousse sur le pied avant.|Pas trop court, buste qui plonge.|Fais-les sur place si l'équilibre manque.
+Squat bulgare|squat|Pied arrière sur un banc, descends à la verticale.|Pousser avec la jambe arrière.|Commence par ta jambe la plus faible.
=Leg extension|quadriceps|Dos calé, tends les jambes puis redescends lentement.|Lancer la charge.|Aligne l'axe de la machine avec tes genoux.
=Leg curl|ischios|Hanches collées à la machine, plie les genoux.|Décoller le bassin.|Contrôle le retour pendant deux à trois secondes.
*Hip thrust|charnière|Haut du dos sur un banc, monte les hanches jusqu'à aligner le buste et les cuisses.|Finir en cambrant.|Utilise une mousse autour de la barre.
=Mollets debout|mollets|Descends les talons sous la marche, puis monte le plus haut possible.|Rebondir en bas.|Marque une pause en haut et en bas.
=Mollets assis|mollets|Genoux pliés, laisse descendre les talons puis monte.|Amplitude trop courte.|Séries de 12 à 20 répétitions.`,
  Abdos: `=Crunch poulie|abdos|À genoux, enroule le buste vers les cuisses.|Tirer avec les bras.|Garde les hanches immobiles.
~Relevé de jambes|abdos|Suspendu, monte les jambes en enroulant le bassin.|Se balancer.|Plie les genoux pour faciliter.
~Roue abdominale|abdos|Avance en gardant les abdos serrés, reviens sans cambrer.|Aller trop loin et creuser le dos.|Limite la distance au début.`,
  Cardio: `@Tapis|cardio|Commence par quelques minutes faciles, puis tiens ton allure.|Se tenir aux barres.|Une légère pente rend la marche plus intense.
@Vélo|cardio|Règle la selle pour garder le genou à peine fléchi en bas.|Selle trop basse.|Garde une cadence régulière.
@Rameur|cardio|Pousse avec les jambes, bascule le buste, puis tire les bras.|Tirer avec les bras en premier.|Au retour : bras, buste, jambes.
@Elliptique|cardio|Buste droit, pousse et tire avec les bras.|S'appuyer sur les poignées.|Augmente la résistance avant la vitesse.
@Escalier|cardio|Pose le pied entier et monte à un rythme stable.|S'appuyer de tout son poids sur les rampes.|Commence par 5 à 10 minutes.
@Corde à sauter|cardio|Petits sauts, la corde tourne avec les poignets.|Sauter trop haut.|Alterne 30 secondes d'effort et 30 de repos.`,
};
const KIND = { '*': 'barre', '+': 'libre', '=': 'machine', '~': 'corps', '@': 'cardio' };
export const EXERCISES = Object.entries(RAW).map(([group, s]) => ({
  group, list: s.split('\n').map((l) => { const [n, move, how, error, tip] = l.split('|'); return { name: n.slice(1), kind: KIND[n[0]], group, move, how, error, tip }; }),
}));
const byName = new Map(EXERCISES.flatMap((g) => g.list.map((x) => [x.name, x])));
export const exo = (name) => byName.get(name);
export const isBar = (name) => exo(name)?.kind === 'barre';
export const isMachine = (name) => exo(name)?.kind === 'machine';
export const isCardio = (name) => exo(name)?.kind === 'cardio';
export const groupOf = (name) => exo(name)?.group || 'Autres';
// Palier d'augmentation habituel, en kg (par haltère pour les haltères).
export const stepOf = (name) => ({ libre: 2, machine: 5 })[exo(name)?.kind] || 2.5;
// Même mouvement d'abord, puis même groupe ; un autre matériel passe devant.
export function alternatives(name) {
  const x = exo(name); if (!x) return [];
  const all = EXERCISES.flatMap((g) => g.list).filter((y) => y !== x && (y.move === x.move || y.group === x.group));
  const score = (y) => (y.move === x.move ? 4 : 0) + (y.group === x.group ? 2 : 0) + (y.kind !== x.kind ? 1 : 0);
  return all.sort((a, b) => score(b) - score(a)).slice(0, 6);
}
