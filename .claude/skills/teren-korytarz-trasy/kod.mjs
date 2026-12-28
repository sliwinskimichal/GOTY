// Korytarz, którego nie widać: wydmy przy drodze stawia się za stopę, a nie za grań. Stopa trzyma się poza pasem jazdy w zmiennej odległości, a grań wychodzi z wysokości i kąta stoku. Na pasie teren nie zmienia się wcale.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { Grzbiety, ZSYP, lagodnie } from '../teren-wydmy-podluzne/kod.mjs';
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// jak daleko za pasem kończy się wydma, w metrach: od 6 do 186, zatoki długie na około 500 m, inne po każdej stronie
export const zapas = (s, strona, { zatoka = 180, dl = 200 } = {}) => 6 + zatoka * sm(-.1, .9, szum(s / dl, strona * 5.3 + 1.7) + .35 * szum(s / dl * 2.75, strona * 2.9));
// pas(s): połowa szerokości drogi; H: wysokość prawego i lewego grzbietu; fala(s, strona): jaką część tej wysokości ma grzbiet w danym miejscu; czolo: najłagodniejszy stok zwrócony ku drodze (tangens)
// spokoj: jak szybko wolno zmieniać się grani i kątom wzdłuż drogi, żeby stok nigdy nie był stromszy, niż piasek może (patrz osun w teren-wydmy-podluzne)
export class Korytarz extends Grzbiety {
  constructor(pas, { H = [380, 400], fala = () => 1, lam = 1500, slonce = 1, od = -1024, do: kon = 15872, krok = 8, lagodny = .3, czolo = .5, osun = true, zatoki = {}, spokoj = {} } = {}) {
    super([1, -1].map((U) => ({ U, H: 1, wij: 0, lam: 1, z: 0 })), { od, do: kon, krok, lagodny, slonce, osun: false });
    for (const [g, strona] of [[0, 1], [1, -1]]) {
      const Z = lagodnie(Float32Array.from({ length: this.ile }, (_, i) => pas(od + i * krok) + zapas(od + i * krok, strona, zatoki)), krok, zatoki.skos ?? 1, 0); // stopa nie skręca ostrzej niż pod kątem 45°
      for (let i = 0; i < this.ile; i++) {
        const s = od + i * krok, z = strona * 3.7, w = Math.sin(s / lam * 6.28319 + z + 1.4 * szum(s / 1100, z)) + .7 * szum(s / 520, z + 8) + (strona === slonce ? .5 : -.3), st = sm(-.8, .8, w); // st = 1: ku drodze zwrócony pełny zsyp 33°
        const h = H[g] * fala(s, strona) * (1 + .1 * szum(s / 300, z + 6)), t = czolo + (ZSYP - czolo) * st, tz = ZSYP + (lagodny - ZSYP) * st, a = (g * this.ile + i) * 4;
        this.t[a] = strona * (Z[i] + 1.2 * h / t); this.t[a + 1] = h; this.t[a + 2] = strona > 0 ? t : tz; this.t[a + 3] = strona > 0 ? tz : t;
      }
      if (osun) this.osun(g, { strona, f: (i) => Z[i] }, { stok: .3, zmiana: .1, zsyp: .6, ...spokoj });
    }
  }
}
