import { dron } from './kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
const mierz = async (lab, x) => { const e = lab.obwiednia(x, 500).map((v) => 20 * Math.log10(v + 1e-5)), s = [...e].sort((a, b) => a - b), g = s[Math.floor(s.length * .95)], u = await lab.ucho(x); let c = 0, m = 0; for (const v of e) { c = v > g - 12 ? c + .5 : 0; m = Math.max(m, c); } return [g - s[Math.floor(s.length * .3)], 100 * e.filter((v) => v < g - 22).length / e.length, m, u.spadek]; };
export default { pytanie: 'Czy długi dźwięk w tle żyje i czasem milknie, zamiast wisieć bez końca?', miary: [{ n: 'zmiana głośności w ciągu minuty', j: 'dB', cel: '>', prog: 8 }, { n: 'cisza', j: '% czasu', cel: '>', prog: 12 }, { n: 'najdłużej bez przerwy', j: 's', cel: '<', prog: 26 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 8 }],
  warianty: { 'stały dźwięk': async (lab) => mierz(lab, wydma(73.42, 60, () => .8, 5)), 'przepis': async (lab) => mierz(lab, dron(60)) } };
