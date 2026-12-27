import { ogranicz } from './kod.mjs';
import { SR, TAU, nowy } from '../dzwiek-klocki/kod.mjs';
const T = [55, 220, 880, 2217], we = () => { const o = nowy(2); for (let i = 0; i < o.length; i++) { const t = i / SR, g = t > .5 && t < 1.5 ? 1 : .35; o[i] = g * (.85 * Math.sin(TAU * 55 * t) + .35 * Math.sin(TAU * 220 * t) + .3 * Math.sin(TAU * 880 * t) + .15 * Math.sin(TAU * 2217 * t)); } return o; };
const brud = (lab, x) => { const n = 16384, P = lab.moc(lab.wytnij(x, .7, 1.4), n), hz = SR / n; let a = 0, b = 0; for (let i = 4; i < P.length; i++) { const f = i * hz; if (T.some((q) => Math.abs(q - f) < 14)) b += P[i]; else a += P[i]; } return 100 * Math.sqrt(a / b); };
const szczyt = (x) => x.reduce((a, v) => Math.max(a, Math.abs(v)), 0), mierz = (lab, x) => [brud(lab, x), szczyt(x), lab.db(lab.rms(lab.wytnij(x, 1.7, 2)) / lab.rms(lab.wytnij(we(), 1.7, 2)))];
export default { pytanie: 'Czy głośny moment mieści się w skali bez brudnych dodatków?', miary: [{ n: 'zniekształcenia w głośnym miejscu', j: '%', cel: '<', prog: 2 }, { n: 'szczyt', cel: '<', prog: .8801 }, { n: 'ściszenie 0,2 s po głośnym miejscu', j: 'dB', cel: '>', prog: -1.5 }],
  warianty: { 'obcinanie funkcją tanh': async (lab) => mierz(lab, we().map((v) => Math.tanh(v * 1.4) * .88)), 'przepis': async (lab) => { const L = we(), R = we(); ogranicz(L, R); return mierz(lab, L); } } };
