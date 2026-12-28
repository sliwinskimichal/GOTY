// Czy na każdej odległości, od 60 m po horyzont, jest coś do oglądania?
import path from 'node:path';
import { drobne } from './kod.mjs';
import { Korytarz } from '../teren-korytarz-trasy/kod.mjs';
import { oktawy } from '../teren-szum-bez-kratki/kod.mjs';
import { panorama, barwa, zapisz, siatka, dzis, pasma, rysunek, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
const G = await dzis(), K = new Korytarz(G.pas), sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const duza = (x, s) => K.wysokosc(x - G.srodek(s), s), wolno = (x, s) => sm(G.pas(s) + 4, G.pas(s) + 60, Math.abs(x - G.srodek(s)));
export const TERENY = {
  'zwykła wersja': G.h,
  'same wielkie': (x, s) => G.bezRynny(x, s) + duza(x, s),
  'wielkie i szum': (x, s) => G.bezRynny(x, s) + duza(x, s) + wolno(x, s) * 9 * (oktawy(x / 70, s / 70, 4) + .3),
  przepis: (x, s) => G.bezRynny(x, s) + duza(x, s) + drobne(x, s, duza, wolno(x, s)),
};
const akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'];
export const kadr = (f, i, w = 412, o = OKA[i]) => panorama(f, { ...o, w, akt: akt(o.s), hc: siatka(f, { x0: o.oko[0] - 1100, s0: o.oko[2] - 300, nx: 551, ns: 801, krok: 4 }), geste: .005, gora: 11, dol: -16 });
// ziemia obok drogi: tylko punkty za pasem jazdy, bo pas ma własny rysunek z działu piasku
export const zmierz = (f) => { const S = [0, 0, 0, 0], n = [0, 0, 0, 0]; let r = 0; const M = [2, 5, 7, 8]; for (const i of M) { const P = kadr(f, i), o = barwa(P); for (let q = 0; q < P.w * P.h; q++) if (P.D[q] && Math.abs(P.X[q] - G.srodek(P.S[q])) < G.pas(P.S[q])) P.D[q] = 0; pasma(P, o, [250, 600, 1200, 2400, 7000]).forEach((v, k) => { if (v !== null) { S[k] += v; n[k]++; } }); r += rysunek(P) / M.length; } return [...S.map((v, k) => v / Math.max(1, n[k])), r]; };
// czy wszystkie zsypy mniejszych wydm patrzą w tę samą stronę, jak przy jednym wietrze: 1 = tak, 0 = na wszystkie strony
export function zgodnie(f) { let x0 = 0, s0 = 0, n = 0; for (let s = 4000; s < 9000; s += 7.3) for (const z of [-1, 1]) for (let e = 80; e < 700; e += 41) { const x = G.srodek(s) + z * (G.pas(s) + e), d = (u, v) => f(u, v) - G.bezRynny(u, v) - duza(u, v), a = (d(x + .5, s) - d(x - .5, s)), b = (d(x, s + .5) - d(x, s - .5)), g = Math.hypot(a, b); if (g < .4) continue; x0 += a / g; s0 += b / g; n++; } return n > 200 ? Math.hypot(x0, s0) / n : null; }
export default {
  pytanie: 'Czy na każdej odległości, od drogi po horyzont, jest coś do oglądania?',
  miary: [{ n: 'kontrast rysunku w najsłabszym paśmie odległości', j: '%', cel: '>', prog: 3 }, { n: 'zsypy zwrócone w tę samą stronę (0–1)', cel: '>', prog: .7 }, { n: '250–600 m', j: '%' }, { n: '600–1200 m', j: '%' }, { n: '1200–2400 m', j: '%' }, { n: 'dalej', j: '%' }, { n: 'granica światła i cienia za pasem jazdy', j: 'px' }],
  warianty: Object.fromEntries(Object.entries(TERENY).map(([k, f]) => [k, async () => { const z = zmierz(f); return [Math.min(...z.slice(0, 4)), /wielkie i|przepis/.test(k) ? zgodnie(f) : null, ...z]; }])),
  async obraz(lab) { const o = []; for (const i of [5, 7]) for (const k of ['zwykła wersja', 'same wielkie', 'przepis']) o.push({ plik: zapisz(path.join(lab.tmp, `ts${o.length}.ppm`), barwa(kadr(TERENY[k], i))), podpis: `${k}, ${OKA[i].s} m` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 86000 }); },
};
