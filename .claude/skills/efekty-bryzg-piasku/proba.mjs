import path from 'node:path';
import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from '../../warsztat/sceny/efekt-dzis.mjs';
import * as B from './kod.mjs';
// Zdarzenie: głowa czerwia spada na piasek 45 m od kamery, promień dziury 9 m. Każdy wariant wyrzuca tyle samo ziaren (520) i sięga tej samej wysokości.
const b = { ...B.DOMYSLNE, niesie: [0, 7] }, N = 520, HH = 420, SC = (o = {}) => ({ h: HH, na: [0, 7, 0], klocki: [{ s: [22, 11, 16], p: [4, 11, 4] }], ...o });
const tab = (n, f) => { const d = new Float32Array(n * 12); for (let i = 0; i < n; i++) d.set(f(i), i * 12); return d; };
const stozek = (r) => tab(N, () => { const a = r() * 6.283, v = 24 * (.3 + .7 * r()), q = (35 + 25 * r()) / 57.3, R = 9 * Math.sqrt(r()); return [Math.cos(a) * R, 0, Math.sin(a) * R, r() * .1, v * Math.cos(a) * Math.cos(q), v * Math.sin(q), v * Math.sin(a) * Math.cos(q) + 7, 4, .035 + .22 * r() ** 7, 9.8, 0, r()]; });
const u = B.wektory(b, [0, 0, 0], 1), zi = (r, n = N) => ({ inst: B.ziarna(n, r, b), na: 1, vs: B.ZIARNA_VS, fs: B.ZIARNA_FS, mieszaj: 'kryje', u: { ...u, uMig: 1 / 60 } }), sciana = { inst: B.INST, na: 1, siatka: B.SIATKA, vs: B.VS, fs: B.FS, u };
const WAR = { 'zwykła wersja': (r) => D.warstwy(D.ring(r)), 'zwykła bez pyłu': (r) => D.warstwy(D.ring(r)).slice(0, 1), 'losowe w stożku 35–60°': (r) => [{ ...D.ZIARNA, inst: stozek(r) }], 'same ziarna według prawa krateru': (r) => [zi(r)], przepis: (r) => [sciana, zi(r)] };
// lot ziaren w JS, do miary spójności: [położenie, prędkość]
const lot = (d, T) => { const o = []; for (let i = 0; i < d.length; i += 12) { const u = T - d[i + 3], k = .25, e = (1 - Math.exp(-k * u)) / k, g = d[i + 9]; if (u < 0) continue; const y = d[i + 1] + d[i + 5] * e - .5 * g * u * u; if (y < 0) continue; o.push([[d[i] + d[i + 4] * e, y, d[i + 2] + d[i + 6] * e], [d[i + 4] * Math.exp(-k * u), d[i + 5] * Math.exp(-k * u) - g * u, d[i + 6] * Math.exp(-k * u)]]); } return o; };
const wgPrawa = (r, T) => { const z = B.ziarna(N, r, b), o = []; for (let i = 0; i < N; i++) { const m = B.miejsce(z[i * 4], z[i * 4 + 1], T, b, 1); if (m.wiek > 0 && m.p[1] > 0) o.push([m.p, m.v]); } return o; };
// jak bardzo prędkość ziarna zgadza się z ośmioma najbliższymi: 100% = lecą razem jak ciecz
const spojnosc = (Z) => { let s = 0, n = 0; for (const [p, v] of Z) { const q = Z.map(([a, w]) => [Math.hypot(a[0] - p[0], a[1] - p[1], a[2] - p[2]), w]).sort((x, y) => x[0] - y[0]).slice(1, 9), m = [0, 1, 2].map((j) => q.reduce((t, x) => t + x[1][j], 0) / 8); s += Math.min(1, Math.hypot(v[0] - m[0], v[1] - m[1], v[2] - m[2]) / Math.hypot(...v)); n++; } return 100 * (1 - s / n); };
// kąt ściany nad ziemią, widziany z boku: prosta przez 90. percentyl odległości od osi na kolejnych wysokościach; tylko ziarna lecące w bok kadru, żeby ruch do przodu nie mieszał
const kat = (Z) => { const g = []; for (let y = 1; y < 9; y++) { const q = Z.filter(([p, v]) => Math.abs(v[0]) > 1.4 * Math.abs(v[2] - 7) && p[1] >= y - .6 && p[1] < y + .6).map(([p]) => Math.abs(p[0])).sort((a, c) => a - c); if (q.length > 4) g.push([q[q.length * .9 | 0], y]); } const mx = g.reduce((t, a) => t + a[0], 0) / g.length, my = g.reduce((t, a) => t + a[1], 0) / g.length; let a = 0, c = 0; for (const [x, y] of g) { a += (x - mx) * (y - my); c += (y - my) ** 2; } return Math.atan2(1, a / c) * 57.2958; };
const rozmyj = (d, w, h, s) => { const k = Math.ceil(s * 2.5), g = []; for (let i = -k; i <= k; i++) g.push(Math.exp(-i * i / (2 * s * s))); const z = g.reduce((a, c) => a + c), t = new Float32Array(d.length), o = new Float32Array(d.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let i = -k; i <= k; i++) v += g[i + k] * d[y * w + Math.min(w - 1, Math.max(0, x + i))]; t[y * w + x] = v / z; } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let i = -k; i <= k; i++) v += g[i + k] * t[Math.min(h - 1, Math.max(0, y + i)) * w + x]; o[y * w + x] = v / z; } return o; };
const wariant = (n) => async (lab) => {
  const W = WAR[n](lab.los(5)), e = await efekt(lab, SC({ akt: AKTY.III })), t0 = jasnosc(await e.klatka(0, [])), T = [.25, .4, .6, .8];
  // ile obrazu zajmuje bryła, którą widać mimo rozmycia wzroku: kontrast ponad 4% po rozmyciu 2,5 px
  const pole = async (t) => { const k = jasnosc(await e.klatka(t, W)), d = rozmyj(k.map((v, i) => v - t0[i]), k.w, k.h, 2.5); let m = 0; for (const v of d) if (Math.abs(v) > .04) m++; return m / d.length * 100; }, po = []; for (const t of T) po.push(await pole(t));
  const potem = await pole(2.2), Z = n.startsWith('zwykła') ? lot(D.ring(lab.los(5)).z, .5) : n.startsWith('losowe') ? lot(stozek(lab.los(5)), .5) : wgPrawa(lab.los(5), .5), p = await e.przykrycie(.5, W); await e.zamknij();
  return [100 * potem / Math.max(...po), po.reduce((a, c) => a + c) / po.length, spojnosc(Z), Math.abs(kat(Z) - 50), p.srednio, p.najwiecej]; };
export default {
  pytanie: 'Głowa czerwia spada na piasek 45 m od kamery. Jak sypnąć, żeby było widać ciężką, zwartą ścianę piasku, a nie rozsypane confetti?',
  miary: [{ n: 'wisi jeszcze 2,2 s po uderzeniu (% największej bryły)', cel: '<', prog: 10 }, { n: 'bryła widoczna mimo rozmycia wzroku (% kadru)', cel: '>', prog: 8 }, { n: 'sąsiednie ziarna lecą razem (%)', cel: '>', prog: 90 }, { n: 'odchyłka kąta ściany od pomiarów kraterów, 50° (°)', cel: '<', prog: 15 }, { n: 'średnio warstw na piksel' }, { n: 'najwięcej warstw na piksel', cel: '<', prog: 12 }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = []; for (const [n, T] of [['zwykła wersja', .5], ['przepis', .25], ['przepis', .5], ['przepis', .9]]) { const e = await efekt(lab, SC({ akt: AKTY.III, ss: 2 })); o.push({ plik: await e.plik(T, WAR[n](lab.los(5)), path.join(lab.tmp, `b${o.length}.png`)), podpis: `${n === 'przepis' ? 'przepis' : 'dziś'}, ${String(T).replace('.', ',')} s po uderzeniu` }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 412, kol: 2 }); },
};
