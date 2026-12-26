// Głowa kolosa: spokojna twarz z zamkniętymi oczami, nakrycie w pasy, tarcza słońca na czole. Broda na 0, ciemię na 10.
import { sat, mix, ss, smin, smax, fbm, noise, ell, box, cap, cyl, sph } from './sdf.mjs';
const abs = Math.abs, hyp = Math.hypot;
export function glowa(o = {}) {
  return (x, y, z) => {
    const X = abs(x); let f = ell(x, y, z, 0, 5.3, .1, 3.05, 4.5, 3.45);
    f = smin(f, ell(x, y, z, 0, 2.0, 1.55, 1.75, 1.75, 1.75), 1.6); f = smin(f, ell(X, y, z, 1.62, 3.95, 1.95, 1.15, 1.35, 1.15), .9); f = smin(f, ell(x, y, z, 0, 7.3, 1.25, 2.55, 2.2, 2.25), .8);
    // Oczodoły, łuki brwiowe, powieki
    f = smax(f, -ell(X, y, z, 1.27, 5.22, 3.62, 1.02, .66, .72), .42); f = smin(f, cap(X, y, z, [.42, 6.02, 3.42], [1.35, 6.32, 3.10], .20, .19), .34); f = smin(f, cap(X, y, z, [1.35, 6.32, 3.10], [2.42, 5.82, 2.20], .19, .12), .34);
    let e = ell(X, y, z, 1.27, 5.14, 2.62, .82, .60, .72); const lid = 4.92 - .16 * Math.cos((X - 1.27) * 1.9); e = Math.max(e, -(Math.max(abs(y - lid) - .035, 2.6 - z) - .02)); f = smin(f, e, .10); f = smin(f, cap(X, y, z, [.62, lid - .02, 3.16], [2.0, lid + .02, 2.88], .055, .035), .06);
    // Nos
    let n = cap(x, y, z, [0, 6.15, 3.25], [0, 4.05, 4.42], .26, .40); n = smin(n, ell(X, y, z, .40, 3.88, 4.0, .36, .30, .46), .16); n = smin(n, ell(x, y, z, 0, 3.92, 4.40, .36, .32, .38), .14); n = smax(n, -ell(X, y, z, .24, 3.60, 4.12, .15, .13, .24), .06); f = smin(f, n, .36);
    // Usta i broda
    f = smax(f, -ell(X, y, z, .10, 3.36, 3.98, .10, .30, .20), .14); let u = smin(ell(X, y, z, .30, 2.96, 3.34, .62, .20, .44), ell(X, y, z, .75, 2.90, 3.10, .42, .14, .36), .12); let l = ell(x, y, z, 0, 2.54, 3.28, .74, .25, .44); f = smin(f, u, .12); f = smin(f, l, .14); const sl = 2.745 + .05 * Math.cos(X * 3.2) - .05 * X; f = smax(f, -(Math.max(abs(y - sl) - .022, X - 1.08, 2.8 - z)), .035); f = smax(f, -ell(x, y, z, 0, 2.12, 3.72, .60, .16, .30), .18); f = smin(f, ell(x, y, z, 0, 1.45, 2.92, .74, .60, .60), .45);
    f = smin(f, cap(x, y, z, [0, 1.6, -.4], [0, -4.5, -1.0], 1.75, 2.1), .6);
    // Nakrycie: pasy, opaska, płaty na ramiona
    let c = ell(x, y, z, 0, 5.95, -.55, 3.95, 4.75, 4.15); c = smin(c, Math.max(ell(X, y, z, 3.15, 1.0, -.55, 1.35, 5.2, 1.75), y - 7), .9); c = smin(c, ell(x, y, z, 0, .3, -2.6, 2.9, 5.4, 1.5), .8);
    const op = ell(x, y, z, 0, 4.35, 3.6, 2.72, 4.55, 4.2); c = smax(c, -op, .16); const st = Math.sin((y + X * .30 + (z < 0 ? .18 * z : 0)) * 6.4); c -= .055 * sat(st * 2.2) * ss(-.1, .25, op); c = Math.max(c, -4.4 - y);
    f = Math.min(f, c); const bd = Math.max(abs(y - 7.62 - .10 * z) - .36, -(ell(x, y, z, 0, 5.95, -.35, 3.80, 4.78, 4.12)), ell(x, y, z, 0, 5.95, -.35, 4.16, 5.06, 4.40)); f = Math.min(f, bd);
    // Tarcza słońca na czole
    { const u1 = x, v = y - 7.95, r = hyp(u1, v), a = Math.atan2(u1, v), w = z - 3.95 + v * .20; let s = Math.max(r - .78, abs(w) - .22) - .03; s = Math.max(s, -(Math.max(abs(r - .56) - .045, .10 - w))); const q = (a / 6.2832 * 16 + 50) % 1 - .5; s = Math.min(s, Math.max(r - 1.34, .85 - r, abs(q) * 6.2832 / 16 * r - .11 * (1.4 - r) - .015, abs(w + .04) - .13)); f = Math.min(f, s); }
    if (f < .7) { f += .045 * fbm(x * 1.1, y * 1.1, z * 1.1, 5); const k = noise(x * .55 + 3, y * .55, z * .55) + .5 * noise(x * 1.7, y * 1.7 + 3, z * 1.7); f += .16 * ss(.55, .9, k);
      const cr = abs(noise(x * .42 + 9, y * .36, z * .42) + .28 * noise(x * 1.6, y * 1.6, z * 1.6)); f += .17 * ss(.030, .0, cr) * ss(-.2, .3, noise(x * .3, y * .3 + 5, z * .3) + .1); }
    return o.cut ? Math.max(f, o.cut(x, y, z)) : f;
  };
}
