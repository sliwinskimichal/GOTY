// Dźwięki menu: stuknięcie w drewno i róg, krótkie, ciche, w tonacji gry. Cztery gesty, które da się odróżnić bez patrzenia.
import { SR, TAU, nowy, los } from '../dzwiek-klocki/kod.mjs';
// [odstęp w s, wysokość w Hz, siła, wybrzmienie w s]
export const GESTY = { dotyk: [[0, 587.33, .55, .016]], wybor: [[0, 587.33, .7, .022], [.062, 880, .9, .05]], wstecz: [[0, 587.33, .7, .022], [.062, 440, .7, .04]], blad: [[0, 196, .9, .03], [.085, 196, .8, .045]] };
export function klik(gest = 'dotyk', z = 1) { const G = GESTY[gest], o = nowy(G[G.length - 1][0] + G[G.length - 1][3] * 6 + .01), R = los(z * 131); for (const [t0, f, a, d] of G) { const i0 = Math.round(t0 * SR), q = 1 + (R() - .5) * .012; for (let i = 0; i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += a * .5 * Math.min(1, i / 14) * (Math.sin(TAU * f * q * t) * Math.exp(-t / d) + .5 * Math.sin(TAU * f * 2.76 * q * t) * Math.exp(-t / d * 2.6) + .22 * Math.sin(TAU * f * 5.4 * t) * Math.exp(-t / .004)); } } return o; }
