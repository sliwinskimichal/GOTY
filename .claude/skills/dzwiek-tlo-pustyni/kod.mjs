// Cisza pustyni, która nie jest zerem: daleki wiatr w powolnych falach, szept piasku, rzadki pomruk wydmy, czasem pęknięcie kamienia.
import { SR, nowy, falo, los, cl } from '../dzwiek-klocki/kod.mjs';
import { wiatr } from '../dzwiek-wiatr-predkosci/kod.mjs';
import { piasek } from '../dzwiek-piasek-suchy/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { klekot } from '../dzwiek-klekot-plytek/kod.mjs';
export function tlo(sek, z = 1, o = {}) { const a1 = falo(z + 11, .11), a2 = falo(z + 15, .29), a = (t) => a1(t) * .55 + a2(t) * .45, b = falo(z + 12, .07), c = falo(z + 13, .045), R = los(z * 41), W = wiatr(sek, (t) => .08 + .85 * Math.pow(a(t), 2), z), P = piasek(sek, (t) => cl(a(t - .8) * 1.7 - .75, 0, 1), z + 2, 900), D = wydma(o.ton ?? 73.42, sek, (t) => cl(c(t) * 2.2 - 1.1, 0, 1), z + 3), n = nowy(sek), g = o.glos ?? .09; for (let i = 0; i < n.length; i++) n[i] = (W[i] * 1.5 * (.3 + 1.1 * b(i / SR)) + P[i] * .55 + D[i] * .28) * g; let t = 4 + R() * 6; while (t < sek - 1) { const k = klekot(.05, () => 60, Math.floor(R() * 1e4), .8), i0 = Math.floor(t * SR), s = g * (.25 + .5 * R()); for (let i = 0; i < k.length && i0 + i < n.length; i++) n[i0 + i] += k[i] * s; t += 7 + R() * 13; } return n; }
