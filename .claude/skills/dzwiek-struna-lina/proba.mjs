import { struna } from './kod.mjs';
import { SR, nowy, los } from '../dzwiek-klocki/kod.mjs';
const N = [110, 146.83, 220, 293.66, 440, 587.33];
const mierz = async (lab, g) => { const e = N.map((f) => Math.abs(lab.centy(lab.ton(lab.wytnij(g(f), .15, .6), f * .8, f * 1.25), f))), a = g(146.83, .5), b = g(146.83, .08); return [Math.max(...e), 100 * Math.abs(lab.srodek(b) / lab.srodek(a) - 1), (await lab.ucho(lab.norm(a))).spadek]; };
export default { pytanie: 'Czy struna stroi i czy słychać, gdzie została szarpnięta?', miary: [{ n: 'największy błąd stroju', j: 'centy', cel: '<', prog: 4 }, { n: 'zmiana barwy z miejscem szarpnięcia', j: '%', cel: '>', prog: 8 }, { n: 'strata na telefonie', j: 'dB', cel: '<', prog: 5 }],
  warianty: { 'podstawowy Karplus–Strong': async (lab) => mierz(lab, (f) => { const P = Math.round(SR / f), B = new Float32Array(P), R = los(7), o = nowy(1.5); for (let i = 0; i < P; i++) B[i] = R() * 2 - 1; let w = 0; for (let i = 0; i < o.length; i++) { const y = B[w], q = (w + 1) % P; B[w] = .5 * (y + B[q]) * .996; w = q; o[i] = y; } return o; }), 'przepis': async (lab) => mierz(lab, (f, poz) => struna(f, 1.5, { poz })) } };
