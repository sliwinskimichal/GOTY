// Fale ziemi na horyzoncie: każdy następny rząd wydm wystaje nad poprzedni, bo rośnie szybciej niż odległość, a tam, gdzie bliższy rząd opada, dalszy ma szczyt.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { Korytarz } from '../teren-korytarz-trasy/kod.mjs';
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// oslona: kąt (w radianach), o jaki następny rząd ma wystawać nad poprzedni, patrząc z drogi
export class Fale extends Korytarz {
  constructor(pas, { rzedy = [1250, 2500], oslona = .035, przerwa = 1500, zbocze = .5, ...o } = {}) {
    super(pas, { dalsze: rzedy.flatMap((U, n) => [1, -1].map((z) => ({ U: z * U * (z > 0 ? 1 : 1.07), H: 100, wij: U * .07, lam: 1500 + 900 * n, z: 2.1 * n + z }))), ...o });
    const k = this.ile; for (let i = 0; i < k; i++) { const s = this.od + i * this.krok; for (const strona of [1, -1]) { let kat = 0; for (let r = 0; r <= rzedy.length; r++) {
      const a = ((r * 2 + (strona > 0 ? 0 : 1)) * k + i) * 4, u = Math.abs(this.t[a]), fala = .5 + .5 * Math.sin(s / (przerwa * (1 + .45 * r)) * 6.28319 + strona * 1.9 + r * 3.14159 + .8 * szum(s / 1700, r * 5 + strona)); // co drugi rząd w przeciwnej fazie
      if (r) { this.t[a + 1] = Math.max(60, u * (kat * (.55 + .45 * fala) + oslona * fala) * (.93 + .14 * szum(s / 260, r * 9.1 + strona))); const t = strona > 0 ? 2 : 3; this.t[a + t] = Math.max(this.t[a + t], zbocze, 1.2 * this.t[a + 1] / (u - pas(s) - 10)); this.t[a] = strona * u; } else this.t[a + 1] *= .5 + .5 * sm(.1, .6, fala);
      kat = Math.max(kat, this.t[a + 1] / u); } } }
  }
}
