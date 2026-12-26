// Dłoń kolosa wystająca z wydmy: nadgarstek na 0, palce do 9,5, wnętrze dłoni ku +z.
import { ss, smin, smax, fbm, noise, ell, box, cap, sph } from './sdf.mjs';
const abs = Math.abs, D = Math.PI / 180;
// Palec: podstawa, długość, promień, rozchylenie, zgięcia
const FIN = [[-1.36, 4.55, .05, 3.65, .50, -9, [10, 20, 16]], [-.44, 4.85, 0, 4.15, .52, -2.5, [5, 16, 14]], [.50, 4.72, 0, 3.80, .50, 4, [12, 26, 20]], [1.36, 4.25, .05, 3.00, .43, 13, [18, 34, 26]]].map(([x, y, z, L, r, sp, cu]) => { const P = [[x, y, z]]; let a = 0; [.44, .31, .25].forEach((k, i) => { a += cu[i] * D; const p = P[i], s = Math.sin(sp * D), l = L * k; P.push([p[0] + s * l * Math.cos(a), p[1] + Math.cos(sp * D) * Math.cos(a) * l, p[2] + Math.sin(a) * l]); }); return { P, r, a }; });
const TH = [[-1.35, 1.75, .30], [-2.55, 3.15, .85], [-3.10, 4.55, 1.25], [-3.22, 5.60, 1.62]];
export function dlon(o = {}) {
  return (x, y, z) => {
    let d = box(x, y, z * 1.0, 0, 3.15, 0, 1.80, 1.65, .56, .52); d = smin(d, cap(x, y, z * 1.25, [0, -6, -.6], [0, 1.4, 0], 1.75, 1.22), 1.0); d = smin(d, ell(x, y, z, -1.22, 2.15, .48, .82, 1.35, .72), .5); d = smin(d, ell(x, y, z, 1.18, 2.1, .40, .66, 1.45, .60), .45); d = smax(d, -ell(x, y, z, .05, 3.0, 1.02, .95, 1.15, .62), .5);
    d = smin(d, cap(x, y, z, [-1.35, 4.40, .42], [1.30, 4.10, .42], .34, .30), .35); // poduszki u nasady palców
    const lim = (F, i0) => { let f = 1e9; const { P, r } = F; for (let i = i0; i < 3; i++) { const a = P[i], b = P[i + 1], r0 = r * (1 - i * .13), r1 = r * (1 - (i + 1) * .13) * (i === 2 ? .82 : 1); let s = cap(x, y, z, a, b, r0, r1); f = Math.min(f, 1e8) > 1e7 ? s : smin(f, s, .10); f = smin(f, sph(x, y, z, a[0], a[1], a[2] - .04, r0 * 1.05), .10); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + r0 * .28]; f = smin(f, ell(x, y, z, m[0], m[1], m[2], r0 * .80, Math.hypot(b[1] - a[1], b[2] - a[2]) * .36, r0 * .78), .16); }
      for (let i = 1; i < 3; i++) { const p = P[i]; f = smax(f, -Math.max(Math.hypot(y - p[1], z - p[2] - r * 1.02) - r * .20, abs(x - p[0]) - r), .07); } return f; };
    for (const F of FIN) d = smin(d, lim(F, 0), .20); const T = { P: TH, r: .66 }; d = smin(d, lim(T, 0), .30);
    // Paznokcie po stronie grzbietu
    for (const F of [...FIN, T]) { const a = F.P[2], b = F.P[3], r = F.r * .62, t = .72, c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], l = Math.hypot(b[1] - a[1], b[2] - a[2]) || 1, uy = (b[1] - a[1]) / l, uz = (b[2] - a[2]) / l, dy = y - c[1], dz = z - c[2], v = dy * uy + dz * uz, w = -dy * -uz * -1 - dz * uy, wb = dy * uz - dz * uy; d = smin(d, Math.max(box(x - c[0], v, wb, 0, .02, r * 1.02, r * .74, r * .95, .10, .07)), .03); }
    // Linie dłoni
    d = smax(d, -(cap(x, y, z, [-1.5, 3.95, .72], [1.2, 3.35, .62], .055)), .10); d = smax(d, -(cap(x, y, z, [-.6, 3.3, .55], [-.35, 1.2, .95], .06)), .12);
    if (d < .5) { d += .035 * fbm(x * 1.6, y * 1.6, z * 1.6, 4); const k = noise(x * .8 + 5, y * .8, z * .8) + .5 * noise(x * 2.4, y * 2.4 + 3, z * 2.4); d += .10 * ss(.5, .85, k); const cr = abs(noise(x * .55 + 2, y * .42, z * .55) + .25 * noise(x * 2, y * 2, z * 2)); d += .10 * ss(.035, 0, cr); }
    return o.cut ? Math.max(d, o.cut(x, y, z)) : d;
  };
}
