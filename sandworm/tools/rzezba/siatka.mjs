// Z pola odległości do siatki: surface nets, upraszczanie metodą kwadryk, okluzja i starcie krawędzi.
import { clamp, sat } from './sdf.mjs';

export function nets(f, lo, hi, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), B = 4, at = (i, j, k) => (k * ny + j) * nx + i, bd = B * h * .87;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const c = (B - 1) * .5, d = f(lo[0] + (i + c) * h, lo[1] + (j + c) * h, lo[2] + (k + c) * h), far = Math.abs(d) > bd * 2.6 + h * 2, k1 = Math.min(nz, k + B), j1 = Math.min(ny, j + B), i1 = Math.min(nx, i + B);
    for (let c3 = k; c3 < k1; c3++) for (let b = j; b < j1; b++) for (let a = i; a < i1; a++) V[at(a, b, c3)] = far ? d : f(lo[0] + a * h, lo[1] + b * h, lo[2] + c3 * h);
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = []; const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const g = []; let m = 0; for (let q = 0; q < 8; q++) { const v = V[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; g.push(v); if (v < 0) m |= 1 << q; } if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, c = 0; for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const t = g[a] / (g[a] - g[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; c++; }
    id[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / c) * h, lo[1] + (j + y / c) * h, lo[2] + (k + z / c) * h);
  }
  const quad = (a, b, c, d, s) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (s) T.push(a, b, c, a, c, d); else T.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = V[at(i, j, k)] < 0; if (s !== V[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], s);
    if (s !== V[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], s);
    if (s !== V[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], s);
  }
  return { P: Float64Array.from(P), T: Int32Array.from(T) };
}
const grad = (f, x, y, z, e) => { const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e), g = [a - b - c + d, -a - b + c + d, -a + b - c + d], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (4 * e)]; };
export function snap(M, f, h, n = 2) { const P = M.P; for (let q = 0; q < n; q++) for (let i = 0; i < P.length; i += 3) { const d = f(P[i], P[i + 1], P[i + 2]), g = grad(f, P[i], P[i + 1], P[i + 2], h * .25), k = clamp(d / Math.max(g[3], .35), -h * .6, h * .6); P[i] -= g[0] * k; P[i + 1] -= g[1] * k; P[i + 2] -= g[2] * k; } return M; }

// Upraszczanie: kopiec krawędzi z leniwym unieważnianiem. w(x,y,z) > 1 chroni miejsca ważne (twarz, dłonie).
export function simplify(M, target, w, tag) {
  const P = M.P, nv = P.length / 3, T = M.T, nt = T.length / 3, Q = new Float64Array(nv * 10), dead = new Uint8Array(nt), ver = new Int32Array(nv), gone = new Uint8Array(nv), adj = Array.from({ length: nv }, () => []); let live = nt;
  const nrm = (a, b, c) => { const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], vx = P[c * 3] - P[a * 3], vy = P[c * 3 + 1] - P[a * 3 + 1], vz = P[c * 3 + 2] - P[a * 3 + 2]; return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; };
  for (let t = 0; t < nt; t++) { const a = T[t * 3], b = T[t * 3 + 1], c = T[t * 3 + 2]; adj[a].push(t); adj[b].push(t); adj[c].push(t); const n = nrm(a, b, c), l = Math.hypot(...n) || 1e-12, x = n[0] / l, y = n[1] / l, z = n[2] / l, d = -(x * P[a * 3] + y * P[a * 3 + 1] + z * P[a * 3 + 2]), A = l * .5, q = [x * x, x * y, x * z, x * d, y * y, y * z, y * d, z * z, z * d, d * d]; for (const v of [a, b, c]) for (let i = 0; i < 10; i++) Q[v * 10 + i] += q[i] * A; }
  { const E = new Map(); for (let t = 0; t < nt; t++) for (let i = 0; i < 3; i++) { const a = T[t * 3 + i], b = T[t * 3 + (i + 1) % 3], k = a < b ? a * nv + b : b * nv + a; E.set(k, E.has(k) ? -1 : t * 3 + i); } for (const e of E.values()) if (e >= 0) { const t = Math.floor(e / 3), a = T[e], b = T[t * 3 + (e % 3 + 1) % 3], n = nrm(T[t * 3], T[t * 3 + 1], T[t * 3 + 2]), u = [P[b * 3] - P[a * 3], P[b * 3 + 1] - P[a * 3 + 1], P[b * 3 + 2] - P[a * 3 + 2]], m = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]], l = Math.hypot(...m) || 1e-12, x = m[0] / l, y = m[1] / l, z = m[2] / l, d = -(x * P[a * 3] + y * P[a * 3 + 1] + z * P[a * 3 + 2]), A = (u[0] * u[0] + u[1] * u[1] + u[2] * u[2]) * 4, q = [x * x, x * y, x * z, x * d, y * y, y * z, y * d, z * z, z * d, d * d]; for (const v of [a, b]) for (let i = 0; i < 10; i++) Q[v * 10 + i] += q[i] * A; } }
  if (w) for (let v = 0; v < nv; v++) { const k = w(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); for (let i = 0; i < 10; i++) Q[v * 10 + i] *= k; }
  const err = (q, x, y, z) => q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9];
  const best = (a, b) => { const q = []; for (let i = 0; i < 10; i++) q.push(Q[a * 10 + i] + Q[b * 10 + i]); const [A, B, C, D, E, F, G, H, I] = q, det = A * (E * H - F * F) - B * (B * H - F * C) + C * (B * F - E * C); let p; const mx = [(P[a * 3] + P[b * 3]) / 2, (P[a * 3 + 1] + P[b * 3 + 1]) / 2, (P[a * 3 + 2] + P[b * 3 + 2]) / 2], len = Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]);
    if (Math.abs(det) > 1e-9 * Math.pow(A + E + H, 3)) { const x = (-D * (E * H - F * F) + G * (B * H - C * F) - I * (B * F - C * E)) / det, y = (A * (-G * H + F * I) - B * (-D * H + C * I) + C * (-D * F + C * G)) / det, z = (A * (-E * I + F * G) - B * (-B * I + D * F) + C * (-B * G + D * E)) / det; if (Math.hypot(x - mx[0], y - mx[1], z - mx[2]) < len * 1.2) p = [x, y, z]; }
    if (!p) { let e = 1e99; for (const c of [mx, [P[a * 3], P[a * 3 + 1], P[a * 3 + 2]], [P[b * 3], P[b * 3 + 1], P[b * 3 + 2]]]) { const v = err(q, ...c); if (v < e) { e = v; p = c; } } } return [Math.max(0, err(q, ...p)) + len * len * 1e-7, p]; };
  const H = []; const up = (i) => { const x = H[i]; while (i > 0) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; }, down = (i) => { const n = H.length, x = H[i]; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= x[0]) break; H[i] = H[c]; i = c; } H[i] = x; };
  const add = (a, b) => { if (tag && tag[a] !== tag[b]) return; const [e, p] = best(a, b); H.push([e, a, b, ver[a], ver[b], p]); up(H.length - 1); };
  for (let t = 0; t < nt; t++) for (let i = 0; i < 3; i++) { const a = T[t * 3 + i], b = T[t * 3 + (i + 1) % 3]; if (a < b) add(a, b); }
  const nb = (v) => { const s = new Set(); for (const t of adj[v]) if (!dead[t]) for (let i = 0; i < 3; i++) { const u = T[t * 3 + i]; if (u !== v) s.add(u); } return s; };
  while (live > target && H.length) {
    const [, a, b, va, vb, p] = H[0], l = H.pop(); if (H.length) { H[0] = l; down(0); } if (gone[a] || gone[b] || ver[a] !== va || ver[b] !== vb) continue; const na = nb(a), nB = nb(b); let cm = 0; for (const v of na) if (nB.has(v)) cm++; if (cm < 1) continue;
    let ok = true; for (const v of [a, b]) { for (const t of adj[v]) { if (dead[t]) continue; const q = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]]; if (q.includes(a) && q.includes(b)) continue; const n0 = nrm(...q), s = [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]; P[v * 3] = p[0]; P[v * 3 + 1] = p[1]; P[v * 3 + 2] = p[2]; const n1 = nrm(...q); P[v * 3] = s[0]; P[v * 3 + 1] = s[1]; P[v * 3 + 2] = s[2]; const l0 = Math.hypot(...n0), l1 = Math.hypot(...n1); if (l1 < 1e-9 || (n0[0] * n1[0] + n0[1] * n1[1] + n0[2] * n1[2]) < .25 * l0 * l1) { ok = false; break; } } if (!ok) break; } if (!ok) continue;
    P[a * 3] = p[0]; P[a * 3 + 1] = p[1]; P[a * 3 + 2] = p[2]; for (let i = 0; i < 10; i++) Q[a * 10 + i] += Q[b * 10 + i]; gone[b] = 1; ver[a]++; for (const t of adj[b]) { if (dead[t]) continue; const o = t * 3; if (T[o] === a || T[o + 1] === a || T[o + 2] === a) { dead[t] = 1; live--; } else { for (let i = 0; i < 3; i++) if (T[o + i] === b) T[o + i] = a; adj[a].push(t); } } const seen = new Map(); for (const t of adj[a]) if (!dead[t]) { const q = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]], k = [...q].sort((x, y) => x - y).join(), s = seen.get(k); if (s === undefined) { seen.set(k, t); continue; } const p = [T[s * 3], T[s * 3 + 1], T[s * 3 + 2]], same = p[(p.indexOf(q[0]) + 1) % 3] === q[1]; dead[t] = 1; live--; if (!same) { dead[s] = 1; live--; seen.delete(k); } } adj[a] = adj[a].filter((t) => !dead[t]); for (const v of nb(a)) add(Math.min(a, v), Math.max(a, v));
  }
  const mp = new Int32Array(nv).fill(-1), NP = [], NT = [], NG = []; for (let t = 0; t < nt; t++) if (!dead[t]) for (let i = 0; i < 3; i++) { const v = T[t * 3 + i]; if (mp[v] < 0) { mp[v] = NP.length / 3; NP.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); if (tag) NG.push(tag[v]); } NT.push(mp[v]); }
  return { P: Float64Array.from(NP), T: Int32Array.from(NT), G: tag ? NG : null };
}
const DIR = Array.from({ length: 22 }, (_, i) => { const z = 1 - (i + .5) / 22, r = Math.sqrt(1 - z * z), a = i * 2.39996; return [Math.cos(a) * r, Math.sin(a) * r, z]; });
// Normalna z pola, okluzja z marszu po polu (z gruntem na wysokości gy), starcie = wypukłość.
export function shade(M, f, s, gy = 0, mat) {
  const P = M.P, n = P.length / 3, N = new Float32Array(n * 3), A = new Float32Array(n), W = new Float32Array(n), K = new Float32Array(n), F = (x, y, z) => Math.min(f(x, y, z), y - gy);
  for (let i = 0; i < n; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], g = grad(f, x, y, z, s * .35); N[i * 3] = g[0]; N[i * 3 + 1] = g[1]; N[i * 3 + 2] = g[2]; const u = Math.abs(g[1]) < .9 ? [g[2], 0, -g[0]] : [0, -g[2], g[1]], ul = Math.hypot(...u) || 1; u[0] /= ul; u[1] /= ul; u[2] /= ul; const v = [g[1] * u[2] - g[2] * u[1], g[2] * u[0] - g[0] * u[2], g[0] * u[1] - g[1] * u[0]];
    let o = 0, ws = 0; for (const d of DIR) { const D = [0, 1, 2].map((k) => u[k] * d[0] + v[k] * d[1] + g[k] * d[2]); let t = s * .5, r = 1; for (let q = 0; q < 9; q++) { const e = F(x + g[0] * s * .15 + D[0] * t, y + g[1] * s * .15 + D[1] * t, z + g[2] * s * .15 + D[2] * t); r = Math.min(r, sat(.5 + 3.2 * e / t)); if (r <= 0 || t > s * 26) break; t += Math.max(e * .9, s * .5 + t * .12); } o += r * d[2]; ws += d[2]; } A[i] = o / ws;
    let c = 0; for (let q = 0; q < 6; q++) { const a = q / 6 * 6.2832, e = s * .9; c += f(x + (u[0] * Math.cos(a) + v[0] * Math.sin(a)) * e, y + (u[1] * Math.cos(a) + v[1] * Math.sin(a)) * e, z + (u[2] * Math.cos(a) + v[2] * Math.sin(a)) * e) / e; } W[i] = sat(.5 + c / 6 * 1.6); K[i] = mat ? mat(x, y, z) : 0;
  }
  return Object.assign(M, { N, A, W, K });
}
