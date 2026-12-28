# Z trójek kadrów (bez masywu, z czarnym niebem, dzisiejszy) robi tło WebP, miękką maskę nieba i kadr dzisiejszy. python3 -I .claude/warsztat/sceny/niebo.py <katalog z niebo.cjs>
import json, sys, pathlib
import numpy as np
from PIL import Image
kat = pathlib.Path(sys.argv[1]); cel = pathlib.Path(__file__).resolve().parent / 'ekrany'
op = json.loads((cel / 'opis.json').read_text(encoding='utf8'))
for i in range(12):
    a, b, d = (np.asarray(Image.open(kat / f'{n}-{i}.png').convert('RGB').resize((412, 915), Image.LANCZOS), float) for n in ('niebo', 'czarne', 'dzis'))
    Image.fromarray(d.astype('uint8')).save(cel / f'niebo-{i}-dzis.webp', quality=84, method=6)
    la, lb = a.sum(2), b.sum(2); m = np.clip(((la - lb) / np.maximum(la, 30) - .30) / .45, 0, 1)
    Image.fromarray(a.astype('uint8')).save(cel / f'niebo-{i}.webp', quality=88, method=6); Image.fromarray((m * 255).astype('uint8')).save(cel / f'niebo-{i}-m.webp', quality=70, method=6)
    o = json.loads((kat / f'niebo-{i}.json').read_text()); op[f'niebo-{i}'] = {'w': a.shape[1], 'h': a.shape[0], **o}
(cel / 'opis.json').write_text('{\n' + ',\n'.join(f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in op.items()) + '\n}\n', encoding='utf8')
