# Pakuje wyniki pieca w jeden szary atlas WebP: [S1|S2] na górze, na dole [krycie | A, odległość, L1, L2 w połowie rozdzielczości].
# python3 -I pakuj.py S1.raw S2.raw L.raw szer wys glebokosc_sceny wyjscie.webp [jakość]
import sys, json, numpy as np
from PIL import Image
s1, s2, l, W, H, D, out = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), float(sys.argv[6]), sys.argv[7]
q = int(sys.argv[8]) if len(sys.argv) > 8 else 72
R = lambda f: np.fromfile(f, np.float32).reshape(H, W, 9)
a, b, c = R(s1), R(s2), R(l)
kr = a[..., 6]
def pol(x): return np.asarray(Image.fromarray(x.astype(np.float32)).resize((W // 2, H // 2), Image.BOX))
def wyp(x, k, n=80):  # wypełnia puste miejsca (poza chmurą) średnią z okolicy, żeby kompresja i mipmapy nie wciągały czerni
    x = np.where(k > .5, x, 0).astype(np.float64); w = (k > .5).astype(np.float64); X, Wg = x.copy(), w.copy()
    for r in (1, 2, 4, 8, 16, 32, 64):
        for ax in (0, 1):
            X = (X + np.roll(X, r, ax) + np.roll(X, -r, ax)); Wg = (Wg + np.roll(Wg, r, ax) + np.roll(Wg, -r, ax))
        m = (w < .5) & (Wg > 1e-6); 
    y = np.where(w > .5, x, X / np.maximum(Wg, 1e-6)); return y.astype(np.float32)
S1 = a[..., 0] / np.maximum(kr, .02); S2 = b[..., 0] / np.maximum(kr, .02); A = .5 * (a[..., 3] + b[..., 3]) / np.maximum(kr, .02)
z = a[..., 7]
mS1, mS2, mA = [float(np.percentile(x[kr > .9], 99.8)) for x in (S1, S2, A)]
Ls = [c[..., i] for i in range(3)]; mL = [float(np.percentile(x, 99.6)) for x in Ls]
enc = lambda x, m: np.sqrt(np.clip(x / m, 0, 1))
dol = np.zeros((H, W), np.float32)
h2, w2 = H // 2, W // 2
dol[:h2, :w2] = enc(pol(wyp(A, kr)), mA); dol[:h2, w2:] = np.clip(pol(wyp(z, kr)) / D, 0, 1)
dol[h2:, :w2] = enc(pol(Ls[0]), mL[0]); dol[h2:, w2:] = enc(pol(Ls[1] + .7 * Ls[2] * mL[1] / mL[2]), mL[1] * 1.0)
at = np.vstack([np.hstack([enc(wyp(S1, kr), mS1), enc(wyp(S2, kr), mS2)]), np.hstack([kr, dol])])
Image.fromarray((at * 255 + .5).astype(np.uint8)).save(out, quality=q, method=6)
# Barwa pyłu: ile zostaje zieleni i błękitu przy danej jasności czerwieni (światło po wielu odbiciach robi się czerwone).
t = a[kr > .95]; r, g, bl = t[:, 0], t[:, 1], t[:, 2]; ok = r > .02; fg = np.polyfit(np.log(r[ok]), np.log(g[ok]), 1); fb = np.polyfit(np.log(r[ok]), np.log(bl[ok]), 1)
t = a[kr > .95]; r, g, bl = t[:, 3], t[:, 4], t[:, 5]; ok = r > .02; ag = np.polyfit(np.log(r[ok]), np.log(g[ok]), 1); ab = np.polyfit(np.log(r[ok]), np.log(bl[ok]), 1)
info = dict(S1=mS1, S2=mS2, A=mA, sg=[float(np.exp(fg[1])), float(fg[0])], sb=[float(np.exp(fb[1])), float(fb[0])], ag=[float(np.exp(ag[1])), float(ag[0])], ab=[float(np.exp(ab[1])), float(ab[0])], W=W, H=H, D=D)
import os
info['bajty'] = os.path.getsize(out); print(json.dumps(info)); json.dump(info, open(out + '.json', 'w'))
