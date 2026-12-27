import { wiatr } from './kod.mjs';
import { SR, krz, nowy, los } from '../dzwiek-klocki/kod.mjs';
const v = krz(0, .15, 5, 1, 8, .9, 12, .2), mierz = async (lab, x) => { const V = [], J = []; for (let t = 0; t < 12; t++) { V.push(v(t + .5)); J.push(lab.srodek(lab.wytnij(x, t, t + 1))); } return [lab.zgodne(J, V), lab.udzial(x, 6000, 22050), (await lab.ucho(lab.norm(x))).spadek]; };
export default { pytanie: 'Czy z samej barwy wiatru słychać prędkość, gdy jazda przyspiesza i zwalnia?', miary: [{ n: 'zgodność jasności z prędkością', cel: '>', prog: .8 }, { n: 'syk powyżej 6 kHz', j: '%', cel: '<', prog: 15 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 6 }],
  warianty: { 'biały szum, zmienna głośność': async (lab) => { const o = nowy(12), R = los(4); for (let i = 0; i < o.length; i++) o[i] = (R() * 2 - 1) * v(i / SR) * .4; return mierz(lab, o); }, 'przepis': async (lab) => mierz(lab, wiatr(12, v, 5)) } };
