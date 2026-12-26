// Drobna matematyka: skalary, macierze 4x4 (kolumnowo), generator losowy.
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const sat = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
export const sgn = (x) => (x < 0 ? -1 : 1);
export const TAU = Math.PI * 2;

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hash1 = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
// Gładki szum 1D, używany do drgań kamery i podmuchów.
export function noise1(x, seed = 0) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return (hash1(i + seed * 57.3) * (1 - u) + hash1(i + 1 + seed * 57.3) * u) * 2 - 1;
}

export const v3 = {
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mad: (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s],
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};

export const m4 = {
  make: () => { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  persp(o, fovy, asp, n, f) {
    const t = 1 / Math.tan(fovy / 2); o.fill(0);
    o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = (2 * f * n) / (n - f); return o;
  },
  ortho(o, l, r, b, t, n, f) {
    o.fill(0); o[0] = 2 / (r - l); o[5] = 2 / (t - b); o[10] = -2 / (f - n);
    o[12] = -(r + l) / (r - l); o[13] = -(t + b) / (t - b); o[14] = -(f + n) / (f - n); o[15] = 1; return o;
  },
  look(o, e, c, up) {
    const z = v3.norm(v3.sub(e, c)), x = v3.norm(v3.cross(up, z)), y = v3.cross(z, x);
    o[0] = x[0]; o[1] = y[0]; o[2] = z[0]; o[3] = 0;
    o[4] = x[1]; o[5] = y[1]; o[6] = z[1]; o[7] = 0;
    o[8] = x[2]; o[9] = y[2]; o[10] = z[2]; o[11] = 0;
    o[12] = -v3.dot(x, e); o[13] = -v3.dot(y, e); o[14] = -v3.dot(z, e); o[15] = 1; return o;
  },
  mul(o, a, b) {
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b0 + a[4 + r] * b1 + a[8 + r] * b2 + a[12 + r] * b3;
    }
    return o;
  },
  inv(o, m) {
    const a = m, b = new Array(12);
    b[0] = a[0] * a[5] - a[1] * a[4]; b[1] = a[0] * a[6] - a[2] * a[4]; b[2] = a[0] * a[7] - a[3] * a[4];
    b[3] = a[1] * a[6] - a[2] * a[5]; b[4] = a[1] * a[7] - a[3] * a[5]; b[5] = a[2] * a[7] - a[3] * a[6];
    b[6] = a[8] * a[13] - a[9] * a[12]; b[7] = a[8] * a[14] - a[10] * a[12]; b[8] = a[8] * a[15] - a[11] * a[12];
    b[9] = a[9] * a[14] - a[10] * a[13]; b[10] = a[9] * a[15] - a[11] * a[13]; b[11] = a[10] * a[15] - a[11] * a[14];
    let d = b[0] * b[11] - b[1] * b[10] + b[2] * b[9] + b[3] * b[8] - b[4] * b[7] + b[5] * b[6];
    d = d ? 1 / d : 0;
    const r = [
      (a[5] * b[11] - a[6] * b[10] + a[7] * b[9]) * d, (a[2] * b[10] - a[1] * b[11] - a[3] * b[9]) * d,
      (a[13] * b[5] - a[14] * b[4] + a[15] * b[3]) * d, (a[10] * b[4] - a[9] * b[5] - a[11] * b[3]) * d,
      (a[6] * b[8] - a[4] * b[11] - a[7] * b[7]) * d, (a[0] * b[11] - a[2] * b[8] + a[3] * b[7]) * d,
      (a[14] * b[2] - a[12] * b[5] - a[15] * b[1]) * d, (a[8] * b[5] - a[10] * b[2] + a[11] * b[1]) * d,
      (a[4] * b[10] - a[5] * b[8] + a[7] * b[6]) * d, (a[1] * b[8] - a[0] * b[10] - a[3] * b[6]) * d,
      (a[12] * b[4] - a[13] * b[2] + a[15] * b[0]) * d, (a[9] * b[2] - a[8] * b[4] - a[11] * b[0]) * d,
      (a[5] * b[7] - a[4] * b[9] - a[6] * b[6]) * d, (a[0] * b[9] - a[1] * b[7] + a[2] * b[6]) * d,
      (a[13] * b[1] - a[12] * b[3] - a[14] * b[0]) * d, (a[8] * b[3] - a[9] * b[1] + a[10] * b[0]) * d];
    o.set(r); return o;
  },
};
// Macierz z bazy (prawo, góra, przód) i pozycji; skala jednolita.
export function basis(o, x, y, z, p, s = 1) {
  o[0] = x[0] * s; o[1] = x[1] * s; o[2] = x[2] * s; o[3] = 0;
  o[4] = y[0] * s; o[5] = y[1] * s; o[6] = y[2] * s; o[7] = 0;
  o[8] = z[0] * s; o[9] = z[1] * s; o[10] = z[2] * s; o[11] = 0;
  o[12] = p[0]; o[13] = p[1]; o[14] = p[2]; o[15] = 1; return o;
}
// float32 -> float16
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
export function half(x) {
  f32[0] = x; const b = u32[0], s = (b >>> 16) & 0x8000, e = ((b >>> 23) & 255) - 112, m = b & 0x7fffff;
  if (e <= 0) return e < -10 ? s : s | (((m | 0x800000) >> (1 - e)) + 0x1000 >> 13);
  if (e >= 31) return s | 0x7bff;
  return s | ((e << 10) + ((m + 0x1000) >> 13));
}
