import { tlo } from './kod.mjs';
import { SR, nowy } from '../dzwiek-klocki/kod.mjs';
import { wiatr } from '../dzwiek-wiatr-predkosci/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { beben } from '../dzwiek-beben-blona/kod.mjs';
const TU = 3, B = (() => { const a = wiatr(5, () => .8, 3), b = wydma(73.42, 5, () => 1), o = nowy(5); for (let i = 0; i < o.length; i++) o[i] = a[i] * .5 + b[i] * .25; return o; })(), U = beben(58, 1.6, { wyb: .7, sz: 1.2, op: .4 });
const mierz = (lab, g) => { const o = nowy(5); let br = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, q = g(t); if (q < .5) br++; o[i] = B[i] * q * .5; } const s = o.slice(); const i0 = TU * SR; for (let i = 0; i < U.length; i++) o[i0 + i] += U[i] * .8; const sz = o.reduce((a, v) => Math.max(a, Math.abs(v)), 0); return [lab.db(lab.rms(o, i0, i0 + .15 * SR) / lab.rms(o, i0 - .28 * SR, i0 - .01 * SR)), br / SR, sz]; };
export default { pytanie: 'Czy to samo uderzenie wydaje się większe, gdy tuż przed nim robi się cicho?', miary: [{ n: 'skok głośności w chwili uderzenia', j: 'dB', cel: '>', prog: 25 }, { n: 'jak długo tło jest ściszone', j: 's', cel: '<', prog: 1.3 }, { n: 'szczyt nagrania' }],
  warianty: { 'tło gra dalej': async (lab) => mierz(lab, () => 1), 'przepis': async (lab) => mierz(lab, (t) => tlo(t, TU)) } };
