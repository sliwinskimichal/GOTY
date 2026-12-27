import { wokolStawu, wokolOsi } from './kod.mjs';
import { KRZYWE } from '../animacja-krzywe-ruchu/kod.mjs';
import { model, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
const { hypot, max, min, acos } = Math, d = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), sub = (a, b) => a.map((v, i) => v - b[i]);
// Zadania: ręka z pozycji luźnej przy udzie do liny, do czoła (zasłania oczy), za plecy po sakwę, w górę na znak; głowa z lewej na prawą; kamera z przodu jeźdźca za jego plecy
export async function zadania() { const { J } = model(), S = J.S, P = dosiad(J, POZY6.jazda).K, bark = S.barkP, udo = [.30, .86, .06], Z = []; const reka = (n, a, b, przez, w) => Z.push({ n, a, b, staw: bark, przez, w, reka: true });
  reka('ręka do liny', udo, sub(P[12].o, sub(P[5].o, bark)), [1, 0, 0], .1); reka('ręka do czoła', udo, [.10, 1.66, .17], [1, 0, 0], .25); reka('ręka po sakwę na plecach', sub(P[12].o, sub(P[5].o, bark)), [.24, 1.16, -.24], [1, 0, 0], .45); reka('ręka w górę na znak', udo, [.30, 1.98, .08], [.8, 0, .6], .1);
  Z.push({ n: 'głowa z lewej na prawą', a: [-.75, 1.70, .55], b: [.75, 1.66, .55], staw: [0, 1.62, 0] }); Z.push({ n: 'kamera z tytułu do jazdy', a: [3.4, 3.2, 7.4], b: [-2.6, 6.8, -16.6], staw: [0, 1.4, 0], kam: true }); return { Z }; }
const pros = (z, t) => z.a.map((v, i) => v + (z.b[i] - v) * t);
export const WAR = { prosta: pros, promien: (z, t) => { const p = sub(pros(z, t), z.staw), r = hypot(...p) || 1e-6, R = d(z.a, z.staw) + (d(z.b, z.staw) - d(z.a, z.staw)) * t; return z.staw.map((v, i) => v + p[i] / r * R); }, przepis: (z, t) => (z.kam ? wokolOsi(z.a, z.b, z.staw, t, { unies: 1.2, rmin: 7 }) : wokolStawu(z.a, z.b, z.staw, t, { przez: z.przez, wychyl: z.w || 0 })) };
export async function ocen(w) { const { Z } = await zadania(), f = WAR[w]; let skr = [], nier = []; for (const z of Z) { const ra = d(z.a, z.staw), rb = d(z.b, z.staw); let mn = 1e9, pred = [], pop = null; for (let i = 0; i <= 60; i++) { const t = KRZYWE.siega(i / 60), p = f(z, t), r = d(p, z.staw), R = ra + (rb - ra) * t; mn = min(mn, r / R); if (pop) pred.push(acos(max(-1, min(1, sub(p, z.staw).reduce((s, v, k) => s + v * (pop[k] - z.staw[k]), 0) / r / d(pop, z.staw))))); pop = p; }
    // równy ruch kątowy: największa prędkość kątowa wobec tej, którą daje sama krzywa
    const c = pred.reduce((s, v) => s + v, 0); let naj = 0; for (let i = 0; i < 60; i++) naj = max(naj, pred[i] / c / (KRZYWE.siega((i + 1) / 60) - KRZYWE.siega(i / 60) + .004)); skr.push((1 - mn) * 100); nier.push(naj); }
  return [skr.reduce((a, b) => a + b, 0) / skr.length, max(...skr), Math.max(...nier), Z.reduce((s, z) => { if (!z.kam) return s; let m = 1e9; for (let i = 0; i <= 200; i++) m = min(m, d(f(z, i / 200), z.staw)); return m; }, 0), skr, nier]; }
export default { pytanie: 'Co psuje się w połowie drogi, gdy między dwiema pozami idziemy po prostej?',
  miary: [{ n: 'ręka, głowa i kamera skracają się w połowie drogi (średnio z 6 ruchów)', j: '%', cel: '<', prog: 3 }, { n: 'najgorszy z sześciu', j: '%', cel: '<', prog: 5 }, { n: 'szarpnięcie obrotu w środku drogi (1 = równo)', j: '×', cel: '<', prog: 1.5 }, { n: 'kamera najbliżej bohatera', j: 'm', cel: '>', prog: 6 }],
  warianty: { 'po prostej': async () => (await ocen('prosta')).slice(0, 4), 'po prostej, z poprawioną długością': async () => (await ocen('promien')).slice(0, 4), 'przepis: kąt, promień i wysokość osobno': async () => (await ocen('przepis')).slice(0, 4) } };
