import { Akcenty } from './kod.mjs';
import { Zegar } from '../muzyka-przejscia-na-takt/kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
// Cztery akordy tła zmieniane co dwa takty; akcent stały (D-dur) albo z tego, co brzmi
const D = 146.83, c = (x) => D * 2 ** (x / 1200), AK = [[0, 700, 1200], [500, 1000, 1200], [300, 700, 1000], [0, 500, 1200]].map((a) => a.map(c)), Z = new Zegar(104), T = Z.b * 8, R = los(17), E = Array.from({ length: 160 }, (_, i) => [i * 2.3 + R() * 1.1, R()]), H = (fs, s) => fs.flatMap((f) => [1, 2, 3, 4].map((h) => [f * h, s / h]));
const mierz = (lab, g) => { let z = 0, o = 0, n = 0, r = 0; for (const [t, s] of E) { const A = AK[Math.floor(t / T) % 4], q = g(t, A, s); if (!q) continue; const tl = H(A, 1); z += lab.chropowatosc([...tl, ...H(q.nuty, .8)]) - lab.chropowatosc(tl) - lab.chropowatosc(H(q.nuty, .8)); o = Math.max(o, q.kiedy - t); const f = q.kiedy / (Z.b / 4); r += Math.abs(f - Math.round(f)) * Z.b / 4 * 1000; n++; } return [100 * z / n, o * 1000, r / n]; };
export default { pytanie: 'Czy akcent po trafieniu pasuje do muzyki, która akurat gra, i czy przychodzi od razu?', miary: [{ n: 'zgrzyt akcentu z tłem (×100)', cel: '<', prog: 25 }, { n: 'najdłuższe czekanie', j: 'ms', cel: '<', prog: 160 }, { n: 'odejście od siatki rytmu', j: 'ms', cel: '<', prog: 5 }],
  warianty: { 'zawsze ten sam akord D-dur, natychmiast': async (lab) => mierz(lab, (t) => ({ kiedy: t, nuty: [0, 400, 700, 1200].map((x) => c(x) * 2) })), 'przepis': async (lab) => { const a = new Akcenty(Z); return mierz(lab, (t, A, s) => a.zagraj(t, A, s)); } } };
