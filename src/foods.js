// Valeurs moyennes pour 100 g : nom|kcal|protéines|glucides|lipides|unité|grammes par unité
const RAW = `Blanc de poulet cuit|155|30|0|3.6|filet|130
Cuisse de poulet cuite|210|26|0|11
Escalope de dinde cuite|140|30|0|1.8|escalope|120
Steak haché 5 % cuit|155|26|0|5.5|steak|100
Steak haché 15 % cuit|235|25|0|15|steak|100
Entrecôte grillée|250|26|0|16
Filet mignon de porc cuit|165|28|0|5.5
Jambon blanc|115|20|1|3.3|tranche|40
Jambon cru|230|27|0.5|13|tranche|15
Lardons|280|16|0.8|24
Merguez cuite|300|16|1|26|merguez|50
Saumon cuit|210|23|0|13|pavé|125
Saumon fumé|180|22|0.5|10|tranche|35
Thon en boîte au naturel|112|26|0|0.8|boîte|100
Cabillaud cuit|95|22|0|0.8|filet|130
Sardines à l'huile égouttées|210|24|0|13|boîte|90
Crevettes cuites|95|21|0.5|1
Œuf entier|142|12.5|0.7|10|œuf|55
Blanc d'œuf|48|10.5|0.8|0.2|blanc|33
Tofu nature|130|14|2|8
Whey protéine en poudre|390|78|7|6|dose|30
Riz blanc cuit|135|2.8|29|0.3
Riz blanc cru|350|7|78|0.8
Riz complet cuit|125|2.8|26|1
Pâtes cuites|140|5|28|0.8
Pâtes crues|355|12.5|71|1.6
Pâtes complètes cuites|130|5.5|24|1
Semoule de couscous cuite|135|4.5|27|0.7
Quinoa cuit|120|4.4|20|2
Pommes de terre vapeur|80|1.8|17|0.1
Patate douce cuite|80|1.6|17|0.1
Frites|290|3.8|37|14
Purée maison|100|2|14|4
Flocons d'avoine|370|13|59|7|portion|50
Muesli|375|9.5|64|8|portion|50
Pain, baguette|275|9|56|1.3|demi-baguette|125
Pain complet|245|9.5|44|2.5|tranche|40
Pain de mie|265|8|48|3.8|tranche|28
Croissant|420|8|46|22|croissant|60
Pain au chocolat|420|7.5|46|22|pain au chocolat|70
Tortilla de blé|305|8|50|7.5|tortilla|60
Lentilles cuites|115|9|17|0.5
Pois chiches cuits|140|8|20|2.7
Haricots rouges cuits|115|8.5|15|0.6
Brocoli cuit|30|2.8|3|0.4
Haricots verts cuits|30|2|4.5|0.2
Carotte crue|38|0.8|7.5|0.2|carotte|80
Tomate|19|0.9|3|0.3|tomate|120
Concombre|14|0.7|2|0.1
Salade verte|15|1.3|1.5|0.2
Courgette cuite|18|1.2|2|0.3
Épinards cuits|27|3|1.5|0.4
Champignons cuits|28|3|2|0.5
Poivron cru|28|1|5|0.3|poivron|150
Oignon cru|38|1.2|7|0.2|oignon|100
Avocat|190|1.8|2|19|avocat|150
Banane|90|1.1|20|0.3|banane|120
Pomme|54|0.3|12|0.2|pomme|150
Orange|47|0.9|9|0.2|orange|160
Fraises|34|0.7|6|0.3
Myrtilles|57|0.7|11|0.4
Raisin|72|0.7|16|0.3
Kiwi|60|1|11|0.6|kiwi|75
Mangue|64|0.7|14|0.3
Dattes sèches|285|2|65|0.3|datte|8
Lait demi-écrémé|47|3.3|4.8|1.6|verre|200
Lait entier|65|3.2|4.8|3.6|verre|200
Boisson au soja|40|3.4|2|2|verre|200
Yaourt nature|58|4|5|2|pot|125
Yaourt grec nature|115|4.5|4.5|9|pot|125
Skyr nature|60|10.5|4|0.2|pot|140
Fromage blanc 0 %|48|7.5|4|0.1
Fromage blanc 3 %|75|7|4|3.2
Emmental|375|28|0.5|29|tranche|20
Mozzarella|255|18|1.5|20|boule|125
Camembert|280|20|0.5|22|part|30
Parmesan|420|36|0|30
Feta|270|15|1.5|23
Beurre|745|0.7|0.7|82|noisette|10
Huile d'olive|900|0|0|100|cuillère à soupe|10
Crème fraîche 30 %|290|2.4|2.8|30|cuillère à soupe|20
Mayonnaise|690|1.2|2.5|75|cuillère à soupe|15
Ketchup|105|1.3|23|0.2|cuillère à soupe|17
Beurre de cacahuète|620|26|14|50|cuillère à soupe|16
Amandes|620|22|8|53|poignée|30
Noix|690|15|7|66|poignée|30
Noix de cajou|600|18|27|47|poignée|30
Chocolat noir 70 %|575|8.5|34|43|carré|10
Chocolat au lait|545|7.5|57|31|carré|10
Miel|320|0.4|80|0|cuillère à café|8
Confiture|245|0.4|60|0.2|cuillère à café|10
Sucre|400|0|100|0|morceau|5
Pizza margherita|235|10|30|8|pizza|350
Hamburger de fast-food|255|13|30|9|burger|110
Kebab avec pain|215|11|20|10|kebab|350
Quiche lorraine|280|10|18|18|part|150
Lasagnes bolognaise|140|8|12|6.5
Houmous|300|7.5|12|24
Jus d'orange|43|0.7|9.5|0.1|verre|200
Soda au cola|42|0|10.6|0|canette|330
Bière blonde|42|0.4|3|0|demi|250
Vin rouge|83|0.1|0.5|0|verre|120
Café sans sucre|2|0.1|0.3|0|tasse|100`;

export const FOODS = RAW.split('\n').map((l) => {
  const [name, kcal, p, c, f, u, ug] = l.split('|');
  return { name, b: { kcal: +kcal, p: +p, c: +c, f: +f }, u: u ? [u, +ug] : undefined };
});

// bar : exercice à la barre, pour afficher les disques à charger
export const EXERCISES = [
  ['Pectoraux', '*Développé couché|*Développé incliné barre|Développé couché haltères|Développé incliné haltères|Écarté poulie|Pec deck|Dips|Pompes'],
  ['Dos', 'Tractions|*Rowing barre|Rowing haltère|Tirage vertical|Tirage horizontal|*Soulevé de terre|Pull-over poulie|Extension lombaire'],
  ['Épaules', '*Développé militaire|Développé haltères assis|Élévations latérales|Oiseau|Face pull|*Shrugs barre'],
  ['Bras', '*Curl barre|Curl haltères|Curl marteau|Curl pupitre|Extension triceps poulie|*Barre au front|Extension nuque haltère'],
  ['Jambes', '*Squat|*Front squat|*Soulevé de terre roumain|Presse à cuisses|Fentes haltères|Squat bulgare|Leg extension|Leg curl|*Hip thrust|Mollets debout|Mollets assis'],
  ['Abdos', 'Crunch poulie|Relevé de jambes|Roue abdominale'],
].map(([group, s]) => ({ group, list: s.split('|').map((n) => ({ name: n.replace('*', ''), bar: n[0] === '*' })) }));

const BAR = new Set(EXERCISES.flatMap((g) => g.list.filter((x) => x.bar).map((x) => x.name)));
export const isBar = (name) => BAR.has(name);
