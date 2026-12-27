# Arkusz porównawczy: obrazy obok siebie z podpisami, zapis do webp mieszczącego się w limicie.
import sys, json
from PIL import Image, ImageDraw, ImageFont
j = json.load(sys.stdin); S, K = j['szer'], j['kol']; im = []
try: cz = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15)
except OSError: cz = ImageFont.load_default()
for o in j['obrazy']:
    a = Image.open(o['plik']).convert('RGB')
    if o.get('wytnij'): x, y, w, h = o['wytnij']; a = a.crop((x, y, x + w, y + h))
    a = a.resize((S, max(1, round(a.height * S / a.width))), Image.LANCZOS); im.append((a, o.get('podpis', '')))
W = (len(im) + K - 1) // K; wys = [max(im[i][0].height for i in range(r * K, min(len(im), r * K + K))) + 24 for r in range(W)]
out = Image.new('RGB', (S * K + 6 * (K - 1), sum(wys)), (18, 18, 20)); d = ImageDraw.Draw(out)
for i, (a, p) in enumerate(im): x = (i % K) * (S + 6); y = sum(wys[:i // K]); out.paste(a, (x, y + 24)); d.text((x + 6, y + 3), p, font=cz, fill=(235, 235, 235))
for q in (86, 78, 70, 60, 50, 40, 30):
    out.save(j['plik'], quality=q, method=6)
    import os
    if os.path.getsize(j['plik']) <= j['limit']: break
print(out.size, os.path.getsize(j['plik']))
