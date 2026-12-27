// Dron z własnym oddechem: narasta i opada w cyklach 9–19 s, co trzeci–czwarty oddech milknie całkiem.
import { los, cl } from '../dzwiek-klocki/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
export function oddech(sek, z = 5) { const R = los(z), O = []; let t = 0, k = 0; while (t < sek) { const d = 9 + 10 * R(), cisza = ++k % 4 === 3; O.push({ t, d, s: cisza ? 0 : .62 + .38 * R() }); t += d * (cisza ? .55 : 1); } return (q) => { let i = 0; while (i < O.length - 1 && O[i + 1].t <= q) i++; const o = O[i], u = cl((q - o.t) / o.d); return o.s * Math.pow(Math.sin(Math.PI * cl(u / 1)), .8) * (u < 1 ? 1 : 0); }; }
export function dron(sek, f = 73.42, z = 5) { const o = oddech(sek, z); return wydma(f, sek, (t) => o(t) ** 1.5, z); }
