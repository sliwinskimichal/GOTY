// Strażnik: zakapturzona postać z mieczem i słoneczną obręczą. Wysokość 10 jednostek.
import { sat, mix, ss, smin, smax, fbm, noise, ell, box, cap, cyl, sph, prof, rx } from './sdf.mjs';
const abs = Math.abs, hyp = Math.hypot;
// Szata: [y, rx, rz, środek z, fałdy]
const ROBE = [[1.0, 1.62, 1.34, 0, 1], [1.7, 1.50, 1.24, 0, 1], [3.2, 1.22, 1.02, -.02, .95], [4.6, 1.02, .86, -.02, .75], [5.5, .98, .80, 0, .45], [6.4, 1.16, .84, .02, .12], [7.2, 1.30, .78, 0, 0], [7.75, 1.05, .66, 0, 0], [8.2, .55, .52, 0, 0]];
const CAPE = [[4.9, 1.62, 1.30, -.10, 1], [5.6, 1.58, 1.18, -.08, .9], [6.5, 1.62, 1.06, -.04, .6], [7.2, 1.55, .92, 0, .3], [7.7, 1.22, .78, .02, .12], [8.1, .74, .66, .04, .05], [8.4, .55, .56, .05, 0]];
const fold = (a, y, n, s) => { const w = a * n + Math.sin(a * 2 + s) * 1.1 + Math.sin(y * .55 + s) * .55 + Math.sin(a * 5 + y * .7) * .3, v = Math.sin(w); return (1 - Math.pow(abs(Math.sin(w * .5)), .75)) * -1.25 + v * .18 + .35; };
const loft = (K, x, y, z, n, s, am) => { const k = prof(K, y), dz = z - k[3], a = Math.atan2(x / k[1], dz / k[2]), q = hyp(x / k[1], dz / k[2]) || 1e-6, f = k[4] * am * fold(a, y, n, s); return (q - 1) * Math.min(k[1], k[2]) * .82 - f; };
export function straznik(o = {}) {
  const halo = o.halo !== 0;
  return (x, y0, z) => {
    let d = 1e9, y = y0 < 1.3 ? y0 : y0 < 5.4 ? 1.3 + (y0 - 1.3) * .561 : y0 - 1.8; // smukła sylwetka: dół szaty wyciągnięty
    // Cokół: trzy stopnie, wieniec i wnęka na napis
    if (y < 1.6) { d = box(x, y, z, 0, -.82, 0, 2.35, 1.18, 2.10, .03); d = Math.min(d, box(x, y, z, 0, .50, 0, 2.12, .20, 1.88, .03)); let c = box(x, y, z, 0, .80, 0, 1.95, .26, 1.70, .03); c = Math.max(c, -box(x, y, z, 0, .80, 1.74, 1.55, .15, .10, .02)); c = Math.max(c, -box(abs(x), y, z, 1.99, .80, 0, .10, .15, 1.35, .02)); d = Math.min(d, c); }
    if (y > .7 && y < 8.6) { // szata z ciężkimi fałdami, rozcięta z przodu
      let r = Math.max(loft(ROBE, x, y, z, 11, .4, .115), .98 - y, y - 8.4); const hem = y - 1.0; r = Math.max(r, -(cap(x, y, z, [0, 1.0, 1.55], [0, 4.4, 1.0], .20, .02) + .02)); r -= .05 * ss(.45, .30, hem) * ss(.02, .12, hem); d = Math.min(d, r);
      const belt = Math.max(loft(ROBE, x, y, z, 11, .4, .03) - .09, abs(y - 5.45) - .17); d = Math.min(d, belt); const sash = Math.max(box(x - .06 * (5 - y), y, z, 0, 4.2, .92 + (5.4 - y) * .07, .20 + (5.4 - y) * .03, 1.35, .09, .03)); d = Math.min(d, sash);
    }
    if (y > 4.3) { // opończa na barkach: warstwa z postrzępionym brzegiem
      const a = Math.atan2(x, z), e = 5.25 + .20 * Math.cos(a * 2) + .30 * Math.cos(a) * -1 + .07 * Math.sin(a * 13) + .05 * Math.sin(a * 23 + 1); let c = loft(CAPE, x, y, z, 9, 2.1, .085); c = Math.max(c, e - y, y - 8.35); c = smax(c, -(c + .16), .02); const gap = ss(.62, .30, abs(x)) * ss(0, .5, z); c = Math.max(c, gap > 0 ? (.34 + (7.7 - y) * .16 - abs(x)) * (z > 0 ? 1 : -1) : -1); d = Math.min(d, c);
      const cl = cap(abs(x), y, z, [0, 7.62, .98], [.42, 7.86, .74], .07, .06); d = Math.min(d, cl, sph(x, y, z, 0, 7.56, .99, .17)); // spięcie
    }
    // Ręce: szerokie rękawy, dłonie na głowicy miecza
    if (y > 3.4 && y < 8) { const X = abs(x); let r = cap(X, y, z, [1.22, 7.15, .05], [1.52, 5.95, .52], .46, .40); r = smin(r, cap(X, y, z, [1.52, 5.95, .52], [.62, 5.72, 1.30], .40, .46), .25);
      const dr = Math.max(ell(X, y, z, 1.02, 5.05, 1.00, .34, 1.25, .46) + .05 * Math.sin(X * 14 + y * 2) * ss(5.8, 4.4, y), y - 5.9); r = smin(r, dr, .28); const op = cap(X, y, z, [.95, 5.74, 1.16], [.30, 5.70, 1.46], .26, .40); r = smax(r, -op, .05); d = smin(d, r, .10);
      const wr = cap(X, y, z, [.95, 5.80, 1.18], [.30, 5.78, 1.42], .17, .15); let h = smin(wr, ell(X, y, z, .17, 5.80, 1.46, .27, .20, .24), .10); for (let i = 0; i < 4; i++) h = smin(h, cap(X, y, z, [.26 - i * .015, 5.90 - i * .085, 1.60], [.02, 5.88 - i * .085, 1.72], .062, .055), .035); d = Math.min(d, h); }
    // Miecz: głownia z ością, jelec, głowica
    { const w = .33 - .05 * ss(4.6, 1.1, y), t = .10 * sat(1 - abs(x) / (w + .02)) + .028; let b = Math.max(abs(x) - w, abs(z - 1.60) - t, y - 4.85, .95 - y); b = Math.max(b, -(Math.max(abs(x) - .055, 2.0 - y, y - 4.6, .055 - abs(z - 1.60)))); d = Math.min(d, b); const c = Math.max(box(x, y - .10 * x * x, z, 0, 4.92, 1.60, 1.02, .115 + .03 * abs(x), .16, .04)); d = Math.min(d, c, cap(x, y, z, [0, 4.9, 1.60], [0, 6.0, 1.60], .115), ell(x, y, z, 0, 6.16, 1.60, .22, .20, .20), sph(abs(x), y, z, 1.02, 5.05, 1.60, .15)); }
    // Kaptur z głęboką czeluścią, w środku gładka maska
    if (y > 7.2) { let h = ell(x, y, z, 0, 8.72, -.02, .80, .98, .86); h = smin(h, cap(x, y, z, [0, 9.25, -.10], [0, 9.72, -.42], .40, .12), .35); h = smin(h, ell(x, y, z, 0, 8.05, .02, .86, .55, .74), .25); const a = Math.atan2(x, y - 8.6); h -= .035 * Math.sin(a * 9 + z * 3) * ss(9.6, 8.2, y);
      const br = ell(x, y, z, 0, 8.58, .66, .60, .84, .50); h = smin(h, Math.max(br, -ell(x, y, z, 0, 8.55, .80, .50, .74, .60)), .08); h = smax(h, -ell(x, y, z, 0, 8.52, .78, .47, .70, .74), .06); d = smin(d, h, .12);
      let m = ell(x, y, z, 0, 8.52, .16, .40, .60, .42); m = smin(m, cap(x, y, z, [0, 8.70, .54], [0, 8.42, .66], .055, .10), .10); m = smin(m, cap(abs(x), y, z, [.05, 8.74, .56], [.30, 8.72, .44], .06, .05), .06); m = smax(m, -ell(abs(x), y, z, .17, 8.60, .60, .11, .055, .10), .03); m = smax(m, -box(x, y, z, 0, 8.20, .58, .13, .012, .10), .02); d = Math.min(d, m); }
    // Obręcz słoneczna za głową
    if (halo && y > 6.6) { const p = rx([x, y, z], 0), u = p[0], v = p[1] - 8.85, w = p[2] + .72, r = hyp(u, v), a = Math.atan2(u, v), k = 24, q = (a / 6.2832 * k + 100) % 1 - .5, l = Math.floor(a / 6.2832 * k + 100) % 2; let g = Math.max(abs(r - 1.72) - .13, abs(w) - .11) - .015; g = Math.min(g, Math.max(abs(r - 1.38) - .055, abs(w) - .075)); const ray = Math.max(r - (l ? 2.42 : 2.12), 1.75 - r, abs(q) * 6.2832 / k * r - .085 * (1 - (r - 1.75) / (l ? 1.1 : .8)) - .012, abs(w) - .075); g = Math.min(g, ray); const sp = Math.max(1.36 - r, r - 1.70, abs((a / 6.2832 * 12 + 100.5) % 1 - .5) * 6.2832 / 12 * r - .055, abs(w) - .06); g = Math.min(g, sp); if (o.chip) g = Math.max(g, o.chip(u, v, w)); d = Math.min(d, g); d = Math.min(d, cap(x, y, z, [0, 7.4, -.62], [0, 7.6, -.74], .16)); }
    if (d < .6) { d += .030 * fbm(x * 1.7, y0 * 1.7, z * 1.7, 4); const e = noise(x * .9 + 7, y0 * .9, z * .9) + .5 * noise(x * 2.6, y0 * 2.6 + 3, z * 2.6); d += .09 * ss(.52, .85, e); } // zwietrzenie i ubytki
    return o.cut ? Math.max(d, o.cut(x, y0, z)) : d;
  };
}
