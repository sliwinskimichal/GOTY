import { macierz, doNormalnych, zegnij, Zgniot, GRANICE } from './kod.mjs';
import { los } from '../../warsztat/sceny/plamy.mjs';
const { hypot, max, abs, acos, sin, cos, PI } = Math;
// gęsta kula z nierównościami (głowa czerwia, promień 4,6 m): wierzchołki, trójkąty, normalne z trójkątów po odkształceniu jako wzorzec
function bryla(n = 48) { const P = [], T = [], R = (a, b) => 4.6 * (1 + .10 * sin(3 * a + 1) * sin(2 * b) + .05 * sin(7 * b)); for (let j = 0; j <= n; j++) for (let i = 0; i <= 2 * n; i++) { const a = PI * i / n, b = PI * (j / n * .996 + .002), r = R(a, b); P.push([r * sin(b) * cos(a), r * cos(b), r * sin(b) * sin(a)]); } for (let j = 0; j < n; j++) for (let i = 0; i < 2 * n; i++) { const a = j * (2 * n + 1) + i; T.push([a, a + 1, a + 2 * n + 1], [a + 1, a + 2 * n + 2, a + 2 * n + 1]); } return { P, T }; }
const kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ob = (P, T) => T.reduce((s, [a, b, c]) => s + il(P[a], kr(P[b], P[c])) / 6, 0);
const norm = (P, T) => { const N = P.map(() => [0, 0, 0]); for (const t of T) { const [a, b, c] = t.map((i) => P[i]), k = kr(b.map((v, i) => v - a[i]), c.map((v, i) => v - a[i])); for (const i of t) for (let q = 0; q < 3; q++) N[i][q] += k[q]; } return N.map((v) => { const l = hypot(...v) || 1; return v.map((q) => q / l); }); };
const mn = (M, v) => M.map((w) => il(w, v)), jed = (v) => { const l = hypot(...v) || 1; return v.map((q) => q / l); };
// osie uderzeń: ziemia od dołu, ściana z boku, skos po lądowaniu
const OSIE = [[0, 1, 0], [1, 0, 0], [.35, .9, -.25]];
export const WAR = {
  // skaluje jedną oś świata, normalne zostawia
  'jedna oś': (o, s) => { const k = o.map(abs), i = k.indexOf(max(...k)), M = [0, 1, 2].map((a) => [0, 1, 2].map((b) => (a === b ? (a === i ? s : 1) : 0))); return { M, N: null }; },
  // znane z poradników: x i z puchną o tyle, o ile y maleje
  'odwrotność': (o, s) => { const k = o.map(abs), i = k.indexOf(max(...k)), M = [0, 1, 2].map((a) => [0, 1, 2].map((b) => (a === b ? (a === i ? s : 1 / s) : 0))); return { M, N: M }; },
  przepis: (o, s) => ({ M: macierz(o, s), N: doNormalnych(o, s) }) };
export function ocen(w) { const { P, T } = bryla(), V = abs(ob(P, T)), N0 = norm(P, T); let v = 0, kat = [], kier = 0; for (const o of OSIE) for (const s of [.7, .85, .94, 1.2]) { const { M, N } = WAR[w](o, s), Q = P.map((p) => mn(M, p)), N1 = norm(Q, T); v = max(v, abs(abs(ob(Q, T)) / V - 1) * 100); P.forEach((p, i) => { if (i % 7) return; const n = N ? jed(mn(N, N0[i])) : N0[i]; kat.push(acos(max(-1, Math.min(1, il(n, N1[i])))) * 57.3); }); const u = jed(o), q = mn(M, u); kier = max(kier, abs(hypot(...q) - s) * 100); } kat.sort((a, b) => a - b); return [v, kat[Math.floor(kat.length * .95)], kier]; }
// ile pikseli przesuwa się krawędź głowy czerwia w kadrze gry (20 px na metr) i po ilu ms odkształcenie spada poniżej 1%
export const wKadrze = (mat = 'ciało olbrzyma') => { const z = new Zgniot(mat); z.uderz(1); let m = 0, t = 0; for (let i = 0; i < 240; i++) { const s = z.krok(1 / 240); m = max(m, abs(1 - s)); if (abs(1 - s) > .01) t = i / 240 * 1000; } return [m * 4.6 * 20, t, GRANICE[mat]]; };
export default { pytanie: 'Jak zgnieść ciało przy uderzeniu, żeby nie traciło objętości i żeby światło na nim się zgadzało?',
  miary: [{ n: 'objętość ucieka (najgorszy z 12 przypadków)', j: '%', cel: '<', prog: .5 }, { n: 'normalna obok prawdziwej (95% wierzchołków)', j: '°', cel: '<', prog: 1.5 }, { n: 'zgniot nie idzie w stronę uderzenia', j: '%', cel: '<', prog: .5 }],
  warianty: { 'skalowanie jednej osi': () => ocen('jedna oś'), 'x i z rosną o tyle, o ile maleje y': () => ocen('odwrotność'), 'przepis: 1/√s wzdłuż kierunku uderzenia': () => ocen('przepis') } };
