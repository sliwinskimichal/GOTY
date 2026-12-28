// Dziesięć pierwszych spotkań z prawdziwej trasy, prawdziwe chwile z przejazdu nowicjusza i wszystko, co dzieje się obok: przeszkody, napisy, karty aktów. Człowiek obsługuje sprawy po jednej, a to, czego się dowiedział, zapomina: tym szybciej, im więcej nowości było po drodze.
import { potrzeby, zestawy, los } from '../../warsztat/sceny/uczen.mjs';
import { obok, rozsun, CISZA } from './kod.mjs';
// miejsce pierwszej prawdziwej potrzeby: ster przy pierwszym bursztynie, ostroga na końcu bursztynowej prostej
const PIERWSZE = { ster: 190, taranuj: 690, nurkuj: 1400, skocz: 1805, ostroga: 2130, dzwon: 2352, omin: 3440, kolos: 5250, dziki: 7780, krag: 8960 }, AKTY = [2400, 5600, 8800, 11800], MANEWR = { nurkuj: .6, skocz: 2.05, omin: .35, krag: .35 };
// napis → [miejsce w grze, o czym mówi]
const NAPISY = { steer: [70, 'ster'], ram: [500, 'taranuj'], dive: [1190, 'nurkuj'], leap: [1600, 'skocz'], spur: [1960, 'ostroga'], fang: [3330, 'omin'], colossus: [5075, 'kolos'], wild: [7560, 'dziki'], storm: [8840, 'krag'], gate: [11830, 'cel'] };
const GRANICE = { nowa: [1.2, 2.4], znana: [.35, .7], widac: [3, 5], miesza: [.1, .6] };
let D = null;
// lekcje: t – pierwsza prawdziwa potrzeba, l – chwila, w której gra o niej mówi
export async function dane() {
  if (D) return D; const { lista, T } = await potrzeby(), lekcje = Object.entries(PIERWSZE).map(([co, s]) => { const n = Object.values(NAPISY).find((q) => q[1] === co); return { co, t: T(s), l: n ? Math.min(T(n[0]), T(s) - .01) : T(s) - 4 }; }), wL = (q) => lekcje.some((l) => l.co === q.co && Math.abs(l.t - q.t) < .1);
  const reszta = lista.filter((q) => !wL(q)).map((q) => ({ co: q.co, t: q.t })); reszta.push({ co: 'napis o celu', t: T(11830) }); for (const s of AKTY) reszta.push({ co: 'karta aktu', t: T(s) }); return (D = { lekcje, reszta });
}
// % pierwszych potrzeb, do których gracz dojeżdża z wiedzą
export function zWiedza(lekcje, reszta, Z = zestawy(40), ile = 12) {
  const r = los(3), U = ([a, b]) => a + (b - a) * r(); let suma = 0;
  for (const p of Z) for (let i = 0; i < ile; i++) {
    const n = U(GRANICE.nowa), z = U(GRANICE.znana), w = U(GRANICE.widac), m = U(GRANICE.miesza), Q = [...lekcje.map((l) => ({ co: l.co, od: l.l, t: Math.min(l.l + 6, l.t - (MANEWR[l.co] || .3)), d: n * (.8 + .4 * r()), l })), ...reszta.map((q) => ({ ...q, od: q.t - w, d: z * (.8 + .4 * r()) }))].sort((a, b) => a.od - b.od);
    let teraz = 0, j = 0; const cz = [], wie = []; while (j < Q.length || cz.length) { while (j < Q.length && Q[j].od <= teraz) cz.push(Q[j++]); if (!cz.length) { teraz = Q[j].od; continue; } cz.sort((a, b) => a.t - b.t); const q = cz.shift(); if (q.t <= teraz) continue; teraz += q.d; if (q.l && teraz <= q.t) wie.push({ l: q.l, t: teraz }); }
    for (const q of wie) { const po = wie.filter((o) => o.t > q.t && o.t < q.l.t).length; suma += 2 ** (-(q.l.t - q.t) * (1 + m * po) / p.pamiec); }
  }
  return suma / Z.length / ile / lekcje.length * 100;
}
const przed = (L) => L.map((l) => ({ ...l, l: Math.max(1, l.t - 4.6) }));
export const UKLADY = {
  'zwykła wersja (wszystko w pierwszej minucie)': (L) => L.map((l, i) => ({ ...l, l: Math.min(2 + i * 5.5, l.t - .01) })),
  'co 20 s nowa rzecz': (L) => L.map((l, i) => ({ ...l, l: 2 + i * 20 })),
  'dziś w grze': (L) => L,
  przepis: (L, R) => przed(rozsun(L, R)),
};
export async function zmierz(f) {
  const { lekcje, reszta } = await dane(), L = f(lekcje, reszta), zabrane = new Set(L.flatMap((l) => (l.usun || []).map((c) => c + '|' + l.t))), R = reszta.filter((q) => ![...zabrane].some((k) => { const [c, t] = k.split('|'); return q.co === c && q.t > +t - CISZA.przed && q.t < +t + CISZA.po; }));
  // co widać obok w chwili, w której gra uczy
  const n = L.map((l) => obok(R.concat(L.filter((q) => q !== l).map((q) => ({ co: q.co, t: q.l }))), Math.min(l.t, l.l + CISZA.przed), l.co).length);
  return { m: [zWiedza(L, R), n.reduce((a, b) => a + b, 0) / n.length, L.reduce((s, l, i) => s + Math.abs(l.t - lekcje[i].t), 0) / L.length, reszta.length - R.length], L, R };
}
export default {
  pytanie: 'Czy gracz dojeżdża do każdej nowości z wiedzą, której właśnie potrzebuje?',
  miary: [{ n: 'pierwsze potrzeby, do których gracz dojeżdża z wiedzą', j: '%', cel: '>', prog: 90 }, { n: 'inne sprawy obok w chwili nauki (średnio)', cel: '<', prog: .4 }, { n: 'średnie przesunięcie nowości wobec dzisiejszego miejsca', j: 's jazdy' }, { n: 'przeszkody i napisy zabrane z okna ciszy' }],
  warianty: Object.fromEntries(Object.entries(UKLADY).map(([k, f]) => [k, async () => (await zmierz(f)).m])),
};
