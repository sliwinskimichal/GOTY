// Miary obrazu i wzorów na płaszczyźnie. Obraz to Float32Array RGBA z polami w, h.
const L = (d, i) => .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2];
export const O = {
  kanal(d, c = 0) { const n = d.w * d.h, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = c === 'L' ? L(d, i * 4) : d[i * 4 + c]; o.w = d.w; o.h = d.h; return o; },
  percentyl(a, p) { const s = Float32Array.from(a).sort(); return s[Math.max(0, Math.min(s.length - 1, Math.floor(p * s.length)))]; },
  // barwa liniowa → OKLab [jasność, zieleń–czerwień, błękit–żółć]
  oklab(r, g, b) { const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; },
  srBarwa(d, maska) { const s = [0, 0, 0]; let n = 0; for (let i = 0; i < d.w * d.h; i++) if (maska(i, d)) { s[0] += d[i * 4]; s[1] += d[i * 4 + 1]; s[2] += d[i * 4 + 2]; n++; } return s.map((v) => v / Math.max(1, n)); },
  // błąd względem wzorca: pierwiastek ze średniego kwadratu, w procentach średniej wzorca
  blad(a, b, maska = () => true) { let s = 0, m = 0, n = 0; for (let i = 0; i < a.length; i++) if (maska(i)) { s += (a[i] - b[i]) ** 2; m += b[i]; n++; } return 100 * Math.sqrt(s / n) / Math.abs(m / n); },
  odch(a) { let m = 0; for (const v of a) m += v; m /= a.length; let s = 0; for (const v of a) s += (v - m) ** 2; return Math.sqrt(s / a.length); },
  // podobieństwo wzoru do samego siebie po przesunięciu o (dx, dy) punktów; 1 = powtarza się
  autokor(a, dx, dy) { const { w, h } = a; let x = 0, y = 0, xx = 0, yy = 0, xy = 0, n = 0; for (let j = Math.max(0, -dy); j < Math.min(h, h - dy); j++) for (let i = Math.max(0, -dx); i < Math.min(w, w - dx); i++) { const p = a[j * w + i], q = a[(j + dy) * w + i + dx]; x += p; y += q; xx += p * p; yy += q * q; xy += p * q; n++; } const c = xy / n - x * y / n / n, s = Math.sqrt((xx / n - (x / n) ** 2) * (yy / n - (y / n) ** 2)); return s > 1e-12 ? c / s : 1; },
  // kierunkowość: 0 bez kierunku, 1 równe linie; kat – kierunek linii w stopniach
  kierunek(a) { const { w, h } = a; let xx = 0, yy = 0, xy = 0; for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const gx = a[j * w + i + 1] - a[j * w + i - 1], gy = a[(j + 1) * w + i] - a[(j - 1) * w + i]; xx += gx * gx; yy += gy * gy; xy += gx * gy; } const t = xx + yy || 1, d = Math.hypot(xx - yy, 2 * xy); return { sila: d / t, kat: (Math.atan2(2 * xy, xx - yy) / 2 * 180 / Math.PI + 90 + 360) % 180 }; },
  // długość podobieństwa wzdłuż osi: przesunięcie, przy którym podobieństwo spada do 0,5
  dlugosc(a, kx, ky, max = 80) { for (let k = 1; k < max; k++) if (O.autokor(a, Math.round(kx * k), Math.round(ky * k)) < .5) return k; return max; },
  // energia w skali s punktów: różnica dwóch rozmyć (przybliżenie pudełkiem)
  rozmyj(a, r) { const { w, h } = a, t = new Float32Array(a.length), o = new Float32Array(a.length), n = 2 * r + 1; for (let j = 0; j < h; j++) { let s = 0; for (let i = -r; i <= r; i++) s += a[j * w + Math.max(0, Math.min(w - 1, i))]; for (let i = 0; i < w; i++) { t[j * w + i] = s / n; s += a[j * w + Math.min(w - 1, i + r + 1)] - a[j * w + Math.max(0, i - r)]; } } for (let i = 0; i < w; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[Math.max(0, Math.min(h - 1, j)) * w + i]; for (let j = 0; j < h; j++) { o[j * w + i] = s / n; s += t[Math.min(h - 1, j + r + 1) * w + i] - t[Math.max(0, j - r) * w + i]; } } o.w = w; o.h = h; return o; },
  pasmo(a, s) { const p = O.rozmyj(a, s), q = O.rozmyj(a, s * 2); let e = 0; for (let i = 0; i < p.length; i++) e += (p[i] - q[i]) ** 2; return Math.sqrt(e / p.length); },
  // o ile punktów w poziomie przesunął się wzór między a i b (najlepsza zgodność w zakresie −max…max)
  przesuniecie(a, b, max) { const { w, h } = a; let naj = -2, o = 0; for (let k = -max; k <= max; k++) { let sa = 0, sb = 0, n = 0; for (let y = 0; y < h; y += 2) for (let x = Math.max(0, -k); x < Math.min(w, w - k); x++) { sa += a[y * w + x]; sb += b[y * w + x + k]; n++; } sa /= n; sb /= n; let c = 0, va = 0, vb = 0; for (let y = 0; y < h; y += 2) for (let x = Math.max(0, -k); x < Math.min(w, w - k); x++) { const p = a[y * w + x] - sa, q = b[y * w + x + k] - sb; c += p * q; va += p * p; vb += q * q; } const r = c / Math.sqrt(va * vb || 1); if (r > naj) { naj = r; o = k; } } return o; },
  // sam drobny wzór: obraz bez rozmytego tła
  szczegol(a, r) { const b = O.rozmyj(a, r), c = a.map((v, i) => v - b[i]); c.w = a.w; c.h = a.h; return c; },
  // spójne plamy powyżej progu: [liczba punktów w każdej]
  plamy(a, prog) { const { w, h } = a, Z = new Uint8Array(a.length), W = []; for (let s = 0; s < a.length; s++) { if (Z[s] || a[s] < prog) continue; let n = 0; const st = [s]; Z[s] = 1; while (st.length) { const k = st.pop(), x = k % w, y = k / w | 0; n++; for (const [i, j] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (i >= 0 && j >= 0 && i < w && j < h && !Z[j * w + i] && a[j * w + i] >= prog) { Z[j * w + i] = 1; st.push(j * w + i); } } W.push(n); } return W; },
};
