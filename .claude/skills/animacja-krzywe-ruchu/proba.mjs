import { KRZYWE, CSS, dobierz } from './kod.mjs';
// Wzorce liczone krok po kroku z przyczyny ruchu, nie z naszych wzorów. Każdy zwraca tor 0…1 w czasie 0…1
const tor = (f, n = 200) => { const y = f(); const o = []; for (let i = 0; i <= n; i++) o.push(y[Math.round(i / n * (y.length - 1))]); const a = o[0], b = o[n]; return o.map((v) => (v - a) / (b - a)); };
const H = 1e-3;
export const WZORCE = {
  // blok 0,8 m spada z wieży 18 m, opór powietrza dla piaskowca 2200 kg/m³
  kamienSpada: [{ spada: true }, () => { let y = 18, v = 0; const o = []; const k = .5 * 1.2 * 1.05 / (2200 * .8); while (y > 0) { v += (9.81 - k * v * v) * H; y -= v * H; o.push(18 - y); } return o; }],
  // głaz sunie po piasku i staje: tarcie suche, współczynnik 0,55
  glazSunie: [{ wPiasku: true }, () => { let x = 0, v = 9; const o = []; while (v > 0) { v -= .55 * 9.81 * H; x += v * H; o.push(x); } return o; }],
  // bryła wyrzucona w górę do najwyższego punktu
  bryzgWGore: [{ wPiasku: true }, () => { let y = 0, v = 14; const o = []; while (v > 0) { v -= (9.81 + .004 * v * v) * H; y += v * H; o.push(y); } return o; }],
  // obłok pyłu w powietrzu: prędkość gaśnie proporcjonalnie, patrzymy 2,4 s
  pyl: [{ wPowietrzu: true }, () => { let x = 0, v = 6; const o = []; for (let t = 0; t < 2.4; t += H) { v -= v / .6 * H; x += v * H; o.push(x); } return o; }],
  // ręka sięga po linę: mięsień wybiera ruch o najmniejszym szarpnięciu; rozwiązujemy to zadanie numerycznie, bez znajomości wzoru
  reka: [{ cialo: true }, () => { const n = 40, N = n + 1, w = Array.from({ length: N + 6 }, () => new Float64Array(N + 7)); for (let i = 0; i + 3 <= n; i++) { const c = [-1, 3, -3, 1]; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) w[i + a][i + b] += c[a] * c[b]; }
    [[[0, 1]], [[1, 1], [0, -1]], [[2, 1], [1, -2], [0, 1]], [[n, 1]], [[n, 1], [n - 1, -1]], [[n, 1], [n - 1, -2], [n - 2, 1]]].forEach((r, k) => { for (const [i, v] of r) { w[N + k][i] += v; w[i][N + k] += v; } }); w[N + 3][N + 6] = 1; const M = N + 6; for (let i = 0; i < M; i++) { let p = i; for (let j = i; j < M; j++) if (Math.abs(w[j][i]) > Math.abs(w[p][i])) p = j; [w[i], w[p]] = [w[p], w[i]]; for (let j = 0; j < M; j++) if (j !== i) { const q = w[j][i] / w[i][i]; if (q) for (let k = i; k <= M; k++) w[j][k] -= q * w[i][k]; } } return Array.from({ length: N }, (_, i) => w[i][M] / w[i][i]); }],
};
const blad = (y, f) => Math.max(...y.map((v, i) => Math.abs(v - f(i / (y.length - 1))))) * 100;
const pol = (f) => { let t = 0; while (f(t) < .5) t += .001; return t; };
const EIO = (t) => t * t * (3 - 2 * t);
// wyb(opis przyczyny) → krzywa
export function ocen(wyb) { const b = Object.values(WZORCE).map(([o, f]) => blad(tor(f), wyb(o))); return [b.reduce((a, c) => a + c, 0) / b.length, Math.max(...b), pol(wyb({ palec: true })) * 250]; }
// Czy zapis w CSS robi w przeglądarce to samo, co funkcja w kodzie
export async function wCss(lab, css = CSS) { const s = await lab.strona(100, 100, { dpr: 1 }), o = {}; for (const [k, c] of Object.entries(css)) { const y = await s.evaluate((c) => { const d = document.body.appendChild(document.createElement('div')); d.style.cssText = 'position:absolute;left:0'; const a = d.animate([{ transform: 'translateX(0px)' }, { transform: 'translateX(1000px)' }], { duration: 1000, easing: c, fill: 'both' }); a.pause(); const r = []; for (let i = 0; i <= 100; i++) { a.currentTime = i * 10; r.push(new DOMMatrix(getComputedStyle(d).transform).m41 / 1000); } d.remove(); return r; }, c); o[k] = Math.max(...y.map((v, i) => Math.abs(v - KRZYWE[k](i / 100)))) * 100; } return o; }
export default { pytanie: 'Czy jedna ładna krzywa wystarczy do wszystkiego, czy trzeba ją dobierać do przyczyny ruchu?',
  miary: [{ n: 'największa niezgodność z fizyką i ciałem, średnio z 5 ruchów', j: '% drogi', cel: '<', prog: 3 }, { n: 'najgorszy z pięciu', j: '% drogi', cel: '<', prog: 5 }, { n: 'panel po dotknięciu: połowa drogi widoczna po', j: 'ms z 250', cel: '<', prog: 60 }, { n: 'największa różnica między CSS a kodem', j: '% drogi', cel: '<', prog: 3 }],
  warianty: { 'wszystko równo': async () => [...ocen(() => KRZYWE.jednostajnie), 0], 'wszystko miękko na obu końcach': async () => [...ocen(() => EIO), 0], 'przepis: krzywa z przyczyny': async (lab) => [...ocen((o) => KRZYWE[dobierz(o)]), Math.max(...Object.values(await wCss(lab)))] } };
