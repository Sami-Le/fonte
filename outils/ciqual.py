"""Convertit la table Ciqual 2025 (Anses) en src/ciqual.js.

python3 -I outils/ciqual.py DOSSIER   (DOSSIER contient alim.xml et compo.xml)
Source : https://zenodo.org/records/17550133, licence CC BY 4.0 / Licence Ouverte 2.0
"""
import collections, html, json, pathlib, re, sys

src = pathlib.Path(sys.argv[1])
read = lambda f: (src / f).read_text(encoding='utf-8-sig')
# Énergie (règlement UE 1169/2011, kcal), protéines N x 6,25, glucides, lipides
KEYS = ['328', '25003', '31000', '40000']

def value(s):
    if s is None: return None
    s = html.unescape(s).strip().replace(',', '.')
    if s in ('', '-'): return None
    if s == 'traces': return 0.0
    if s.startswith('<'): return float(s[1:]) / 2   # sous le seuil de détection : moitié du seuil
    return float(s)

compo = collections.defaultdict(dict)
for a, c, t in re.findall(r'<alim_code>\s*(\d+)\s*</alim_code>\s*<const_code>\s*(\d+)\s*</const_code>\s*<teneur(?:>(.*?)</teneur>|[^>]*/>)', read('compo.xml')):
    if c in KEYS: compo[a][c] = value(t or None)

rows, skipped, seen = [], 0, set()
for block in re.findall(r'<ALIM>(.*?)</ALIM>', read('alim.xml'), re.S):
    code = re.search(r'<alim_code>\s*(\d+)', block)[1]
    name = ' '.join(html.unescape(re.search(r'<alim_nom_fr>(.*?)</alim_nom_fr>', block, re.S)[1]).split()).rstrip(',')
    v = [compo[code].get(k) for k in KEYS]
    if None in v: skipped += 1; continue
    assert '|' not in name and name not in seen, name
    seen.add(name)
    rows.append('|'.join([code, name, f'{v[0]:.0f}'] + [f'{x:.1f}'.rstrip('0').rstrip('.') for x in v[1:]]))
rows.sort(key=lambda r: r.split('|')[1])
out = '// Généré par outils/ciqual.py. Table Ciqual 2025, Anses, CC BY 4.0. Ne pas modifier à la main.\n// code|nom|kcal|protéines|glucides|lipides, pour 100 g\nexport default ' + json.dumps('\n'.join(rows), ensure_ascii=False) + ';\n'
pathlib.Path('src/ciqual.js').write_text(out, encoding='utf-8')
print(len(rows), 'aliments,', skipped, 'écartés car incomplets')
