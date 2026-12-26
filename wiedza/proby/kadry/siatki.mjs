// Siatki do kadrów: zapis binarny dla kadr.c, zamiana modeli z JSON, skóra czerwia, szal, liny.
import fs from 'fs';
import { sat, mix, ss, fbm, ridge, noise, hash } from '../../../sandworm/tools/rzezba/sdf.mjs';
export function zapisz(plik, M) { // M: P, N, C (6 na wierzchołek: rgb, szorstkość, metal, przepuszczalność), T
  const nv = M.P.length / 3, nt = M.T.length / 3; const f = fs.openSync(plik, 'w'); fs.writeSync(f, Buffer.from(new Int32Array([nv, nt, 0, 0]).buffer));
  for (const a of [Float32Array.from(M.P), Float32Array.from(M.N), Float32Array.from(M.C), Int32Array.from(M.T)]) fs.writeSync(f, Buffer.from(a.buffer, a.byteOffset, a.byteLength)); fs.closeSync(f); return plik;
}
const BARWY = { kamien: [.60, .46, .32, .95, 0, 0], jasny: [.72, .60, .45, .9, 0, 0], kosc: [.76, .67, .52, .8, 0, 0], drewno: [.24, .16, .11, .9, 0, 0], skala: [.52, .30, .18, 1, 0, 0], bazalt: [.16, .13, .12, .8, 0, 0], zloto: [.98, .66, .26, .34, 1, 0], turkus: [.05, .34, .36, .30, 0, 0] };
export function model(json, nazwa, plik, barwa = 'kamien') { // rzeźba z tools/rzezba (P,T,N,A,W,K)
  const M = JSON.parse(fs.readFileSync(json))[nazwa], n = M.P.length / 3, C = new Float32Array(n * 6), B = BARWY[barwa];
  for (let i = 0; i < n; i++) { const k = M.K ? M.K[i] : 0, q = k === 1 ? BARWY.zloto : k === 2 ? BARWY.turkus : B, ao = M.A ? M.A[i] : 1, w = M.W ? M.W[i] : .5, br = k === 1 ? mix(.7, 1.02, ao) : mix(.62, 1, ao) * mix(.86, 1.22, sat((w - .35) * 1.5)); for (let c = 0; c < 3; c++) C[i * 6 + c] = Math.min(q[c] * br, .98); C[i * 6 + 3] = q[3]; C[i * 6 + 4] = q[4]; }
  return zapisz(plik, { P: M.P, N: M.N, C, T: M.T });
}
export function skan(json, plik, barwa = 'jasny') { // skan z muzeum: P,N,UV,T
  const M = JSON.parse(fs.readFileSync(json)), n = M.P.length / 3, C = new Float32Array(n * 6), B = BARWY[barwa]; for (let i = 0; i < n; i++) for (let c = 0; c < 6; c++) C[i * 6 + c] = B[c]; return zapisz(plik, { P: M.P, N: M.N, C, T: M.T });
}
function normalne(P, nx, ny, petla) { // siatka regularna nx na ny
  const N = new Float32Array(P.length), at = (i, j) => (j * nx + i) * 3; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = at(Math.max(i - 1, 0), j), b = at(Math.min(i + 1, nx - 1), j), c = at(i, Math.max(j - 1, 0)), d = at(i, Math.min(j + 1, ny - 1)); const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1, o = at(i, j); N[o] = x / l; N[o + 1] = y / l; N[o + 2] = z / l; } return N;
}
const siec = (nx, ny) => { const T = new Int32Array((nx - 1) * (ny - 1) * 6); let q = 0; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; T[q++] = a; T[q++] = b; T[q++] = c; T[q++] = b; T[q++] = d; T[q++] = c; } return T; };

// ---------- skóra czerwia: jedna funkcja wysokości ----------
// Trzy skale naraz: człony co 7,2 m (sylwetka), łuski co 1,7 m w mijankę jak u pangolina (rytm), prążki i ubytki (skala człowieka).
// Zwraca [wysokość, zagłębienie 0..1, krawędź 0..1, piasek 0..1, numer łuski 0..1, położenie w łusce 0..1]
const TAU = Math.PI * 2; export const OKRES = 1.7, CZLON = 7.2;
export function luska(d, a, o = {}) {
  const P = o.P || OKRES, n = o.n || 23, S = o.S || CZLON, u = a / TAU * n, up = sat(Math.sin(a) * 1.1 + .15), hr0 = hash(Math.floor(d / S) * 9.1 + 4);
  const wd = d + .22 * Math.sin(a * 3 + 1) + .12 * Math.sin(a * 7), fs = wd / S - Math.floor(wd / S), seg = Math.pow(Math.max(Math.sin(Math.PI * fs), 0), .42), szc = 1 - ss(0, .055, Math.min(fs, 1 - fs));
  const g = (k) => { const A = u + (k & 1 ? .5 : 0) + .10 * Math.sin(k * 2.3), i = Math.floor(A); return [A - i - .5, i]; };
  const brzeg = (k) => { const q = Math.abs(g(k)[0]) * 2, s = hash(k * 1.7 + 3) * TAU; return (k + 1) * P + (1 - Math.pow(q, 1.7)) * P * .74 - .2 + .05 * Math.sin(2 * a + s); };
  let k = Math.floor(d / P) - 2; while (d > brzeg(k)) k++; const b0 = brzeg(k - 1), b1 = brzeg(k), f = sat((d - b0) / (b1 - b0)), [q, i] = g(k), id = hash(k * 13.1 + i * 7.7), ub = id > .955 ? .35 : 1;
  const row = Math.abs(q) * 2, gr = mix(.20, .34, up) * (.8 + .4 * hash(k * 3.1 + i * 1.9)) * ub; let h = .42 * (seg - 1) * (.7 + .6 * hr0) - .30 * szc + gr * Math.pow(f, .72) * (1 - .35 * Math.pow(row, 2.2)) + .07 * Math.pow(1 - row, 1.3) * f * ub; const bruzda = ss(.86, 1, row); h -= .05 * bruzda * f;
  let kil = 0; for (const s of [-1, 1]) { const x = (a - Math.PI / 2 - s * .50) / .085; kil = Math.max(kil, Math.exp(-x * x)); } const kk = (k % 2 === 0 ? 1 : .35) * (.7 + .6 * hash(k * 5.3)); h += kil * (.05 + 1.0 * Math.pow(f, 2.0)) * kk; // dwa rzędy grzebieni prowadzących wzrok
  const pr = ridge(u * 7 + id * 9, d * .8, k * 3.3, 2), po = fbm(u * 5, d * 2.4, k + .5, 3), blz = Math.pow(sat(1 - Math.abs(noise(a * 2.1 + d * .21, d * .13 - a * .8, 5)) * 26), 1.5) * ss(.05, .3, noise(a * .9, d * .07, 9) + .15); h += .022 * (pr - .4) + .035 * po - .14 * blz;
  const gl = Math.max(ss(.22, .0, f) * .95, szc, bruzda * .5, blz * .5), kr = sat(ss(.35, 1, f) * (1 - bruzda * .5) + kil * f * .5); return [h, gl, sat(kr + .35 * (pr - .5) - (ub < 1 ? .3 : 0)), sat(ss(.40, .05, f) + szc * 1.2 + bruzda * .3) * sat(Math.sin(a) * 1.4 - .1), id, f];
}
// tor(d) -> {p,U,R}; d rośnie od czoła ku ogonowi
export function czerw(plik, tor, o = {}) {
  const R = o.R || 4.6, L = o.L || 132, nc = o.nc || 820, wiersze = []; for (let d = -4.6; d < L;) { wiersze.push(d); d += d < 4 ? .06 : d < (o.blisko || 48) ? .045 : .12; } const nr = wiersze.length, P = new Float32Array(nr * nc * 3), C = new Float32Array(nr * nc * 6), a0 = -.30 * Math.PI, a1 = 1.30 * Math.PI;
  for (let j = 0; j < nr; j++) { const d = wiersze[j], F = tor(Math.max(d, 0)), t0 = sat((d + 4.6) / 9.5), pr = d < 4.9 ? Math.pow(1 - Math.pow(1 - t0, 2.3), .62) * .97 : .97 + .03 * ss(4.9, 12, d), og = 1 - .78 * ss(L * .62, L, d), fal = 1 + .022 * Math.sin(d * .45); let c = F.p; if (d < 0) c = [F.p[0] + F.T[0] * d, F.p[1] + F.T[1] * d - .10 * d * d * .12, F.p[2] + F.T[2] * d];
    for (let i = 0; i < nc; i++) { const a = a0 + (a1 - a0) * i / (nc - 1), ca = Math.cos(a), sa = Math.sin(a); const [h, gl, kr, pi, id, f] = luska(d + 5, a, o); const pl = d < 7 ? .55 * Math.pow(Math.abs(Math.sin(a * 2.5 + .3)), .5) - .4 : 0, r = (R * pr * fal + (h * (o.hk || 1) + pl * ss(7, 2, d)) * Math.min(1, pr * 1.4)) * og, q = (j * nc + i) * 3; for (let k = 0; k < 3; k++) P[q + k] = c[k] + (F.R[k] * ca + F.U[k] * sa) * r;
      // barwa: ciemne mięso w szczelinach, umbra na łusce, starta jasna krawędź, piasek zalegający
      const n1 = fbm(d * .11, a * 1.3, 3, 4), n2 = fbm(d * .9, a * 6, 9, 3); let c0 = [.085, .055, .042], z = .75 + .6 * id + .9 * n1 + .6 * n2; let r3 = c0.map((v, k) => v * z); const rog = Math.pow(sat(kr * .95 + n2 * .5 + (id - .5) * .3), 1.6); r3 = r3.map((v, k) => mix(v, [.46, .285, .135][k], rog * .9)); r3 = r3.map((v, k) => mix(v, [.70, .52, .33][k], ss(.88, 1, f) * .55 * (1 - gl))); r3 = r3.map((v, k) => mix(v, [.050, .018, .014][k], sat(gl * 1.0))); const ps = sat((pi + n1 * 1.6 + n2 * .8 - .62) * 1.7) * (o.pyl === undefined ? .7 : o.pyl); r3 = r3.map((v, k) => mix(v, [.66, .43, .24][k], ps)); const e = (j * nc + i) * 6; for (let k = 0; k < 3; k++) C[e + k] = Math.max(.01, r3[k]); C[e + 3] = mix(mix(.60, .38, kr), 1, ps); C[e + 4] = 0; C[e + 5] = 0; } }
  return zapisz(plik, { P, N: normalne(P, nc, nr), C, T: siec(nc, nr) });
}
// Wstęga (szal): kształt(t 0..1, w -1..1) -> punkt
export function wstega(plik, f, barwa, nt = 260, nw = 28) { const P = new Float32Array(nt * nw * 3), C = new Float32Array(nt * nw * 6); for (let j = 0; j < nt; j++) for (let i = 0; i < nw; i++) { const t = j / (nt - 1), w = i / (nw - 1) * 2 - 1, p = f(t, w), q = (j * nw + i) * 3, b = typeof barwa === 'function' ? barwa(t, w) : barwa; P[q] = p[0]; P[q + 1] = p[1]; P[q + 2] = p[2]; for (let k = 0; k < 6; k++) C[q * 2 + k] = b[k]; } return zapisz(plik, { P, N: normalne(P, nw, nt), C, T: siec(nw, nt) }); }
export function rura(plik, pts, r, barwa, n = 10) { const nt = pts.length, P = new Float32Array(nt * (n + 1) * 3), C = new Float32Array(nt * (n + 1) * 6); for (let j = 0; j < nt; j++) { const a = pts[Math.max(j - 1, 0)], b = pts[Math.min(j + 1, nt - 1)]; let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t); t = t.map((v) => v / l); let u = Math.abs(t[1]) < .9 ? [t[2], 0, -t[0]] : [0, -t[2], t[1]]; const ul = Math.hypot(...u); u = u.map((v) => v / ul); const w = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]; for (let i = 0; i <= n; i++) { const f = i / n * TAU, R = typeof r === 'function' ? r(j / (nt - 1), i / n) : r, q = (j * (n + 1) + i) * 3; for (let k = 0; k < 3; k++) P[q + k] = pts[j][k] + (u[k] * Math.cos(f) + w[k] * Math.sin(f)) * R; for (let k = 0; k < 6; k++) C[q * 2 + k] = barwa[k]; } } return zapisz(plik, { P, N: normalne(P, n + 1, nt), C, T: siec(n + 1, nt) }); }
