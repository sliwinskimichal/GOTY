// Czy niecki i doliny między wydmami dostają tyle światła nieba, ile powinny?
import path from 'node:path';
import { panorama, barwa, zapisz, docelowy, cienPunktu, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
import { wydmyZFazy, grzbietyN } from '../teren-normalne-z-wysokosci/kod.mjs';
import { niebo, ileNieba, dolinki } from './kod.mjs';
const { G, F, K, wolno, h } = await docelowy(), sat = (v) => Math.max(0, Math.min(1, v)), x0 = -3104, s0 = -1024, PAM = new Map(), raz = (k, f) => { if (!PAM.has(k)) PAM.set(k, f()); return PAM.get(k); };
const kx = 32, ks = 32, nx = 195, ns = 529, W = new Float32Array(nx * ns); for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * kx, s = s0 + j * ks; W[j * nx + i] = G.bezRynny(x, s) + F.wysokosc(x - G.srodek(s), s); }
const dw = (A, x, s) => { const u = Math.max(0, Math.min(nx - 1.01, (x - x0) / kx)), v = Math.max(0, Math.min(ns - 1.01, (s - s0) / ks)), i = u | 0, j = v | 0, p = u - i, q = v - j, a = j * nx + i; return (A[a] * (1 - p) + A[a + 1] * p) * (1 - q) + (A[a + nx] * (1 - p) + A[a + nx + 1] * p) * q; };
let ms = 0; const mapa = () => raz('m', () => { const t = performance.now(), o = niebo(W, nx, ns, kx, ks); ms = performance.now() - t; return Float32Array.from(o, (v) => v / 255); });
const kafel = (x, s) => wydmyZFazy(K, x, s)[0], maska = (x, s) => { const u = x - G.srodek(s); return wolno(u, s) * grzbietyN(F, u, s)[3]; };
// dzisiejsza gra: wypukłość z czterech sąsiadów co 10 m, na samym kaflu
const dzis = (x, s) => { const l = (kafel(x + 10, s) + kafel(x - 10, s) + kafel(x, s + 10) + kafel(x, s - 10)) / 4 - kafel(x, s); return .72 + .42 * sat(.5 - l * .28 * maska(x, s)); };
// częsta sztuczka: o ile miejsce leży niżej niż średnia okolicy, w dwóch skalach
const sr = (x, s, r) => { let a = 0; for (let i = 0; i < 8; i++) a += h(x + Math.sin(i * .785) * r, s + Math.cos(i * .785) * r) / 8; return a; }, rozmyta = (x, s) => { const y = h(x, s); return sat(1 - .9 * Math.max(0, sr(x, s, 40) - y) / 40 - .9 * Math.max(0, sr(x, s, 300) - y) / 300); };
export const V = { 'zwykła wersja': [() => 1, 0], 'dzisiejsza: wypukłość kafla': [dzis, 1024], 'wysokość minus rozmyta wysokość': [rozmyta, 822], 'sama mapa': [(x, s) => dw(mapa(), x, s), 101], przepis: [(x, s) => dw(mapa(), x, s) * dolinki(kafel(x, s), maska(x, s)), 101] };
const KI = Array.from({ length: 16 }, (_, i) => (i + .5) / 16 * 2 * Math.PI).map((a) => [Math.sin(a), Math.cos(a)]), OD = Array.from({ length: 31 }, (_, i) => 1.5 * 1.32 ** i);
const kadr = (i, w) => { const o = OKA[i], P = panorama(h, { oko: o.oko, kier: o.kier, w, px: 630 * w / 412, akt: AKTY.IV, gora: 12, dol: -10, zasieg: 7000, cien: false, geste: .003 }); P.praw = new Float32Array(P.D.length); for (let q = 0; q < P.D.length; q++) if (P.D[q]) { const x = P.X[q], s = P.S[q], y = h(x, s) + .05, t = KI.map(([a, b]) => { let m = -1; for (const d of OD) m = Math.max(m, (h(x + a * d, s + b * d) - y) / d); return m; }); P.praw[q] = ileNieba(t, -P.N[q * 3] / P.N[q * 3 + 1], -P.N[q * 3 + 2] / P.N[q * 3 + 1], KI); } return P; };
let KAD; export function mierz(f) { KAD ||= [1, 2, 7, 10].map((i) => kadr(i, 100)); let e = 0, n = 0, d = 0, nd = 0; for (const P of KAD) for (let q = 0; q < P.D.length; q++) { if (!P.D[q]) continue; const v = f(P.X[q], P.S[q]), a = 100 * Math.abs(v - P.praw[q]); n++; e += a; if (P.praw[q] < .9) { d += a; nd++; } } return [d / nd, e / n, 100 * nd / n]; }
export default {
  pytanie: 'Czy niecki i doliny między wydmami dostają tyle światła nieba, ile powinny?',
  miary: [{ n: 'błąd światła nieba w dolinach', j: '% pełnego nieba', cel: '<', prog: 5 }, { n: 'błąd światła nieba na całym terenie', j: '%', cel: '<', prog: 3 }, { n: 'jaka część terenu w ogóle traci ponad dziesiątą część nieba', j: '%' }, { n: 'pamięć', j: 'KB', cel: '<', prog: 200 }, { n: 'liczenie przy starcie', j: 'ms', cel: '<', prog: 200 }],
  warianty: Object.fromEntries(Object.entries(V).map(([k, [f, kb]]) => [k, async () => { const m = mierz(f); return [...m, kb, k === 'przepis' ? ms : null]; }])),
  async obraz(lab) { const o = [], P = kadr(2, 412); for (const [k, f] of [['prawdziwe niebo', null], ...Object.entries(V).map(([k, v]) => [k, v[0]])]) { const b = new Uint8Array(P.w * P.h * 4); for (let q = 0; q < P.D.length; q++) { const a = P.D[q] ? 255 * sat(((f ? f(P.X[q], P.S[q]) : P.praw[q]) - .7) / .3) : 0; b.set(P.D[q] ? [a, a, a, 255] : [60, 78, 104, 255], q * 4); } o.push({ plik: zapisz(path.join(lab.tmp, `za${o.length}.ppm`), b, P.w, P.h), podpis: k }); } await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 80000 }); },
};
