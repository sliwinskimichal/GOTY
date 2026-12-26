// Budowle bezimiennego miasta: spiralny minaret i świątynia z żebrowaną kopułą.
import { sat, mix, ss, smin, smax, fbm, noise, ell, box, cap, cyl, sph, prof } from './sdf.mjs';
const abs = Math.abs, hyp = Math.hypot, T2 = Math.PI * 2;
const cell = (a, n) => { const q = ((a / T2) * n + n * 100 + .5) % 1 - .5; return q * T2 / n; }; // kąt względem najbliższej z n osi
// Ostrołuk: |u| < w, od y0, zwieńczony na y1
const ogive = (u, y, w, y0, y1) => { const r = w * 1.55, c = y1 - Math.sqrt(r * r - (r - w) * (r - w)); return Math.max(y0 - y, y < c ? abs(u) - w : hyp(abs(u) + r - w, y - c) - r); };
const DOME = [[0, .92], [.12, 1.0], [.32, 1.10], [.55, 1.04], [.85, .80], [1.15, .42], [1.38, .15], [1.55, .03], [1.62, 0]];
const dome = (r, a, y, R, n, am) => { const k = prof(DOME, y / R)[1] * R, c = abs(Math.cos(a * n * .5)); return Math.max((r - k * (1 + am * (Math.pow(c, .6) - .7))) * .78, -y, y - 1.6 * R); };
const finial = (x, y, z, y0, s) => { const r = hyp(x, z); let d = Math.max(r - .035 * s, y0 - y, y - y0 - 1.05 * s); d = Math.min(d, sph(x, y, z, 0, y0 + .18 * s, 0, .15 * s), sph(x, y, z, 0, y0 + .46 * s, 0, .105 * s), sph(x, y, z, 0, y0 + .68 * s, 0, .07 * s)); return d; };
const worn = (d, x, y, z, k) => { if (d > .5) return d; const e = noise(x * .8 + 7, y * .8, z * .8) + .5 * noise(x * 2.3, y * 2.3 + 3, z * 2.3); return d + k * (.022 * fbm(x * 2.2, y * 2.2, z * 2.2, 4) + .10 * ss(.50, .85, e)); };

export function slimak() {
  const P = 1.16, N = 7, top = 8.05; const f = (x, y, z) => {
    const r = hyp(x, z), a0 = Math.atan2(x, z), a = a0 / T2 + (a0 < 0 ? 1 : 0); let d = Math.min(box(x, y, z, 0, -.5, 0, 2.75, 1.0, 2.75, .04), box(x, y, z, 0, .62, 0, 2.45, .16, 2.45, .04));
    for (let k = Math.max(-1, Math.floor((y - .7) / P - a) - 1); k <= Math.min(N, Math.floor((y - .7) / P - a) + 1); k++) {
      const q = k + a, R = 2.08 - .245 * q, y0 = .7 + P * q, y1 = Math.min(y0 + P, top); if (q < 0 || q > 6.6) continue; let w = Math.max(r - R, y - y1); const n = Math.max(6, Math.round(T2 * R / .46)), u = cell(a0, n) * R; const ni = Math.max(ogive(u, y, .145, y0 + .16, y0 + .86), R - .11 - r); w = Math.max(w, -ni); const co = Math.max(abs(r - R) - .055, abs(y - y1 + .05) - .045); w = Math.min(w, co);
      const pa = Math.max(abs(r - R + .05) - .045, y - y1 - (abs(cell(a0, n * 2) * R) < .062 ? .19 : .10), y1 - .1 - y); w = Math.min(w, pa); d = Math.min(d, w); }
    let t = cyl(x, y, z, 0, 8.45, 0, .46, .50, .02); t = Math.max(t, -Math.max(ogive(cell(a0, 6) * .46, y, .135, 8.10, 8.78), .28 - r), y < 8.0 ? 1 : -1); d = Math.min(d, t, cyl(x, y, z, 0, 8.98, 0, .54, .055, .02)); d = Math.min(d, dome(r, a0, y - 9.02, .47, 12, .06), finial(x, y, z, 9.68, .62));
    const br = noise(x * .55 + 3.3, y * .55, z * .55 + 1); d += .85 * ss(.30, .62, br) * ss(1.4, 2.4, y) * ss(8.0, 6.8, y); return worn(d, x, y, z, .8); };
  f.mat = (x, y, z) => (y > 9.66 ? 1 : y > 9.02 && hyp(x, z) > .1 ? 2 : 0); return f;
}
export function swiatynia() {
  const hole = (x, y, z) => hyp(x - 1.75, (y - 7.0) * .85, z - 1.35) - 1.05 - .55 * fbm(x * 1.4, y * 1.4, z * 1.4, 4) * 2;
  const f = (x, y, z) => {
    const X = abs(x), Z = abs(z), r = hyp(x, z), a = Math.atan2(x, z); let d = box(x, y, z, 0, .9, 0, 3.55, 2.45, 3.55, .04); d = Math.min(d, box(x, y, z, 0, 3.30, 0, 3.68, .09, 3.68, .03));
    // Blanki, wieżyczki narożne
    if (y > 3.2) { const m = (u) => abs(((u / .52 + 100.5) % 1 - .5) * .52) - .15; d = Math.min(d, Math.max(box(x, y, z, 0, 3.52, 0, 3.62, .26, 3.62, .02), -box(x, y, z, 0, 3.6, 0, 3.44, .6, 3.44), Math.max(m(x), Z - X) * (Z > X ? 1 : 0) + Math.max(m(z), X - Z) * (Z > X ? 0 : 1))); }
    { const q = hyp(X - 3.55, Z - 3.55), b = Math.atan2(X - 3.55, Z - 3.55); let t = Math.max(q - .62 + .03 * y, y - 4.75, -1.5 - y); t = Math.max(t, -Math.max(ogive(cell(b, 8) * .5, y, .11, 3.75, 4.45), .36 - q)); t = Math.min(t, Math.max(q - .64, abs(y - 4.75) - .06), Math.max(q - .66, abs(y - 3.55) - .05)); t = Math.min(t, dome(q, b, y - 4.80, .52, 12, .06), finial(X - 3.55, y, Z - 3.55, 5.58, .62)); d = Math.min(d, t); }
    // Cztery portale z ostrołukiem
    { const u = Z > X ? x : z, v = Math.max(X, Z); let p = Math.max(abs(u) - 1.95, abs(v - 3.75) - .42, y - 4.45, -1.5 - y) ; p = Math.min(p, Math.max(abs(u) - 2.03, abs(v - 3.75) - .50, abs(y - 4.45) - .08)); const g = ogive(u, y, 1.22, -2, 3.55); p = Math.min(p, d); p = Math.max(p, -Math.max(g, 3.25 - v)); const fr = Math.max(abs(g - .16) - .055, abs(v - 4.17) - .06, y + 1.5 < 0 ? 1 : -1); p = Math.min(p, fr); const ou = Math.max(abs(Math.max(abs(u) - 1.70, y - 4.10)) - .05, abs(v - 4.17) - .055); p = Math.min(p, ou); p = Math.max(p, -Math.max(ogive(u, y, .50, -2, 1.75), 2.4 - v)); for (const s of [-1, 1]) p = Math.max(p, -Math.max(ogive(u - s * 2.72, y, .34, .2, 2.45), 3.38 - v)); d = p; }
    // Bęben z oknami, kopuła-skorupa z wyrwą
    let b = cyl(x, y, z, 0, 4.25, 0, 2.42, 1.05, .02); b = Math.max(b, -Math.max(ogive(cell(a, 16) * 2.4, y, .20, 3.85, 4.88), 2.12 - r)); b = Math.min(b, cyl(x, y, z, 0, 5.22, 0, 2.56, .085, .02), cyl(x, y, z, 0, 5.05, 0, 2.48, .05, .02), cyl(x, y, z, 0, 3.62, 0, 2.52, .07, .02)); d = Math.min(d, b);
    let c = dome(r, a, y - 5.30, 2.42, 32, .055); c = Math.max(c, -(dome(r, a, y - 5.30, 2.20, 32, 0)), -hole(x, y, z)); d = Math.min(d, c, Math.max(finial(x, y, z, 8.98, 1.15), -hole(x, y, z))); return worn(d, x, y, z, 1); };
  f.mat = (x, y, z) => { const r = hyp(x, z), X = abs(x), Z = abs(z), q = hyp(X - 3.55, Z - 3.55); if ((y > 8.98 && r < .3) || (y > 5.55 && q < .3 && r > 3)) return 1; if (y > 5.31 && r < 3) return hole(x, y, z) < .10 || dome(r, 0, y - 5.30, 2.42, 32, 0) < -.12 ? 0 : 2; if (y > 4.82 && q < .8) return 2; const v = Math.max(X, Z), u = Z > X ? x : z; return v > 4.12 && abs(u) < 1.95 && y < 4.35 && ogive(u, y, 1.22, -2, 3.55) > .10 ? 2 : 0; }; return f;
}
