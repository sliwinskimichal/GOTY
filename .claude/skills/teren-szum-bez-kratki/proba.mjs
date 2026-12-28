// Czy na wydmach z szumu widać kratkę, na której szum jest zbudowany?
import path from 'node:path';
import { szum, szumD, oktawy, GLSL } from './kod.mjs';
import { zapisz } from '../../warsztat/sceny/teren.mjs';
const N = 256, los = (z) => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// szum na kwadratowej kratce, jak w dzisiejszej grze (kierunki w narożnikach, płynne przejście)
const T = (() => { const r = los(23), g = new Float64Array(64 * 64 * 2); for (let i = 0; i < 4096; i++) { const a = r() * 6.2831853; g[i * 2] = Math.cos(a); g[i * 2 + 1] = Math.sin(a); } return g; })();
export function kratkowy(x, y) { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10), g = (p, q) => ((q & 63) * 64 + (p & 63)) * 2, k = (p, q, c, d) => T[g(p, q)] * c + T[g(p, q) + 1] * d, m = k(i, j, a, b), n = k(i + 1, j, a - 1, b), o = k(i, j + 1, a, b - 1), z = k(i + 1, j + 1, a - 1, b - 1); return (m + (n - m) * u + (o + (z - o) * u - m - (n - m) * u) * v) * 1.5; }
const suma = (f) => (x, y) => f(x, y) + .5 * f(x * 2 + 5.3, y * 2 + 1.7) + .25 * f(x * 4 + 9.1, y * 4 + 4.4);
const suma2 = (f) => (x, y) => { let s = 0, a = 1; for (let i = 0; i < 3; i++) { s += a * f(x + i * 17.3, y - i * 9.1); a *= .5; const u = (x * .8 - y * .6) * 2.03; y = (x * .6 + y * .8) * 2.03; x = u; } return s; };
function fft(re, im, n, od, k) { for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const p = od + i * k, q = od + j * k; let t = re[p]; re[p] = re[q]; re[q] = t; t = im[p]; im[p] = im[q]; im[q] = t; } } for (let l = 2; l <= n; l <<= 1) { const a = -2 * Math.PI / l, h = l >> 1; for (let m = 0; m < h; m++) { const c = Math.cos(a * m), s = Math.sin(a * m); for (let i = m; i < n; i += l) { const p = od + i * k, q = p + h * k, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } } } }
// udział kierunkowości w widmie nachylenia: 0 = tak samo w każdą stronę, 1 = same linie wzdłuż osi. Liczy się najsilniejsza z harmonicznych 2, 4 i 6
export function kratka(f, { krok = .11, okien = 6 } = {}) {
  const H = {}; let P = 0; for (const k of [2, 4, 6]) H[k] = [0, 0];
  for (let o = 0; o < okien; o++) { const re = new Float64Array(N * N), im = new Float64Array(N * N), x0 = o * 37.7 + 3.1, y0 = o * 21.3 + 8.8; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) re[j * N + i] = f(x0 + i * krok, y0 + j * krok) * (.5 - .5 * Math.cos(6.283185 * i / N)) * (.5 - .5 * Math.cos(6.283185 * j / N));
    for (let j = 0; j < N; j++) fft(re, im, N, j * N, 1); for (let i = 0; i < N; i++) fft(re, im, N, i, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i < N / 2 ? i : i - N, v = j < N / 2 ? j : j - N, k = Math.hypot(u, v) / (N * krok); if (k < 1.2 || k > 4) continue; const p = (re[j * N + i] ** 2 + im[j * N + i] ** 2) * k * k, a = Math.atan2(v, u); P += p; for (const m of [2, 4, 6]) { H[m][0] += p * Math.cos(m * a); H[m][1] += p * Math.sin(m * a); } } }
  return Math.max(...[2, 4, 6].map((m) => Math.hypot(...H[m]) / P));
}
const ns = (f) => { let s = 0; const naj = []; for (let r = 0; r < 5; r++) { const t = process.hrtime.bigint(); for (let i = 0; i < 200000; i++) s += f(i * .37 % 97, i * .13 % 89); naj.push(Number(process.hrtime.bigint() - t) / 200000); } return s === 1e99 ? 0 : naj.sort((a, b) => a - b)[2]; };
const zGpu = (() => { let w; return (lab) => (w ||= (async () => { const m = {}; for (const [k, x0] of [['blisko', 0], ['daleko', 28]]) { const o = await lab.licz(GLSL + `void main(){vec2 p=floor(gl_FragCoord.xy);o=vec4(szumB(vec2(${x0}.,${x0}.)+p*.0625),1.);}`, { w: 128, h: 128 }); let e = 0; const q = [0, 0, 0]; for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { szumD(x0 + i * .0625, x0 + j * .0625, q); for (let c = 0; c < 3; c++) e = Math.max(e, Math.abs(o[(j * 128 + i) * 4 + c] - q[c]) / (c ? 6 : 1)); } m[k] = e; } return m; })()); })();
const zbocze = (f, w = 380, h = 300) => { const o = new Uint8Array(w * h * 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = i * .028, y = j * .028, e = .01, a = (f(x + e, y) - f(x - e, y)) / (2 * e), b = (f(x, y + e) - f(x, y - e)) / (2 * e), l = Math.max(0, (.55 - a * .5 - b * .28) / Math.hypot(1, a * .55, b * .55)), v = [235, 176, 104]; for (let c = 0; c < 3; c++) o[(j * w + i) * 4 + c] = Math.min(255, 30 + v[c] * l); } o.w = w; o.h = h; return o; };
// simpleks ma gęstsze fale, więc porównanie przy tej samej wielkości plam: skala 0,62
const rowny = (x, y) => szum(x * .62, y * .62);
// [jedna warstwa, trzy oktawy]
const W = { 'zwykła wersja': [kratkowy, suma(kratkowy)], 'kratka, oktawy obracane': [kratkowy, suma2(kratkowy)], 'simpleks bez obracania': [rowny, suma(rowny)], przepis: [rowny, suma2(rowny)] };
export default {
  pytanie: 'Czy na wydmach z szumu widać kratkę, na której szum jest zbudowany?',
  miary: [{ n: 'ślad kratki w jednej warstwie szumu (0 = brak)', cel: '<', prog: .05 }, { n: 'ślad kratki w sumie trzech oktaw', cel: '<', prog: .03 }, { n: 'czas jednej próbki szumu w JS', j: 'ns' }, { n: 'największa różnica między JS a kartą graficzną', cel: '<', prog: .001 }],
  warianty: Object.fromEntries(Object.entries(W).map(([k, [f, g]]) => [k, async (lab) => [kratka(f), kratka(g), ns(f), f === rowny ? Math.max(...Object.values(await zGpu(lab))) : null]])),
  async obraz(lab) { const o = [[kratkowy, 'dziś: szum na kwadratowej kratce'], [rowny, 'przepis: szum simpleksowy']].map(([f, p], i) => ({ plik: zapisz(path.join(lab.tmp, `sz${i}.ppm`), zbocze(f)), podpis: p })); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 380 }); },
};
