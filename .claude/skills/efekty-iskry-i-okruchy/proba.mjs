import path from 'node:path';
import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as I from './kod.mjs';
// Prawda: ruch z oporem kwadratowym i ciążeniem, krok 1/2000 s
const tor = (v0, c, czas = 1.2, co = .02) => { let p = [0, 0, 0], v = [...v0], n = 0; const dt = 5e-4, o = [[0, 0, 0]], k = Math.round(co / dt); for (let t = dt; t <= czas + 1e-9; t += dt) { const s = Math.hypot(...v), a = [-c * s * v[0], -9.8 - c * s * v[1], -c * s * v[2]]; for (let j = 0; j < 3; j++) { v[j] += a[j] * dt; p[j] += v[j] * dt; } if (++n % k === 0) o.push([...p]); } return o; };
const ZB = (lab) => { const d = I.iskry(lab.los(9), { ile: 60, c: 1.1 }); return Array.from({ length: 60 }, (_, i) => d.subarray(i * 12, i * 12 + 12)); };
const TOR = {
  'zwykła wersja': (q, t) => { const e = (1 - Math.exp(-.25 * t)) / .25; return [q[4] * e, q[5] * e - 10 * t * t, q[6] * e]; }, // wzór ziaren z gry: opór 0,25, ciążenie 20
  'opór liniowy 5/s': (q, t) => { const k = 5, e = (1 - Math.exp(-k * t)) / k, f = 9.8 * (t / k - e / k); return [q[4] * e, q[5] * e - f, q[6] * e]; },
  'opór kwadratowy, spadek bez oporu': (q, t) => { const v = Math.hypot(q[4], q[5], q[6]), d = I.droga(v, q[7], t); return [q[4] / v * d, q[5] / v * d - 4.9 * t * t, q[6] / v * d]; },
  przepis: (q, t) => I.miejsce([0, 0, 0], [q[4], q[5], q[6]], q[7], t) };
// rysunek: 45 m od kamery, 1 px na px CSS. Najcieńsza kreska i migotanie
const SC = (o = {}) => ({ h: 300, oko: [0, 7, -45], na: [0, 5, 0], akt: AKTY.IV, klocki: [{ s: [3, 5, 1.6], p: [3, 5, 1.5] }], ...o }), W = (lab, o = {}) => [{ inst: I.iskry(lab.los(9), { ile: 90, p: [0, 3, -.2], os: [-.5, .6, -.62], stozek: .9, v: [6, 24], c: .9 }), vs: I.VS, fs: I.FS, mieszaj: 'swiatlo', u: { uMig: 1 / 60, uMin: 1.5, uMoc: 7, ...o } }];
const wariant = (n) => async (lab) => {
  let s = 0, k = 0, daleko = 0; for (const q of ZB(lab)) { const P = tor([q[4], q[5], q[6]], q[7]), z = Math.max(...P.map((p) => Math.hypot(...p))); P.forEach((p, j) => { const m = TOR[n](q, j * .02); s += Math.hypot(m[0] - p[0], m[1] - p[1], m[2] - p[2]) / z; k++; }); const e = TOR[n](q, 1.2); daleko += Math.hypot(e[0], e[2]) / Math.hypot(P.at(-1)[0], P.at(-1)[2]); }
  // rysunek dzisiejszy: najmniejszy promień 0,55 px; przepis: 1,5 px i słabsze światło. Migotanie: o ile procent skacze suma światła między klatkami, gdy iskry powinny tylko gasnąć
  const stare = n === 'zwykła wersja' || n.startsWith('opór liniowy'), e = await efekt(lab, SC()), t0 = jasnosc(await e.klatka(0, [])), l = W(lab, stare ? { uMin: .01 } : {}), S = []; for (let j = 0; j < 10; j++) { const a = jasnosc(await e.klatka(.12 + j / 60, l)); let z = 0; for (let i = 0; i < a.length; i++) z += Math.max(0, a[i] - t0[i] - .004); S.push(z); } await e.zamknij(); let mig = 0; for (let j = 1; j < S.length - 1; j++) mig += Math.abs(S[j] - (S[j - 1] + S[j + 1]) / 2) / S[j]; return [100 * s / k, 100 * daleko / 60, 100 * mig / (S.length - 2)]; };
export default {
  pytanie: 'Stal albo kamień krzesze iskry. Jaki wzór prowadzi je jak w powietrzu i jak je narysować, żeby nie migały z 45 metrów?',
  miary: [{ n: 'błąd toru przez 1,2 s (% zasięgu iskry)', cel: '<', prog: 10 }, { n: 'zasięg poziomy po 1,2 s (% prawdziwego)' }, { n: 'skok jasności między klatkami (%)', cel: '<', prog: 4 }],
  warianty: Object.fromEntries(Object.keys(TOR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = [], l = [{ ...W(lab)[0], inst: I.iskry(lab.los(9), { ile: 130, p: [1.5, 3.2, -.2], os: [-.45, .62, -.64], stozek: 1, v: [8, 34], c: .42, szer: .045, zyje: [.3, 1.1] }) }]; for (const T of [.05, .14, .32, .7]) { const e = await efekt(lab, { h: 300, oko: [0, 4, -17], na: [0, 4, 0], akt: AKTY.V, ss: 2, klocki: [{ s: [5, 6, 1.6], p: [9, 6, 1.5] }] }); o.push({ plik: await e.plik(T, l, path.join(lab.tmp, `i${o.length}.png`)), podpis: `przepis, ${String(T).replace('.', ',')} s` }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 412, kol: 2 }); },
};
