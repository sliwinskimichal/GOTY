// Miary sygnału używane w próbach dźwięku. Każda odpowiada na jedno pytanie i zwraca jedną liczbę.
const SR = 44100;
export const db = (v) => 20 * Math.log10(Math.max(1e-9, v));
export const rms = (x, a = 0, b = x.length) => { a = Math.max(0, a | 0); b = Math.min(x.length, b | 0); let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)); };
export const wytnij = (x, t0, t1) => x.slice(Math.round(t0 * SR), Math.round(t1 * SR));
// średnie widmo mocy (Welch)
export function moc(x, widmo, n = 4096) { const P = new Float64Array(n / 2); let k = 0; for (let o = 0; o + n <= Math.max(n, x.length); o += n / 2) { const w = widmo(x, o, n); for (let i = 0; i < P.length; i++) P[i] += w[i] * w[i]; k++; } for (let i = 0; i < P.length; i++) P[i] /= k || 1; return P; }
export const M = (widmo) => {
  const pw = (x, n) => moc(x, widmo, n), hz = (n) => SR / n;
  return {
    db, rms, wytnij, moc: pw,
    // środek ciężkości widma: ciemne czy jasne
    srodek(x, n = 4096) { const P = pw(x, n); let a = 0, b = 0; for (let i = 1; i < P.length; i++) { a += P[i] * i; b += P[i]; } return a / b * hz(n); },
    // udział energii w paśmie, w procentach
    udzial(x, lo, hi, n = 4096) { const P = pw(x, n); let a = 0, b = 0; for (let i = 1; i < P.length; i++) { const f = i * hz(n); b += P[i]; if (f >= lo && f < hi) a += P[i]; } return 100 * a / b; },
    // spiczastość: 3 dla szumu, dużo więcej dla pojedynczych ziaren i stuknięć
    kurtoza(x) { let m = 0, a = 0, b = 0; for (const v of x) m += v; m /= x.length; for (const v of x) { const d = (v - m) ** 2; a += d; b += d * d; } return b * x.length / (a * a); },
    obwiednia(x, ms = 10) { const k = Math.round(SR * ms / 1000), o = []; for (let i = 0; i + k <= x.length; i += k) o.push(rms(x, i, i + k)); return o; },
    // najwyższa powtarzalność ciągu przy przesunięciu od–do (1 = pętla)
    powtarza(e, od, dok) { const m = e.reduce((a, b) => a + b, 0) / e.length, d = e.map((v) => v - m), z = d.reduce((a, b) => a + b * b, 0); let w = -1; for (let l = od; l <= dok; l++) { let s = 0; for (let i = 0; i + l < d.length; i++) s += d[i] * d[i + l]; w = Math.max(w, s / z * d.length / (d.length - l)); } return w; },
    // wysokość tonu z autokorelacji
    ton(x, fmin = 40, fmax = 1200) { const n = Math.min(x.length, 16384), a = Math.floor(SR / fmax), b = Math.ceil(SR / fmin), r = []; for (let l = a - 1; l <= b + 1; l++) { let s = 0, p = 0, q = 0; for (let i = 0; i + l < n; i++) { s += x[i] * x[i + l]; p += x[i] * x[i]; q += x[i + l] * x[i + l]; } r.push(s / Math.sqrt(p * q + 1e-20)); } let m = Math.max(...r.slice(1, -1)), k = 1; while (k < r.length - 1 && !(r[k] > .92 * m && r[k] >= r[k - 1] && r[k] >= r[k + 1])) k++; const u = (r[k - 1] - r[k + 1]) / (2 * (r[k - 1] - 2 * r[k] + r[k + 1]) || 1); return SR / (a - 1 + k + u); },
    centy: (a, b) => 1200 * Math.log2(a / b),
    // podobieństwo dwóch dźwięków przy najlepszym przesunięciu do ±ms
    podobne(a, b, ms = 3) { const L = Math.round(SR * ms / 1000), n = Math.min(a.length, b.length); let w = 0; for (let l = -L; l <= L; l += 2) { let s = 0, p = 0, q = 0; for (let i = Math.max(0, l); i < Math.min(n, n + l); i += 1) { const u = a[i], v = b[i - l]; s += u * v; p += u * u; q += v * v; } w = Math.max(w, Math.abs(s) / Math.sqrt(p * q + 1e-20)); } return w; },
    // chropowatość współbrzmienia (Plomp i Levelt, wzór Setharesa); składowe [[Hz, amplituda], …]
    chropowatosc(S) { let r = 0; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const [f, a] = S[i], [g, b] = S[j], s = .24 / (.021 * Math.min(f, g) + 19), d = Math.abs(f - g); r += a * b * (Math.exp(-3.5 * s * d) - Math.exp(-5.75 * s * d)); } return r; },
    // zgodność porządku dwóch ciągów (1 = zawsze rosną razem)
    zgodne(a, b) { const R = (v) => { const q = v.map((x, i) => [x, i]).sort((x, y) => x[0] - y[0]), o = []; q.forEach(([, i], k) => { o[i] = k; }); return o; }, x = R(a), y = R(b), n = a.length, m = (n - 1) / 2; let s = 0, p = 0; for (let i = 0; i < n; i++) { s += (x[i] - m) * (y[i] - m); p += (x[i] - m) ** 2; } return s / p; },
    rozrzut(v) { const m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length); },
    srednia: (v) => v.reduce((a, b) => a + b, 0) / v.length,
  };
};
