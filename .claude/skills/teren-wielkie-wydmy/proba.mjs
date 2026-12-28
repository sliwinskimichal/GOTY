// Czy na horyzoncie widać kilka warstw wydm jedna za drugą?
import path from 'node:path';
import { Fale } from './kod.mjs';
import { Korytarz } from '../teren-korytarz-trasy/kod.mjs';
import { panorama, barwa, zapisz, dzis, warstwyGlebi, horyzont, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
const G = await dzis(), K = new Korytarz(G.pas, { dalsze: [] }), R = new Korytarz(G.pas, { dalsze: [1250, 2500].flatMap((U) => [1, -1].map((z) => ({ U: z * U, H: 135, wij: U * .07, lam: 1700, z: U / 777 + z }))) }), F = new Fale(G.pas);
export const TERENY = {
  'zwykła wersja': G.h,
  'jeden rząd': (x, s) => G.bezRynny(x, s) + K.wysokosc(x - G.srodek(s), s),
  'trzy rzędy tej samej wysokości': (x, s) => G.bezRynny(x, s) + R.wysokosc(x - G.srodek(s), s),
  przepis: (x, s) => G.bezRynny(x, s) + F.wysokosc(x - G.srodek(s), s),
};
const akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'];
export const kadr = (f, i, w = 412, c = true) => { const o = OKA[i], q = 412 / w; return panorama(f, { ...o, w, px: 630 / q, akt: akt(o.s), geste: .006, gora: 14, dol: -16, zasieg: 9000, cien: c }); };
const M = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const zmierz = (f) => { let a = 0, b = 0, d = 0; for (const i of M) { const P = kadr(f, i, 206); a += warstwyGlebi(P, barwa(P)); b += horyzont(P); d = Math.max(d, ...P.sky); } return [a / M.length, b / M.length, d]; };
export default {
  pytanie: 'Czy na horyzoncie widać kilka warstw wydm jedna za drugą?',
  miary: [{ n: 'warstwy głębi widoczne jedna nad drugą, średnio w kadrze', cel: '>', prog: 2 }, { n: 'horyzont wznosi się i opada w kadrze o', j: '°', cel: '>', prog: 4 }, { n: 'najwyższy punkt horyzontu', j: '°', cel: '<', prog: 12 }],
  warianty: Object.fromEntries(Object.entries(TERENY).map(([k, f]) => [k, async () => zmierz(f)])),
  async obraz(lab) { const o = []; for (const i of [2, 5, 7]) for (const k of ['zwykła wersja', 'trzy rzędy tej samej wysokości', 'przepis']) o.push({ plik: zapisz(path.join(lab.tmp, `wi${o.length}.ppm`), barwa(kadr(TERENY[k], i))), podpis: `${k.replace('trzy rzędy tej samej wysokości', 'równe rzędy')}, ${OKA[i].s} m` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 86000 }); },
};
