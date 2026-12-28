// Trzy wielkości wydm naraz: wielki grzbiet, na jego łagodnych stokach średnie wydmy, a na nich małe. Każda następna około siedem razy mniejsza, żadna nie wchodzi na zsyp większej.
import { pole } from '../teren-wydma-profil/kod.mjs';
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export const SKALE = { wiatr: [-.88, -.47], srednie: { lam: 118, H: [4, 13], wij: .22, ziarno: 3 }, male: { lam: 19, H: [.6, 1.9], wij: .24, ziarno: 8 } };
// duza(x, s): wysokość wielkiej formy. Zwraca wysokość średnich i małych, które trzeba do niej dodać. wolno 0…1: ile ich wpuścić (0 na pasie jazdy)
export function drobne(x, s, duza, wolno = 1, { wiatr, srednie, male } = SKALE) {
  if (wolno <= 0) return 0; const e = 14, h = duza(x, s), a1 = duza(x + e, s), a0 = duza(x - e, s), b1 = duza(x, s + e), b0 = duza(x, s - e), t = Math.hypot(a1 - a0, b1 - b0) / (2 * e), gran = h - Math.min(a1 + a0, b1 + b0) / 2;
  const m = wolno * sm(.6, .45, t) * sm(2.4, .5, gran); if (m <= 0) return 0; // zsyp wielkiej wydmy i sama jej grań zostają gładkie
  const f = (u, v) => pole(u, v, { wiatr, ...srednie }), a = f(x, s), d = 1.2, z = (f(x + d * wiatr[0], s + d * wiatr[1]) - a) / d; return m * (a + sm(-.3, -.08, z) * pole(x, s, { wiatr, ...male })); // z < 0: zsyp średniej wydmy, tam bez małych
}
