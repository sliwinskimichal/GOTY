import { klekot } from './kod.mjs';
import { SR, TAU, nowy } from '../dzwiek-klocki/kod.mjs';
const mierz = async (lab, x) => { const e = lab.obwiednia(x, 2), r = (await lab.ucho(lab.norm(x))); return [lab.powtarza(e, 6, 100), lab.kurtoza(x), r.spadek]; };
export default { pytanie: 'Czy łuski terkoczą nierówno jak żywe, czy jak zapętlona próbka?', miary: [{ n: 'powtarzalność rytmu (1 = pętla)', cel: '<', prog: .3 }, { n: 'suchość stuknięć (spiczastość)', cel: '>', prog: 10 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 4 }],
  warianty: { 'równe stuknięcia': async (lab) => { const o = nowy(2.1); for (let t = 0; t < 2; t += 1 / 40) { const i0 = Math.floor(t * SR); for (let i = 0; i < 900 && i0 + i < o.length; i++) o[i0 + i] += .6 * Math.sin(TAU * 1800 * i / SR) * Math.exp(-i / SR / .006); } return mierz(lab, o); }, 'przepis': async (lab) => mierz(lab, klekot(2, () => 40, 4)) } };
