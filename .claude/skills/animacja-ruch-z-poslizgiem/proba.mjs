import { Chod, paraKrokow, krokiNaMinute, podpora } from './kod.mjs';
const { hypot, sin, cos, PI, abs, max, min, floor } = Math, dt = 1 / 60;
// Trasa sceny: ruszenie, spacer, przyspieszenie do biegu, zakręt, hamowanie i postój (18 s)
export const trasa = () => { const o = []; let x = 0, z = 0, kat = 0, v = 0; for (let i = 0; i < 18 * 60; i++) { const t = i * dt, c = t < 1 ? 0 : t < 7 ? 1.3 : t < 11 ? 3.2 : t < 15 ? .7 : 0; v += max(-2.2 * dt, min(1.8 * dt, c - v)); kat += (t > 5 && t < 8 ? .45 : t > 11 && t < 13 ? -.6 : 0) * dt; x += sin(kat) * v * dt; z += cos(kat) * v * dt; o.push([x, z, kat, v]); } return o; };
// klip nagrany przy 1,4 m/s: para kroków 1,42 m, stopa stoi 62% czasu i jedzie do tyłu względem ciała
const KL = { v: 1.4, L: 1.42, b: .62, r: .1 }; const klip = (tempo) => { let f = 0; return (x, z, kat, v) => { f += tempo(v) * KL.v / KL.L * dt; const p = [sin(kat), cos(kat)], q = [cos(kat), -sin(kat)]; return [0, 1].map((i) => { const g = f + i * .5, k = g - floor(g), st = i ? 1 : -1, a = KL.L * KL.b / 2, d = k < KL.b ? a - k * KL.L : -a + 2 * a * (1 - cos(PI * (k - KL.b) / (1 - KL.b))) / 2; return { p: [x + q[0] * KL.r * st + p[0] * d, 0, z + q[1] * KL.r * st + p[1] * d], stoi: k < KL.b && v > .05 }; }); }; };
export const WAR = { stale: () => klip((v) => (v > .05 ? 1 : 0)), tempo: () => klip((v) => v / KL.v), przepis: () => { const c = new Chod(); return (x, z, kat, v) => c.krok(x, z, kat, v, dt).stopy; } };
// Ile kroków na minutę robią ludzie (z badań chodu i biegu): spacer 1,00 m/s – 101, 1,32 – 118, 1,87 – 141; bieg 150 + 6·v, czyli 169 przy 3,2 m/s
const LUDZIE = [[1, 101], [1.32, 118], [1.87, 141], [3.2, 169]];
export function ocen(w) { const f = WAR[w](), T = trasa(); let pop = null, slizg = 0, kroki = 0, naj = 0, biez = [0, 0], zm = []; for (const [x, z, k, v] of T) { const s = f(x, z, k, v); if (pop) for (let i = 0; i < 2; i++) { if (s[i].stoi && pop[i].stoi) { const d = hypot(s[i].p[0] - pop[i].p[0], s[i].p[2] - pop[i].p[2]); slizg += d; biez[i] += d; naj = max(naj, biez[i]); } if (s[i].stoi && !pop[i].stoi) { kroki++; biez[i] = 0; zm.push([v, i]); } } pop = s.map((q) => ({ p: q.p.slice(), stoi: q.stoi })); }
  // rytm przy czterech stałych prędkościach
  let r = 0; for (const [v, m] of LUDZIE) { const n = w === 'stale' ? 120 * KL.v / KL.L : w === 'tempo' ? 120 * v / KL.L : krokiNaMinute(v); r = max(r, abs(n / m - 1) * 100); } return [slizg / kroki * 100, naj * 100, r, kroki]; }
export default { pytanie: 'Skąd brać tempo chodu, żeby stopy nie jeździły po piasku?',
  miary: [{ n: 'stopa jedzie po ziemi na jeden krok', j: 'cm', cel: '<', prog: 1 }, { n: 'najdłuższy poślizg jednej stopy', j: 'cm', cel: '<', prog: 3 }, { n: 'rytm kroków obok ludzkiego (najgorszy z czterech prędkości)', j: '%', cel: '<', prog: 12 }],
  warianty: { 'klip w stałym tempie': () => ocen('stale').slice(0, 3), 'tempo klipu z prędkości': () => ocen('tempo').slice(0, 3), 'przepis: krok z prędkości, stopa przybita': () => ocen('przepis').slice(0, 3) } };
export { podpora, paraKrokow };
