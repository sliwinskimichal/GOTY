import { menu, final } from './kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { SR } from '../dzwiek-klocki/kod.mjs';
// Szew: nagły skok głośności na złączeniu pętli (po 0,12 s z obu stron). Powolna zmiana to muzyka, nie szew.
const szew = (lab, x) => { const n = SR * .12 | 0, a = x.slice(-n), b = x.slice(0, n), g = (v) => 20 * Math.log10(lab.rms(v) + 1e-6); return Math.abs(g(a) - g(b)); };
export default { pytanie: 'Czy menu i finał to ten sam temat w dwóch różnych skalach, a pętla menu nie ma szwu?', miary: [{ n: 'finał głośniejszy od menu', j: 'LU', cel: '>', prog: 5 }, { n: 'szew pętli menu', j: 'dB', cel: '<', prog: 3 }, { n: 'zakres głośności menu', j: 'LU', cel: '>', prog: 3 }, { n: 'strata finału na telefonie', j: 'LU', cel: '<', prog: 4 }],
  warianty: { 'jedna pętla do wszystkiego': async (lab) => { const x = wydma(73.42, 12, (t) => Math.min(1, t / 2), 3), u = await lab.ucho(x); return [0, szew(lab, x), u.zakres, u.spadek]; }, 'przepis': async (lab) => { const m = menu(), f = final(), a = await lab.ucho(m.L, m.R), b = await lab.ucho(f.L, f.R); return [b.lufs - a.lufs, szew(lab, m.L), a.zakres, b.spadek]; } } };
