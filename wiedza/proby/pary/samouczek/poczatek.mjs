// Pierwsze 2,4 km ułożone według przepisów: pierwszy skutek w szóstej sekundzie, bruzda na pustym piasku, dwa miejsca lekcji dla wszystkich i trzecie na powtórkę. Zmienia poziom z gry w pamięci, nie w pliku.
import { uklad } from '../../../../.claude/skills/samouczek-uczenie-ukladem/kod.mjs';
import { POCZATKI } from '../../../../.claude/skills/samouczek-pierwsze-trzydziesci-sekund/proba.mjs';
export const MIEJSCA = [1400, 1805, 2150], OTWARTA = { przed: 260, u: 0 }; // metry trasy z wyrównanym piaskiem; ile metrów przed pierwszą płytą i jak daleko w bok od osi leży bruzda na pustym piasku
const nie = (a, b) => (q) => q.s < a || q.s > b, wg = (a, b) => a.s - b.s, moje = (l) => l.map((q) => ({ ...q, got: false }));
export const przeszkoda = (k, s) => (k === 'slab' ? { k, u: 0, s, len: 270, clear: 4.8, h: 10.8, r: 6, hit: false } : { k, u: 0, s, len: 270, h: 5, r: 4, hit: false });
export const filary = (s) => [-102, -34, 34, 102].map((u) => ({ k: 'fang', u, s, r: 4, h: 11.8, pillar: true, hit: false }));
// miejscaPuste: true – przeszkody lekcji wstawia dopiero Nauczyciel; false – stoją od razu (tak układa się poziom do obrazu)
export function poczatek(L, { miejsca = MIEJSCA, otwarta = OTWARTA, puste = true } = {}) {
  POCZATKI[Object.keys(POCZATKI).at(-1)](L); L.solids = L.solids.filter(nie(1300, 1900)); L.amber = L.amber.filter(nie(1270, 1870)).filter(nie(1950, 2140)); L.flats.push([miejsca[2], 150, .38]);
  // wieże i mur zaraz za trzecim miejscem odsuwają się, żeby przy powtórce nic nie działo się obok
  for (const e of L.solids) if (e.k === 'tower' && e.s === 2170) e.s = 2262; else if (e.k === 'tower' && e.s === 2215) e.s = 2290; else if (e.k === 'wall' && e.s === 2262) e.s = 2310;
  if (otwarta) L.amber.push(...moje(uklad('otwarte', miejsca[0] - otwarta.przed, otwarta.u).bursztyn));
  if (!puste) for (const [k, s] of [['slab', miejsca[0]], ['ridge', miejsca[1]]]) { L.solids.push(przeszkoda(k, s), ...(k === 'slab' ? filary(s) : [])); L.amber.push(...moje(uklad(k, s).bursztyn)); }
  L.solids.sort(wg); L.amber.sort(wg); return L;
}
// przepisy złożone wprost: układ początku i bursztyn z przepisów, przeszkody tam, gdzie dziś
export function wprost(L) { POCZATKI[Object.keys(POCZATKI).at(-1)](L); L.amber = L.amber.filter(nie(1270, 1870)); for (const [k, s] of [['slab', 1400], ['ridge', 1805]]) L.amber.push(...moje(uklad(k, s).bursztyn)); L.solids.sort(wg); L.amber.sort(wg); return L; }
