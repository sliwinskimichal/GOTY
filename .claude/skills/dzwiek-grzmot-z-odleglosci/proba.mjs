import { grzmot } from './kod.mjs';
import { SR, nowy, Szum, F } from '../dzwiek-klocki/kod.mjs';
const dl = (lab, x) => { const e = lab.obwiednia(x, 25), m = Math.max(...e); return e.filter((v) => v > m * .1).length * .025; };
const mierz = (lab, g) => { const a = g(150), b = g(4000); return [lab.srodek(lab.wytnij(a.dzwiek, 0, .5)) / lab.srodek(b.dzwiek), dl(lab, b.dzwiek), Math.abs(b.spoznienie - 4000 / 343), lab.db(lab.rms(lab.wytnij(a.dzwiek, 0, .3)) / lab.rms(b.dzwiek))]; };
export default { pytanie: 'Czy bliski piorun trzaska, a daleki długo dudni i spóźnia się po błysku?', miary: [{ n: 'jasność: 150 m do 4 km', j: 'razy', cel: '>', prog: 3 }, { n: 'długość dalekiego grzmotu', j: 's', cel: '>', prog: 2.5 }, { n: 'błąd spóźnienia', j: 's', cel: '<', prog: .5 }, { n: 'o ile bliski głośniejszy', j: 'dB', cel: '>', prog: 8 }],
  warianty: { 'ten sam szum, tylko ciszej': async (lab) => mierz(lab, (m) => { const o = nowy(3), S = new Szum(3), A = new F(); A.set(500, .7); for (let i = 0; i < o.length; i++) o[i] = A.lp(S.b_()) * Math.exp(-i / SR / .7) * 150 / m; return { dzwiek: o, spoznienie: 0 }; }), 'przepis': async (lab) => mierz(lab, (m) => grzmot(m, 2)) } };
