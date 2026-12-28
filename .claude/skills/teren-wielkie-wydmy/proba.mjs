// Czy w kadrze stoi naraz coś bliskiego i coś dalekiego?
import path from 'node:path';
import { Fale } from './kod.mjs';
import { Korytarz } from '../teren-korytarz-trasy/kod.mjs';
import { Grzbiety } from '../teren-wydmy-podluzne/kod.mjs';
import { panorama, barwa, zapisz, dzis, zaStrome, warstwyGlebi, horyzont, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
// dalszy rząd odsunięty cały o tyle, żeby jego stopa nie zahaczała o drogę
function rzad(U, H, z) { const g = new Grzbiety([1, -1].map((q) => ({ U: q * U, H, wij: U * .07, lam: 1700, z: z + q })), { lagodny: .5 }), T = g.t, n = g.ile; for (const k of [0, 1]) { const q = k ? -1 : 1; let brak = 0; for (let i = 0; i < n; i++) { const a = (k * n + i) * 4; brak = Math.max(brak, 150 + 1.2 * T[a + 1] / T[a + 2 + k] - q * T[a]); } for (let i = 0; i < n; i++) T[(k * n + i) * 4] += q * brak; } return g; }
const G = await dzis(), K = new Korytarz(G.pas), F = new Fale(G.pas), S = new Fale(G.pas, { osun: false }), D = [rzad(1900, 330, 2), rzad(3600, 600, 5)];
const teren = (...L) => (x, s) => { const u = x - G.srodek(s); let v = 0; for (const g of L) v = Math.max(v, g.wysokosc(u, s)); return G.bezRynny(x, s) + v; };
export const TERENY = {
  'zwykła wersja': G.h,
  'jeden rząd równej wysokości': teren(K),
  'trzy rzędy równej wysokości': teren(K, ...D),
  'przepis i dwa dalsze rzędy': teren(F, ...D),
  'przepis bez zsuwania': teren(S),
  przepis: teren(F),
};
const akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'];
export const kadr = (f, i, w = 412, c = true) => { const o = OKA[i], q = 412 / w; return panorama(f, { ...o, w, px: 630 / q, akt: akt(o.s), geste: .006, gora: 14, dol: -16, zasieg: 9000, cien: c }); };
const M = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const zmierz = (f) => { let a = 0, b = 0, d = 0; for (const i of M) { const P = kadr(f, i, 206); a += warstwyGlebi(P, barwa(P)); b += horyzont(P); d = Math.max(d, ...P.sky); } return [a / M.length, b / M.length, d]; };
export default {
  pytanie: 'Czy w kadrze stoi naraz coś bliskiego i coś dalekiego?',
  miary: [{ n: 'warstwy głębi widoczne jedna nad drugą, średnio w kadrze', cel: '>', prog: 2 }, { n: 'horyzont wznosi się i opada w kadrze o', j: '°', cel: '>', prog: 4 }, { n: 'najwyższy punkt horyzontu', j: '°', cel: '<', prog: 12 }, { n: 'wydmy stromsze, niż piasek może', j: '%', cel: '<', prog: 3 }],
  warianty: Object.fromEntries(Object.entries(TERENY).map(([k, f]) => [k, async () => [...zmierz(f), zaStrome(f, G)]])),
  async obraz(lab) { const o = []; for (const i of [2, 5, 7]) for (const k of ['zwykła wersja', 'trzy rzędy równej wysokości', 'przepis']) o.push({ plik: zapisz(path.join(lab.tmp, `wi${o.length}.ppm`), barwa(kadr(TERENY[k], i))), podpis: `${k.replace('trzy rzędy równej wysokości', 'równe rzędy')}, ${OKA[i].s} m` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 86000 }); },
};
