import path from 'node:path';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from '../../warsztat/sceny/efekt-dzis.mjs';
import * as K from './kod.mjs';
// To samo uderzenie co przy bryzgu: środek 45 m od kamery, kurz ma dojść do 17 m. Liczy się sam układ kłębów, więc wszystkie warianty mają ten sam rysunek kłębu i to samo światło.
const SC = (o = {}) => ({ h: 420, na: [0, 7, 0], klocki: [{ s: [22, 11, 16], p: [4, 11, 4] }], akt: AKTY.III, ...o }), b = { ...K.DOMYSLNE, niesie: [0, 7] };
const moje = (r, o = {}) => [{ vs: K.VS, fs: K.FS, inst: K.kleby(r, { ...b, ...o }), u: { uWi: b.wiatr } }];
// te same kłęby, ale lecące razem z frontem: start w środku, prędkość taka, żeby po T dojść do swojego miejsca
const zFrontem = (r) => { const d = K.kleby(r, b); for (let i = 0; i < d.length; i += 12) { const x = d[i], z = d[i + 2], m = .62; d[i + 4] = x * 2.2 * m + b.niesie[0] * .25; d[i + 6] = z * 2.2 * m + b.niesie[1] * .25; d[i] = x * (1 - m) * .6; d[i + 2] = z * (1 - m) * .6; d[i + 3] = 0; } return [{ vs: K.VS, fs: K.FS, inst: d, u: { uWi: b.wiatr } }]; };
const WAR = { 'zwykła wersja': (r) => D.warstwy(D.ring(r)).slice(1), 'połowa dzisiejszych kłębów': (r) => { const d = D.ring(r).p; return [{ ...D.PYL, inst: d.slice(0, 22 * 12).map((v, i) => (i % 12 === 0 || i % 12 === 2 ? d[(i - i % 12) * 2 + i % 12] : i % 12 === 4 || i % 12 === 6 ? d[(i - i % 12) * 2 + i % 12] : v)) }]; }, 'kłęby lecą razem z frontem': zFrontem, przepis: (r) => moje(r) };
// ile pikseli okna zasłania kurz (średnio 0…1); okno w metrach wokół środka: poprzek od…do, wysokość od…do
const okno = (e, k, [x0, x1], [y0, y1]) => { const a = e.rzut([x0, y1, 0]), c = e.rzut([x1, y0, 0]); let s = 0, n = 0; for (let y = Math.max(0, a[1] | 0); y < Math.min(k.h, c[1]); y++) for (let x = Math.max(0, a[0] | 0); x < Math.min(k.w, c[0]); x++) { s += k[y * k.w + x]; n++; } return s / n; };
const wariant = (n) => async (lab) => {
  const W = WAR[n](lab.los(7)), e = await efekt(lab, SC()); let zasl = 0; const T = [.2, .4, .6, .8, 1, 1.2], suma = (k) => k.reduce((a, c) => a + c, 0) / k.length; for (const t of T) zasl += okno(e, await e.krycie(t, W), [-5, 5], [4, 14]) * 100 / T.length;
  // koło o promieniu 15 m na ziemi: ile jego pola jest przykryte po sekundzie (środek przesunięty o drogę uderzenia)
  const k1 = await e.krycie(1, W); let c = 0, m = 0; for (let i = 0; i < 24; i++) for (let j = 1; j <= 10; j++) { const a = i / 24 * 6.2832, r = 15 * Math.sqrt((j - .5) / 10), q = e.rzut([Math.cos(a) * r, .6, Math.sin(a) * r + 2]); if (q[0] < 2 || q[0] > k1.w - 3 || q[1] > k1.h - 3) continue; m++; if (k1[(q[1] | 0) * k1.w + (q[0] | 0)] > .12) c++; }
  const s = []; for (const t of [.05, .1, .6, 1, 1.5, 3]) s.push([t, suma(await e.krycie(t, W))]); const naj = Math.max(...s.map((v) => v[1])), p = await e.przykrycie(.8, W);
  // zasięg frontu na boki: najdalsza kolumna z kryciem ponad 8%
  const zas = async (t) => { const k = await e.krycie(t, W); let r = 0; for (let y = 0; y < k.h; y += 2) for (let x = 0; x < k.w; x++) if (k[y * k.w + x] > .08) r = Math.max(r, Math.abs(x - k.w / 2)); return r; }, z1 = await zas(.1), z2 = Math.max(await zas(1), z1); await e.zamknij();
  return [zasl, 100 * c / m, 100 * s[5][1] / naj, 100 * z1 / z2, p.srednio, p.najwiecej]; };
export default {
  pytanie: 'Ciało uderza w piasek 45 m od kamery. Jak rozesłać kurz, żeby było czuć rozchodzącą się falę, a nie mgłę, która zasłania samo zdarzenie?',
  miary: [{ n: 'zasłania miejsce zdarzenia, 4–14 m nad ziemią (% światła, średnio do 1,2 s)', cel: '<', prog: 15 }, { n: 'ziemia w promieniu 15 m przykryta kurzem po 1 s (%)', cel: '>', prog: 75 }, { n: 'zostaje po 3 s (% największego krycia)', cel: '>', prog: 25 }, { n: 'zasięg po 0,1 s (% końcowego)' }, { n: 'średnio warstw na piksel' }, { n: 'najwięcej warstw na piksel', cel: '<', prog: 14 }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = []; for (const [n, T] of [['zwykła wersja', .25], ['zwykła wersja', .9], ['zwykła wersja', 2.6], ['przepis', .25], ['przepis', .9], ['przepis', 2.6]]) { const e = await efekt(lab, SC({ ss: 2 })); o.push({ plik: await e.plik(T, WAR[n](lab.los(7)), path.join(lab.tmp, `k${o.length}.png`)), podpis: `${n === 'przepis' ? 'przepis' : 'dziś'}, ${String(T).replace('.', ',')} s` }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 300, kol: 3 }); },
};
