// Głośność według EBU R128 (LUFS) i ta sama głośność po przejściu przez model głośnika telefonu.
import { SR } from '../dzwiek-klocki/kod.mjs';
const bq = (x, b0, b1, b2, a1, a2) => { const o = new Float32Array(x.length); let p = 0, q = 0; for (let i = 0; i < x.length; i++) { const v = x[i], y = b0 * v + p; p = b1 * v - a1 * y + q; q = b2 * v - a2 * y; o[i] = y; } return o; };
const gorno = (x, f, Q) => { const w = Math.tan(Math.PI * f / SR), n = 1 / (1 + w / Q + w * w); return bq(x, n, -2 * n, n, 2 * (w * w - 1) * n, (1 - w / Q + w * w) * n); }, dolno = (x, f, Q) => { const w = Math.tan(Math.PI * f / SR), n = 1 / (1 + w / Q + w * w), b = w * w * n; return bq(x, b, 2 * b, b, 2 * (w * w - 1) * n, (1 - w / Q + w * w) * n); };
// krzywa K: półka +4 dB od ok. 1,7 kHz i odcięcie dołu przy 38 Hz
const polka = (x) => { const K = Math.tan(Math.PI * 1681.974450955533 / SR), Q = .7071752369554196, Vh = Math.pow(10, 3.999843853973347 / 20), Vb = Math.pow(Vh, .4996667741545416), n = 1 / (1 + K / Q + K * K); return bq(x, (Vh + Vb * K / Q + K * K) * n, 2 * (K * K - Vh) * n, (Vh - Vb * K / Q + K * K) * n, 2 * (K * K - 1) * n, (1 - K / Q + K * K) * n); };
const krzywaK = (x) => gorno(polka(x), 38.13547087602444, .5003270373238773);
// model małego głośnika: spadek 12 dB na oktawę poniżej 420 Hz, drugi poniżej 180 Hz, koniec pasma ok. 9,5 kHz
export const telefon = (x) => dolno(gorno(gorno(x, 420, .8), 180, .7), 9500, .7);
export function lufs(L, R = L) { const A = krzywaK(L), B = krzywaK(R), b = Math.round(.4 * SR), k = b / 4, z = []; let s = 0; const P = new Float64Array(L.length + 1); for (let i = 0; i < L.length; i++) { s += A[i] * A[i] + B[i] * B[i]; P[i + 1] = s; } for (let o = 0; o + b <= L.length; o += k) z.push((P[o + b] - P[o]) / b); const gl = (v) => -.691 + 10 * Math.log10(v + 1e-12), sr = (v) => v.reduce((a, x) => a + x, 0) / v.length; let g = z.filter((v) => gl(v) > -70); if (!g.length) return -99; const pr = gl(sr(g)) - 10; g = g.filter((v) => gl(v) > pr); return gl(sr(g)); }
export const naTelefonie = (L, R = L) => { const m = L.map((v, i) => (v + R[i]) / 2), t = telefon(m); return lufs(t, t); };
