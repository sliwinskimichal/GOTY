import { BRUZDA } from '../piasek-bruzda-z-walami/kod.mjs';
import { WZORY } from '../piasek-klocki-wzorow/kod.mjs';
import { ZASYP, KROK, Kroki } from './kod.mjs';
const N = 96, PX = .12, START = async (lab) => lab.licz(WZORY + BRUZDA + `void main(){ o=vec4(bruzda((gl_FragCoord.x-.5*R.x)*${PX},1.6,.7).x); }`, { w: N, h: 8 });
const F = ZASYP + `uniform sampler2D uH; void main(){ o=vec4(zasyp(uH,ivec2(gl_FragCoord.xy),vec2(1,0),${PX},${KROK},5.)); }`;
const przekroj = (d) => Array.from({ length: N }, (_, x) => d[(3 * N + x) * 4]), suma = (h) => h.reduce((a, b) => a + Math.abs(b), 0);
const wynik = (lab, S, W) => { const [a, b, c] = W.map(suma), s = suma(S), m = W[1]; let l = 0, p = 0; for (let x = 0; x < N; x++) { const u = Math.max(0, -S[x]) - Math.max(0, -m[x]); if (x < N / 2) l += u; else p += u; } let st = 0; for (let x = 1; x < N; x++) st = Math.max(st, Math.abs(m[x] - m[x - 1]) / PX); return [100 * (Math.max(a, b, c) - Math.min(a, b, c)) / s, l / p, Math.atan(st) * 180 / Math.PI, 100 * b / s]; };
const FPS = [30, 60, 120], CZAS = 2.5;
export default { pytanie: 'Czy ślad znika tak samo przy 30 i 120 klatkach i od właściwej strony?', miary: [{ n: 'różnica między 30, 60 a 120 klatkami', j: '%', cel: '<', prog: 2 }, { n: 'przybyło piasku pod zawietrzną ścianą względem przeciwnej', j: '×', cel: '>', prog: 1.4 }, { n: 'najstromsza ściana', j: '°', cel: '<', prog: 35 }, { n: 'zostało ze śladu po 2,5 s', j: '%' }],
  warianty: { 'mnożenie przez 0,985 w każdej klatce': async (lab) => { const S = przekroj(await START(lab)); return wynik(lab, S, FPS.map((f) => S.map((v) => v * .985 ** (f * CZAS)))); },
    'przepis': async (lab) => { const s0 = await START(lab), S = przekroj(s0), W = []; for (const f of FPS) { const k = Kroki(); let d = s0; for (let i = 0; i < f * CZAS; i++) for (let n = k(1 / f); n > 0; n--) d = await lab.licz(F, { w: N, h: 8, tek: { uH: { w: N, h: 8, dane: d, ostro: true, zawin: false } } }); W.push(przekroj(d)); } return wynik(lab, S, W); } } };
