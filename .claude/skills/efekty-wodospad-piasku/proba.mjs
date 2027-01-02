import path from 'node:path';
import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from '../../warsztat/sceny/efekt-dzis.mjs';
import * as W from './kod.mjs';
// Piasek sypie się z gzymsu 16 m nad ziemią, kamera 32 m dalej. Prawda: każde ziarno spada swobodnie, więc po y metrach leci √(v0² + 2gy).
const WYS = 16.2, SC = (o = {}) => ({ h: 560, oko: [0, 7, -32], na: [0, 8, 0], akt: AKTY.III, klocki: [{ s: [0, 15, 4], p: [9, 1.2, 4] }, { s: [0, 8, 12], p: [7, 8, 4] }], ...o }), A = [-6, WYS, -.1], B = [6, WYS, -.1], V0 = .65, VS = (y) => Math.sqrt(V0 * V0 + 19.6 * y), VM = WYS / W.czas(WYS, V0);
const fs = (b) => W.FS.replace('b=T-t,', `b=${b},`).replace('mix(.16,.50,smoothstep(.05,1.5,t))', '.30').replace('.5+7.5*pow(vD.y,.62)', '3.').replace('*.5*t,n=', '*.5,n='), Y = `(vU.y*vU.y*${WYS})`;
const struga = (r, f = W.FS) => [{ vs: W.VS, fs: f, inst: W.strugi(r, { a: A, b: B, wys: WYS, ile: 8 }), siatka: W.SIATKA, u: { uCzas: [-99, 99] } }];
const ziarna = (r) => { const n = 900, d = new Float32Array(n * 12), s = W.strugi(r, { a: A, b: B, wys: WYS, ile: 8 }); for (let i = 0; i < n; i++) { const k = (i % 8) * 12; d.set([s[k] + (r() - .5) * 2 * s[k + 3], WYS, s[k + 2], 5.2 - r() * 1.9, s[k + 6], -s[k + 5], s[k + 7], 2.2, .03 + .09 * r() ** 4, 9.8, 0, r()], i * 12); } return [{ ...D.ZIARNA, inst: d }]; };
const WAR = { 'zwykła wersja': (r) => struga(r, fs(`T-${Y}/${VM.toFixed(3)}`)), 'szybciej na dole, ten sam wzór': (r) => struga(r, fs(`(T-4.)*sqrt(${(V0 * V0).toFixed(3)}+19.6*${Y})/${VM.toFixed(3)}-${Y}/${VM.toFixed(3)}`)), 'osobne ziarna (900)': ziarna, przepis: (r) => { const l = struga(r); return [...l, { vs: W.KURZ_VS, fs: W.KURZ_FS, inst: W.kurz(r, l[0].inst), u: { uCzas: [-99, 99] } }]; } };
const wariant = (n) => async (lab) => {
  const e = await efekt(lab, SC({ ss: 2 })), L = WAR[n](lab.los(3)).slice(0, 1), w = e.w * 2, h = e.h * 2, c = e.rzut([0, WYS, 0]), pm = (e.rzut([0, WYS, 0])[1] - e.rzut([0, 0, 0])[1]) / -WYS * 2, x0 = e.rzut([-7, 8, 0])[0] * 2 | 0, x1 = e.rzut([7, 8, 0])[0] * 2 | 0, wiersz = (y) => (c[1] * 2 + y * pm) | 0, dt = 1 / 60, YY = [2, 5, 9, 13]; let bl = 0, m = 0;
  if (!n.startsWith('osobne')) for (const T of [5, 5.37, 5.71]) { const a = await e.krycie(T, L), b = await e.krycie(T + dt, L); for (const y of YY) { const r0 = wiersz(y), N = 16, q = []; for (let d = -4; d <= 26; d++) { let s = 0; for (let yy = -N; yy <= N; yy++) for (let x = x0; x < x1; x += 2) { const v = a[(r0 + yy) * w + x] - b[(r0 + yy + d) * w + x]; s += v * v; } q.push(s); } let i = 0; for (let j = 1; j < q.length; j++) if (q[j] < q[i]) i = j; let d = i - 4; if (i > 0 && i < q.length - 1) d += (q[i - 1] - q[i + 1]) / (2 * (q[i - 1] - 2 * q[i] + q[i + 1]) + 1e-9); bl += Math.abs(d / pm / dt - VS(y)) / VS(y); m++; } }
  // ile piasku wisi na metr wysokości (gęstość optyczna): na dole ma go być tyle razy mniej, ile razy szybciej leci
  const g = (k, y) => { let s = 0; for (let yy = -24; yy <= 24; yy++) for (let x = x0; x < x1; x++) s -= Math.log(1 - Math.min(.98, k[(wiersz(y) + yy) * w + x])); return s; }; let gd = 0; for (const T of [5, 5.37, 5.71]) { const k = await e.krycie(T, L); gd += g(k, 13) / g(k, 1.5) / 3; } const pr = VS(1.5) / VS(13);
  // strugę widać: kontrast po rozmyciu wzroku, część wysokości spadku
  await e.zamknij(); const e1 = await efekt(lab, SC()), j0 = jasnosc(await e1.klatka(5, [])), k = jasnosc(await e1.klatka(5, L)); let wid = 0, al = 0; for (let y = .5; y < 15.5; y += .5) { const r = e1.rzut([0, WYS - y, 0])[1] | 0; let best = 0; for (let x = x0 / 2 | 0; x < (x1 / 2 | 0) - 6; x++) { let s = 0; for (let yy = -3; yy <= 3; yy++) for (let xx = 0; xx < 6; xx++) s += k[(r + yy) * e1.w + x + xx] - j0[(r + yy) * e1.w + x + xx]; best = Math.max(best, Math.abs(s / 42)); } al++; if (best > .05) wid++; } await e1.zamknij();
  return [m ? 100 * bl / m : 0, 100 * Math.abs(gd / pr - 1), 100 * wid / al, n.startsWith('osobne') ? 3600 : 8 * 7 * 21 + (n === 'przepis' ? 160 : 0)]; };
export default {
  pytanie: 'Piasek sypie się z gzymsu albo z dłoni posągu, 16 metrów w dół. Jak zrobić, żeby leciał, a nie przesuwał się jak tapeta?',
  miary: [{ n: 'prędkość wzoru różni się od prawdziwego spadania (% średnio na 4 wysokościach)', cel: '<', prog: 10 }, { n: 'ilość piasku na dole względem góry: odchyłka od prawdy (%)', cel: '<', prog: 35 }, { n: 'strugę widać z 32 m (% wysokości spadku)', cel: '>', prog: 90 }, { n: 'wierzchołków na osiem strug i kurz' }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = [], e = await efekt(lab, SC({ ss: 2, oko: [-6, 7, -32] })); for (const n of ['zwykła wersja', 'osobne ziarna (900)', 'przepis']) o.push({ plik: await e.plik(5.1, WAR[n](lab.los(3)), path.join(lab.tmp, `w${o.length}.png`)), podpis: n }); await e.zamknij(); lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 340, kol: 3 }); },
};
