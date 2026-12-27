import { zamach, wierzch, doZiemi, doRzeczy, gotowosc } from './kod.mjs';
import { nastaw, krok } from '../animacja-sprezyna-tlumiona/kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
// Kamera gry w pionie telefonu: 39 px CSS na metr przy jeźdźcu, jeździec powiększony 1,55×. Z tyłu widać przysiad, nie pochylenie
const PX = 39 * 1.55, KUC = .17, WIDAC = 3, R = 4.6;
const dane = async () => { const r = await przejazd({ od: 14, ile: 50 }), P = await poziom(), K = (i, j) => r.k[i * 9 + j], H = P.wysokosc, cialo = (x, s) => (H(x, s) * 2 + H(x, s + 9) + H(x, s - 9) + H(x + 5, s) + H(x - 5, s)) / 6 + .9, cel = P.rzeczy.filter((e) => ['tower', 'column', 'rib', 'wall'].includes(e.k)).map((e) => ({ x: e.x, s: e.s, r: e.r + R - .6, y1: H(e.x, e.s) + e.h + 2 })); return { r, K, cialo, cel }; };
// Przysiad jeźdźca w px CSS klatka po klatce; ev – klatki lądowań i zderzeń, pol – klatki poleceń gracza
export async function licz(w) { const { r, K, cialo, cel } = await dane(), ev = r.ev.filter((e) => ['clean', 'land', 'smash'].includes(e[1])).map((e) => [e[0], e[1]]).filter((e, i, a) => !i || e[0] - a[i - 1][0] > 12), pol = r.ev.filter((e) => ['leap', 'dive', 'spur', 'pike'].includes(e[1])).map((e) => e[0]), n = nastaw(.2), s = { x: 0, v: 0 }, px = new Float32Array(r.n), T = .5; let j = 0;
  for (let i = 1; i < r.n; i++) { let c = 0; if (w === 'przepis') { const v = [0, 1, 2].map((a) => (K(i, a) - K(i - 1, a)) / r.dt), p = [K(i, 0), K(i, 1), K(i, 2)], air = K(i, 6), g = air ? 20 + (K(i, 7) ? 26 : 0) : 0; c = gotowosc(Math.min(air ? doZiemi(p, v, cialo, { g }) : Infinity, doRzeczy(p, air ? v : [v[0], 0, v[2]], cel, { g })), T); } else if (ev.some((e) => i >= e[0] && i < e[0] + 12)) c = 1;
    let y = krok(s, c, n, r.dt); if (w !== 'brak') while (j < pol.length && pol[j] < i - 40) j++; if (w === 'przepis') for (let q = j; q < pol.length && pol[q] <= i; q++) y += .7 * wierzch((i - pol[q]) * r.dt); px[i] = y * KUC * PX; }
  return { r, ev, pol, px }; }
export async function ocen(w) { const { r, ev, pol, px } = await licz(w), z = []; for (const [f] of ev) { let i = f - 1; while (i > 0 && px[i] >= WIDAC) i--; z.push((f - 1 - i) * r.dt * 1000); } const klas = w === 'zamach' ? zamach(1.8) * 1000 : 0, S = z.map((a) => a).sort((a, b) => a - b);
  // fałszywy alarm: ciało przysiadło, a przez pół sekundy nic się nie stało ani gracz nic nie wcisnął
  let fal = 0, on = 0; for (let i = 1; i < r.n; i++) { if (px[i] >= WIDAC && !on) on = i; if (on && px[i] < WIDAC) { if (!ev.some((e) => e[0] >= on - 14 && e[0] <= i + 30) && !pol.some((p) => p >= on - 6 && p <= i + 6)) fal++; on = 0; } }
  return [z.filter((a) => a >= 200).length / z.length * 100, S[S.length >> 1], klas + r.dt * 1000, w === 'brak' ? 0 : w === 'zamach' ? KUC * PX : Math.max(...Array.from({ length: 40 }, (_, i) => .7 * wierzch(i / 60))) * KUC * PX, fal / (r.n * r.dt) * 60]; }
export default { pytanie: 'Jak dać ciału zamach przed dużym ruchem, skoro gracz nie może na niego czekać?',
  miary: [{ n: 'lądowania i zderzenia, na które ciało było gotowe co najmniej 0,2 s wcześniej', j: '%', cel: '>', prog: 85 }, { n: 'przygotowanie widać przed zdarzeniem (mediana)', j: 'ms' }, { n: 'od naciśnięcia do ruchu czerwia', j: 'ms', cel: '<', prog: 20 }, { n: 'zamach widoczny po naciśnięciu', j: 'px CSS', cel: '>', prog: 3 }, { n: 'przygotowanie bez zdarzenia', j: 'na minutę', cel: '<', prog: 4 }],
  warianty: { 'bez zapowiedzi': () => ocen('brak'), 'zamach przed każdym ruchem': () => ocen('zamach'), 'przepis: wierzchem i z przewidywania': () => ocen('przepis') } };
