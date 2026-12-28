// Korytarz, którego nie widać: wydmy przy drodze stawia się za stopę, a nie za grań. Stopa trzyma się poza pasem jazdy w zmiennej odległości, a grań wychodzi z wysokości i kąta stoku. Na pasie teren nie zmienia się wcale.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { Grzbiety, ZSYP } from '../teren-wydmy-podluzne/kod.mjs';
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// jak daleko za pasem kończy się wydma, w metrach: od 6 do 106, zatoki długie na około 500 m, inne po każdej stronie
export const zapas = (s, strona) => 6 + 100 * sm(-.1, .9, szum(s / 330, strona * 5.3 + 1.7) + .35 * szum(s / 120, strona * 2.9));
export const DALSZE = [{ U: 900, H: 150, wij: 80, lam: 1500, z: 7.7 }, { U: -980, H: 160, wij: 85, lam: 1600, z: 2.9 }, { U: 1750, H: 190, wij: 110, lam: 2300, z: 5.2 }, { U: -1850, H: 200, wij: 110, lam: 2500, z: .4 }];
// pas(s): połowa szerokości drogi; H: wysokość prawego i lewego grzbietu przy drodze; czolo: najłagodniejszy stok zwrócony ku drodze (tangens)
export class Korytarz extends Grzbiety {
  constructor(pas, { dalsze = DALSZE, H = [135, 150], lam = 900, slonce = 1, od = -1024, do: kon = 15872, krok = 8, lagodny = .3, czolo = .5 } = {}) {
    super([{ U: 1, H: 1, wij: 0, lam: 1, z: 0 }, { U: -1, H: 1, wij: 0, lam: 1, z: 0 }, ...dalsze], { od, do: kon, krok, lagodny, slonce });
    for (const [g, strona] of [[0, 1], [1, -1]]) for (let i = 0; i < this.ile; i++) {
      const s = od + i * krok, z = strona * 3.7, w = Math.sin(s / lam * 6.28319 + z + 1.4 * szum(s / 1100, z)) + .7 * szum(s / 520, z + 8) + (strona === slonce ? .5 : -.3), st = sm(-.8, .8, w); // st = 1: ku drodze zwrócony pełny zsyp 33°
      const h = H[g] * (.78 + .3 * szum(s / 640, z + 2.2) + .07 * szum(s / 210, z + 6)) * (.5 + .5 * sm(-.75, .2, szum(s / 850, z + 13))), t = czolo + (ZSYP - czolo) * st, tz = ZSYP + (lagodny - ZSYP) * st, a = (g * this.ile + i) * 4; // co jakiś czas grzbiet opada i otwiera widok w bok
      this.t[a] = strona * (pas(s) + zapas(s, strona) + 1.2 * h / t); this.t[a + 1] = h; this.t[a + 2] = strona > 0 ? t : tz; this.t[a + 3] = strona > 0 ? tz : t;
    }
    for (let g = 2; g < this.n; g++) { let brak = 0; const a = (i) => (g * this.ile + i) * 4, strona = Math.sign(dalsze[g - 2].U); // dalszy grzbiet odsuwa się cały o tyle, ile brakuje w najgorszym miejscu
      for (let i = 0; i < this.ile; i++) brak = Math.max(brak, pas(od + i * krok) + 6 + 1.2 * this.t[a(i) + 1] / this.t[a(i) + (strona > 0 ? 2 : 3)] - strona * this.t[a(i)]); for (let i = 0; i < this.ile; i++) this.t[a(i)] += strona * brak; }
  }
}
