// Cały przejazd: 39 okazji do użycia czterech ruchów w prawdziwych chwilach z przejazdu nowicjusza. Czterdzieści zestawów założeń o pamięci, w każdym sto osób: połowa nic nie umie, ćwierć umie połowę ruchów, ćwierć wszystko.
import { potrzeby, zestawy, Glowa, los } from '../../warsztat/sceny/uczen.mjs';
import { Wiedza } from './kod.mjs';
export const RUCHY = ['nurkuj', 'skocz', 'omin', 'krag'];
// Koszt w sekundach. Zderzenie zabiera 30 chwytu, a chwyt wraca po 1,8 s w tempie 4,2 na sekundę. Zbędne słowa odrywają wzrok od drogi na 1,1 s (zmierzone w interfejs-teksty-krotkie). Znak stoi na przeszkodzie, na którą i tak się patrzy
export const KOSZT = { blad: 1.8 + 30 / 4.2, slowa: 1.1 };
export async function okazje() { const { lista } = await potrzeby(), w = []; for (const q of lista) if (RUCHY.includes(q.co) && !w.some((o) => o.co === q.co && q.t - o.t < 3)) w.push(q); return w; }
const licz = (f) => () => { const n = {}; return { poziom: (k) => f(n[k] || 0), zapisz(k, u) { if (u) n[k] = (n[k] || 0) + 1; } }; };
// polityki: () => { poziom(ruch, t), zapisz(ruch, udane, t) }
export const POLITYKI = {
  'zwykła wersja (słowa zawsze)': () => ({ poziom: () => 2, zapisz() {} }),
  'bez podpowiedzi': () => ({ poziom: () => 0, zapisz() {} }),
  'dziś w grze (słowa raz)': () => { const b = {}; return { poziom: (k) => (b[k] ? 0 : 2), zapisz(k) { b[k] = 1; } }; },
  'słowa do trzeciego udanego razu, potem nic': licz((n) => (n < 3 ? 2 : 0)),
  'słowa, potem znak, potem nic': licz((n) => 2 - Math.min(2, n)),
  przepis: () => new Wiedza(),
};
export async function zmierz(f, { n = 100, Z = zestawy(40) } = {}) {
  const O = await okazje(), w = Z.map((p, i) => {
    let brak = 0, zbedne = 0, slowa = 0, ile = 0; const r = los(100 + i);
    for (let j = 0; j < n; j++) { const G = new Glowa(p, r, j % 4 === 3 ? RUCHY : j % 4 === 2 ? RUCHY.filter((_, a) => (a + (j >> 2)) % 2) : []), P = f(); for (const q of O) { const d = P.poziom(q.co, q.t), { ok, sam } = G.proba(q.co, q.t, d); P.zapisz(q.co, ok, q.t); ile++; if (!ok) brak++; if (d === 2) { slowa++; if (sam) zbedne++; } } }
    return { bledy: brak / ile * 100, zbedne: zbedne / ile * 100, slowa: slowa / n };
  }), sr = (k) => w.reduce((s, q) => s + q[k], 0) / w.length;
  for (const q of w) q.cena = q.bledy * KOSZT.blad + q.zbedne * KOSZT.slowa; return { cena: sr('cena'), bledy: sr('bledy'), zbedne: sr('zbedne'), slowa: sr('slowa'), w };
}
// Idealny pomocnik czyta w myślach: pokazuje słowa dokładnie wtedy, gdy ktoś nie wie. Zostają mu tylko błędy ręki i osoby, które niczego nie czytają. Próg: co najmniej o połowę mniejsza strata niż dziś w grze (75 s)
export default {
  pytanie: 'Co ma zniknąć, gdy ktoś już umie, a co powinno zostać?',
  miary: [{ n: 'sekundy stracone ponad idealnego pomocnika, na 100 okazji (błędy i zbędne czytanie)', j: 's', cel: '<', prog: 37 }, { n: 'błędy na 100 okazji' }, { n: 'w tym zbędne słowa na 100 okazji' }, { n: 'komunikaty ze słowami na przejazd', cel: '<', prog: 12 }, { n: 'zestawy założeń, w których przepis jest tańszy', j: '% z 40' }],
  warianty: Object.fromEntries(Object.entries(POLITYKI).map(([k, f]) => [k, async () => { const a = await zmierz(f), b = await zmierz(POLITYKI.przepis), i = (await zmierz(POLITYKI['zwykła wersja (słowa zawsze)'])).bledy * KOSZT.blad; return [a.cena - i, a.bledy, a.zbedne, a.slowa, k === 'przepis' ? null : a.w.filter((q, j) => b.w[j].cena < q.cena).length / 40 * 100]; }])),
};
