import { oddal } from './kod.mjs';
import { SR } from '../dzwiek-klocki/kod.mjs';
import { klekot } from '../dzwiek-klekot-plytek/kod.mjs';
const x = klekot(1, () => 50, 4), trzask = new Float32Array(4000).map((_, i) => Math.exp(-i / 200)), pocz = (o) => { let m = 0, k = 0; o.forEach((v, i) => { if (Math.abs(v) > m) { m = Math.abs(v); k = i; } }); return k / SR; }, D = [12, 60, 200, 600];
const mierz = (lab, g) => { const O = D.map((m) => g(x, m)); return [lab.srodek(O[0]) / lab.srodek(O[3]), Math.max(...D.map((m, i) => Math.abs(pocz(g(trzask, m)) - m / 343))) * 1000, lab.zgodne(O.map((o) => -lab.rms(o)), D)]; };
export default { pytanie: 'Czy po samej barwie słychać, że coś jest daleko?', miary: [{ n: 'jasność z 12 m do jasności z 600 m', j: 'razy', cel: '>', prog: 2 }, { n: 'błąd opóźnienia dźwięku', j: 'ms', cel: '<', prog: 8 }, { n: 'kolejność głośności zgodna z odległością', cel: '>', prog: .99 }],
  warianty: { 'tylko ciszej': async (lab) => mierz(lab, (x, m) => x.map((v) => v * 12 / m)), 'przepis': async (lab) => mierz(lab, oddal) } };
