import { Zegar } from './kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
const Z = new Zegar(104), R = los(6), E = Array.from({ length: 200 }, () => [R() * 200, R()]), rozjazd = (t) => { const b = Z.b, q = t / b; return Math.abs(q - Math.round(q)) * b * 1000; };
const mierz = (lab, g) => { const T = E.map(([t, p]) => [g(t, p), t, p]); return [lab.srednia(T.map(([k]) => rozjazd(k - Math.round(k / (Z.b / 2)) * 0))), lab.srednia(T.filter(([, , p]) => p > .8).map(([k, t]) => (k - t) * 1000)), Math.max(...T.map(([k, t]) => k - t))]; };
export default { pytanie: 'Czy zmiana muzyki trafia w rytm i nie każe zbyt długo czekać, gdy jest pilna?', miary: [{ n: 'odejście od uderzenia', j: 'ms', cel: '<', prog: 80 }, { n: 'czekanie przy pilnej zmianie', j: 'ms', cel: '<', prog: 250 }, { n: 'najdłuższe czekanie', j: 's', cel: '<', prog: 2.4 }],
  warianty: { 'zmiana natychmiast': async (lab) => mierz(lab, (t) => t), 'przepis': async (lab) => mierz(lab, (t, p) => Z.zmiana(t, p)) } };
