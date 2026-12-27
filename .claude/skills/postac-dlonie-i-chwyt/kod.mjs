// Chwyt: pięść trzyma poprzeczkę na końcu liny, nie samą linę. Lina idzie w osi przedramienia, a poprzeczka w poprzek, więc nadgarstek zostaje prosty.
import { sat, cap, tor, box, smin } from '../obiekty-pole-odleglosci/kod.mjs';
const { hypot, acos, PI, max, min } = Math, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dod = (a, b, t = 1) => [a[0] + b[0] * t, a[1] + b[1] * t, a[2] + b[2] * t], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], je = (v) => { const l = hypot(...v) || 1; return v.map((x) => x / l); };
// osie dłoni w pozie wyjściowej: palce (os), grzbiet, kierunek przedramienia; środek otworu pięści w metrach od nadgarstka
export const osieDloni = (J, k) => { const w = je(sub(J.S['nadg' + k], J.S['lokiec' + k])), bok = je(kr(w, [0, 0, 1])), grz = kr(bok, w); return { bok, grz, w, otwor: dod(w.map((q) => q * .082 * J.dl), grz, -.018 * J.dl) }; };
const mac = (a, b) => [0, 1, 2].map((r) => [0, 1, 2].map((c) => a[0][r] * b[0][c] + a[1][r] * b[1][c] + a[2][r] * b[2][c]));
// Obrót dłoni. lina, reka: kierunki jednostkowe; gora: w którą stronę patrzy grzbiet dłoni. os – oś poprzeczki w świecie
export function chwyt(J, k, lina, reka, gora = [0, 1, 0]) { const B = osieDloni(J, k), os = je(kr(lina, je(dod(gora, lina, -il(gora, lina))))), z = je(dod(lina, sub(reka, lina), .45)), zz = je(dod(z, os, -il(z, os))), g = kr(os, zz); const R = mac([os, g, zz], [B.bok, B.grz, B.w]); return { R, os, zgiecie: acos(min(1, max(-1, il(zz, reka)))) * 180 / PI, otwor: [il(R[0], B.otwor), il(R[1], B.otwor), il(R[2], B.otwor)] }; }
// Poprzeczka z drewna, dwa żelazne okucia i pałąk, do którego idzie lina. Układ: x – poprzeczka, z – w stronę liny. Zwraca pola z materiałem
export const uchwyt = ({ dl = .155, r = .0182 } = {}) => [{ mat: 7, f: (x, y, z) => cap(x, y, z, [-dl / 2, 0, 0], [dl / 2, 0, 0], r, r) - .0012 * Math.cos(x * 260) }, { mat: 5, f: (x, y, z) => { const a = Math.abs(x), k = max(hypot(y, z) - r - .0045, Math.abs(a - dl * .46) - .010), p = cap(a, y, z, [dl * .46, 0, .010], [.012, 0, .115], .0062, .0062), o = tor(x, z - .128, y, .015, .0065); return min(smin(k, p, .006), o); } }];
// punkt, w którym lina wychodzi z pałąka
export const wyjscieLiny = (srodek, lina) => dod(srodek, lina, .143);
