// Wrak: kadłub z klepek, z jednej strony zdarty do wręgów. Dziób ku +z, długość ok. 16, wysokość ok. 9 z masztem.
import { sat, ss, box, cap, fbm, hash } from '../obiekty-pole-odleglosci/kod.mjs';
const abs = Math.abs, hyp = Math.hypot;
export function wrak() {
  const B = (z) => 2.0 * Math.pow(sat(1 - Math.pow(abs(z) / 8.2, z > 0 ? 2.3 : 3.2)), .72), keel = (z) => .05 * z * z * .38 + (z > 5 ? (z - 5) * (z - 5) * .16 : 0), deck = (z) => 3.0 + .034 * z * z + (z < -4.6 ? 1.1 * ss(-4.6, -4.9, z) : 0);
  const hull = (x, y, z, o, u = 0) => { const b = B(z) - o, k = keel(z) + o, D = deck(z) + u, t = sat((y - k) / (3.1 - k * .3)); const w = b * Math.pow(t, .48) * (1 + .10 * sat(y / 3)); return Math.max((abs(x) - w) * .70, (k - y) * .7, abs(z) - 8.15 + o, y - D); };
  const brk = (x, y, z) => { const n = .9 * fbm(x * .8, y * .8, z * .8, 4); return Math.min(hyp((x - 2.2) / 1.6, (y - 2.0) / 1.55, (z - 1.0) / 2.7) - 1 - n, hyp((x + 2.2) / 1.3, (y - 2.7) / 1.0, (z + 2.6) / 2.0) - 1 - n, hyp(x / 2.2, (y - 3.4) / .9, (z - 4.2) / 1.5) - 1 - n); };
  return (x, y, z) => {
    const X = abs(x); let o = hull(x, y, z, 0); const pl = y * 2.7 + .06 * z * Math.sin(z * .2), f = pl - Math.floor(pl); let s = Math.max(o - .045 * ss(.0, .10, f) * ss(1, .84, f), -hull(x, y - .06, z, .13)); const sm = abs(((z / 2.1 + Math.floor(pl) * .37 + 50) % 1) - .5); s += .05 * ss(.02, .0, sm); s = Math.max(s, -brk(x, y, z) * .6); let d = s;
    const w = hull(x, y, z, .10, 1.6), q = ((z + 50.3) % .72) - .36, nr = Math.floor((z + 50.3) / .72), ub = hash(nr * 3 + (x > 0 ? 1 : 0)); const ri = Math.max(w, -hull(x, y, z, .42, 1.9), abs(q) - .11, y - deck(z) - (ub < .3 ? -.9 : 1.15 * ub) * ss(6.6, 4.4, abs(z))); d = Math.min(d, ri); d = Math.min(d, Math.max(hull(x, y, z, .06), abs(y - 2.35 - .03 * z * z * .5) - .06, brk(x, y + .4, z) < .1 ? 1 : -1)); // pokład
    d = Math.min(d, Math.max(hull(x, y, z, -.10), abs(y - deck(z) + .10) - .10, -hull(x, y, z, .16), -brk(x, y, z) * .5)); d = Math.min(d, Math.max(hull(x, y, z, -.08), abs(y - 1.95 - .025 * z * z) - .07, -hull(x, y, z, .1), -brk(x, y, z) * .5)); // listwy
    d = Math.min(d, cap(x, y, z, [0, keel(6.5), 6.6], [0, 5.9, 9.3], .22, .14), cap(x, y, z, [0, 5.0, 8.0], [.1, 6.5, 12.2], .15, .06)); d = Math.min(d, cap(x, y, z, [0, 1, 1.6], [.25, 8.6, 1.1], .25, .19), cap(x, y, z, [0, 1, -3.2], [-.2, 5.2, -3.6], .22, .19), cap(x, y, z, [-2.7, 6.9, .9], [2.9, 7.3, 1.35], .10, .09)); if (z < -4.4) { d = Math.min(d, Math.max(hull(x, y - .02, z, .10), abs(y - 4.7) - .07)); }
    if (d < .4) d += .018 * fbm(x * 3, y * 3, z * .8, 3); return d; };
}
