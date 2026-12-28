// Kto dawno nie używał ruchu, dostaje słowa jeszcze raz. Decyduje czas od ostatniego udanego razu i to, ile razy ruch już wyszedł, a nie sam fakt, że lekcja kiedyś była.
import { Wiedza } from '../samouczek-gasnace-podpowiedzi/kod.mjs';
export const PAMIEC = { pol: 120, rosnie: 1.8, prog: .5, naj: 16 };
// szansa, że ktoś jeszcze pamięta: n – ile razy wyszło, dt – sekundy od ostatniego udanego razu (także między dniami)
export const szansa = (n, dt, o = PAMIEC) => (n ? 2 ** (-dt / (o.pol * o.rosnie ** Math.min(o.naj, n))) : 0);
export class Pamietnik extends Wiedza {
  // poziom podpowiedzi: 2 – słowa, 1 – sam znak. t – ten sam zegar co w zapisz(), na przykład Date.now() / 1000
  poziom(ruch, t) { const q = this.k[ruch]; return super.poziom(ruch) === 2 || szansa(q.n, t - q.t) < PAMIEC.prog ? 2 : 1; }
}
