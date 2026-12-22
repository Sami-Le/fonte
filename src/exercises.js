import { fold } from './core.js';
// Fiches rédigées pour Fonte (repères généraux, pas un avis médical).
// type nom|mouvement|exécution|erreur fréquente|conseil|autres noms (pour la recherche)
// type : * barre, + haltères ou poids libre, = machine ou poulie, ~ poids du corps, @ cardio
const RAW = {
  Pectoraux: `*Développé couché|pousser|Omoplates serrées, pieds au sol. Descends la barre vers le bas des pectoraux, puis pousse.|Coudes ouverts à 90° ou barre qui rebondit.|Garde les coudes à environ 45 à 70° du buste.|bench press banc plat dc barre
*Développé incliné barre|pousser|Banc à environ 30°. Descends vers le haut des pectoraux, puis pousse à la verticale.|Banc trop relevé : les épaules prennent tout.|Prends moins lourd qu'au développé couché.|incline bench press
+Développé couché haltères|pousser|Descends les haltères de chaque côté de la poitrine, avant-bras verticaux, puis pousse.|Laisser les haltères partir vers l'extérieur.|Cale les haltères sur les cuisses pour t'installer.|dumbbell bench press
+Développé incliné haltères|pousser|Banc à environ 30°, omoplates serrées. Descends sous contrôle et pousse.|Creuser fortement le bas du dos.|Marque un léger arrêt en bas.|incline dumbbell press
=Écarté poulie|écarter|Coudes à peine fléchis, rapproche les mains devant toi en arc de cercle.|Plier les coudes et transformer le geste en poussée.|Charge légère, serre une seconde devant.|cable fly crossover vis à vis
=Pec deck|écarter|Dos collé au dossier, rapproche les bras sans à-coup.|Reculer trop loin les épaules au retour.|Règle le siège pour avoir les mains à hauteur de poitrine.|butterfly machine écarté pecs fly
~Dips|pousser|Penche un peu le buste, descends jusqu'à avoir les bras à peu près parallèles au sol, remonte.|Descendre trop bas ou hausser les épaules.|Utilise une machine assistée si tu fais moins de 5 répétitions.
~Pompes|pousser|Corps gainé, mains un peu plus larges que les épaules, poitrine près du sol.|Bassin qui tombe.|Surélève les mains pour faciliter, les pieds pour durcir.|push up
*Développé décliné barre|pousser|Banc incliné vers le bas, pieds calés. Descends la barre vers le bas des pectoraux, puis pousse.|Descendre la barre vers le cou.|Fais-toi aider pour sortir la barre.|decline bench press
=Développé couché machine|pousser|Poignées à hauteur de poitrine, omoplates contre le dossier, pousse sans verrouiller sèchement.|Décoller les épaules du dossier.|Règle la hauteur du siège avant la charge.|chest press assise convergente pecs
=Développé incliné machine|pousser|Dos calé, pousse vers le haut et l'avant.|Hausser les épaules.|Garde les poignets dans l'axe des avant-bras.|incline chest press convergente
=Développé couché Smith|pousser|Barre guidée au-dessus du milieu de la poitrine, descends puis pousse.|Banc mal placé : la barre arrive vers le cou.|Règle les butées de sécurité.|smith machine barre guidée cadre guidé
=Développé incliné Smith|pousser|Banc à environ 30°, la barre guidée descend vers le haut de la poitrine.|Banc trop relevé.|Fais une série à vide pour placer le banc.|smith machine barre guidée cadre guidé
+Écarté couché haltères|écarter|Coudes à peine fléchis, ouvre les bras jusqu'à sentir l'étirement, puis referme.|Descendre trop bas ou trop lourd.|Garde le même angle de coude tout du long.|dumbbell fly
+Écarté incliné haltères|écarter|Banc à environ 30°, ouvre les bras en arc de cercle, puis referme.|Transformer le geste en développé.|Charge légère, descente lente.|incline dumbbell fly
=Écarté poulie basse|écarter|Poulies en bas, monte les mains devant toi jusqu'à hauteur d'épaules.|Tirer avec les biceps.|Pense à rapprocher les coudes.|low cable fly crossover haut des pectoraux
=Écarté poulie haute|écarter|Poulies en haut, amène les mains vers le bas devant les hanches.|Se pencher trop en avant.|Marque un arrêt mains rapprochées.|high cable fly crossover bas des pectoraux
=Écarté unilatéral poulie|écarter|Un bras à la fois, ramène la main devant le milieu de la poitrine.|Tourner le buste.|Tiens le montant avec l'autre main.|un bras single arm cable fly
+Pull-over haltère|écarter|Allongé, descends l'haltère derrière la tête bras presque tendus, puis reviens.|Creuser le dos.|Tiens l'haltère à deux mains.|pullover
~Dips assistés|pousser|Genoux sur le support, descends sous contrôle puis pousse.|Hausser les épaules.|Baisse l'aide petit à petit.|machine assistée
~Pompes déclinées|pousser|Pieds surélevés, corps gainé, poitrine vers le sol.|Creuser le bas du dos.|Commence avec un support bas.|decline push up`,
  Dos: `~Tractions|tirer vertical|Pars bras tendus, baisse les épaules, amène la poitrine vers la barre.|Se balancer ou s'arrêter à mi-course.|Un élastique aide à garder l'amplitude complète.|pull up chin up barre fixe
*Rowing barre|tirer horizontal|Buste penché, dos plat, tire la barre vers le nombril.|Redresser le buste à chaque répétition.|Si le dos s'arrondit, baisse la charge.|bent over row bûcheron
+Rowing haltère|tirer horizontal|Une main en appui, tire l'haltère vers la hanche.|Tourner le buste pour lancer la charge.|Laisse l'épaule s'étirer en bas.|dumbbell row bûcheron unilatéral un bras
=Tirage vertical|tirer vertical|Buste presque droit, tire la barre vers le haut de la poitrine.|Tirer derrière la nuque ou se jeter en arrière.|Pense à descendre les coudes, pas les mains.|lat pulldown poulie haute tirage poitrine prise large
=Tirage horizontal|tirer horizontal|Dos droit, tire la poignée vers le nombril et serre les omoplates.|Se balancer d'avant en arrière.|Contrôle le retour pendant deux secondes.|seated row poulie basse rowing assis
*Soulevé de terre|charnière|Barre contre les tibias, dos plat, pousse le sol puis verrouille les hanches.|Arrondir le dos ou éloigner la barre.|Arrête la série dès que le dos bouge.|deadlift sdt
=Pull-over poulie|tirer vertical|Bras presque tendus, amène la barre vers les cuisses.|Plier les coudes et tirer avec les triceps.|Penche légèrement le buste.|pullover bras tendus poulie haute
~Extension lombaire|charnière|Plie aux hanches, remonte jusqu'à aligner le corps.|Se cambrer en haut.|Serre les fessiers en montant.|back extension banc à lombaires hyperextension
=Tirage unilatéral poulie haute|tirer vertical|Une main sur la poignée, buste stable, amène le coude vers la hanche.|Se pencher sur le côté pour lancer la charge.|Laisse l'épaule monter en haut pour bien étirer le dos.|tirage vertical un bras une main single arm lat pulldown
=Tirage unilatéral poulie basse|tirer horizontal|Assis ou debout, tire la poignée vers la hanche d'une seule main.|Tourner le buste.|Fais le même nombre de répétitions de chaque côté.|tirage horizontal rowing un bras une main single arm cable row
=Tirage vertical prise serrée|tirer vertical|Poignée en V, tire vers le haut de la poitrine, coudes devant toi.|Se jeter en arrière.|Garde la poitrine haute.|close grip lat pulldown poulie haute triangle neutre
=Tirage vertical prise supination|tirer vertical|Paumes vers toi, mains à largeur d'épaules, tire vers la poitrine.|Tirer surtout avec les bras.|Descends les coudes le long du corps.|reverse grip lat pulldown poulie haute inversée
=Tirage vertical machine|tirer vertical|Cuisses calées, tire les poignées vers les épaules.|Décoller les fesses du siège.|Règle le boudin contre tes cuisses.|convergente pulldown hammer
=Tirage horizontal prise large|tirer horizontal|Barre large, tire vers le bas de la poitrine, coudes ouverts.|Se balancer.|Serre les omoplates une seconde.|wide grip seated row poulie basse
=Rowing machine|tirer horizontal|Poitrine contre l'appui, tire les coudes en arrière.|Décoller la poitrine de l'appui.|Règle le siège pour tirer à hauteur du nombril.|row convergente hammer assis
=Rowing T-bar|tirer horizontal|Buste penché ou appuyé, dos plat, tire vers le ventre.|Arrondir le dos.|Avec un appui poitrine, le bas du dos force moins.|t bar row barre en t landmine
*Rowing Yates|tirer horizontal|Buste peu penché, paumes vers l'avant, tire la barre vers le bas du ventre.|Hausser les épaules.|Garde les coudes près du corps.|supination underhand row
+Rowing haltères sur banc incliné|tirer horizontal|Poitrine sur le banc incliné, tire les deux haltères vers les hanches.|Décoller la poitrine.|Pratique si le bas du dos fatigue.|chest supported row seal
~Tractions supination|tirer vertical|Paumes vers toi, tire la poitrine vers la barre.|S'arrêter à mi-course.|Les biceps aident plus qu'en prise large.|chin up
~Tractions prise neutre|tirer vertical|Paumes face à face, monte la poitrine vers les poignées.|Se balancer.|Souvent plus confortable pour les épaules.|neutral grip pull up
~Tractions assistées|tirer vertical|Genoux sur le support, monte puis descends lentement.|Remonter les épaules en bas sans contrôle.|Baisse l'aide petit à petit.|machine assistée élastique assisted pull up
~Rowing inversé|tirer horizontal|Sous une barre, corps gainé, amène la poitrine vers la barre.|Laisser tomber le bassin.|Plie les genoux pour faciliter.|australian pull up traction horizontale
*Soulevé de terre sumo|charnière|Pieds écartés, mains entre les jambes, dos plat, pousse le sol.|Genoux qui rentrent.|Ouvre les pieds dans l'axe des genoux.|sumo deadlift sdt
*Rack pull|charnière|Barre posée à hauteur des genoux, dos plat, tends les hanches.|Tirer avec le dos arrondi.|Règle les supports juste sous les genoux.|soulevé de terre partiel
*Good morning|charnière|Barre sur le haut du dos, recule les hanches, buste ferme, puis remonte.|Arrondir le dos.|Commence très léger.|flexion buste`,
  Épaules: `*Développé militaire|pousser vertical|Debout, abdos serrés, pousse la barre au-dessus de la tête.|Cambrer pour finir la répétition.|Serre les fessiers pour bloquer le bassin.|overhead press ohp épaules barre
+Développé haltères assis|pousser vertical|Dos calé, pousse les haltères de la hauteur des oreilles jusqu'en haut.|Décoller le dos du dossier.|Garde les coudes légèrement devant toi.|shoulder press épaules
+Élévations latérales|élever|Bras à peine fléchis, monte sur les côtés jusqu'à la hauteur des épaules.|Prendre trop lourd et lancer avec le buste.|Descends lentement.|lateral raise haltères
+Oiseau|arrière épaule|Buste penché, écarte les bras sur les côtés.|Tirer avec le dos en serrant fort les omoplates.|Charge légère et séries longues.|rear delt fly élévations buste penché haltères
=Face pull|arrière épaule|Corde à hauteur du visage, tire vers le front en écartant les mains.|Tirer trop bas ou se pencher en arrière.|Finis avec les mains à côté des oreilles.|poulie haute corde
*Shrugs barre|trapèzes|Bras tendus, monte les épaules vers les oreilles.|Faire rouler les épaules.|Tiens une seconde en haut.|haussements épaules trapèzes
=Développé épaules machine|pousser vertical|Dos calé, pousse les poignées au-dessus de la tête.|Cambrer.|Poignées à hauteur des oreilles au départ.|shoulder press
=Développé épaules Smith|pousser vertical|Assis, la barre guidée descend devant le visage jusqu'au menton, puis pousse.|Banc trop en arrière.|Règle les butées.|smith machine militaire barre guidée
+Développé Arnold|pousser vertical|Paumes vers toi en bas, tourne les poignets en poussant.|Aller trop vite dans la rotation.|Prends plus léger qu'au développé classique.|arnold press haltères
+Développé unilatéral haltère|pousser vertical|Debout, abdos serrés, pousse un haltère à la fois.|Se pencher sur le côté.|Tiens un support avec l'autre main si besoin.|un bras single arm press
=Élévations latérales poulie|élever|Poulie en bas, monte le bras sur le côté jusqu'à l'épaule.|Hausser l'épaule.|Fais passer le câble derrière toi si c'est plus confortable.|unilatéral cable lateral raise un bras
=Élévations latérales machine|élever|Bras contre les coussins, monte jusqu'à hauteur d'épaules.|Donner de l'élan.|Pousse avec les coudes, pas avec les mains.|lateral raise
+Élévations frontales|élever|Monte les bras devant toi jusqu'à hauteur d'épaules.|Se balancer.|Un bras à la fois, c'est plus facile à contrôler.|front raise haltères disque
=Élévations frontales poulie|élever|Dos à la poulie basse, monte la poignée devant toi.|Cambrer.|Charge légère et descente lente.|cable front raise
=Oiseau machine|arrière épaule|Face au dossier, ouvre les bras vers l'arrière.|Serrer fort les omoplates pour finir.|Bras presque tendus, poignées à hauteur d'épaules.|reverse pec deck rear delt butterfly inversé
=Oiseau poulie|arrière épaule|Câbles croisés, ouvre les bras à hauteur d'épaules.|Plier les coudes.|Charge très légère au début.|rear delt cable fly unilatéral
*Rowing menton|élever|Barre près du corps, monte les coudes jusqu'à hauteur d'épaules.|Monter plus haut que les épaules.|Prise large si les épaules te gênent.|upright row tirage menton
+Shrugs haltères|trapèzes|Bras tendus le long du corps, monte les épaules vers les oreilles.|Faire rouler les épaules.|Tiens une seconde en haut.|haussements épaules
=Rotation externe poulie|arrière épaule|Coude collé au corps, tourne l'avant-bras vers l'extérieur.|Décoller le coude.|Très léger, pour la santé des épaules.|coiffe des rotateurs external rotation`,
  Bras: `*Curl barre|biceps|Coudes près du corps, monte la barre sans bouger le buste.|Se balancer pour lancer la barre.|Descends en deux à trois secondes.|biceps
+Curl haltères|biceps|Paumes vers le haut, monte sans avancer les coudes.|Raccourcir la descente.|Alterne les bras si la prise fatigue.|biceps dumbbell alterné
+Curl marteau|biceps|Paumes face à face, coudes fixes.|Avancer les épaules.|Travaille aussi les avant-bras.|hammer curl haltères
=Curl pupitre|biceps|Bras à plat sur le pupitre, monte puis descends sous contrôle.|Tendre le coude brutalement en bas.|Prends plus léger qu'au curl debout.|larry scott preacher curl machine
=Extension triceps poulie|triceps|Coudes collés au corps, tends les bras vers le bas.|Laisser les coudes avancer.|Avec une corde, écarte les mains en bas.|pushdown corde poulie haute
*Barre au front|triceps|Allongé, plie les coudes pour descendre la barre vers le front, puis tends.|Écarter les coudes.|Descends un peu derrière la tête si les coudes te gênent.|skull crusher ez
+Barre au front haltères|triceps|Allongé, un haltère dans chaque main, paumes face à face, plie les coudes jusqu'aux tempes, puis tends.|Bouger les épaules.|Commence léger : chaque bras travaille seul.|skull crusher dumbbell extension triceps allongé couché
+Extension nuque haltère|triceps|Descends l'haltère derrière la tête, coudes vers le haut, puis tends.|Cambrer le bas du dos.|Assieds-toi contre un dossier.|overhead triceps
+Curl barre EZ|biceps|Mains sur les parties inclinées, coudes fixes, monte la barre.|Avancer les coudes.|Souvent plus doux pour les poignets.|ez bar
+Curl incliné haltères|biceps|Assis sur un banc incliné, bras vers l'arrière, monte sans bouger les coudes.|Avancer les épaules.|Descends jusqu'à l'étirement complet.|incline curl
+Curl concentré|biceps|Assis, coude contre la cuisse, monte l'haltère.|Bouger l'épaule.|Tiens une seconde en haut.|concentration curl unilatéral
=Curl poulie basse|biceps|Coudes près du corps, monte la barre ou la corde.|Reculer le buste.|La tension reste constante, descends lentement.|cable curl barre corde
=Curl unilatéral poulie|biceps|Un bras à la fois, coude fixe, monte la poignée.|Tourner le buste.|Dos à la poulie, l'étirement est plus grand.|un bras bayesian cable curl
=Curl poulie haute|biceps|Bras écartés à hauteur d'épaules, amène les mains vers la tête.|Laisser tomber les coudes.|Charge légère.|high cable curl double biceps
=Curl machine|biceps|Bras posés sur l'appui, plie les coudes sans à-coup.|Décoller les bras.|Aligne tes coudes avec l'axe de la machine.|biceps curl assis
=Curl marteau corde|biceps|Corde à la poulie basse, paumes face à face, monte les mains.|Avancer les coudes.|Écarte un peu la corde en haut.|hammer rope curl poulie
*Curl inversé|avant-bras|Paumes vers le bas, monte la barre sans bouger les coudes.|Plier les poignets.|Nettement plus léger qu'un curl normal.|reverse curl barre
+Curl poignets|avant-bras|Avant-bras posés, plie les poignets vers le haut.|Aller trop vite.|Séries de 15 à 20.|wrist curl
+Marche du fermier|avant-bras|Une charge dans chaque main, marche droit et gainé.|Hausser les épaules.|Note ton nombre de pas à la place des répétitions.|farmer walk carry haltères kettlebell
=Extension triceps corde|triceps|Coudes collés au corps, tends les bras et écarte la corde en bas.|Laisser les coudes avancer.|Tiens une seconde bras tendus.|rope pushdown poulie haute
=Extension triceps unilatérale poulie|triceps|Une main, coude fixe, tends le bras vers le bas.|Bouger l'épaule.|Commence par ton bras le plus faible.|un bras single arm pushdown poulie haute
=Extension nuque poulie|triceps|Dos à la poulie, coudes vers l'avant, tends les bras.|Écarter les coudes.|Un pied devant pour rester stable.|overhead cable extension corde poulie haute
+Kickback haltère|triceps|Buste penché, bras le long du corps, tends le coude vers l'arrière.|Balancer le bras.|Très léger, avec un arrêt bras tendu.|triceps
*Développé couché prise serrée|triceps|Mains à largeur d'épaules, coudes près du corps, descends puis pousse.|Mains trop rapprochées, poignets cassés.|Demande une parade si tu charges.|close grip bench press
~Dips triceps|triceps|Buste droit, coudes vers l'arrière, descends puis remonte.|Écarter les coudes.|Sur machine, règle l'aide.|parallèles
~Dips sur banc|triceps|Mains sur un banc, descends les hanches près du banc, puis pousse.|Descendre trop bas.|Plie les genoux pour faciliter.|bench dips
=Extension triceps machine|triceps|Coudes calés, tends les bras jusqu'au bout.|Décoller les coudes.|Contrôle le retour.|triceps press`,
  Jambes: `*Squat|squat|Pieds à largeur d'épaules, descends en gardant le dos ferme et les talons au sol.|Genoux qui rentrent ou talons qui décollent.|Règle les sécurités du rack avant de charger.|back squat barre
*Front squat|squat|Barre sur l'avant des épaules, coudes hauts, buste droit.|Laisser tomber les coudes.|Commence nettement plus léger qu'au squat.
*Soulevé de terre roumain|charnière|Genoux à peine fléchis, recule les hanches, barre près des jambes.|Descendre en arrondissant le dos.|Arrête-toi quand l'arrière des cuisses tire bien.|rdl romanian deadlift jambes tendues barre
=Presse à cuisses|squat|Pieds à plat, descends sans décoller le bassin, puis pousse.|Verrouiller sèchement les genoux.|Réduis l'amplitude si le bas du dos se décolle.|leg press
+Fentes haltères|squat|Grand pas, descends le genou arrière vers le sol, pousse sur le pied avant.|Pas trop court, buste qui plonge.|Fais-les sur place si l'équilibre manque.|lunges
+Squat bulgare|squat|Pied arrière sur un banc, descends à la verticale.|Pousser avec la jambe arrière.|Commence par ta jambe la plus faible.|bulgarian split squat fente haltères
=Leg extension|quadriceps|Dos calé, tends les jambes puis redescends lentement.|Lancer la charge.|Aligne l'axe de la machine avec tes genoux.|quadriceps machine
=Leg curl|ischios|Hanches collées à la machine, plie les genoux.|Décoller le bassin.|Contrôle le retour pendant deux à trois secondes.|ischios machine
*Hip thrust|charnière|Haut du dos sur un banc, monte les hanches jusqu'à aligner le buste et les cuisses.|Finir en cambrant.|Utilise une mousse autour de la barre.|fessiers pont barre
=Mollets debout|mollets|Descends les talons sous la marche, puis monte le plus haut possible.|Rebondir en bas.|Marque une pause en haut et en bas.|calf raise extension machine
=Mollets assis|mollets|Genoux pliés, laisse descendre les talons puis monte.|Amplitude trop courte.|Séries de 12 à 20 répétitions.|calf raise extension machine
=Hack squat|squat|Dos contre le dossier, descends sans décoller le bassin, puis pousse.|Talons qui décollent.|Pieds un peu plus hauts si les genoux te gênent.|machine
=Squat Smith|squat|Barre guidée sur le haut du dos, pieds un peu en avant, descends puis pousse.|Pieds trop loin devant.|Règle les butées de sécurité.|smith machine barre guidée cadre guidé
=Pendulum squat|squat|Dos calé, descends profondément sous contrôle, puis pousse.|Décoller le bas du dos.|Commence léger, l'amplitude est grande.|machine pendule
=Belt squat|squat|Ceinture aux hanches, descends buste droit, puis pousse.|Se pencher en avant.|Utile pour soulager le dos.|ceinture machine
+Goblet squat|squat|Haltère contre la poitrine, descends entre tes jambes, talons au sol.|Arrondir le haut du dos.|Très bien pour apprendre le squat.|haltère kettlebell
=Presse à cuisses unilatérale|squat|Une jambe à la fois, descends sans tourner le bassin, puis pousse.|Pousser sur la pointe du pied.|Moins de la moitié de ta charge à deux jambes pour commencer.|single leg press une jambe
*Fentes barre|squat|Barre sur le haut du dos, grand pas, descends le genou arrière.|Buste qui plonge.|Recule la jambe au lieu d'avancer pour plus de stabilité.|lunges
+Fentes marchées|squat|Avance d'un grand pas à chaque répétition, genou arrière près du sol.|Pas trop court.|Compte les pas des deux jambes.|walking lunges haltères
+Fentes arrière|squat|Recule une jambe, descends, puis pousse sur le pied avant.|Pousser avec le pied arrière.|Plus doux pour les genoux que la fente avant.|reverse lunges haltères
=Squat bulgare Smith|squat|Pied arrière sur un banc, barre guidée, descends à la verticale.|Pied avant trop près.|Marque la place de ton pied avant.|smith machine split squat barre guidée
+Montées sur banc|squat|Un pied sur le banc, monte sans t'aider de l'autre jambe.|Prendre de l'élan au sol.|Banc à hauteur du genou maximum.|step up box haltères
=Leg extension unilatérale|quadriceps|Une jambe à la fois, tends puis redescends lentement.|Lancer la charge.|Commence par la jambe la plus faible.|single leg extension une jambe
~Sissy squat|quadriceps|Genoux vers l'avant, corps aligné, descends sous contrôle.|Plier les hanches.|Tiens-toi à un support.|quadriceps
=Leg curl assis|ischios|Cuisses bloquées, plie les genoux vers l'arrière.|Décoller les cuisses.|Penche un peu le buste pour étirer davantage.|seated leg curl machine
=Leg curl allongé|ischios|Hanches contre le banc, amène les talons vers les fesses.|Décoller le bassin.|Contrôle le retour pendant deux à trois secondes.|lying leg curl couché machine
=Leg curl debout unilatéral|ischios|Une jambe à la fois, plie le genou sans bouger la hanche.|Avancer la cuisse.|Tiens une seconde en haut.|standing leg curl une jambe
~Nordic curl|ischios|Chevilles bloquées, descends le buste vers l'avant le plus lentement possible.|Plier les hanches.|Rattrape-toi avec les mains au début.|nordic hamstring
+Soulevé de terre roumain haltères|charnière|Genoux à peine fléchis, recule les hanches, haltères près des jambes.|Arrondir le dos.|Arrête-toi quand l'arrière des cuisses tire bien.|rdl romanian deadlift jambes tendues
+Soulevé de terre roumain unilatéral|charnière|Sur une jambe, penche-toi en reculant l'autre, dos plat.|Ouvrir le bassin.|Tiens-toi à un support pour l'équilibre.|single leg rdl une jambe haltère
=Hip thrust machine|charnière|Dos calé, monte les hanches jusqu'à l'alignement.|Cambrer en haut.|Serre les fessiers une seconde.|fessiers glute drive smith
~Pont fessier|charnière|Allongé, pieds au sol, monte les hanches.|Pousser sur la pointe des pieds.|Une seule jambe pour durcir.|glute bridge fessiers
=Pull through poulie|charnière|Dos à la poulie basse, corde entre les jambes, recule les hanches puis tends.|Tirer avec les bras.|Charge modérée.|cable pull through fessiers
=Kickback fessier poulie|fessiers|Sangle à la cheville, pousse la jambe vers l'arrière.|Cambrer le dos.|Petite amplitude bien contrôlée.|glute kickback unilatéral extension hanche
=Kickback fessier machine|fessiers|Buste appuyé, pousse la plateforme vers l'arrière.|Donner de l'élan.|Pousse avec le talon.|glute machine extension hanche
=Abducteurs machine|fessiers|Assis, écarte les genoux contre les coussins.|Aller trop vite.|Penche un peu le buste pour changer l'angle.|abduction hip abductor fessiers
=Abduction hanche poulie|fessiers|Sangle à la cheville, écarte la jambe sur le côté.|Pencher le buste.|Tiens le montant.|cable hip abduction unilatéral
=Adducteurs machine|adducteurs|Assis, resserre les genoux contre les coussins.|Ouvrir trop large d'un coup.|Augmente l'amplitude petit à petit.|adduction hip adductor intérieur cuisses
=Mollets à la presse|mollets|Avant du pied sur le plateau, pousse avec la cheville.|Plier les genoux.|Garde les sécurités de la presse en place.|calf press
+Mollets unilatéral haltère|mollets|Une jambe sur une marche, monte le plus haut possible.|Rebondir en bas.|Tiens-toi au mur.|single leg calf raise une jambe
+Swing kettlebell|charnière|Recule les hanches, puis tends-les d'un coup pour lancer la kettlebell.|Lever avec les bras.|Dos plat du début à la fin.|russian swing`,
  Abdos: `=Crunch poulie|abdos|À genoux, enroule le buste vers les cuisses.|Tirer avec les bras.|Garde les hanches immobiles.|cable crunch poulie haute
~Relevé de jambes|abdos|Suspendu, monte les jambes en enroulant le bassin.|Se balancer.|Plie les genoux pour faciliter.|leg raise suspendu barre
~Roue abdominale|abdos|Avance en gardant les abdos serrés, reviens sans cambrer.|Aller trop loin et creuser le dos.|Limite la distance au début.|ab wheel
~Crunch|abdos|Allongé, décolle les épaules en enroulant le buste.|Tirer sur la nuque.|Souffle en montant.|sit up
=Crunch machine|abdos|Enroule le buste vers les cuisses contre la résistance.|Tirer avec les bras.|Descends lentement.|ab machine
~Relevé de genoux|abdos|Suspendu ou en appui, monte les genoux en enroulant le bassin.|Se balancer.|Passe aux jambes tendues quand c'est facile.|knee raise chaise romaine
~Crunch inversé|abdos|Allongé, amène les genoux vers la poitrine en décollant le bassin.|Donner de l'élan avec les jambes.|Redescends lentement.|reverse crunch
~Gainage|gainage|Sur les avant-bras, corps aligné, abdos et fessiers serrés.|Laisser tomber le bassin.|Note les secondes à la place des répétitions.|planche plank
~Gainage latéral|gainage|Sur un avant-bras, corps aligné sur le côté.|Laisser descendre la hanche.|Note les secondes à la place des répétitions.|side plank obliques planche
+Russian twist|obliques|Assis, buste incliné, tourne les épaules d'un côté à l'autre.|Bouger seulement les bras.|Pose les pieds pour faciliter.|rotation disque
=Pallof press|obliques|De côté à la poulie, tends les bras devant toi sans tourner.|Laisser le buste pivoter.|Tiens deux secondes bras tendus.|anti rotation poulie
=Rotation du buste poulie|obliques|Bras tendus, tourne le buste d'un côté à l'autre.|Tirer avec les bras.|Charge légère et geste contrôlé.|woodchopper bûcheron
~Mountain climbers|gainage|En position de pompe, ramène un genou puis l'autre.|Monter les fesses.|Compte chaque genou.|grimpeur
~Dead bug|gainage|Sur le dos, tends le bras et la jambe opposés sans creuser le dos.|Décoller le bas du dos.|Va lentement.|abdos`,
  Cardio: `@Tapis|cardio|Commence par quelques minutes faciles, puis tiens ton allure.|Se tenir aux barres.|Une légère pente rend la marche plus intense.|course marche running treadmill
@Vélo|cardio|Règle la selle pour garder le genou à peine fléchi en bas.|Selle trop basse.|Garde une cadence régulière.|bike spinning
@Rameur|cardio|Pousse avec les jambes, bascule le buste, puis tire les bras.|Tirer avec les bras en premier.|Au retour : bras, buste, jambes.|rower
@Elliptique|cardio|Buste droit, pousse et tire avec les bras.|S'appuyer sur les poignées.|Augmente la résistance avant la vitesse.
@Escalier|cardio|Pose le pied entier et monte à un rythme stable.|S'appuyer de tout son poids sur les rampes.|Commence par 5 à 10 minutes.|stairmaster
@Corde à sauter|cardio|Petits sauts, la corde tourne avec les poignets.|Sauter trop haut.|Alterne 30 secondes d'effort et 30 de repos.|jump rope
@Course à pied|cardio|Pars doucement, puis tiens une allure régulière.|Partir trop vite.|Tu dois pouvoir parler pendant les sorties faciles.|running footing extérieur
@Marche inclinée|cardio|Tapis en pente, pas réguliers, buste droit.|S'accrocher aux barres.|Monte la pente avant la vitesse.|tapis 12 3 30 incline walk
@Vélo assis dossier|cardio|Dos calé, genou à peine fléchi jambe tendue.|Siège trop près.|Confortable pour les longues séances.|vélo semi allongé recumbent
@Air bike|cardio|Pousse et tire avec les bras en pédalant.|Partir à fond dès le début.|Idéal en efforts courts.|assault bike vélo
@SkiErg|cardio|Tire les poignées vers le bas en pliant les hanches.|Tirer seulement avec les bras.|Garde un rythme régulier.|ski machine
@Natation|cardio|Nage à un rythme que tu peux tenir.|Bloquer sa respiration.|Alterne les nages.|piscine crawl brasse`,
};
const KIND = { '*': 'barre', '+': 'libre', '=': 'machine', '~': 'corps', '@': 'cardio' };
export const EXERCISES = Object.entries(RAW).map(([group, s]) => ({
  group, list: s.split('\n').map((l) => { const [n, move, how, error, tip, alias = ''] = l.split('|'); return { name: n.slice(1), kind: KIND[n[0]], group, move, how, error, tip, alias }; }),
}));
const byName = new Map(EXERCISES.flatMap((g) => g.list.map((x) => [x.name, x])));
export const exo = (name) => byName.get(name);
export const isBar = (name) => exo(name)?.kind === 'barre';
export const isMachine = (name) => exo(name)?.kind === 'machine';
export const isCardio = (name) => exo(name)?.kind === 'cardio';
export const groupOf = (name) => exo(name)?.group || 'Autres';
// Palier d'augmentation habituel, en kg (par haltère pour les haltères).
export const stepOf = (name) => (/\bEZ\b/.test(name) ? 2.5 : { libre: 2, machine: 5 }[exo(name)?.kind] || 2.5);
// Recherche : chaque mot tapé doit commencer un mot du nom, des autres noms, du muscle ou du matériel, dans n'importe quel ordre.
const TOOLS = { barre: 'barre', libre: 'haltères libre', machine: 'machine poulie', corps: 'poids du corps', cardio: 'cardio' };
const SKIP = new Set(['a', 'au', 'aux', 'de', 'des', 'du', 'd', 'l', 'la', 'le', 'les', 'en', 'et', 'avec', 'sur']);
const wordsOf = (s) => fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/[sx]$/, '').replace(/aux?$/, 'a').replace(/al$/, 'a').replace(/ale$/, 'a') : w));
export const exoKey = (name) => { const x = exo(name); return wordsOf(x ? `${name} ${x.alias} ${x.group} ${x.move} ${TOOLS[x.kind]}` : name); };
export function matches(key, q) {
  const all = wordsOf(q), w = all.filter((x) => !SKIP.has(x));
  return (w.length ? w : all).every((x) => key.some((k) => k.startsWith(x)));
}
// Même mouvement d'abord, puis même groupe ; un autre matériel passe devant.
export function alternatives(name) {
  const x = exo(name); if (!x) return [];
  const all = EXERCISES.flatMap((g) => g.list).filter((y) => y !== x && (y.move === x.move || y.group === x.group));
  const score = (y) => (y.move === x.move ? 4 : 0) + (y.group === x.group ? 2 : 0) + (y.kind !== x.kind ? 1 : 0);
  return all.sort((a, b) => score(b) - score(a)).slice(0, 8);
}
