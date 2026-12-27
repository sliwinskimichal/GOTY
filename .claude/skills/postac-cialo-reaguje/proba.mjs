// Próba: dwanaście sekund na grzbiecie z dwoma uderzeniami. Ciało przybite do grzbietu, jedna sprężyna na wszystko, przepis (nogi, tułów i głowa osobno).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { gra } from '../postac-siatka-z-pola-postaci/proba.mjs';
import { jezdziec } from '../postac-siatka-z-pola-postaci/kod.mjs';
import { wagi, zegnij, kosci } from '../postac-szkielet-kosci/kod.mjs';
import { MG } from '../postac-szkielet-kosci/proba.mjs';
import { dosiad, przenies } from '../postac-poza-dosiadu/kod.mjs';
import { Cialo, ozyw, sprezyna } from './kod.mjs';
const { sin, max, PI, hypot } = Math, dt = 1 / 240, UD = [3, 7.5];
export const ruch = (t) => [3.5 * sin(2 * PI * .3 * t), 3 * sin(2 * PI * .7 * t) + UD.reduce((s, u) => s + (t > u && t < u + .09 ? 42 * sin(PI * (t - u) / .09) : 0), 0), 3 * sin(2 * PI * .4 * t + 1)];
const J = jezdziec(), W0 = dosiad(J, { sila: 120, kuc: .3 }), glowa = (K) => przenies(K[2], [0, 1.66, 0]), OK = (t) => UD.some((u) => t > u - .02 && t < u + .30);
// szczyt przyspieszenia głowy w świecie po uderzeniu, w procentach szczytu na grzbiecie; o ile później niż biodra dogina się tułów
function jazda(f) { const H = [], B = [], t0 = []; for (let i = 0; i < 12 / dt; i++) { const t = i * dt, K = f(ruch(t), t); H.push(glowa(K)); B.push(K[0].o); t0.push(t); } const d2 = (P, i) => (P[i + 1] ? [0, 1, 2].map((k) => (P[i + 1][k] - 2 * P[i][k] + P[i - 1][k]) / dt / dt) : [0, 0, 0]); let g = 0, p = 0, nis = 9; for (let i = 1; i < 12 / dt - 1; i++) { const a = ruch(t0[i + 1]), h = d2(H, i); nis = Math.min(nis, B[i][1]); if (OK(t0[i])) { p = max(p, hypot(...a)); g = max(g, hypot(...h.map((v, k) => v + a[k]))); } } let bi = 0, tu = 0; const g0 = H[Math.round(UD[0] / dt)][2] - B[Math.round(UD[0] / dt)][2]; let mb = 9, mt = -9; for (let i = Math.round(UD[0] / dt); i < (UD[0] + .75) / dt; i++) { if (B[i][1] < mb) { mb = B[i][1]; bi = i; } const q = H[i][2] - B[i][2] - g0; if (q > mt) { mt = q; tu = i; } } return [g / p * 100, mt > .005 ? (tu - bi) * dt * 1000 : 0, (W0.N.biodra.o[1] - nis) * 100]; }
const przepis = () => { const c = new Cialo(); return (a, t) => ozyw(J, W0, c.krok(a, dt, { gotowosc: UD.some((u) => t > u - .35 && t < u + .1) ? 1 : 0 })); };
export default {
  pytanie: 'Czy uderzenie pod nogami jeźdźca gaśnie w kolanach i tułowiu, zanim dojdzie do głowy?',
  miary: [{ n: 'jaka część uderzenia dociera do głowy', j: '%', cel: '<', prog: 45 }, { n: 'tułów dogina się po biodrach', j: 'ms' }, { n: 'najgłębsze ugięcie', j: 'cm' }],
  warianty: {
    'zwykła wersja': async () => jazda(() => kosci(J, W0.N)),
    'jedna sprężyna na całe ciało': async () => { const s = { x: 0, v: 0 }; return jazda((a) => { sprezyna(s, 0, -a[1], 3, .5, dt); return ozyw(J, W0, { d: [0, s.x, 0], pochyl: 0, przechyl: 0, glowa: [0, 0] }); }); },
    przepis: async () => jazda(przepis()),
  },
  async obraz(lab) { const G = gra(), W = wagi(J, G.M), o = [], f = przepis(), kl = [2.6, 2.98, 3.12, 3.24, 3.6]; let i = 0; for (const [n, tt] of kl.entries()) { let K; for (; i * dt <= tt; i++) K = f(ruch(i * dt), i * dt); o.push({ plik: (await bryly(lab, { czesci: [{ M: zegnij(G.M, W, K), miejsca: [kopia(0, 0, 0)] }], ziemia: grunt((x) => -.03 * x * x, { r: 12, n: 60 }), mat: MG, tek: { tM: G.tek }, z: [-4.4, 1.35, -1.6], na: [0, .85, .1], pole: 24, az: 215, el: 34, w: 240, h: 300, ss: 3, mgla: .002 })).plik, podpis: ['jazda', 'tuż przed: niżej', 'uderzenie +0,12 s', '+0,24 s: najniżej', '+0,6 s: powrót'][n] }); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 240, kol: 5 }); },
};
