import { piasek } from './kod.mjs';
import { SR, krz, nowy, Szum, F } from '../dzwiek-klocki/kod.mjs';
const m = krz(0, .1, 1, 1, 3, .1), mierz = async (lab, x) => [lab.kurtoza(lab.wytnij(x, .5, 2)), lab.srodek(x), (await lab.ucho(lab.norm(x))).spadek];
export default { pytanie: 'Czy słychać pojedyncze ziarna, czy szum telewizora?', miary: [{ n: 'ziarnistość (spiczastość, szum = 3)', cel: '>', prog: 8 }, { n: 'środek widma', j: 'Hz', cel: '>', prog: 2500 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 4 }],
  warianty: { 'szum przez filtr': async (lab) => { const o = nowy(3), S = new Szum(6), A = new F(); A.set(3300, 1.2); for (let i = 0; i < o.length; i++) o[i] = A.bp(S.b_()) * m(i / SR); return mierz(lab, o); }, 'przepis': async (lab) => mierz(lab, piasek(3, m, 6)) } };
