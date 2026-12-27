import { dostroj, OPORY } from './kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
const D = 146.83, akord = []; for (const [f, a] of [[D / 2, .8], [D, 1], [D * 1.5, .5]]) for (let h = 1; h <= 5; h++) akord.push([f * h, a / h]);
const F = (() => { const R = los(12); return Array.from({ length: 300 }, () => 180 * Math.pow(2, R() * 2.2)); })();
const mierz = (lab, g) => { const b = lab.chropowatosc(akord), v = F.map((f) => { const q = g(f), s = [1, 2, 3].map((h) => [q * h, .6 / h]); return lab.chropowatosc([...akord, ...s]) - b; }); return [100 * lab.srednia(v), 100 * [...v].sort((x, y) => x - y)[270], lab.srednia(F.map((f) => Math.abs(lab.centy(g(f), f))))]; };
export default { pytanie: 'Czy efekty przestają zgrzytać z muzyką, gdy dostaną jej skalę?', miary: [{ n: 'zgrzyt z trwającym akordem, średnio (×100)', cel: '<', prog: 8.5 }, { n: 'zgrzyt najgorszej dziesiątej części (×100)' }, { n: 'przesunięcie od pierwotnej wysokości', j: 'centy', cel: '<', prog: 200 }],
  warianty: { 'wysokość losowa': async (lab) => mierz(lab, (f) => f), 'cała skala': async (lab) => mierz(lab, (f) => dostroj(f)), 'przepis: opory skali': async (lab) => mierz(lab, (f) => dostroj(f, D, OPORY)) } };
