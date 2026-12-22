import CIQUAL from './ciqual.js';
import { fold } from './core.js';

// Aliments courants : code Ciqual|nom simple|unité|grammes par unité.
// Les valeurs nutritionnelles viennent de Ciqual ; les poids par unité sont des moyennes usuelles.
const COMMONS = `36018|Blanc de poulet cuit|filet|130
36004|Cuisse de poulet cuite
36306|Escalope de dinde cuite|escalope|120
6251|Steak haché 5 % cuit|steak|100
6255|Steak haché 15 % cuit|steak|100
6100|Entrecôte grillée, partie maigre
28203|Filet mignon de porc cuit
28906|Jambon blanc|tranche|40
28800|Jambon cru|tranche|15
28720|Lardons
30155|Merguez cuite|merguez|50
25996|Saumon cuit|pavé|125
26037|Saumon fumé|tranche|35
26039|Thon en boîte au naturel|boîte|100
25997|Cabillaud cuit|filet|130
26034|Sardines à l'huile égouttées|boîte|90
10007|Crevettes cuites
22000|Œuf entier|œuf|55
22010|Œuf dur|œuf|55
22001|Blanc d'œuf|blanc|33
20904|Tofu nature
9104|Riz blanc cuit
9100|Riz blanc cru
9103|Riz complet cuit
9811|Pâtes cuites
9810|Pâtes crues
9871|Pâtes complètes cuites
9683|Semoule de couscous cuite
9341|Quinoa cuit
4003|Pommes de terre à l'eau
4102|Patate douce cuite
4032|Frites
4018|Purée maison
32140|Flocons d'avoine|portion|50
32004|Muesli|portion|50
7001|Pain, baguette|demi-baguette|125
7110|Pain complet|tranche|40
7200|Pain de mie|tranche|28
7603|Croissant|croissant|60
7730|Pain au chocolat|pain au chocolat|70
7815|Tortilla de blé|tortilla|60
20360|Lentilles cuites
20507|Pois chiches cuits
20503|Haricots rouges cuits
20351|Brocoli cuit
20030|Haricots verts cuits
20009|Carotte crue|carotte|80
20385|Tomate|tomate|120
20019|Concombre
25604|Salade verte
20021|Courgette cuite
20027|Épinards cuits
20125|Champignons cuits
20041|Poivron cru|poivron|150
20034|Oignon cru|oignon|100
13004|Avocat|avocat|150
13005|Banane|banane|120
13039|Pomme|pomme|150
13034|Orange|orange|160
13014|Fraises
13028|Myrtilles
13395|Raisin
13021|Kiwi|kiwi|75
13025|Mangue
13011|Dattes sèches|datte|8
19033|Lait demi-écrémé|verre|200
19016|Lait entier|verre|200
18900|Boisson au soja|verre|200
19593|Yaourt nature|pot|125
19860|Yaourt grec nature|pot|125
19644|Fromage blanc 0 %
19646|Fromage blanc 3 %
12115|Emmental|tranche|20
19590|Mozzarella|boule|125
12001|Camembert|part|30
12120|Parmesan
12066|Feta
16400|Beurre|noisette|10
17270|Huile d'olive|cuillère à soupe|10
19410|Crème fraîche 30 %|cuillère à soupe|20
11054|Mayonnaise|cuillère à soupe|15
11008|Ketchup|cuillère à soupe|17
15202|Beurre de cacahuète|cuillère à soupe|16
15000|Amandes|poignée|30
15005|Noix|poignée|30
15054|Noix de cajou|poignée|30
31074|Chocolat noir 70 %|carré|10
31004|Chocolat au lait|carré|10
31008|Miel|cuillère à café|8
31006|Confiture|cuillère à café|10
31016|Sucre|morceau|5
25404|Pizza margherita|pizza|350
25413|Hamburger de fast-food|burger|110
25428|Kebab avec pain|kebab|350
25405|Quiche lorraine|part|150
25081|Lasagnes bolognaise
25621|Houmous
2070|Jus d'orange|verre|200
18018|Soda au cola|canette|330
5001|Bière blonde|demi|250
5214|Vin rouge|verre|120
18004|Café sans sucre|tasse|100`;

const common = new Map(COMMONS.split('\n').map((l) => { const [code, name, u, g] = l.split('|'); return [code, { name, u: u ? [u, +g] : undefined }]; }));

// top : aliment courant, proposé en premier. official : nom exact dans la table.
export const FOODS = CIQUAL.split('\n').map((l) => {
  const [code, official, kcal, p, c, f] = l.split('|');
  const s = common.get(code);
  return { code, official, name: s?.name || official, top: !!s, b: { kcal: +kcal, p: +p, c: +c, f: +f }, ...(s?.u ? { u: s.u } : {}), k: fold(`${s?.name || ''} ${official}`) };
});
const byName = new Map(FOODS.map((f) => [f.name, f]));

// Fiche Ciqual d'un aliment du journal ; src est renseigné pour les autres origines.
export const refOf = (f) => (f.b && !f.src ? byName.get(f.name) : undefined);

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
