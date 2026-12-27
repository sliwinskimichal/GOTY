// Dłoń kolosa: nadgarstek na 0, czubek środkowego palca ok. 9,5, wnętrze ku +z. Proporcje z anatomii, gest z listy zgięć.
import { ss, smin, smax, fbm, noise, ell, box, cap, sph } from '../obiekty-pole-odleglosci/kod.mjs';
const D = Math.PI / 180, abs = Math.abs;
// długości palców względem środkowego i podział na paliczki: 44, 31 i 25%
export const ANATOMIA = { wskazujacy: .90, srodkowy: 1, serdeczny: .93, maly: .74, paliczki: [.44, .31, .25] };
// gesty: dla każdego palca [rozchylenie w bok, zgięcie 1, 2, 3]; kciuk – cztery punkty
export const GESTY = { otwarta: [[-15, 10, 20, 16], [-4, 5, 16, 14], [7, 12, 26, 20], [21, 18, 34, 26]], blaga: [[-7, 24, 34, 26], [-2, 16, 30, 24], [4, 26, 40, 30], [12, 38, 48, 34]], stoj: [[-6, 2, 5, 4], [-2, 0, 4, 3], [3, 2, 6, 4], [9, 4, 8, 6]] };
const palec = ([x, y, z], L, r, [sp, ...cu]) => { const P = [[x, y, z]]; let a = 0; ANATOMIA.paliczki.forEach((k, i) => { a += cu[i] * D; const p = P[i], s = Math.sin(sp * D), l = L * k; P.push([p[0] + s * l * Math.cos(a), p[1] + Math.cos(sp * D) * l * Math.cos(a), p[2] + l * Math.sin(a)]); }); return { P, r }; };
export function dlon({ gest = 'otwarta', L = 4.15, detal = 1, zlam = null } = {}) {
  const G = GESTY[gest], F = [[[-1.36, 4.55, .05], ANATOMIA.wskazujacy, .50], [[-.44, 4.85, 0], 1, .52], [[.50, 4.72, 0], ANATOMIA.serdeczny, .50], [[1.36, 4.25, .05], ANATOMIA.maly, .43]].map(([p, k, r], i) => palec(p, L * k, r, G[i])), T = { P: [[-1.35, 1.75, .30], [-2.55, 3.15, .85], [-3.10, 4.55, 1.25], [-3.22, 5.60, 1.62]], r: .66 };
  const czlon = (x, y, z, { P, r }) => { let f = 1e9; for (let i = 0; i < 3; i++) { const a = P[i], b = P[i + 1], r0 = r * (1 - i * .13), r1 = r * (1 - (i + 1) * .13) * (i === 2 ? .82 : 1), s = cap(x, y, z, a, b, r0, r1); f = f > 1e8 ? s : smin(f, s, .10); f = smin(f, sph(x, y, z, a[0], a[1], a[2] - .04, r0 * 1.05), .10); f = smin(f, ell(x, y, z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + r0 * .28, r0 * .80, Math.hypot(b[1] - a[1], b[2] - a[2]) * .36, r0 * .78), .16); }
    for (let i = 1; i < 3; i++) { const p = P[i]; f = smax(f, -Math.max(Math.hypot(y - p[1], z - p[2] - r * 1.02) - r * .20, abs(x - p[0]) - r), .07); } return f; };
  return (x, y, z) => { let d = box(x, y, z, 0, 3.15, 0, 1.80, 1.65, .56, .52); d = smin(d, cap(x, y, z * 1.25, [0, -6, -.6], [0, 1.4, 0], 1.75, 1.22), 1.0); d = smin(d, ell(x, y, z, -1.22, 2.15, .48, .82, 1.35, .72), .5); d = smin(d, ell(x, y, z, 1.18, 2.1, .40, .66, 1.45, .60), .45); d = smax(d, -ell(x, y, z, .05, 3.0, 1.02, .95, 1.15, .62), .5); d = smin(d, cap(x, y, z, [-1.35, 4.40, .42], [1.30, 4.10, .42], .34, .30), .35);
    for (const f of F) d = smin(d, czlon(x, y, z, f), .20); d = smin(d, czlon(x, y, z, T), .30);
    if (detal) { for (const f of [...F, T]) { const a = f.P[2], b = f.P[3], r = f.r * .62, c = a.map((v, i) => v + (b[i] - v) * .72), l = Math.hypot(b[1] - a[1], b[2] - a[2]) || 1, uy = (b[1] - a[1]) / l, uz = (b[2] - a[2]) / l, dy = y - c[1], dz = z - c[2]; d = smin(d, Math.max(box(x - c[0], dy * uy + dz * uz, dy * uz - dz * uy, 0, .02, r * 1.02, r * .74, r * .95, .10, .07)), .03); } // paznokcie
      for (const f of F) d = smin(d, cap(x, y, z, [f.P[0][0] * .55, 1.6, -.50], [f.P[0][0], f.P[0][1], -.42], .10, .16), .22); // ścięgna na grzbiecie
      d = smax(d, -cap(x, y, z, [-1.5, 3.95, .72], [1.2, 3.35, .62], .055), .10); d = smax(d, -cap(x, y, z, [-.6, 3.3, .55], [-.35, 1.2, .95], .06), .12); // linie dłoni
      if (d < .5) { d += .035 * fbm(x * 1.6, y * 1.6, z * 1.6, 4); const k = noise(x * .8 + 5, y * .8, z * .8) + .5 * noise(x * 2.4, y * 2.4 + 3, z * 2.4); d += .10 * ss(.5, .85, k); } }
    return zlam ? Math.max(d, zlam(x, y, z)) : d; }; }
// ułamany palec i odprysk: płaszczyzny tnące w układzie dłoni
export const zlamanie = (x, y, z) => { const n = .10 * noise(x * 3, y * 3, z * 3) + .05 * noise(x * 7, y * 7, z * 7); return Math.min(y - 6.75 - .35 * (x - 2.3) + n, x - 1.75); };
