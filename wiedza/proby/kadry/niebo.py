# Panorama nieba: chmury z wokseli i księżyc liczone raz, potem tylko odczyt.
# python3 -I niebo.py plan  katalog wokseli_katalog modele el az r,g,b nazwa  -> pisze scenę chmur i księżyca
# python3 -I niebo.py zloz  katalog nazwa W H [moc_ksiezyca] [cirrus]          -> składa panoramę RGBA (f32) dla kadr.c
import sys, numpy as np, math
from PIL import Image
t = sys.argv
if t[1] == 'plan':
    kat, wok, mod, el, az, slo, n = t[2:9]; c = [('k2', -9, 9500, 2.3, 520, 0), ('k1', 21, 12500, 2.3, 700, 40), ('k3', -36, 7600, 1.9, 480, 160), ('k2', 47, 8600, 1.9, 520, 90), ('k3', 5, 21000, 2.2, 700, 60), ('k1', -21, 23000, 2.6, 700, 200)]
    l = [f'kamera 0 20 0 0 0 60 0', f'slonce {el} {az} {slo.replace(",", " ")} .010', 'niebo .85 .78 .68 .30 .50 .82 .05 .15 .48 10', 'luna .5 .4 .28', 'mgla 0 90 .6 .98 .94 .87', 'panoram -60 60 -2 38']
    for g, a, r, s, y, yw in c:
        q = math.radians(yw); W, D = 2400 * s, 1600 * s; cx, cz = r * math.sin(math.radians(a)), -r * math.cos(math.radians(a)); ox = cx - (W / 2 * math.cos(q) + D / 2 * math.sin(q)); oz = cz - (-W / 2 * math.sin(q) + D / 2 * math.cos(q)); l.append(f'chmura {wok}/{g}.bin 300 195 200 {8 * s:.3f} {ox:.1f} {y - 200 * s:.1f} {oz:.1f} {.11 / s:.5f} .9999 .9999 .9998 .82 {yw}')
    open(f'{kat}/{n}.txt', 'w').write('\n'.join(l) + '\n'); el_m, az_m = 26, -10.5; R = 40000; e, a = math.radians(el_m), math.radians(az_m)
    l = l[:1] + [f'slonce {float(el) + 4} {float(az) + 26} 3.4 3.2 2.9 .008', 'niebo 0 0 0 0 0 0 0 0 0 9', 'luna 0 0 0', 'mgla 0 90 .6 .98 .94 .87', 'panoram -60 60 -2 38', f'model {mod}/ksiezyc.bin 0 {R * math.sin(a) * math.cos(e):.0f} {R * math.sin(e):.0f} {-R * math.cos(a) * math.cos(e):.0f} {R * math.tan(math.radians(6.4)):.0f} 10 10 12']; open(f'{kat}/{n}_k.txt', 'w').write('\n'.join(l) + '\n')
elif t[1] == 'na9': # 11 kanałów -> 9 dla odszum.c
    a = np.fromfile(t[2], np.float32).reshape(-1, 11); o = np.zeros((a.shape[0], 9), np.float32); o[:, :3] = a[:, :3]; o[:, 3:6] = a[:, :3]; o[:, 6] = a[:, 10]; o.tofile(t[3])
else:
    kat, n, W, H = t[2], t[3], int(t[4]), int(t[5]); mk = float(t[6]) if len(t) > 6 else .55; ci = float(t[7]) if len(t) > 7 else 0
    c = np.fromfile(f'{kat}/{n}.d', np.float32).reshape(H, W, 9); k = np.fromfile(f'{kat}/{n}_k.raw', np.float32).reshape(H, W, 11)[..., :3]; al = np.clip(c[..., 6:7], 0, 1); rgb = c[..., :3].copy()
    if ci > 0:
        rng = np.random.default_rng(5); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); el = 38 - (yy + .5) / H * 40; h = 1 / np.tan(np.radians(np.maximum(el, 1.2))); X = h * np.sin(np.radians(-60 + (xx + .5) / W * 120)); Y = h * np.cos(np.radians(-60 + (xx + .5) / W * 120))
        def sz(x, y, s):
            g = np.random.default_rng(s).random((256, 256)).astype(np.float32); i = np.floor(x).astype(int); j = np.floor(y).astype(int); u = x - i; v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (g[j & 255, i & 255] * (1 - u) + g[j & 255, (i + 1) & 255] * u) * (1 - v) + (g[(j + 1) & 255, i & 255] * (1 - u) + g[(j + 1) & 255, (i + 1) & 255] * u) * v
        a, b = X * .92 + Y * .38, -X * .38 + Y * .92; wx = sum(sz(a * 1.1 * 2 ** o, b * 1.1 * 2 ** o, 60 + o) * .5 ** o for o in range(4)); f = sum(sz(a * 2.2 * 2 ** o + wx * 1.6, b * .62 * 2 ** o + wx * .9, 80 + o) * .55 ** o for o in range(6)) / 2.1; m = sum(sz(a * .55 * 2 ** o + 7, b * .55 * 2 ** o, 40 + o) * .5 ** o for o in range(4)) / 1.9
        q = np.clip((f - .44) * 2.6, 0, 1) * np.clip((m - .42) * 3.2, 0, 1) * np.clip((el - 5) / 12, 0, 1) * ci; q = q[..., None]; kol = np.array([1.75, 1.62, 1.45], np.float32); rgb = rgb + (1 - al) * q * kol; a2 = al + (1 - al) * q * .85
    else: a2 = al
    rgb = rgb + k * mk * (1 - a2); np.concatenate([rgb, a2], -1).astype(np.float32).tofile(f'{kat}/{n}.pan'); s = np.array([.35, .5, .8]) * (1 - a2) + rgb; Image.fromarray((np.clip(1 - np.exp(-s * .9), 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)).resize((W // 2, H // 2)).save(f'{kat}/{n}.png')
