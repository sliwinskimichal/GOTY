// Skały, kości i wrak: most skalny, ostańce, czaszka pradawnego czerwia, statek z czasów morza.
import { sat, mix, ss, smin, smax, fbm, ridge, noise, hash, ell, box, cap, sph, prof, clamp } from './sdf.mjs';
const abs = Math.abs, hyp = Math.hypot, T2 = Math.PI * 2;
// Warstwy: twarde ławice wystają, miękkie się cofają
const strat = (y, k) => { const q = y * k, i = Math.floor(q), f = q - i, a = hash(i * 3.1), b = hash((i + 1) * 3.1); return mix(a, b, ss(.72, 1, f)) - .5; };
export function most() {
  const K = [[-12.6, -3, .3, 3.9], [-10.6, 1.4, .2, 2.7], [-8.7, 4.6, 0, 2.05], [-5.6, 7.2, -.2, 1.72], [-1.6, 8.35, 0, 1.30], [2.6, 8.2, .2, 1.28], [6.2, 6.7, .1, 1.72], [8.9, 3.9, -.1, 2.30], [10.6, .8, 0, 2.95], [12.4, -3, 0, 4.1]];
  return (x, y, z) => { let d = 1e9; for (let i = 0; i < K.length - 1; i++) d = smin(d, cap(x, y, z * .84, K[i], K[i + 1], K[i][3], K[i + 1][3]), 1.1); if (d > 3) return d * .8; const w = fbm(x * .16, y * .16, z * .16, 3) * 1.6, yy = y + w * .5 + x * .05; d -= .62 * strat(yy, 1.15) + .26 * strat(yy + 9, 3.1); d -= 1.15 * fbm(x * .30 + 4, y * .20, z * .30, 5); d += .42 * Math.pow(sat(ridge(x * .42, y * .10, z * .42, 4) - .10), 2) * 1.3; const c = abs(noise(x * .30 + 9, y * .16, z * .30)); d += .34 * ss(.05, 0, c); return d * .72; };
}
// Ostaniec: pokrywa z twardej skały, żłobione ściany, stożek osypiska
export function ostaniec(o) {
  const { R, H, seed: s, top = .84, lean = 0, tal = .20, n = 5 } = o; return (x0, y, z) => {
    const x = x0 - lean * y * y * .02, r = hyp(x, z), a = Math.atan2(x, z), ca = Math.sin(a), sa = Math.cos(a), t = sat(y / H); if (r > R * 2.6 + 1.5) return (r - R * 2.2) * .7;
    const k = 1 + .55 * fbm(ca * 1.2 + s, sa * 1.2, .25 * t + s, 3) * 1.5, tw = t * .5 + s; // zarys, pionowe żłoby, spękania
    const f1 = Math.pow(1 - abs(noise(ca * n * .55 + s * 3, sa * n * .55, tw)) * 1.7, 3), f2 = Math.pow(1 - abs(noise(ca * n * 1.5 + s, sa * n * 1.5 + 5, tw * 1.6)) * 1.8, 3); let rr = R * k * mix(1, top, t) - R * (.24 * sat(f1) + .10 * sat(f2)) * (1 - .25 * t);
    const yy = y + fbm(x * .25, s, z * .25, 3) * .9; rr += R * (.15 * strat(yy + s * 7, .95) + .06 * strat(yy + 5, 2.7)); rr += .09 * R * ss(.87, .90, t) - .10 * R * ss(.80, .86, t) * ss(.90, .87, t); // pokrywa z twardej ławicy nad podcięciem
    let d = Math.max((r - rr) * .60, (y - H * (1 - .10 * ss(.3, 1, r / (R * k))) - .55 * fbm(x * .8 + s, z * .8, 2, 4)) * .8); d -= .13 * fbm(x * 1.5, y * 1.1, z * 1.5, 4);
    const h = tal * H * (1 + .5 * noise(ca * 2 + s, sa * 2, 9)), st = Math.max((r - R * k * 1.02 - (h - y) * 1.05) * .66, y - h * 1.02); let q = st - .26 * fbm(x * .7, y * .7, z * .7, 4); if (q < 1.2) q -= .50 * ss(.22, .62, noise(x * 1.05 + s, y * 1.05, z * 1.05)); return smin(d, q, .35) * .82; };
}
// Czaszka: pięć rozwartych płatów z rzędami zębów, oś wzdłuż z, paszcza ku +z
export function czaszka() {
  return (x, y, z) => {
    const r = hyp(x, y), a0 = Math.atan2(x, y), n = Math.round(a0 / T2 * 5), a = a0 - n * T2 / 5, s = hash(n * 7 + 3); let d = 1e9; const L = 6.4 + s * .9, t = clamp(z / L, 0, 1), rc = 3.15 + 1.75 * t * t + .75 * Math.sin(t * 3.1) + .15 * s, aw = (.545 * (1 - Math.pow(t, 2.6)) + .012) * (1 - .10 * Math.sin(t * 9 + s * 5)), u = a * r, W = aw * rc;
    const th = mix(.34, .10, t) + .10 * Math.pow(1 - sat(abs(u) / (W + .01)), 2) + .13 * ss(.70, .96, abs(u) / (W + .01)); let p = Math.max((abs(r - rc) - th) * .8, (abs(u) - W) * .72, z - L, -.6 - z); const h1 = hyp((abs(u) - W * .46) / .42, (z - 1.35) / .85) - 1, h2 = hyp(u / .40, (z - 3.0) / .75) - 1; p = smax(p, -h1 * .42, .10); p = smax(p, -h2 * .38, .10); d = p;
    for (const [zr, h, m] of [[.30, 1.75, 6], [1.25, 1.45, 5], [2.25, 1.20, 5], [3.25, .95, 4], [4.2, .72, 3]]) { if (abs(z - zr) > 1.9) continue; const R = 3.15 + 1.75 * (zr / L) ** 2 + .75 * Math.sin(zr / L * 3.1), aa = .545 * (1 - Math.pow(zr / L, 2.6)), st = 2 * aa / m, i = clamp(Math.floor((a + aa) / st), 0, m - 1), c = (a + aa - (i + .5) * st) * r, g = hash(i * 5.3 + zr * 11 + n), H = h * (.65 + .5 * g), v = R - r; if (g < .12) continue; const q = sat(v / H), w = z - zr + .50 * v * v / H; d = Math.min(d, Math.max(hyp(c, w) - .165 * h * (1.10 - q), v - H, -.3 - v) * .8); }
    { const m = 9, i = clamp(Math.floor(t * m), 0, m - 1), zc = (i + .5) / m * L, tc = zc / L, awc = .545 * (1 - Math.pow(tc, 2.6)), Rc = 3.15 + 1.75 * tc * tc + .75 * Math.sin(tc * 3.1), h = mix(1.05, .5, tc), v = abs(u) - awc * Rc + .12, q = sat(v / h); d = Math.min(d, Math.max(hyp(z - zc - .5 * v * v / h, r - Rc + .35 * v) - .15 * h * (1.08 - q), v - h, -.2 - v) * .7); } // kły na krawędziach płata
    // Pierścień u nasady, kręgi
    const zz = z + .55, ri = hyp(r - 3.05, zz * .72) - .62 - .10 * Math.sin(a0 * 20) * ss(.4, 0, abs(zz)); d = smin(d, ri * .85, .35); for (let i = 0; i < 2; i++) { const zc = -1.6 - i * 1.15, q = hyp((r - 3.0 + i * .08), (z - zc) * .9) - .40 + .05 * Math.cos(a0 * 15); d = Math.min(d, Math.max(q, abs(z - zc) - .42)); }
    if (d < .7) { d += .05 * fbm(x * 1.4, y * 1.4, z * .7, 4); const k = noise(x * .7 + 3, y * .7, z * .5) + .5 * noise(x * 2.1, y * 2.1, z * 1.6); d += .20 * ss(.55, .9, k); const c = abs(noise(x * .5, y * .5 + 4, z * .28)); d += .10 * ss(.03, 0, c); } return d; };
}
// Wrak: drewniany kadłub z odsłoniętymi wręgami, dziób ku +z
export function wrak() {
  const B = (z) => 2.0 * Math.pow(sat(1 - Math.pow(abs(z) / 8.2, z > 0 ? 2.3 : 3.2)), .72), keel = (z) => .05 * z * z * .38 + (z > 5 ? (z - 5) * (z - 5) * .16 : 0), deck = (z) => 3.0 + .034 * z * z + (z < -4.6 ? 1.1 * ss(-4.6, -4.9, z) : 0);
  const hull = (x, y, z, o) => { const b = B(z) - o, k = keel(z) + o, D = deck(z), t = sat((y - k) / (3.1 - k * .3)); const w = b * Math.pow(t, .48) * (1 + .10 * sat(y / 3)); return Math.max((abs(x) - w) * .70, (k - y) * .7, abs(z) - 8.15 + o, y - D); };
  const brk = (x, y, z) => { const n = .9 * fbm(x * .8, y * .8, z * .8, 4); return Math.min(hyp((x - 2.2) / 1.6, (y - 2.0) / 1.55, (z - 1.0) / 2.7) - 1 - n, hyp((x + 2.2) / 1.3, (y - 2.7) / 1.0, (z + 2.6) / 2.0) - 1 - n, hyp(x / 2.2, (y - 3.4) / .9, (z - 4.2) / 1.5) - 1 - n); };
  return (x, y, z) => {
    const X = abs(x); let o = hull(x, y, z, 0); const pl = y * 2.7 + .06 * z * Math.sin(z * .2), f = pl - Math.floor(pl); let s = Math.max(o - .045 * ss(.0, .10, f) * ss(1, .84, f), -hull(x, y - .06, z, .13)); const sm = abs(((z / 2.1 + Math.floor(pl) * .37 + 50) % 1) - .5); s += .05 * ss(.02, .0, sm); s = Math.max(s, -brk(x, y, z) * .6); let d = s;
    const w = hull(x, y, z, .10), q = ((z + 50.3) % .72) - .36; const ri = Math.max(w, -hull(x, y, z, .42), abs(q) - .10, y - deck(z) + .35 * hash(Math.floor((z + 50.3) / .72)) * 2.2); d = Math.min(d, ri); d = Math.min(d, Math.max(hull(x, y, z, .06), abs(y - 2.35 - .03 * z * z * .5) - .06, brk(x, y + .4, z) < .1 ? 1 : -1)); // pokład
    d = Math.min(d, Math.max(hull(x, y, z, -.10), abs(y - deck(z) + .10) - .10, -hull(x, y, z, .16), -brk(x, y, z) * .5)); d = Math.min(d, Math.max(hull(x, y, z, -.08), abs(y - 1.95 - .025 * z * z) - .07, -hull(x, y, z, .1), -brk(x, y, z) * .5)); // listwy
    d = Math.min(d, cap(x, y, z, [0, keel(6.5), 6.6], [0, 5.9, 9.3], .22, .14), cap(x, y, z, [0, 5.0, 8.0], [.1, 6.5, 12.2], .15, .06)); d = Math.min(d, cap(x, y, z, [0, 1, 1.6], [.25, 8.6, 1.1], .25, .19), cap(x, y, z, [0, 1, -3.2], [-.2, 5.2, -3.6], .22, .19), cap(x, y, z, [-2.7, 6.9, .9], [2.9, 7.3, 1.35], .10, .09)); if (z < -4.4) { d = Math.min(d, Math.max(hull(x, y - .02, z, .10), abs(y - 4.7) - .07)); }
    if (d < .4) d += .018 * fbm(x * 3, y * 3, z * .8, 3); return d; };
}
