import { glos } from './kod.mjs';
import { SR, krz, nowy, F, los } from '../dzwiek-klocki/kod.mjs';
const f = krz(0, 34, .7, 62, 1.6, 55, 3.2, 27), s = krz(0, 0, .25, .7, .8, 1.4, 2.2, .9, 3.2, 0), sek = 3.2;
const stala = (p) => glos({ sek: 1.2, f: () => 55, sila: () => 1, pasz: () => p, chryp: .1, oddech: .55, pod: .45, dl: 1.7, z: 3 });
const mierz = async (lab, x, zam, otw) => { const T = [], u = lab.wytnij(x, .6, 1.8); for (let q = 0; q < 1.2; q += .06) T.push(lab.srodek(lab.wytnij(u, q, q + .06), 2048)); return [lab.srodek(otw) / lab.srodek(zam), lab.rozrzut(T) / lab.srednia(T) * 100, (await lab.ucho(lab.norm(x))).spadek]; };
export default { pytanie: 'Czy ryk brzmi jak gardło, które się otwiera, i czy słychać go na telefonie?', miary: [{ n: 'jasność: pysk otwarty do zamkniętego', j: 'razy', cel: '>', prog: 1.5 }, { n: 'zmienność barwy w trakcie', j: '%', cel: '>', prog: 8 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 5 }],
  warianty: { 'piła przez filtr dolnoprzepustowy': async (lab) => { const pila = (dl, F0, S0) => { const o = nowy(dl), A = new F(); A.set(700, .8); let p = 0; for (let i = 0; i < o.length; i++) { p = (p + F0(i / SR) / SR) % 1; o[i] = A.lp(p * 2 - 1) * S0(i / SR); } return o; }; return mierz(lab, pila(sek, f, s), pila(1.2, () => 55, () => 1), pila(1.2, () => 55, () => 1)); },
    'przepis': async (lab) => mierz(lab, glos({ sek, f, sila: s, pasz: krz(0, .1, .6, 1, 2, .8, 3.2, .1), chryp: .10, oddech: .55, pod: .45, dl: 1.7, z: 3 }), stala(.05), stala(1)) } };
