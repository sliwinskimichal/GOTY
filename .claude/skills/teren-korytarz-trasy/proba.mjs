// Czy widać, że teren rozstępuje się przed drogą, i czy pas jazdy zostaje nietknięty?
import path from 'node:path';
import { Korytarz } from './kod.mjs';
import { Grzbiety } from '../teren-wydmy-podluzne/kod.mjs';
import { panorama, barwa, zapisz, siatka, dzis, zaStrome, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
const G = await dzis(), sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const R = new Grzbiety(), K = new Korytarz(G.pas), S = new Korytarz(G.pas, { osun: false });
export const TERENY = {
  'zwykła wersja': G.h,
  'wydmy ściszane przy drodze': (x, s) => { const u = x - G.srodek(s), m = sm(G.pas(s), G.pas(s) + 45, Math.abs(u)); return G.h(x, s) + (m > 0 ? m * R.wysokosc(u, s) : 0); },
  'wydmy ucięte prosto': (x, s) => { const u = x - G.srodek(s), e = Math.abs(u) - G.pas(s); return G.h(x, s) + (e > 0 ? Math.min(R.wysokosc(u, s), e * .6) : 0); },
  'przepis bez zsuwania': (x, s) => { const u = x - G.srodek(s); return G.bezRynny(x, s) + S.wysokosc(u, s); },
  przepis: (x, s) => { const u = x - G.srodek(s); return G.bezRynny(x, s) + K.wysokosc(u, s); },
};
// ślad korytarza: jak bardzo nachylenia w pasie 160 m za drogą układają się w poprzek drogi (0 = jak w wolnym terenie, 1 = rynna)
export function slad(f) { let a = 0, b = 0; for (let s = 200; s < 13800; s += 23) for (const z of [-1, 1]) { const W = G.pas(s), t = (G.srodek(s + 20) - G.srodek(s - 20)) / 40, l = Math.hypot(1, t); for (let e = 4; e < 160; e += 9) { const x = G.srodek(s) + z * (W + e), dx = (f(x + 2, s) - f(x - 2, s)) / 4, ds = (f(x, s + 2) - f(x, s - 2)) / 4, p = (dx - t * ds) / l, q = (t * dx + ds) / l; a += p * p; b += q * q; } } return (a - b) / (a + b); }
// gdzie od brzegu pasa wydma przekracza 3 m ponad jego poziom: im większy rozrzut, tym mniej widać linię
export function brzeg(f) { const o = []; for (let s = 200; s < 13800; s += 31) for (const z of [-1, 1]) { const W = G.pas(s), c = G.srodek(s), h0 = G.h(c + z * W, s); let e = 0; for (; e < 260; e += 4) if (f(c + z * (W + e), s) > h0 + 5) break; o.push(e); } o.sort((x, y) => x - y); return o[Math.floor(.9 * o.length)] - o[Math.floor(.1 * o.length)]; }
export const zmiana = (f) => { let m = 0; for (let s = 0; s < 14000; s += 17) for (let e = -1; e <= 1; e += .1) { const x = G.srodek(s) + e * (G.pas(s) - .5); m = Math.max(m, Math.abs(f(x, s) - G.h(x, s))); } return m * 100; };
const akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'];
export function kadr(f, i, w = 412) { const o = OKA[i]; return panorama(f, { ...o, w, akt: akt(o.s), geste: .006, gora: 11, dol: -16 }); }
export default {
  pytanie: 'Czy widać, że teren rozstępuje się przed drogą, i czy pas jazdy zostaje nietknięty?',
  miary: [{ n: 'ślad rynny w nachyleniach przy drodze (0 = jak w wolnym terenie)', cel: '<', prog: .35 }, { n: 'zmiana wysokości na pasie jazdy', j: 'cm', cel: '<', prog: .1 }, { n: 'rozrzut odległości, w której zaczyna się wydma', j: 'm', cel: '>', prog: 90 }, { n: 'wydmy stromsze, niż piasek może', j: '%', cel: '<', prog: 3 }],
  warianty: Object.fromEntries(Object.entries(TERENY).map(([k, f]) => [k, async () => [slad(f), zmiana(f), brzeg(f), zaStrome(f, G)]])),
  async obraz(lab) { const o = []; for (const i of [2, 5, 7]) for (const k of ['zwykła wersja', 'wydmy ściszane przy drodze', 'przepis']) o.push({ plik: zapisz(path.join(lab.tmp, `ko${o.length}.ppm`), barwa(kadr(TERENY[k], i))), podpis: `${k}, ${OKA[i].s} m` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 86000 }); },
};
