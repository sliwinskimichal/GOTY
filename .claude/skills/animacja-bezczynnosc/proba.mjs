import { Bezczynnosc } from './kod.mjs';
const { sin, hypot, max, min, abs, exp } = Math;
// Ruch części ciała w pikselach na ekranie tytułowym: 115 px CSS na metr postaci, jak w grze. Wektor: pierś w górę, biodra w bok i w przód, bark w bok od obrotu tułowia, nos w bok i w dół, dłoń w górę
const PX = 115, wekt = (o) => [o.barki * PX, o.biodra[0] * PX, o.biodra[1] * PX * .5, o.tulow * .20 * PX, (o.glowa[0] - 0) * .11 * PX, o.glowa[1] * .11 * PX, (o.gest ? o.gest.sila * .45 * PX : 0)];
// szum z gry: gładkie losowe wartości raz na jednostkę czasu
const h = (n, k) => { const x = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }, szum = (t, k) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return h(i, k) * (1 - u) + h(i + 1, k) * u; };
export const WAR = {
  petla: () => (t) => { const f = t % 4 / 4 * 6.2832; return { barki: .014 * (.5 - .5 * Math.cos(f)), biodra: [.012 * sin(f), 0], tulow: .02 * sin(f), glowa: [.05 * sin(f), .02 * Math.cos(f)] }; },
  // to, co robi dziś jeździec: oddech z sinusa, dwa drobne szumy i spojrzenie wahające się z okresem 28 s
  dzis: () => (t) => ({ barki: sin(t * 1.9) * .012 * .3 + szum(t * 7, 3) * .0024, biodra: [szum(t * .7, 1) * .012, 0], tulow: 0, glowa: [.35 + sin(.22 * t) * .55, 0] }),
  przepis: (z = 3) => { const b = new Bezczynnosc(z); let o = 0; return (t) => { const r = b.krok(t - o); o = t; return r; }; } };
export function ocen(w, z) { const f = WAR[w](z), dt = 1 / 30, N = 3600, V = []; for (let i = 1; i <= N; i++) V.push(wekt(f(i * dt))); const d = (a, b) => { let s = 0; for (let q = 0; q < 7; q++) s += (a[q] - b[q]) ** 2; return Math.sqrt(s); };
  // nowość: w ilu sekundach drugiej minuty postać pokazuje układ ciała, którego wcześniej nie było (ponad 2 px od każdego poprzedniego)
  let nowe = 0; for (let s = 60; s < 120; s++) { let m = 0; for (let i = s * 30; i < (s + 1) * 30; i += 5) { let b = 1e9; for (let j = 0; j < i - 30; j += 3) b = min(b, d(V[i], V[j])); m = max(m, b); } if (m > 2) nowe++; }
  // martwy czas: nic nie rusza się szybciej niż 1,5 px na sekundę
  let mart = 0, naj = 0, cis = 0; for (let i = 1; i < N; i++) { const v = d(V[i], V[i - 1]) / dt; if (v < 1.5) { mart++; cis++; } else cis = 0; naj = max(naj, cis * dt); }
  // jak bardzo druga minuta jest powtórką: największe podobieństwo do samej siebie po 2–40 s
  const m = [0, 1, 2, 3, 4, 5, 6].map((q) => V.reduce((s, v) => s + v[q], 0) / N); let r = 0; for (let L = 60; L < 1200; L += 3) { let a = 0, b = 0, c = 0; for (let i = L; i < N; i += 3) for (let q = 0; q < 7; q++) { const x = V[i][q] - m[q], y = V[i - L][q] - m[q]; a += x * y; b += x * x; c += y * y; } r = max(r, a / Math.sqrt(b * c)); }
  const am = V.map((v) => abs(v[1])).sort((a, b) => a - b)[Math.floor(N * .95)] / PX * 100; return [nowe / 60 * 100, r * 100, mart / N * 100, naj, am]; }
const sr = (w) => { const R = [1, 2, 3, 5, 8].map((z) => ocen(w, z)); return R[0].map((_, i) => R.reduce((s, r) => s + r[i], 0) / R.length); };
export default { pytanie: 'Co odróżnia żywą postać, która stoi, od posągu i od pętli?',
  miary: [{ n: 'sekundy drugiej minuty, w których widać coś nowego', j: '%', cel: '>', prog: 25 }, { n: 'podobieństwo do siebie sprzed 2–40 s', j: '%', cel: '<', prog: 60 }, { n: 'martwy czas: nic się nie rusza', j: '%', cel: '<', prog: 15 }, { n: 'najdłuższa cisza', j: 's', cel: '<', prog: 1.5 }, { n: 'biodra wychylone w bok (95%)', j: 'cm', cel: '<', prog: 6 }],
  warianty: { 'pętla czterosekundowa': () => ocen('petla'), 'oddech i szum, jak dziś': () => ocen('dzis'), 'przepis: cztery czynności, każda w swoim czasie': () => sr('przepis') } };
