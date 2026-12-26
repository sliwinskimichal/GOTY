// Dłuto: pola odległości, z których powstają rzeźby. y w górę, z do przodu, x w prawo.
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), sat = (x) => (x < 0 ? 0 : x > 1 ? 1 : x), mix = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
// Szum gradientowy 3D i jego fraktal
const P = new Uint8Array(512); { let s = 1234567; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, a = Array.from({ length: 256 }, (_, i) => i); for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
const gr = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), i = X & 255, j = Y & 255, k = Z & 255; x -= X; y -= Y; z -= Z; const f = (t) => t * t * t * (t * (t * 6 - 15) + 10), u = f(x), v = f(y), w = f(z);
  const A = P[i] + j, a = P[A] + k, b = P[A + 1] + k, B = P[i + 1] + j, c = P[B] + k, d = P[B + 1] + k;
  return mix(mix(mix(gr(P[a], x, y, z), gr(P[c], x - 1, y, z), u), mix(gr(P[b], x, y - 1, z), gr(P[d], x - 1, y - 1, z), u), v), mix(mix(gr(P[a + 1], x, y, z - 1), gr(P[c + 1], x - 1, y, z - 1), u), mix(gr(P[b + 1], x, y - 1, z - 1), gr(P[d + 1], x - 1, y - 1, z - 1), u), v), w);
}
export const fbm = (x, y, z, o = 4) => { let a = .5, r = 0; for (let i = 0; i < o; i++) { r += a * noise(x, y, z); x *= 2.03; y *= 2.01; z *= 2.02; a *= .5; } return r; };
export const ridge = (x, y, z, o = 4) => { let a = .5, r = 0; for (let i = 0; i < o; i++) { r += a * (1 - Math.abs(noise(x, y, z)) * 2); x *= 2.03; y *= 2.01; z *= 2.02; a *= .5; } return r; };
export const hash = (n) => { const x = Math.sin(n * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
// Bryły
export const sph = (x, y, z, cx, cy, cz, r) => Math.hypot(x - cx, y - cy, z - cz) - r;
export const ell = (x, y, z, cx, cy, cz, rx, ry, rz) => { x -= cx; y -= cy; z -= cz; const a = Math.hypot(x / rx, y / ry, z / rz), b = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return b < 1e-9 ? -Math.min(rx, ry, rz) : a * (a - 1) / b; };
export const box = (x, y, z, cx, cy, cz, hx, hy, hz, r = 0) => { const a = Math.abs(x - cx) - hx + r, b = Math.abs(y - cy) - hy + r, c = Math.abs(z - cz) - hz + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - r; };
export const cap = (x, y, z, a, b, r0, r1 = r0) => { // stożek zaokrąglony od a do b
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = sat((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)); return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - mix(r0, r1, t);
};
export const cyl = (x, y, z, cx, cy, cz, r, h, e = 0) => { const a = Math.hypot(x - cx, z - cz) - r + e, b = Math.abs(y - cy) - h + e; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - e; };
export const tor = (x, y, z, R, r) => Math.hypot(Math.hypot(x, y) - R, z) - r; // pierścień w płaszczyźnie xy
// Obrót punktu wokół osi (stopnie), wokół środka c
export const rx = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), y = p[1] - c[1], z = p[2] - c[2]; return [p[0], c[1] + y * k - z * s, c[2] + y * s + z * k]; };
export const ry = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), x = p[0] - c[0], z = p[2] - c[2]; return [c[0] + x * k + z * s, p[1], c[2] - x * s + z * k]; };
export const rz = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k, p[2]]; };
// Profil: gładka interpolacja klatek [y, a, b, ...]
export const prof = (K, y) => { if (y <= K[0][0]) return K[0]; for (let i = 1; i < K.length; i++) if (y < K[i][0]) { const a = K[i - 1], b = K[i], t = ss(a[0], b[0], y); return a.map((v, j) => mix(v, b[j], t)); } return K[K.length - 1]; };
