// Rozbija rzeźbę na zamknięte bryły (komórki Woronoja z chropowatym przełomem). Złożone razem dają całą rzeźbę.
import { fbm } from './sdf.mjs'; import { nets, snap, simplify, shade } from './siatka.mjs';
export function gruz(f, lo, hi, K, h, per, mat) {
  let s = 77; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, S = []; while (S.length < 6000) { const p = [0, 1, 2].map((i) => lo[i] + (hi[i] - lo[i]) * R()); if (p[1] > .15 && f(...p) < -.045) S.push(p); }
  const C = [S[0]], D = S.map((p) => Math.hypot(p[0] - S[0][0], p[1] - S[0][1], p[2] - S[0][2])); while (C.length < K) { let b = 0; for (let i = 1; i < S.length; i++) if (D[i] > D[b]) b = i; C.push(S[b]); S.forEach((p, i) => { D[i] = Math.min(D[i], Math.hypot(p[0] - S[b][0], p[1] - S[b][1], p[2] - S[b][2])); }); }
  for (let it = 0; it < 4; it++) { const A = C.map(() => [0, 0, 0, 0]); for (const p of S) { let b = 0, e = 1e9; C.forEach((c, i) => { const d = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]); if (d < e) { e = d; b = i; } }); for (let k = 0; k < 3; k++) A[b][k] += p[k]; A[b][3]++; } A.forEach((a, i) => { if (a[3]) C[i] = [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; }); }
  const P = [], T = [], N = [], A = [], W = [], G = [], Q = []; C.forEach((c, i) => {
    const nb = C.map((q, j) => [j, Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2])]).filter((q) => q[0] !== i && q[1] < 5.2).sort((a, b) => a[1] - b[1]).slice(0, 22).map(([j, l]) => { const q = C[j]; return { m: [(q[0] + c[0]) / 2, (q[1] + c[1]) / 2, (q[2] + c[2]) / 2], n: [(q[0] - c[0]) / l, (q[1] - c[1]) / l, (q[2] - c[2]) / l], s: i < j ? 1 : -1 }; });
    const g = (x, y, z) => { let d = -1e9, r = 0, k = 0; for (const q of nb) { let e = (x - q.m[0]) * q.n[0] + (y - q.m[1]) * q.n[1] + (z - q.m[2]) * q.n[2]; if (e > -.35 && e < .35) { if (!k) { k = 1; r = .13 * fbm(x * 1.9, y * 1.9, z * 1.9, 3); } e += r * q.s; } if (e > d) d = e; } return d > .8 ? d : Math.max(d, f(x, y, z)); };
    const l = [0, 1, 2].map((k) => Math.max(lo[k], c[k] - 2.6)), u = [0, 1, 2].map((k) => Math.min(hi[k], c[k] + 2.6)); let M = nets(g, l, u, h); if (!M.T.length) return; snap(M, g, h, 1); M = simplify(M, per); shade(M, g, h * 2, -9); const o = P.length / 3; for (const t of M.T) T.push(t + o); P.push(...M.P); N.push(...M.N); for (let v = 0; v < M.P.length / 3; v++) { const out = Math.abs(f(M.P[v * 3], M.P[v * 3 + 1], M.P[v * 3 + 2])) < h * .5; A.push(out ? .55 + .45 * M.A[v] : .92); W.push(M.W[v]); G.push(i); Q.push(out && mat ? mat(M.P[v * 3], M.P[v * 3 + 1], M.P[v * 3 + 2]) : 0); }
  });
  return { P, T, N, A, W, K: Q, G, C };
}
