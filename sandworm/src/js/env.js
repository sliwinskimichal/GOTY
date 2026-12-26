// Pora dnia i pogoda wzdłuż trasy: od ostrego popołudnia, przez burzę, po zachód przy Wrotach.
import { lerp, sat, sstep } from './math.js';
const K = [
  { s: -1000, el: 36, az: 0, sun: [3.45, 2.95, 2.25], amb: [.36, .50, .76], bo: .34, haze: [.92, .82, .68], den: 1 / 4300, glow: [.75, .58, .36], hf: .010, mid: [.34, .55, .86], hs: 11, zen: [.045, .155, .50], cl: .85, dark: 0, ins: 0, exp: .44, sa: [.95, .58, .30], sb: [.16, .080, .045] },
  { s: 2400, el: 31, az: 0, sun: [3.45, 2.80, 2.0], amb: [.36, .47, .70], bo: .34, haze: [.98, .80, .60], den: 1 / 3900, glow: [.85, .60, .34], hf: .010, mid: [.38, .54, .80], hs: 10, zen: [.050, .150, .46], cl: .9, dark: 0, ins: 0, exp: .45, sa: [.95, .56, .28], sb: [.16, .078, .043] },
  { s: 5600, el: 21, az: 0, sun: [3.6, 2.55, 1.55], amb: [.35, .41, .60], bo: .34, haze: [.98, .67, .40], den: 1 / 3300, glow: [1.0, .60, .28], hf: .010, mid: [.52, .54, .66], hs: 8, zen: [.065, .140, .39], cl: 1, dark: 0, ins: 0, exp: .48, sa: [1.0, .54, .24], sb: [.17, .075, .040] },
  { s: 8300, el: 15, az: 0, sun: [3.5, 2.15, 1.12], amb: [.35, .35, .47], bo: .34, haze: [.98, .57, .30], den: 1 / 2300, glow: [1.05, .56, .24], hf: .009, mid: [.66, .48, .46], hs: 6, zen: [.095, .135, .30], cl: 1, dark: .1, ins: 0, exp: .52, sa: [1.0, .50, .21], sb: [.17, .070, .036] },
  { s: 9050, el: 13, az: 0, sun: [.95, .50, .24], amb: [.42, .27, .17], bo: .12, haze: [.42, .205, .088], den: 1 / 300, glow: [.30, .14, .05], hf: .0022, mid: [.30, .145, .066], hs: 2.2, zen: [.115, .058, .032], cl: 0, dark: .75, ins: 1, exp: .84, sa: [.62, .31, .13], sb: [.12, .052, .027] },
  { s: 10400, el: 10, az: .5, sun: [.62, .32, .16], amb: [.33, .215, .15], bo: .10, haze: [.285, .140, .066], den: 1 / 235, glow: [.16, .08, .03], hf: .0020, mid: [.20, .10, .050], hs: 2, zen: [.070, .038, .026], cl: 0, dark: .9, ins: 1, exp: 1.0, sa: [.50, .25, .11], sb: [.09, .040, .024] },
  { s: 11450, el: 8.5, az: 1, sun: [.85, .40, .17], amb: [.36, .22, .14], bo: .12, haze: [.44, .195, .076], den: 1 / 300, glow: [.42, .17, .05], hf: .0022, mid: [.30, .13, .058], hs: 2.2, zen: [.100, .050, .034], cl: 0, dark: .75, ins: 1, exp: .90, sa: [.7, .32, .12], sb: [.12, .048, .026] },
  { s: 11900, el: 7.5, az: 1, sun: [3.9, 2.0, .82], amb: [.40, .34, .45], bo: .36, haze: [1.18, .55, .22], den: 1 / 2100, glow: [1.55, .66, .20], hf: .010, mid: [.86, .45, .34], hs: 6, zen: [.115, .130, .30], cl: 1.15, dark: .05, ins: 0, exp: .58, sa: [1.25, .52, .18], sb: [.17, .064, .040] },
  { s: 13900, el: 5.2, az: 1, sun: [3.9, 1.72, .60], amb: [.40, .31, .45], bo: .36, haze: [1.22, .50, .19], den: 1 / 2500, glow: [1.75, .64, .17], hf: .010, mid: [.90, .40, .34], hs: 5.5, zen: [.105, .105, .28], cl: 1.25, dark: 0, ins: 0, exp: .58, sa: [1.3, .48, .16], sb: [.16, .056, .042] },
  { s: 14700, el: 4.0, az: 1, sun: [3.7, 1.50, .50], amb: [.38, .30, .46], bo: .34, haze: [1.20, .47, .19], den: 1 / 3600, glow: [1.8, .60, .17], hf: .010, mid: [.86, .37, .36], hs: 5, zen: [.085, .085, .26], cl: 1.3, dark: 0, ins: 0, exp: .58, sa: [1.3, .46, .16], sb: [.16, .054, .044] },
];
const mix = (a, b, t) => (typeof a === 'number' ? lerp(a, b, t) : a.map((v, i) => lerp(v, b[i], t)));
export function envAt(s, gap) {
  let i = 0; while (i < K.length - 2 && s > K[i + 1].s) i++; const a = K[i], b = K[i + 1], t = sstep(0, 1, sat((s - a.s) / (b.s - a.s))), e = {};
  for (const k in a) e[k] = mix(a[k], b[k], t);
  // Burza dogania: świat brunatnieje i traci dal, zanim front dosięgnie jeźdźca.
  const near = sat((260 - gap) / 300) * (1 - e.ins);
  if (near > 0) { const q = near * near * (3 - 2 * near) * lerp(.85, 1, sat(-gap / 60)), sk = 1 - (1 - q) * (1 - q), z = K[4]; for (const k of ['sun', 'amb', 'haze', 'glow', 'hs', 'exp', 'hf', 'cl']) e[k] = mix(e[k], z[k], q); for (const k of ['mid', 'zen']) e[k] = mix(e[k], z[k], sk); e.den = Math.exp(lerp(Math.log(e.den), Math.log(1 / 230), q)); e.dark = lerp(e.dark, .8, q); e.ins = lerp(e.ins, 1, sat((70 - gap) / 110)); }
  e.near = near; return e;
}
