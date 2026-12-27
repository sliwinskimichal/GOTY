import { szum, GLSL, zszyj, szew, wspolny } from './kod.mjs';
import { Wisior } from '../animacja-ruch-wtorny/kod.mjs';
const { sin, max, abs } = Math;
// Nagranie, którego nie da się policzyć wzorem: rzemień i sakwa na wietrze, 12 liczb na klatkę, 30 klatek na sekundę
export function nagranie(klatek, start = 90) { const W = [.35, .5, .7, .9].map((L, i) => new Wisior(L, { opor: .8 + i * .5 })), o = []; for (let i = 0; i < klatek + start; i++) { const t = i / 30, a = [5 * sin(t * 2.3) + 4 * sin(t * 5.1 + 1), 2.5 * sin(t * 3.7), 6 * sin(t * 1.7 + 2) + 3 * sin(t * 6.3)], q = W.flatMap((w) => [...w.krok(a, 1 / 30)]); if (i >= start) o.push(...q); } return Float32Array.from(o); }
const NA = 12, N = 120, Z = 24;
export const WAR = { ciecie: () => nagranie(N), tamiZpowrotem: () => { const d = nagranie(N / 2), o = new Float32Array(N * NA); for (let i = 0; i < N; i++) { const k = i < N / 2 ? i : N - 1 - i; o.set(d.subarray(k * NA, (k + 1) * NA), i * NA); } return o; }, przepis: () => zszyj(nagranie(N + Z), NA, N, Z) };
export const ocen = (w) => { const s = szew(WAR[w](), NA); return [max(...s), ...s]; };
export default { pytanie: 'Jak zrobić z nagrania pętlę, w której nie widać początku?',
  miary: [{ n: 'szew wobec zwykłej klatki (najgorszy z trzech: skok, prędkość, przyspieszenie)', j: '×', cel: '<', prog: 1.5 }, { n: 'skok położenia', j: '×' }, { n: 'skok prędkości', j: '×' }, { n: 'skok przyspieszenia', j: '×' }, { n: 'szum okresowy z wzoru: szew', j: '×' }, { n: 'ten sam szum w shaderze i w kodzie, różnica', j: '%' }],
  warianty: { 'nagranie ucięte': () => [...ocen('ciecie'), null, null], 'tam i z powrotem': () => [...ocen('tamiZpowrotem'), null, null],
    'przepis: zapas klatek spoza pętli': async (lab) => { const n = 180, d = Float32Array.from({ length: n }, (_, i) => szum(i / n, 7, 3) + .5 * szum(i / n, 15, 4)), g = await lab.licz(GLSL + 'void main(){ float x=(gl_FragCoord.x-.5)/180.; o=vec4(szumPetla(x,7,3)+.5*szumPetla(x,15,4)); }', { w: n, h: 1 }); let r = 0; for (let i = 0; i < n; i++) r = max(r, abs(g[i * 4] - d[i])); return [...ocen('przepis'), max(...szew(d, 1)), r * 100]; } } };
export { wspolny };
