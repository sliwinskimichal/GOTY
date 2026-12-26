// Spis rzeźb: pole, granice, oczko siatki, liczba trójkątów.
import { straznik } from './straznik.mjs';
import { glowa } from './glowa.mjs';
import { dlon } from './dlon.mjs';
import { slimak, swiatynia } from './budowle.mjs';
import { most, ostaniec, czaszka, wrak } from './natura.mjs';
import { fbm } from './sdf.mjs';
const cut = (nx, ny, nz, c, a = .22) => (x, y, z) => nx * x + ny * y + nz * z - c + a * fbm(x * 1.3 + 3, y * 1.3, z * 1.3, 4) * 2;
const sl = slimak(), sw = swiatynia();
// Materiał: 0 kamień, 1 złoto, 2 turkus. Strażnik ma złotą obręcz, maskę, jelec i turkusową szarfę.
const sMat = (x, y, z) => { const r = Math.hypot(x, y - 10.65); if (z < -.45 && r > 1.24 && y > 8.4) return 1; if (y > 9.55 && y < 11.1 && z > .22 && Math.abs(x) < .43 && z < .76) return 1; if (z > 1.38 && y > 6.35 && y < 8.3 && (y < 6.98 || y > 7.72)) return 1; if (y > 9.1 && y < 9.75 && z > .6 && Math.abs(x) < .5) return 1; if (y > 5.0 && y < 5.72) return 2; if (Math.abs(x) < .32 && y > 3.0 && y < 5.4 && z > .9 && z < 1.42) return 2; return 0; };
// Głowa: złota opaska i tarcza, turkus w zagłębieniach pasów nakrycia.
const gMat = (x, y, z) => { const b = 7.62 + .10 * z; if (z > 3.2 && Math.hypot(x, y - 7.95) < 1.4) return 1; if (Math.abs(y - b) < .42 && Math.hypot(x / 4.0, (y - 5.95) / 4.9, (z + .35) / 4.25) > .985) return 1; const X = Math.abs(x), op = Math.hypot(x / 2.72, (y - 4.35) / 4.55, (z - 3.6) / 4.2); if (op < 1.04 || (y < 1.4 && X < 2.1) || y > 9.6) return 0; return Math.sin((y + X * .30 + (z < 0 ? .18 * z : 0)) * 6.4) > .30 ? 2 : 0; };
export const MODELS = {
  straznik: { f: straznik(), mat: sMat, lo: [-2.7, -.6, -2.4], hi: [2.7, 13.3, 2.4], h: .055, tri: 11000, gy: 0, w: (x, y, z) => (y > 9.2 ? 3 : y > 6.8 && z > .8 ? 2 : 1) },
  gruz: { f: straznik(), mat: sMat, lo: [-2.7, 0, -2.4], hi: [2.7, 13.3, 2.4], h: .10, tri: 150, gruz: 66 },
  stary: { f: straznik({ cut: cut(.62, .70, .1, 7.6, .55), chip: 0 }), mat: sMat, lo: [-2.7, -.6, -2.4], hi: [2.7, 13.3, 2.4], h: .06, tri: 7500, gy: 0 },
  glowa: { f: glowa({ cut: cut(-.72, .66, -.2, 6.6, .5) }), mat: gMat, lo: [-5.2, -4.2, -5.2], hi: [5.2, 11.6, 5.4], h: .075, tri: 10000, gy: -4, w: (x, y, z) => (z > 2 && y > 1 && y < 9 ? 4 : 1) },
  dlon: { f: dlon({ cut: cut(.80, .60, 0, 5.75, .25) }), lo: [-4.3, -3.2, -2.2], hi: [3.2, 10.2, 3.6], h: .055, tri: 8000, gy: -3 },
  slimak: { f: sl, mat: sl.mat, lo: [-2.95, -.6, -2.95], hi: [2.95, 10.5, 2.95], h: .055, tri: 9000, gy: -.5 },
  swiatynia: { f: sw, mat: sw.mat, lo: [-4.6, -1.0, -4.6], hi: [4.6, 10.4, 4.6], h: .07, tri: 13000, gy: 0 },
  most: { f: most(), lo: [-17, -3, -5.4], hi: [17, 11.4, 5.4], h: .16, tri: 7000, gy: -2 },
  skala1: { f: ostaniec({ R: 2.9, H: 7.6, seed: 1.7 }), lo: [-6.6, -1, -6.6], hi: [6.6, 9.2, 6.6], h: .11, tri: 6500, gy: -.5 },
  skala2: { f: ostaniec({ R: 1.45, H: 9.4, seed: 4.2, top: .70, lean: .4, tal: .13, n: 4 }), lo: [-4.6, -1, -4.6], hi: [5, 10.8, 4.6], h: .09, tri: 5000, gy: -.5 },
  skala3: { f: ostaniec({ R: 5.0, H: 5.6, seed: 8.6, top: .92, tal: .24, n: 8 }), lo: [-11, -1, -11], hi: [11, 7.2, 11], h: .15, tri: 7500, gy: -.5 },
  czaszka: { f: czaszka(), lo: [-8, -3.4, -3.6], hi: [8, 7.8, 8.2], h: .085, tri: 13000, gy: -1 },
  wrak: { f: wrak(), lo: [-3.4, -.6, -8.6], hi: [3.4, 9.2, 12.6], h: .07, tri: 12000, gy: 0 },
};
