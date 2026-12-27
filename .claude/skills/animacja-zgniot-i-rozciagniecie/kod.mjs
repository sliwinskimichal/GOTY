// Zgniot i rozciągnięcie wzdłuż dowolnej osi z zachowaną objętością: s < 1 spłaszcza, s > 1 wydłuża, a boki zmieniają się o 1/√s. Ma być czuć ruch, a nie widać gumę.
import { nastaw, krok } from '../animacja-sprezyna-tlumiona/kod.mjs';
const { sqrt, hypot, max, min } = Math;
// macierz 3×3 wierszami: I/√s + (s − 1/√s)·o·oᵀ; do normalnych ta sama z odwróconym s
export const macierz = (os, s) => { const l = hypot(...os) || 1, o = os.map((v) => v / l), b = 1 / sqrt(s), k = s - b; return [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? b : 0) + k * o[i] * o[j])); };
export const doNormalnych = (os, s) => macierz(os, 1 / s);
// punkt podparcia zostaje na miejscu: ciało zgniata się o ziemię, a nie wokół własnego środka
export const zegnij = (p, M, stopa = [0, 0, 0]) => { const d = p.map((v, i) => v - stopa[i]); return M.map((w, i) => stopa[i] + w[0] * d[0] + w[1] * d[1] + w[2] * d[2]); };
// największe odkształcenie [ułamek]: kamień się kruszy, a nie gnie
export const GRANICE = { kamien: 0, metal: .01, postac: .03, 'ciało olbrzyma': .06, namiot: .10, 'licznik na ekranie': .12, kreskowka: .35 };
// jedna rzecz: uderz(siła 0…1) w chwili zderzenia, krok(dt) co klatkę zwraca s. czas – po ilu sekundach wraca, odbicie – o ile przestrzeli w drugą stronę
export class Zgniot { constructor(material, { czas = .16, odbicie = .28 } = {}) { this.g = GRANICE[material] ?? material; this.n = nastaw(czas, odbicie); this.q = { x: 0, v: 0 }; } uderz(sila = 1) { this.q.x = min(0, this.q.x) - this.g * max(0, min(1, sila)); this.q.x = max(-this.g, this.q.x); this.q.v = 0; } krok(dt) { krok(this.q, 0, this.n, dt); return 1 + this.q.x; } }
export const ZGNIOT = `
mat3 zgniot(vec3 o, float s){ float b=inversesqrt(s); return mat3(b)+(s-b)*outerProduct(o,o); }
`;
