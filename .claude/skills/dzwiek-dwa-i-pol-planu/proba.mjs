import { Plany } from './kod.mjs';
import { falo } from '../dzwiek-klocki/kod.mjs';
const W = { ryk: 3, uderzenia: 2.6, muzyka: 1.6, wiatr: 1.2, piasek: 1, klekot: .9 }, N = Object.keys(W), A = N.map((_, i) => falo(31 + i, .5)), sila = (t) => Object.fromEntries(N.map((n, i) => { const v = A[i](t); return [n, v > .45 ? .5 + v * .5 : v * .25]; }));
const mierz = (lab, g) => { let s = 0, k = 0, z = 0, st = ''; for (let t = 0; t < 120; t += .05) { const q = sila(t), d = g(q, .05), L = N.map((n) => lab.db(q[n] + 1e-4) + (d[n] || 0)), m = Math.max(...L); s += L.filter((v) => v > m - 10).length; k++; const c = N[L.indexOf(m)]; if (c !== st) z++; st = c; } return [s / k, z / 2]; };
export default { pytanie: 'Ile grup dźwięków walczy o uwagę w tej samej chwili?', miary: [{ n: 'grupy słyszane naraz (do 10 dB od najgłośniejszej)', cel: '<', prog: 2.6 }, { n: 'zmiany najgłośniejszej grupy na minutę', cel: '<', prog: 40 }],
  warianty: { 'wszystko gra': async (lab) => mierz(lab, () => ({})), 'przepis': async (lab) => { const P = new Plany(W); return mierz(lab, (q, dt) => P.krok(q, dt)); } } };
