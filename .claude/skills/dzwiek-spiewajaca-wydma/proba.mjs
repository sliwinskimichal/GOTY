import { wydma } from './kod.mjs';
import { SR, TAU, nowy, krz } from '../dzwiek-klocki/kod.mjs';
const mo = krz(0, 0, 1, 1, 5, 1, 6, 0), mierz = async (lab, x) => { const e = lab.obwiednia(lab.wytnij(x, 1, 5), 60); return [(await lab.ucho(lab.norm(x))).spadek, 100 * lab.rozrzut(e) / lab.srednia(e), Math.abs(lab.centy(lab.ton(lab.wytnij(x, 2, 2.4), 60, 90), 73.42))]; };
export default { pytanie: 'Czy niski pomruk wydmy słychać na telefonie i czy żyje?', miary: [{ n: 'strata na telefonie', j: 'dB', cel: '<', prog: 8 }, { n: 'dudnienie (zmienność głośności)', j: '%', cel: '>', prog: 10 }, { n: 'błąd wysokości', j: 'centy', cel: '<', prog: 25 }],
  warianty: { 'jeden niski sinus': async (lab) => { const o = nowy(6); for (let i = 0; i < o.length; i++) o[i] = Math.sin(TAU * 73.42 * i / SR) * mo(i / SR); return mierz(lab, o); }, 'przepis': async (lab) => mierz(lab, wydma(73.42, 6, mo)) } };
