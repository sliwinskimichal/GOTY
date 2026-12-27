import { Sprezyste, skurcz } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
const DL = 132, SEG = 7.4, N = 17;
// Wariant: (droga, a, dt, t) → przesunięcie u(d) wzdłuż ciała w metrach
export const RUCH = {
  sztywne: () => () => () => 0,
  naraz: () => (droga, a, dt, t) => (d) => .045 * d * Math.sin(t * 2.4) * .16,
  przepis: () => { const s = new Sprezyste(); return (droga, a, dt) => { s.krok(a, dt); return (d) => s.w(d) + skurcz(d, droga).u; }; },
};
// Kamera gry jedzie za głową, więc przy jeździe prosto widać tylko ruch segmentów względem ciała: 1 m na wysokości kamery to 39–74 px, bierzemy skrót perspektywiczny z rzutu
const KAM = { z: 32, y: 10.6 - 4.6, f: 915 / 2 / Math.tan(68.75 / 2 * Math.PI / 180) }, py = (d) => KAM.f * KAM.y / Math.max(2, KAM.z - d);
export async function ocen(f) { const r = await przejazd({ od: 14, ile: 50 }), ruch = f(); let droga = 0, pv = r.k[3]; const S = [], G = []; for (let i = 0; i < r.n; i++) { const v = r.k[i * 9 + 3], a = (v - pv) / r.dt; pv = v; droga += v * r.dt; G.push(droga); const u = ruch(droga, a, r.dt, i * r.dt); S.push(Array.from({ length: N + 1 }, (_, j) => u(j * SEG))); }
  // 1. ile pikseli wędruje granica segmentu 18 m za głową; 2. naciąg; 3. opóźnienie ogona po szarpnięciu; 4. przyspieszenie, które dodaje jeździec
  const wedr = (d) => { const j = Math.floor(d / SEG), t = d / SEG - j, p = S.slice(300).map((s) => py(d + s[j] + (s[j + 1] - s[j]) * t)).sort((a, b) => a - b); return p[Math.floor(p.length * .95)] - p[Math.floor(p.length * .05)]; }, naj = Math.max(...S.slice(60).map((s) => Math.max(...s.slice(1).map((q, j) => Math.abs(q - s[j]) / SEG)))); let aj = 0; const U15 = S.map((s, i) => G[i] - s[2]); for (let i = 62; i < U15.length - 2; i++) aj = Math.max(aj, Math.abs(U15[i + 2] - 2 * U15[i] + U15[i - 2]) / (4 * r.dt * r.dt));
  const g = f(); let t0 = null; const kon = []; for (let i = 0; i < 480; i++) { const u = g(i * 60 * r.dt, i > 60 && i < 90 ? 22 : 0, r.dt, i * r.dt), b = f === RUCH.przepis ? skurcz(DL, i * 60 * r.dt).u : 0; kon.push(u(DL) - b); } const mx = Math.max(...kon.map(Math.abs)); for (let i = 60; i < 480 && t0 === null; i++) if (Math.abs(kon[i]) > .5 * mx && mx > .01) t0 = (i - 60) * r.dt; const po = mx ? Math.max(...kon.slice(330).map(Math.abs)) / mx * 100 : 0;
  return [Math.max(...[11.1, 14.8, 18.5, 22.2].map(wedr)), 100 * naj, t0 === null ? 0 : t0 * 1000, aj, po]; }
export default { pytanie: 'Czy przy jeździe prosto widać, że ciało żyje, a szarpnięcie biegnie od głowy do ogona?', miary: [{ n: 'granica segmentu wędruje w kadrze gry przy jeździe', j: 'px CSS', cel: '>', prog: 8 }, { n: 'największe rozciągnięcie między segmentami', j: '%', cel: '<', prog: 9 }, { n: 'ogon odpowiada na ostrogę po', j: 'ms', cel: '>', prog: 250 }, { n: 'najsilniejsze szarpnięcie jeźdźca wzdłuż ciała', j: 'm/s²' }, { n: 'drganie, które zostaje po 4 s', j: '%', cel: '<', prog: 5 }], warianty: { 'sztywne ciało (dziś)': () => ocen(RUCH.sztywne), 'wszystkie segmenty naraz': () => ocen(RUCH.naraz), 'przepis': () => ocen(RUCH.przepis) } };
