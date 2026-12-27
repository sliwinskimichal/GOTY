// Próba: dwanaście sekund jazdy, w której dłoń co chwila dochodzi do pełnego wyprostu. Dwie kości, dwie kości z ograniczeniem, przepis.
import { dwieKosci, Reka } from './kod.mjs';
const l1 = .289, l2 = .256, L = l1 + l2, dt = 1 / 60, { sin, hypot, max } = Math, OS = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], D = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// ruch barku i uchwytu: kołysanie, szarpnięcia, dłoń przechodzi nad bark i pod nim
const bark = (t) => [.02 * sin(t * 5.1), 1.35 + .05 * sin(t * 8.2), -.10 + .05 * sin(t * 6.3) + .02 * sin(t * 13)], cel = (t) => [.10 + .22 * sin(t * .9), 1.22 + .34 * sin(t * 1.3), .36 + .05 * sin(t * 2.1)];
function jazda(f, cialo) { let p = null, q = null, m = 0, b = 0, z = [0, 0, 0]; const s = []; for (let i = 0; i < 720; i++) { const t = i * dt, B = bark(t).map((v, k) => v + z[k]), C = cel(t), r = f(B, C); if (cialo) { const v = C.map((c, k) => c - r.bark[k]), l = hypot(...v); z = z.map((a, k) => a * .97 + (v[k] / l) * r.brak * .5); } if (p && q) { const a = hypot(...r.lokiec.map((v, k) => v - 2 * p[k] + q[k])) / dt / dt; s.push(a); m = max(m, a); } q = p; p = r.lokiec; b = max(b, D(r.nadg, C)); } return [m / 9.81, b * 100]; }
export default {
  pytanie: 'Czy łokieć porusza się płynnie, kiedy ręka raz po raz dochodzi do pełnego wyprostu, a dłoń nie puszcza uchwytu?',
  miary: [{ n: 'największe przyspieszenie łokcia', j: 'g', cel: '<', prog: 6 }, { n: 'o ile dłoń oddala się od uchwytu', j: 'cm' }],
  warianty: {
    'zwykła wersja': async () => jazda((b, c) => { const e = dwieKosci(b, c, l1, l2, [0, -1, 0]), v = c.map((q, i) => q - b[i]), d = hypot(...v), k = Math.min(1, L / d); return { lokiec: e, nadg: b.map((q, i) => q + v[i] * k), bark: b, brak: 0 }; }, false),
    'ucięcie na 98% długości': async () => jazda((b, c) => { const v = c.map((q, i) => q - b[i]), d = hypot(...v), k = Math.min(1, L * .98 / d), n = b.map((q, i) => q + v[i] * k); return { lokiec: dwieKosci(b, n, l1, l2, [-.7, -.7, 0]), nadg: n, bark: b, brak: 0 }; }, false),
    przepis: async () => { const r = new Reka(l1, l2, -1); return jazda((b, c) => r.krok(b, c, OS, dt), true); },
  },
};
