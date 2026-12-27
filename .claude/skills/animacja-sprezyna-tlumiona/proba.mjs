import { nastaw, krok, krokW, krokKata, dociag } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
const CZAS = .35;
// Każdy wariant ma ten sam czas dojścia do 90% przy 60 klatkach. f() zwraca (cel, dt, jedzie) → wartość
export const WAR = {
  klatka: () => { const s = { x: 0 }, a = 1 - .1 ** (1 / (CZAS * 60)); return (c) => (s.x += (c - s.x) * a); },
  dzis: () => { const s = { x: 0 }, k = Math.log(10) / CZAS; return (c, dt) => (s.x = c + (s.x - c) * Math.exp(-k * dt)); },
  kroki: () => { const s = { x: 0, v: 0 }, { w } = nastaw(CZAS); return (c, dt) => { s.v += (w * w * (c - s.x) - 2 * w * s.v) * dt; return (s.x += s.v * dt); }; },
  przepis: () => { const s = { x: 0, v: 0 }, n = nastaw(CZAS); return (c, dt, j) => krok(s, c, n, dt, { jedzie: j }); },
};
// chwile kolejnych klatek: stałe Hz albo telefon, który przycina (co 40. klatka trwa 100 ms)
const klatki = (hz, T, przyc = 0) => { const t = [0]; let i = 0; while (t[t.length - 1] < T) t.push(t[t.length - 1] + (przyc && ++i % przyc === 0 ? .1 : 1 / hz)); return t; };
const tor = async () => { const r = await przejazd({ od: 14, ile: 50 }), N = r.n, p = new Float64Array(N); for (let i = 0; i < N; i++) p[i] = r.k[i * 9 + 2]; return (t) => { const f = Math.max(0, Math.min(N - 1.001, t / r.dt)), i = f | 0, u = f - i; return p[i] + (p[i + 1] - p[i]) * u; }; };
// odstęp od głowy czerwia w chwilach t, gdy coś (kamera, pasażer, dźwięk) za nią jedzie
function jazda(w, S, T) { const f = WAR[w](), s0 = S(0), o = []; for (let i = 1; i < T.length; i++) { const c = S(T[i]) - s0; o.push([T[i], c - f(c, T[i] - T[i - 1], true)]); } return o; }
const wsp = (o, t) => { let i = o.findIndex((q) => q[0] >= t); if (i < 1) i = 1; const a = o[i - 1], b = o[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
export async function ocen(w) { const S = await tor(), T = 12, wz = [30, 60, 90, 120].map((h) => jazda(w, S, klatki(h, T))); let roz = 0; for (let t = 3; t < T - .1; t += .25) { const q = wz.map((o) => wsp(o, t)); roz = Math.max(roz, Math.max(...q) - Math.min(...q)); }
  // przycięcie: o ile obraz skacze na długiej klatce
  const p = jazda(w, S, klatki(60, T, 40)); let sk = 0; for (let i = 60; i < p.length; i++) sk = Math.max(sk, Math.abs(p[i][1] - p[i - 1][1]));
  // cel skacze 0 → 1: prędkość w pierwszej klatce wobec największej
  const f = WAR[w](), y = [0]; for (let i = 0; i < 60; i++) y.push(f(1, 1 / 120, false)); const v = y.slice(1).map((a, i) => a - y[i]), start = v[0] / Math.max(...v) * 100;
  // zmiana zdania w połowie ruchu: jak gwałtownie zmienia się prędkość z klatki na klatkę
  const g = WAR[w](), z = [0]; for (let i = 0; i < 60; i++) z.push(g(i < 14 ? 1 : 0, 1 / 120, false)); const u = z.slice(1).map((a, i) => a - z[i]), sz = Math.abs(u[14] - u[13]) / Math.max(...u.map(Math.abs)) * 100;
  // jedna klatka pół sekundy, potem normalne
  const h = WAR[w](); let mx = 0; for (let i = 0; i < 40; i++) mx = Math.max(mx, Math.abs(h(1, i % 8 === 3 ? .5 : 1 / 60, false))); return [roz, sk, start, sz, mx > 1e6 ? 1e6 : mx]; }
export default { pytanie: 'Która funkcja daje ten sam ruch na każdym telefonie i nie szarpie na początku ani przy zmianie celu?',
  miary: [{ n: 'różnica odstępu od głowy czerwia między ekranami 30–120 Hz', j: 'm', cel: '<', prog: .05 }, { n: 'skok obrazu na klatce 100 ms', j: 'm', cel: '<', prog: .5 }, { n: 'prędkość już w pierwszej klatce wobec największej', j: '%', cel: '<', prog: 30 }, { n: 'szarpnięcie przy zmianie celu w połowie ruchu', j: '% prędkości', cel: '<', prog: 40 }, { n: 'największa wartość przy klatkach po 0,5 s (cel to 1)', j: '', cel: '<', prog: 1.1 }],
  warianty: { 'ułamek na klatkę': () => ocen('klatka'), 'dociąg jak dziś w grze': () => ocen('dzis'), 'sprężyna krok po kroku': () => ocen('kroki'), 'przepis': () => ocen('przepis') } };
// kontrola wzorów: ten sam ruch policzony tysiącem małych kroków, także z odbiciem, wektorem i kątem
export function sprawdz() { const o = []; for (const [cz, od] of [[.35, 0], [.35, .1], [.8, .3]]) for (const nad of [0, 1]) { const n = nastaw(cz, od), s = { x: 0, v: 2, c: 0 }; let x = 0, v = 2; const U = 7, dt = .05; let b = 0; for (let i = 1; i <= 20; i++) { krok(s, U * i * dt, n, dt, { jedzie: true, nadaza: nad }); for (let j = 0; j < 4000; j++) { const h = dt / 4000, t = (i - 1) * dt + (j + .5) * h; v += (n.w * n.w * (U * t - x) - 2 * n.z * n.w * (v - nad * U)) * h; x += v * h; } b = Math.max(b, Math.abs(s.x - x)); } o.push([cz, od, nad, b]); } const n = nastaw(.4, .1), s = { x: 0, v: 0 }; let mx = 0, t90 = 0; for (let i = 1; i < 2000; i++) { const x = krok(s, 1, n, .001); mx = Math.max(mx, x); if (!t90 && x >= .9) t90 = i * .001; } const k = { x: 3, v: 0 }; let r = 0; for (let i = 0; i < 100; i++) r = krokKata(k, -3, n, .02); const w = []; for (let i = 0; i < 200; i++) krokW(w, [1, 2, 3], n, .02); return { bledy: o, odbicie: mx - 1, t90, kat: r, wektor: w.map((q) => q.x) }; }
export { dociag };
