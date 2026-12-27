import { Warstwy } from './kod.mjs';
import { falo, los } from '../dzwiek-klocki/kod.mjs';
const P = [.15, .35, .55, .75], a = falo(3, .06), b = falo(4, .9), c = falo(5, 3), N = (t) => Math.max(0, Math.min(1, a(t) * 1.1 + (b(t) - .5) * .28 + (c(t) - .5) * .14)), TAKT = 4 * 60 / 104;
const mierz = (lab, g) => { const V = [], n = []; let z = 0, p = -1, poza = 0; for (let t = 0; t < 240; t += .05) { const k = g(N(t), .05, Math.floor(t / TAKT)); if (k !== p && p >= 0) { z++; if (Math.abs(t / TAKT - Math.round(t / TAKT)) > .03) poza++; } p = k; if (Math.round(t * 20) % 40 === 0) { V.push(a(t)); n.push(k + a(t) * 1e-3); } } return [z / 4, lab.zgodne(V, n), z ? 100 * poza / z : 0]; };
export default { pytanie: 'Czy muzyka idzie za napięciem, ale instrumenty nie migają?', miary: [{ n: 'zmiany warstw na minutę', cel: '<', prog: 10 }, { n: 'zgodność z napięciem sceny', cel: '>', prog: .75 }, { n: 'zmiany w środku taktu', j: '%', cel: '<', prog: 1 }],
  warianty: { 'proste progi': async (lab) => mierz(lab, (n) => P.filter((p) => n > p).length), 'przepis': async (lab) => { const w = new Warstwy(P); return mierz(lab, (n, dt, t) => w.krok(n, dt, t)); } } };
