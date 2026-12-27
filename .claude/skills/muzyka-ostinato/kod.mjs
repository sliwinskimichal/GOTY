// Figura powtarzana, która co dwa takty zmienia jedną rzecz. Pełny obieg: 16 taktów.
const ZMIANY = [(f) => f, (f) => f.map((n, i) => i === 5 ? null : n), (f) => f.map((n, i) => i === 7 && n !== null ? n + 1 : n), (f) => f.map((n, i) => i % 4 === 2 && n !== null ? n + 7 : n), (f) => f.map((n, i) => i === 1 ? f[2] : i === 2 ? f[1] : n), (f) => f.map((n, i) => i === 2 ? null : i === 3 ? 4 : n), (f) => f.map((n) => n === null ? 0 : n), (f) => f.map((n, i) => i > 3 ? null : n)];
// figura – 8 stopni skali albo null (pauza); zwraca nuty taktu k: [{q – ósemka, stopien, sila}]
export function takt(figura, k) { const f = ZMIANY[Math.floor(k / 2) % 8](figura); return f.map((s, q) => s === null ? null : { q, stopien: s, sila: q === 0 ? 1 : q % 4 === 0 ? .82 : q % 2 === 0 ? .66 : .5 }).filter(Boolean); }
export const FIGURA = [0, 4, 7, 4, 3, 4, 0, 1];
