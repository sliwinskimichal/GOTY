import { Przejscie, CZASY } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
import { model, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { kwat } from '../postac-szkielet-kosci/kod.mjs';
const { hypot, sin, max, min } = Math, st = (x) => { x = max(0, min(1, x)); return x * x * (3 - 2 * x); };
// Sześć stanów jeźdźca z prawdziwego szkieletu; każdy żyje własnym ruchem (oddech, kołysanie), więc liczenie dwóch naraz naprawdę kosztuje
let pam = null; const pozy = () => { if (pam) return pam; const { J } = model(); pam = Object.fromEntries(Object.entries(POZY6).map(([k, o]) => { const K = dosiad(J, o).K; return [k, { biodra: K[0].o, piers: { q: kwat(K[1].R) }, glowa: { q: kwat(K[2].R) }, dlonL: K[11].o, dlonP: K[12].o }]; })); return pam; };
let ile = 0; const NR = {}; const zyje = (n, t) => { ile++; const p = pozy()[n], i = (NR[n] ??= Object.keys(NR).length), a = .02 * sin(t * (2.1 + i * .37) + i), b = .015 * sin(t * (3.3 + i * .21) + i * 2); return { biodra: [p.biodra[0] + b, p.biodra[1] + a, p.biodra[2]], piers: p.piers, glowa: p.glowa, dlonL: [p.dlonL[0], p.dlonL[1] + a * 1.4, p.dlonL[2] + b], dlonP: [p.dlonP[0], p.dlonP[1] + a * 1.2, p.dlonP[2] - b] }; };
// stan z prawdziwego przejazdu: nurkowanie, lot, skręty; zmienia się tak często, jak gra naprawdę zmienia
export const przebieg = async () => { const r = await przejazd({ od: 14, ile: 50 }), o = []; for (let i = 0; i < r.n; i++) { const roll = r.k[i * 9 + 4], air = r.k[i * 9 + 6], dive = r.k[i * 9 + 7]; o.push(dive ? 'nurkowanie' : air ? 'mocny ciąg' : roll > .12 ? 'skręt w prawo' : roll < -.12 ? 'skręt w lewo' : 'jazda'); } return { o, dt: r.dt }; };
const lin = (a, b, w) => (a.q ? { q: ((s) => { const q = a.q.map((v, i) => v + (b.q[i] * s - v) * w), l = hypot(...q); return q.map((v) => v / l); })(a.q.reduce((s, v, i) => s + v * b.q[i], 0) < 0 ? -1 : 1) } : a.map((v, i) => v + (b[i] - v) * w));
export const WAR = {
  ciecie: () => (n, t) => zyje(n, t),
  przenikanie: () => { let a = null, b = null, w = 1; return (n, t, dt) => { if (n !== b) { a = b; b = n; w = a ? 0 : 1; } w = min(1, w + dt / .28); const B = zyje(b, t); if (w >= 1 || !a) return B; const A = zyje(a, t); return Object.fromEntries(Object.keys(B).map((k) => [k, lin(A[k], B[k], st(w))])); }; },
  przepis: () => { const p = new Przejscie(CZASY['zmiana jazdy']); let b = null; return (n, t, dt) => { if (n !== b) { if (b) p.zmien(n === 'nurkowanie' ? CZASY.polecenie : CZASY['zmiana jazdy']); b = n; } return p.krok(zyje(n, t), dt); }; },
};
export async function ocen(w) { const { o, dt } = await przebieg(), f = WAR[w](); ile = 0; const S = o.map((n, i) => f(n, i * dt, dt)), koszt = ile / o.length; let sk = 0, ac = [], zm = 0; for (let i = 1; i < o.length; i++) if (o[i] !== o[i - 1]) zm++; for (let i = 2; i < S.length; i++) { const a = S[i].dlonP, b = S[i - 1].dlonP, c = S[i - 2].dlonP; sk = max(sk, hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); ac.push(hypot(a[0] - 2 * b[0] + c[0], a[1] - 2 * b[1] + c[1], a[2] - 2 * b[2] + c[2]) / dt / dt); }
  // po ilu klatkach od zmiany stanu dłoń jest bliżej niż 2 cm od nowej pozy (tylko zmiany, po których stan trwa dość długo)
  const d = []; for (let i = 1; i < o.length - 40; i++) if (o[i] !== o[i - 1] && o.slice(i, i + 40).every((n) => n === o[i])) { let j = i; while (j < i + 60) { const z = zyje(o[i], j * dt).dlonP, a = S[j].dlonP; if (hypot(a[0] - z[0], a[1] - z[1], a[2] - z[2]) < .02) break; j++; } d.push((j - i) * dt * 1000); } d.sort((a, b) => a - b); return [max(...ac), sk * 100, d[d.length >> 1], koszt, zm]; }
export default { pytanie: 'Jak przejść z pozy do pozy, gdy gracz zmienia zdanie w połowie przejścia?',
  miary: [{ n: 'największe przyspieszenie dłoni', j: 'm/s²', cel: '<', prog: 60 }, { n: 'największy skok dłoni między klatkami', j: 'cm', cel: '<', prog: 6 }, { n: 'dłoń jest w nowej pozie po', j: 'ms', cel: '<', prog: 350 }, { n: 'pozy liczone na klatkę', j: '', cel: '<', prog: 1.01 }],
  warianty: { 'przełączenie w jednej klatce': async () => (await ocen('ciecie')).slice(0, 4), 'przenikanie dwóch stanów': async () => (await ocen('przenikanie')).slice(0, 4), 'przepis: gasnąca różnica': async () => (await ocen('przepis')).slice(0, 4) } };
