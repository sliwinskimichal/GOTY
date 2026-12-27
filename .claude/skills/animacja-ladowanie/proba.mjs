import { plan, teraz } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
const { log, abs, sqrt, max, min, exp } = Math;
// prędkości zderzenia ze wszystkich lądowań czterech odcinków prawdziwego przejazdu: zmiana prędkości w pionie względem stoku
export async function ladowania() { const o = []; for (const od of [14, 70, 130, 190]) { const r = await przejazd({ od, ile: 50 }), K = (i, j) => r.k[i * 9 + j]; for (let i = 6; i < r.n - 6; i++) if (!K(i, 6) && K(i - 1, 6)) { const vy = (K(i - 1, 1) - K(i - 5, 1)) / (4 * r.dt), a = Math.atan(K(i, 8)), v = K(i, 3) * Math.sin(a) - vy; if (v > 3) o.push(v); } } return o; }
// Obserwator: każdą wielkość pamięta z błędem względnym (ułamek Webera); dwa lądowania porównuje po wszystkich naraz
const WEBER = { cialo: .18, kamera: .20, wstrzas: .25, pierscien: .10, kurz: .15, czas: .20 };
const Phi = (x) => { const t = 1 / (1 + .2316419 * abs(x)), d = .3989423 * exp(-x * x / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - d : d; };
// co widać dziś (director.js): p = clamp((v − 6)/26, .12, 1.25), czyste wejście; ciało nie reaguje, pierścień ma stały promień i tylko zmienia siłę
const dzis = (v) => { const p = max(.12, min(1.25, (v - 6) / 26)); return { wstrzas: .55 * p * .85, pierscien: 12 + 7 * p, kurz: .7 * p + .15, szczyty: { wstrzas: 0, pierscien: 0, kurz: 0 }, spokoj: 3 / 3.4 }; };
const stale = () => ({ cialo: .3, wstrzas: .5, pierscien: 12, kurz: 4, szczyty: { cialo: 0, wstrzas: 0, pierscien: 0, kurz: 0 }, spokoj: .5 });
const przepis = (v) => { const p = plan(v), s = {}; const naj = { cialo: 0, kamera: 0, pierscien: 0, kurz: 0 }; let sp = 0; for (let t = 0; t < 1.6; t += 1 / 240) { const q = teraz(p, t), w = { cialo: q.ugiecie, kamera: q.kamera, pierscien: q.pierscien.sila * q.pierscien.r, kurz: q.kurz.sila * q.kurz.wys }; for (const k in w) if (w[k] > naj[k]) { naj[k] = w[k]; s[k] = t * 1000; } if (abs(q.ugiecie) > .02 || abs(q.kamera) > .04 || q.wstrzas > .02) sp = t; } return { cialo: p.ugiecie.ile, kamera: p.kamera.ile, wstrzas: p.wstrzas.ile || null, pierscien: p.pierscien.r, kurz: p.kurz.wys, czas: p.kurz.trwa, szczyty: s, spokoj: sp }; };
export const WAR = { stale, dzis, przepis };
export async function ocen(w) { const L = await ladowania(), f = WAR[w]; let p = 0, n = 0; for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) { const r = abs(log(L[i] / L[j])); if (r < log(1.25) || r > log(2)) continue; const a = f(L[i]), b = f(L[j]); let d = 0; for (const k in WEBER) if (a[k] && b[k]) d += (log(a[k] / b[k]) / WEBER[k]) ** 2; p += Phi(sqrt(d) / 2); n++; }
  // ile zjawisk osiąga szczyt w tej samej chwili (±25 ms) i jak długo trwa powrót kamery i ciała przy najmocniejszym lądowaniu
  const q = f(max(...L)), t = Object.values(q.szczyty); return [p / n * 100, max(...t.map((a) => t.filter((b) => abs(a - b) <= 25).length)), q.spokoj * 1000, n, L.length, min(...L), max(...L), q.szczyty]; }
export default { pytanie: 'Po czym gracz pozna, jak mocno wylądował?',
  miary: [{ n: 'widz wskazuje mocniejsze z dwóch lądowań (prędkość różna o 25–100%)', j: '%', cel: '>', prog: 90 }, { n: 'zjawiska ze szczytem w tej samej chwili', j: '', cel: '<', prog: 2 }, { n: 'kamera i ciało wracają do spokoju po najmocniejszym', j: 'ms', cel: '<', prog: 750 }],
  warianty: { 'stały efekt przy każdym lądowaniu': async () => (await ocen('stale')).slice(0, 3), 'dzisiejszy wzór w grze': async () => (await ocen('dzis')).slice(0, 3), 'przepis: kolejność stała, wielkość z prędkości': async () => (await ocen('przepis')).slice(0, 3) } };
