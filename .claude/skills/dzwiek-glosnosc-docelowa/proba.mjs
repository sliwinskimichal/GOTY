import { wyrownaj } from './kod.mjs';
import { SR, krz, nowy } from '../dzwiek-klocki/kod.mjs';
import { wiatr } from '../dzwiek-wiatr-predkosci/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { klekot } from '../dzwiek-klekot-plytek/kod.mjs';
import { uderzenie } from '../dzwiek-warstwy-uderzenia/kod.mjs';
const bum = nowy(6); [0, 1.5, 3, 4.5].forEach((t, k) => uderzenie({ z: k + 1 }).forEach((v, i) => { const j = Math.round(t * SR) + i; if (j < bum.length) bum[j] += v; }));
const N = [wiatr(6, krz(0, .2, 3, 1, 6, .3), 5), wydma(73.42, 6, () => 1), klekot(6, () => 30, 3), bum], mierz = async (lab, g) => { const W = []; for (const x of N) W.push(await lab.ucho(...g(x))); return [Math.max(...W.map((w) => Math.abs(w.lufs + 17))), Math.max(...W.map((w) => w.szczyt)), Math.max(...W.map((w) => w.lufs)) - Math.min(...W.map((w) => w.lufs))]; };
export default { pytanie: 'Czy cztery bardzo różne miejsca gry wychodzą z tą samą głośnością?', miary: [{ n: 'największe odejście od −17 LUFS', j: 'LU', cel: '<', prog: .7 }, { n: 'szczyt', j: 'dBFS', cel: '<', prog: -1 }, { n: 'różnica między najgłośniejszym a najcichszym', j: 'LU', cel: '<', prog: 1 }],
  warianty: { 'wyrównanie do szczytu': async (lab) => mierz(lab, (x) => { const y = lab.norm(x, .84); return [y, y]; }), 'przepis': async (lab) => mierz(lab, (x) => { const r = wyrownaj(x, x); return [r.L, r.R]; }) } };
