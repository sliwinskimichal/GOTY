# Wywołanie kadru: poświata, krzywa filmowa, korekta barwy, cztery liczby jakości.
# python3 -I kolor.py we.raw szer wys wy.png [exp=.5] [bloom=.06] [nasyc=1.05] [cien=r,g,b] [swiatlo=r,g,b] [lokalny=.25] [winieta=.18]
import sys, numpy as np
from PIL import Image
a = sys.argv; W, H = int(a[2]), int(a[3]); K = dict(x.split('=') for x in a[5:]); g = lambda k, d: float(K.get(k, d)); t3 = lambda k, d: np.array([float(q) for q in K.get(k, d).split(',')], np.float32)
I = np.fromfile(a[1], np.float32).reshape(H, W, -1)[..., :3].copy(); I = np.nan_to_num(I, posinf=20, neginf=0) * g('exp', .5)
def zmn(x): h, w = x.shape[0] // 2 * 2, x.shape[1] // 2 * 2; x = x[:h, :w]; return (x[::2, ::2] + x[1::2, ::2] + x[::2, 1::2] + x[1::2, 1::2]) / 4
def pow_(x, h, w):
    yy = np.clip((np.arange(h) + .5) * x.shape[0] / h - .5, 0, x.shape[0] - 1); xx = np.clip((np.arange(w) + .5) * x.shape[1] / w - .5, 0, x.shape[1] - 1); y0 = np.floor(yy).astype(int); x0 = np.floor(xx).astype(int); y1 = np.minimum(y0 + 1, x.shape[0] - 1); x1 = np.minimum(x0 + 1, x.shape[1] - 1); fy = (yy - y0)[:, None, None]; fx = (xx - x0)[None, :, None]
    return (x[y0][:, x0] * (1 - fx) + x[y0][:, x1] * fx) * (1 - fy) + (x[y1][:, x0] * (1 - fx) + x[y1][:, x1] * fx) * fy
def roz(x):
    k = np.array([1, 4, 6, 4, 1], np.float32) / 16; p = np.pad(x, ((2, 2), (0, 0), (0, 0)), 'edge'); x = sum(k[i] * p[i:i + x.shape[0]] for i in range(5)); p = np.pad(x, ((0, 0), (2, 2), (0, 0)), 'edge'); return sum(k[i] * p[:, i:i + x.shape[1]] for i in range(5))
P = [np.maximum(I - 1.0, 0)]; L = [I @ np.array([.2126, .7152, .0722], np.float32)[:, None]]
for i in range(7): P.append(roz(zmn(P[-1]))); L.append(roz(zmn(L[-1])))
B = 0
for i, w in ((2, .32), (3, .26), (4, .20), (5, .13), (6, .09)): B = B + w * pow_(P[i], H, W)
lok = g('lokalny', .25)  # lokalna ekspozycja: podnosi ciemne duże plamy, nie rusza szczegółu
if lok > 0:
    s = pow_(np.log2(L[5] + 1e-3), H, W) * .6 + pow_(np.log2(L[6] + 1e-3), H, W) * .4; I = I * np.exp2(-lok * (s - np.log2(.18)))
I = I + B * g('bloom', .5)
lum = I @ np.array([.2126, .7152, .0722], np.float32)[:, None]; I = np.maximum(lum + (I - lum) * g('nasyc', 1.05), 0)
c = t3('cien', '1,1,1'); s = t3('swiatlo', '1,1,1'); w = np.clip(lum / (lum + .25), 0, 1); I = I * (c * (1 - w) + s * w)
yy, xx = np.mgrid[0:H, 0:W]; r = ((xx / W - .5) ** 2 * (W / H) + (yy / H - .5) ** 2) ** .5; I *= (1 - g('winieta', .18) * np.clip((r - .25) / .45, 0, 1) ** 2)[..., None]
X = (I * (2.51 * I + .03)) / (I * (2.43 * I + .59) + .14); X = np.clip(X, 0, 1); S = np.where(X <= .0031308, X * 12.92, 1.055 * X ** (1 / 2.4) - .055)
rng = np.random.default_rng(1); O = np.clip(S * 255 + rng.random(S.shape) - .5, 0, 255).astype(np.uint8); Image.fromarray(O).save(a[4])
Q = O[::3, ::3].astype(np.float32); Y = Q @ np.array([.2126, .7152, .0722], np.float32); mx = Q.max(-1); mn = Q.min(-1); sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0); p5, p95 = np.percentile(Y, (5, 95)); rb = Q[..., 0] - Q[..., 2]
lk = np.mean([np.abs(Y[1:-1, 1:-1] - Y[1 + dy:Y.shape[0] - 1 + dy, 1 + dx:Y.shape[1] - 1 + dx]).mean() for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))])
print(f"{a[4].split('/')[-1]}: rozpiętość {p95 - p5:.0f} (≥130)  jasne {100 * (Y > 180).mean():.1f}% (2-15)  ciemne {100 * (Y < 40).mean():.0f}% (12-55)  barwne {100 * ((sat > .2) & (mx > 40)).mean():.0f}% (≥50)  średnia {Y.mean():.0f}  lokalny {lk:.1f}  ciepłe-zimne {rb.std():.0f}")
