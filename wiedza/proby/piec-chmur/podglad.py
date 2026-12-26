# Składanie wyniku pieca w obraz: światło słońca, światło nieba, tło. python3 -I podglad.py we.raw szer wys wy.png [slonce=r,g,b] [niebo=r,g,b] [exp=1] [tlo=dzien|zachod]
import sys, numpy as np
from PIL import Image
f, W, H, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
kw = dict(a.split('=', 1) for a in sys.argv[5:])
C = lambda k, d: np.array([float(x) for x in kw.get(k, d).split(',')], np.float32)
a = np.fromfile(f, np.float32).reshape(H, W, 9)
sun, sky = C('slonce', '3.6,2.3,1.25'), C('niebo', '.34,.40,.56')
A = a[..., 6:7]
rgb = a[..., :3] * sun + a[..., 3:6] * sky
v = np.linspace(0, 1, H)[:, None, None]
z, h = C('zenit', '.10,.17,.38'), C('horyzont', '.98,.62,.36')
bg = z * (1 - v) ** 1.3 + h * (1 - (1 - v) ** 1.3)
img = rgb + bg * (1 - A)
img *= float(kw.get('exp', 1))
def aces(x): return np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)
img = aces(img * .8) ** (1 / 2.2)
im = Image.fromarray((img * 255 + .5).astype(np.uint8))
s = float(kw.get('skala', 1))
if s != 1: im = im.resize((int(W * s), int(H * s)), Image.LANCZOS)
im.save(out)
print(out, 'S', a[..., :3].max(axis=(0, 1)), 'śr', a[..., :3][a[..., 6] > .9].mean(axis=0), 'A', a[..., 3:6][a[..., 6] > .9].mean(axis=0), 'rozproszeń', a[..., 8].mean())
