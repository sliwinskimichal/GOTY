// Pustynia: kafel wydm 2048 m (powtarzalny), liczony raz przy starcie na CPU,
// żeby fizyka i grafika widziały dokładnie tę samą wysokość.
import { sat, lerp, half, rng } from './math.js';
export const TILE = 2048, HN = 1024, CELL = TILE / HN;
export const SUN_AZ = [1.08, 0.14]; // azymut słońca na prawo od kierunku jazdy: dzień i zachód

function lattice(n, seed) {
  const r = rng(seed), g = new Float32Array(n * n * 2);
  for (let i = 0; i < n * n; i++) { const a = r() * 6.2831853; g[i * 2] = Math.cos(a); g[i * 2 + 1] = Math.sin(a); }
  return { n, g };
}
function gnoise(L, x, y) { // okresowy szum gradientowy, okres = L.n
  const n = L.n, g = L.g; let xi = Math.floor(x), yi = Math.floor(y); const fx = x - xi, fy = y - yi;
  xi = ((xi % n) + n) % n; yi = ((yi % n) + n) % n;
  const x1 = xi + 1 === n ? 0 : xi + 1, y1 = yi + 1 === n ? 0 : yi + 1;
  const a = (yi * n + xi) * 2, b = (yi * n + x1) * 2, c = (y1 * n + xi) * 2, d = (y1 * n + x1) * 2;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const p = g[a] * fx + g[a + 1] * fy, q = g[b] * (fx - 1) + g[b + 1] * fy;
  const r = g[c] * fx + g[c + 1] * (fy - 1), s = g[d] * (fx - 1) + g[d + 1] * (fy - 1);
  return (p + (q - p) * u + (r + (s - r) * u - p - (q - p) * u) * v) * 1.5;
}
// Asymetryczny profil wydmy: łagodny stok nawietrzny, ostry grzbiet, stromy stok zawietrzny.
function dune(p, a) {
  const f = p - Math.floor(p);
  if (f < a) { const t = f / a; return t * t * (1.9 - 0.9 * t); }
  const k = 1 - (f - a) / (1 - a); return k * Math.sqrt(k);
}

export function* buildTerrain() {
  const N = HN, h = new Float32Array(N * N);
  const L1 = lattice(4, 11), L2 = lattice(9, 23), L3 = lattice(3, 37), L4 = lattice(17, 41), L5 = lattice(48, 53), L6 = lattice(6, 71);
  for (let j = 0; j < N; j++) {
    const v = j / N;
    for (let i = 0; i < N; i++) {
      const u = i / N;
      const w = gnoise(L1, u * 4, v * 4) * 0.62 + gnoise(L2, u * 9, v * 9) * 0.26 + gnoise(L4, u * 17, v * 17) * 0.09;
      const am = sat(0.52 + 0.75 * gnoise(L3, u * 3, v * 3) + 0.3 * gnoise(L6, u * 6, v * 6));
      const p1 = 2 * u + 7 * v + w * 1.15;
      const big = dune(p1, 0.76) * (5 + 15 * am);
      const w2 = gnoise(L4, u * 17, v * 17) * 0.5 + gnoise(L5, u * 48, v * 48) * 0.14;
      const small = dune(-6 * u + 19 * v + w * 1.6 + w2, 0.72) * (0.5 + 2.5 * sat(0.45 + gnoise(L2, u * 9 + 0.5, v * 9)));
      const roll = gnoise(L3, u * 3 + 0.4, v * 3 + 0.7) * 6 + gnoise(L5, u * 48, v * 48) * 0.16;
      h[j * N + i] = big + small * (0.45 + 0.55 * (1 - am)) + roll;
    }
    if ((j & 63) === 63) yield 0.55 * (j + 1) / N;
  }
  // Lekkie rozmycie: usuwa ząbki próbkowania na grzbietach.
  const t = new Float32Array(N * N), m = N - 1;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) t[j * N + i] = h[j * N + ((i - 1) & m)] * 0.22 + h[j * N + i] * 0.56 + h[j * N + ((i + 1) & m)] * 0.22;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) h[j * N + i] = t[((j - 1) & m) * N + i] * 0.22 + t[j * N + i] * 0.56 + t[((j + 1) & m) * N + i] * 0.22;
  yield 0.62;
  // Kąt horyzontu w stronę słońca (dwa azymuty) na siatce 256: miękkie cienie wydm.
  const Q = 256, st = N / Q, qs = TILE / Q, hq = new Float32Array(Q * Q);
  for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { let s = 0; for (let b = 0; b < st; b++) for (let a = 0; a < st; a++) s += h[(j * st + b) * N + i * st + a]; hq[j * Q + i] = s / (st * st); }
  const hz = [new Float32Array(Q * Q), new Float32Array(Q * Q)], qm = Q - 1;
  const smp = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, a = (yi & qm) * Q, b = ((yi + 1) & qm) * Q, c = xi & qm, d = (xi + 1) & qm; return lerp(lerp(hq[a + c], hq[a + d], fx), lerp(hq[b + c], hq[b + d], fx), fy); };
  for (let k = 0; k < 2; k++) {
    const dx = Math.sin(SUN_AZ[k]), dy = Math.cos(SUN_AZ[k]);
    for (let j = 0; j < Q; j++) {
      for (let i = 0; i < Q; i++) {
        const h0 = hq[j * Q + i]; let mx = -0.5;
        for (let q = 1.2; q < 34; q *= 1.22) { const e = (smp(i + dx * q, j + dy * q) - h0) / (q * qs); if (e > mx) mx = e; }
        hz[k][j * Q + i] = mx;
      }
      if ((j & 31) === 31) yield 0.62 + 0.14 * k + 0.14 * (j + 1) / Q;
    }
  }
  // Tekstura pochodnych: dh/dx, dh/ds, horyzont A, horyzont B (float16).
  const g = new Uint16Array(N * N * 4), aux = new Uint8Array(N * N);
  const up = (a, i, j) => { const x = (i + 0.5) / st - 0.5, y = (j + 0.5) / st - 0.5, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, r = (yi & qm) * Q, s = ((yi + 1) & qm) * Q, c = xi & qm, d = (xi + 1) & qm; return lerp(lerp(a[r + c], a[r + d], fx), lerp(a[s + c], a[s + d], fx), fy); };
  for (let j = 0; j < N; j++) {
    const jm = ((j - 1) & m) * N, jp = ((j + 1) & m) * N, j0 = j * N;
    const jm4 = ((j - 5) & m) * N, jp4 = ((j + 5) & m) * N;
    for (let i = 0; i < N; i++) {
      const o = (j0 + i) * 4;
      g[o] = half((h[j0 + ((i + 1) & m)] - h[j0 + ((i - 1) & m)]) / (2 * CELL));
      g[o + 1] = half((h[jp + i] - h[jm + i]) / (2 * CELL));
      g[o + 2] = half(up(hz[0], i, j)); g[o + 3] = half(up(hz[1], i, j));
      const lap = (h[j0 + ((i + 5) & m)] + h[j0 + ((i - 5) & m)] + h[jp4 + i] + h[jm4 + i]) * 0.25 - h[j0 + i];
      aux[j0 + i] = Math.round(sat(0.5 - lap * 0.28) * 255); // wypukłość: 1 = grzbiet
    }
    if ((j & 127) === 127) yield 0.9 + 0.1 * (j + 1) / N;
  }
  return { h, g, aux };
}
export function finish(gen, cb) { let r; do { r = gen.next(); if (cb && !r.done) cb(r.value); } while (!r.done); return r.value; }

// Wysokość samego kafla (dwuliniowo), x w prawo, s wzdłuż trasy.
export function tileH(h, x, s) {
  const a = x / CELL, b = s / CELL, i = Math.floor(a), j = Math.floor(b), fx = a - i, fy = b - j, m = HN - 1;
  const r = (j & m) * HN, q = ((j + 1) & m) * HN, c = i & m, d = (i + 1) & m;
  const p = h[r + c], e = h[q + c];
  return p + (h[r + d] - p) * fx + (e + (h[q + d] - e) * fx - p - (h[r + d] - p) * fx) * fy;
}
