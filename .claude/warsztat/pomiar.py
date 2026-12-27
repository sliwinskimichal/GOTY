# Uszy zastępcze: co z nagrania dociera przez słuchawki, a co przez głośnik telefonu.
# python3 -I pomiar.py [spektro=plik.png] a.wav b.wav ...
# python3 -I pomiar.py --serwer   (ścieżki na wejściu, po jednej w linii; na wyjściu JSON; używa tego lab.mjs)
import sys, json, wave, numpy as np
def wczytaj(p):
    w = wave.open(p); n = w.getnframes(); c = w.getnchannels(); a = np.frombuffer(w.readframes(n), np.int16).reshape(-1, c).astype(np.float64) / 32768; return (a if c == 2 else np.repeat(a, 2, 1)), w.getframerate()
def H(f, k): # odpowiedzi filtrów jako moduły
    if k == 'K': # ważenie K z ITU-R BS.1770: półka +4 dB od ok. 1,5 kHz i górnoprzepustowy ok. 38 Hz
        s = 1 + (10 ** (4 / 20) - 1) * (f / 1650) ** 2.6 / (1 + (f / 1650) ** 2.6); return s * (f / 38) ** 2 / np.sqrt((1 - (f / 38) ** 2) ** 2 + (f / 38 * 2) ** 2 + 1e-9)
    # głośnik telefonu (założenie): −12 dB/okt. poniżej 420 Hz, dodatkowe −12 dB/okt. poniżej 180 Hz, wzgórek przy 1,2–3 kHz, spadek od 9 kHz
    h = lambda q: (f / q) ** 2 / np.sqrt((1 - (f / q) ** 2) ** 2 + (1.3 * f / q) ** 2 + 1e-9); return h(420) * h(180) * (1 + .35 * np.exp(-(np.log2((f + 1) / 1900) / .8) ** 2)) / np.sqrt(1 + (f / 10500) ** 6)
def filtr(a, sr, *ks):
    F = np.fft.rfft(a, axis=0); f = np.fft.rfftfreq(len(a), 1 / sr); m = np.ones_like(f)
    for k in ks: m = m * H(f, k)
    return np.fft.irfft(F * m[:, None], len(a), axis=0)
def bloki(a, sr, s=.4, k=.1):
    n = int(s * sr); h = int(k * sr); c = np.vstack([np.zeros((1, 2)), np.cumsum(a * a, 0)]); i = np.arange(0, max(1, len(a) - n), h); return ((c[np.minimum(i + n, len(a))] - c[i]) / n).sum(1)
def lufs(a, sr):
    z = bloki(filtr(a, sr, 'K'), sr); L = -.691 + 10 * np.log10(z + 1e-12); g = z[L > -70]
    if not len(g): return -99., 0.
    r = -.691 + 10 * np.log10(g.mean()) - 10; g2 = z[(L > -70) & (L > r)]; s = np.sort(-.691 + 10 * np.log10(bloki(filtr(a, sr, 'K'), sr, 3, .5) + 1e-12)); s = s[s > s.max() - 25]; return -.691 + 10 * np.log10(g2.mean()), float(np.percentile(s, 95) - np.percentile(s, 10))
PAS = [0, 80, 250, 500, 2000, 6000, 22050]
def wszystko(p):
    a, sr = wczytaj(p); L, R = lufs(a, sr); T, _ = lufs(filtr(a, sr, 'T'), sr); F = (np.abs(np.fft.rfft(a, axis=0)) ** 2).sum(1); f = np.fft.rfftfreq(len(a), 1 / sr); s = F.sum() + 1e-20
    u = [100 * F[(f >= x) & (f < y)].sum() / s for x, y in zip(PAS, PAS[1:])]; b = np.sqrt(bloki(a, sr, .05, .025) + 1e-14); d = 20 * np.log10(b)
    return dict(lufs=L, tel=T, spadek=L - T, zakres=R, szczyt=20 * np.log10(np.abs(a).max() + 1e-9), p80=u[0], p250=u[1], p500=u[2], p2k=u[3], p6k=u[4], pwys=u[5], srodek=float((f * F).sum() / s), sek=len(a) / sr, dyn=float(np.percentile(d, 95) - np.percentile(d, 10)), korelacja=float(np.corrcoef(a[:, 0], a[:, 1])[0, 1]) if a.std() > 0 else 0.)
if __name__ == '__main__':
    if '--serwer' in sys.argv:
        for l in sys.stdin: print(json.dumps({k: round(float(v), 3) for k, v in wszystko(l.strip()).items()}), flush=True)
        sys.exit()
    sp = [x[8:] for x in sys.argv[1:] if x.startswith('spektro=')]; pl = [x for x in sys.argv[1:] if '=' not in x]
    print(f"{'nagranie':<18}{'LUFS':>7}{'telefon':>9}{'spadek':>8}{'zakres':>8}{'szczyt':>8}  udział pasm % (<80 | 80–250 | 250–500 | 0,5–2k | 2–6k | >6k)")
    ob = []
    for p in pl:
        a, sr = wczytaj(p); L, R = lufs(a, sr); t = filtr(a, sr, 'T'); T, _ = lufs(t, sr); F = (np.abs(np.fft.rfft(a, axis=0)) ** 2).sum(1); f = np.fft.rfftfreq(len(a), 1 / sr); u = [100 * F[(f >= x) & (f < y)].sum() / F.sum() for x, y in zip(PAS, PAS[1:])]
        print(f"{p.split('/')[-1][:-4]:<18}{L:7.1f}{T:9.1f}{L - T:8.1f}{R:8.1f}{20 * np.log10(np.abs(a).max() + 1e-9):8.1f}  " + ' '.join(f'{x:5.1f}' for x in u))
        if sp:
            n = 4096; h = max(256, len(a) // 900); m = a.mean(1); W = np.hanning(n); S = np.array([np.abs(np.fft.rfft(m[i:i + n] * W)) for i in range(0, len(m) - n, h)]).T; ff = np.fft.rfftfreq(n, 1 / sr); y = np.geomspace(30, 16000, 200)[::-1]; I = np.array([S[np.searchsorted(ff, q)] for q in y]); D = 20 * np.log10(I + 1e-6); D = np.clip((D - D.max() + 75) / 75, 0, 1); ob.append(D)
    if sp:
        from PIL import Image
        o = []
        for D in ob:
            r = np.clip(D * 2.2 - .5, 0, 1); g = np.clip(D * 2.2 - 1.05, 0, 1); b = np.clip(np.where(D < .45, D * 1.8, 1.6 - D * 1.8), 0, 1); im = (np.stack([r, g, b], -1) * 255).astype(np.uint8); im[[int(199 * np.log(16000 / q) / np.log(16000 / 30)) for q in (100, 420, 1000, 5000)], ::8] = 120; o.append(np.array(Image.fromarray(im).resize((900, 200)))); o.append(np.full((6, 900, 3), 255, np.uint8))
        Image.fromarray(np.vstack(o)).save(sp[0])
