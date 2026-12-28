// Pierwszy cały przejazd, a potem powroty po 10 minutach, dniu, trzech dniach i dwóch tygodniach, za każdym razem od losowego aktu na dwie minuty. Okazje i ich chwile z prawdziwej trasy, czterdzieści zestawów założeń o pamięci.
import { potrzeby, zestawy, Glowa, los } from '../../warsztat/sceny/uczen.mjs';
import { okazje, KOSZT, RUCHY } from '../samouczek-gasnace-podpowiedzi/proba.mjs';
import { Wiedza } from '../samouczek-gasnace-podpowiedzi/kod.mjs';
import { obok, rozsun } from '../samouczek-jedna-rzecz-naraz/kod.mjs';
import { Pamietnik } from './kod.mjs';
export const POWROTY = [600, 86400, 3 * 86400, 14 * 86400], AKTY = [0, 2400, 5600, 8800];
const DZIS = { nurkuj: 1400, skocz: 1805, omin: 3440, krag: 8960 };
// polityka: { poziom(ruch, t, okazja), zapisz(ruch, udane, t) }
export const POLITYKI = {
  'zwykła wersja (lekcja tylko pierwszym razem)': () => new Wiedza(),
  'dziś w grze (słowa zawsze w tych samych miejscach)': () => ({ poziom: (k, t, q) => (Math.abs(q.s - DZIS[k]) < 60 ? 2 : 0), zapisz() {} }),
  'wszystko od nowa po każdej przerwie': () => { let w = new Wiedza(), ost = 0; return { poziom: (k, t) => { if (t - ost > 300) w = new Wiedza(); ost = t; return w.poziom(k); }, zapisz: (k, u, t) => w.zapisz(k, u, t) }; },
  przepis: () => new Pamietnik(),
};
export async function zmierz(f, { n = 60, Z = zestawy(40) } = {}) {
  const O = await okazje(), { T } = await potrzeby(), w = Z.map((p0, i) => {
    let bledy = 0, zbedne = 0, ile = 0, slowa = 0; const r = los(300 + i), p = { ...p0, skupione: r() * .6 };
    for (let j = 0; j < n; j++) { const G = new Glowa(p, r), P = f(); let zegar = 0; const jazda = (od, dl, licz) => { for (const q of O) { if (q.t < od || q.t > od + dl) continue; const t = zegar + q.t - od, d = P.poziom(q.co, t, q), { ok, sam } = G.proba(q.co, t, d); P.zapisz(q.co, ok, t); if (licz) { ile++; if (!ok) bledy++; if (d === 2) { slowa++; if (sam) zbedne++; } } } zegar += dl; };
      jazda(0, 270, false); for (const g of POWROTY) { zegar += g; jazda(T(AKTY[Math.floor(r() * 4)]), 120, true); } }
    const q = { bledy: bledy / ile * 100, zbedne: zbedne / ile * 100, slowa: slowa / n / POWROTY.length }; q.cena = q.bledy * KOSZT.blad + q.zbedne * KOSZT.slowa; return q;
  }), sr = (k) => w.reduce((s, q) => s + q[k], 0) / w.length; return { cena: sr('cena'), bledy: sr('bledy'), zbedne: sr('zbedne'), slowa: sr('slowa'), w };
}
// Pierwsze spotkanie z każdym ruchem po starcie od danego aktu na dzisiejszej trasie: co dzieje się obok i ile sekund dalej byłoby spokojnie
export async function spotkania() {
  const O = await okazje(), { lista, T } = await potrzeby(), w = [];
  for (const s of AKTY) for (const co of RUCHY) { const q = O.find((o) => o.co === co && o.t > T(s) && o.t < T(s) + 120); if (!q) continue; const r = lista.filter((o) => o.co !== co); w.push({ akt: AKTY.indexOf(s) + 1, co, po: q.t - T(s), obok: obok(r, q.t, co), dalej: Math.abs(rozsun([{ co, t: q.t }], r, { droga: 1 })[0].t - q.t) }); } return w;
}
// idealny pomocnik: słowa dokładnie wtedy, gdy ktoś nie pamięta
const idealny = async () => (await zmierz(() => ({ poziom: () => 2, zapisz() {} }))).bledy * KOSZT.blad;
export default {
  pytanie: 'Czy ktoś, kto wraca po przerwie, jeszcze umie, a jeśli nie, to czy gra to zauważy?',
  miary: [{ n: 'sekundy stracone po powrocie ponad idealnego pomocnika, na 100 okazji', j: 's', cel: '<', prog: 14 }, { n: 'błędy po powrocie na 100 okazji' }, { n: 'zbędne słowa na 100 okazji', cel: '<', prog: 10 }, { n: 'komunikaty ze słowami na dwie minuty po powrocie', cel: '<', prog: 4 }, { n: 'zestawy założeń, w których przepis jest tańszy', j: '% z 40' }],
  warianty: Object.fromEntries(Object.entries(POLITYKI).map(([k, f]) => [k, async () => { const i = await idealny(), a = await zmierz(f), b = await zmierz(POLITYKI.przepis); return [a.cena - i, a.bledy, a.zbedne, a.slowa, k === 'przepis' ? null : a.w.filter((q, j) => b.w[j].cena < q.cena).length / 40 * 100]; }])),
};
