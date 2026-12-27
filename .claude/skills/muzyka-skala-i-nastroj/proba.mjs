import { SKALE, nuta } from './kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
const T = 146.83, akord = []; for (const f of [T / 2, T]) for (let h = 1; h <= 6; h++) akord.push([f * h, 1 / h]);
// Melodia spacerująca po stopniach skali nad dronem na tonice
const mierz = (lab, s) => { const R = los(9), S = SKALE[s].centy, b = lab.chropowatosc(akord); let k = 0, g = 0, n = 0, skok = 0; for (let i = 0; i < 400; i++) { k = Math.max(-3, Math.min(9, k + (R() < .5 ? -1 : 1) * (R() < .8 ? 1 : 2))); const f = nuta(s, k, T); g += lab.chropowatosc([...akord, ...[1, 2, 3, 4].map((h) => [f * h, .7 / h])]) - b; n++; } const kroki = S.map((c, i) => (S[i + 1] ?? 1200) - c); return [Math.max(...S.map((c) => Math.abs(c - Math.round(c / 100) * 100))), 100 * g / n, Math.max(...kroki)]; };
export default { pytanie: 'Czy skala brzmi własnym głosem, a nie jak pocztówka z pustyni, i czy nie zgrzyta z długim dźwiękiem w tle?', miary: [{ n: 'odległość od stroju zachodniego', j: 'centy', cel: '>', prog: 40 }, { n: 'zgrzyt melodii z dronem (×100)', cel: '<', prog: 25 }, { n: 'największy krok (300 to znak rozpoznawczy „orientu” z filmów)', j: 'centy', cel: '<', prog: 250 }],
  warianty: { 'hidżaz, jak w filmach': async (lab) => mierz(lab, 'hidzaz'), 'przepis: bayati': async (lab) => mierz(lab, 'bayati') } };
