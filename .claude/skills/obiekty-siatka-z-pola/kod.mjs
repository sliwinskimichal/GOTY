// Z pola odległości do siatki bez dziur, z ostrymi krawędziami: w każdej komórce jeden wierzchołek, ustawiony tam, gdzie spotykają się płaszczyzny powierzchni.
export const nachylenie = (f, x, y, z, e) => { const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e), g = [a - b - c + d, -a - b + c + d, -a + b - c + d], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (4 * e)]; };
// f(x,y,z) – pole; lo, hi – granice; h – oczko siatki; ostro 0…1 – jak mocno trzymać krawędzie
export function siatka(f, lo, hi, h, { ostro = 1 } = {}) {
  const [nx, ny, nz] = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1), V = new Float32Array(nx * ny * nz), B = 4, at = (i, j, k) => (k * ny + j) * nx + i, bd = B * h * .87;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) { // puste bloki pomijamy
    const c = (B - 1) * .5, d = f(lo[0] + (i + c) * h, lo[1] + (j + c) * h, lo[2] + (k + c) * h), far = Math.abs(d) > bd * 1.9 + h * 2, k1 = Math.min(nz, k + B), j1 = Math.min(ny, j + B), i1 = Math.min(nx, i + B);
    for (let c3 = k; c3 < k1; c3++) for (let b = j; b < j1; b++) for (let a = i; a < i1; a++) V[at(a, b, c3)] = far ? d : f(lo[0] + a * h, lo[1] + b * h, lo[2] + c3 * h); }
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], g = new Float64Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { const v = V[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; g[q] = v; if (v < 0) m |= 1 << q; } if (!m || m === 255) continue;
    const X = lo[0] + i * h, Y = lo[1] + j * h, Z = lo[2] + k * h, H = []; let x = 0, y = 0, z = 0;
    for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const p0 = [X + (a & 1) * h, Y + (a >> 1 & 1) * h, Z + (a >> 2) * h], p1 = [X + (b & 1) * h, Y + (b >> 1 & 1) * h, Z + (b >> 2) * h]; let t0 = 0, t1 = 1, u = g[a], w = g[b], t = u / (u - w); for (let q = 0; q < 2; q++) { const v = f(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, p0[2] + (p1[2] - p0[2]) * t); if (v < 0 === u < 0) { t0 = t; u = v; } else { t1 = t; w = v; } t = t0 + (t1 - t0) * u / (u - w || 1e-9); } const s = p0.map((v, q) => v + (p1[q] - v) * t); H.push(s); x += s[0]; y += s[1]; z += s[2]; }
    const c = H.length; x /= c; y /= c; z /= c; let v = [x, y, z];
    if (ostro > 0) { const N = H.map((s) => nachylenie(f, ...s, h * .04)); let sp = 1; for (let q = 1; q < c; q++) sp = Math.min(sp, N[0][0] * N[q][0] + N[0][1] * N[q][1] + N[0][2] * N[q][2]);
      { // punkt najbliższy wszystkim płaszczyznom; lekkie przyciąganie do środka, żeby nie uciekł
        const w = .03 + (1 - ostro) * .8; let a = w, b = 0, d = 0, e = w, l = 0, r = w, s0 = 0, s1 = 0, s2 = 0; N.forEach((n, q) => { const s = n[0] * (H[q][0] - x) + n[1] * (H[q][1] - y) + n[2] * (H[q][2] - z); a += n[0] * n[0]; b += n[0] * n[1]; d += n[0] * n[2]; e += n[1] * n[1]; l += n[1] * n[2]; r += n[2] * n[2]; s0 += n[0] * s; s1 += n[1] * s; s2 += n[2] * s; });
        const D = a * (e * r - l * l) - b * (b * r - l * d) + d * (b * l - e * d); if (Math.abs(D) > 1e-9) { const o = [(s0 * (e * r - l * l) - b * (s1 * r - l * s2) + d * (s1 * l - e * s2)) / D, (a * (s1 * r - s2 * l) - s0 * (b * r - l * d) + d * (b * s2 - s1 * d)) / D, (a * (e * s2 - l * s1) - b * (b * s2 - s1 * d) + s0 * (b * l - e * d)) / D]; v = [Math.max(X - h * .05, Math.min(X + h * 1.05, x + o[0])), Math.max(Y - h * .05, Math.min(Y + h * 1.05, y + o[1])), Math.max(Z - h * .05, Math.min(Z + h * 1.05, z + o[2]))]; } }
      if (sp > .9) { const q = nachylenie(f, ...v, h * .2), d = Math.max(-h * .4, Math.min(h * .4, f(...v) / Math.max(q[3], .35))); v = [v[0] - q[0] * d, v[1] - q[1] * d, v[2] - q[2] * d]; } }
    id[at(i, j, k)] = P.length / 3; P.push(...v); }
  const quad = (a, b, c, d, s) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (!s) [b, d] = [d, b]; const L = (p, q) => (P[p * 3] - P[q * 3]) ** 2 + (P[p * 3 + 1] - P[q * 3 + 1]) ** 2 + (P[p * 3 + 2] - P[q * 3 + 2]) ** 2; if (L(a, c) <= L(b, d)) T.push(a, b, c, a, c, d); else T.push(a, b, d, b, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = V[at(i, j, k)] < 0;
    if (s !== V[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], s); if (s !== V[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], s); if (s !== V[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], s); }
  return { P: Float64Array.from(P), T: Int32Array.from(T) };
}
// kontrola: krawędzie z jednym trójkątem (dziury) i z trzema lub więcej
export function szczelnosc(M) { const E = new Map(), n = M.P.length / 3; for (let t = 0; t < M.T.length; t += 3) for (let i = 0; i < 3; i++) { const a = M.T[t + i], b = M.T[t + (i + 1) % 3], k = a < b ? a * n + b : b * n + a; E.set(k, (E.get(k) || 0) + 1); } let d = 0, w = 0; for (const v of E.values()) if (v === 1) d++; else if (v > 2) w++; return { dziury: d, nadmiar: w, krawedzi: E.size }; }
