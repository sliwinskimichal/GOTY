// Dłuto: pola odległości, z których powstają skały, budowle i posągi. y w górę, z do przodu, x w prawo, metry.
// Umowa: pole nigdy nie podaje więcej, niż jest naprawdę do powierzchni. Za duża wartość to dziury w siatce i w obrazie.
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), sat = (x) => (x < 0 ? 0 : x > 1 ? 1 : x), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
// losowość z tablicy: szybka i zawsze ta sama
const P = new Uint8Array(1024), J = new Float32Array(768); { let s = 1234567; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, a = Array.from({ length: 256 }, (_, i) => i); for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 1024; i++) P[i] = a[i & 255]; for (let i = 0; i < 768; i++) J[i] = r(); }
export const hash = (n, k = 0) => { let z = Math.imul(Math.floor(n * 8191) ^ (k * 0x9E3779B9), 0x85EBCA6B); z = Math.imul(z ^ (z >>> 13), 0xC2B2AE35); return ((z ^ (z >>> 16)) >>> 0) / 4294967296; };
const gr = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
// szum gradientowy −1…1; nachylenie w 99% miejsc do 2,2
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), i = X & 255, j = Y & 255, k = Z & 255; x -= X; y -= Y; z -= Z; const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10), w = z * z * z * (z * (z * 6 - 15) + 10);
  const A = P[i] + j, a = P[A] + k, b = P[A + 1] + k, B = P[i + 1] + j, c = P[B] + k, d = P[B + 1] + k;
  return mix(mix(mix(gr(P[a], x, y, z), gr(P[c], x - 1, y, z), u), mix(gr(P[b], x, y - 1, z), gr(P[d], x - 1, y - 1, z), u), v), mix(mix(gr(P[a + 1], x, y, z - 1), gr(P[c + 1], x - 1, y, z - 1), u), mix(gr(P[b + 1], x, y - 1, z - 1), gr(P[d + 1], x - 1, y - 1, z - 1), u), v), w);
}
export const fbm = (x, y, z, o = 4) => { let a = .5, r = 0; for (let i = 0; i < o; i++) { r += a * noise(x, y, z); x *= 2.03; y *= 2.01; z *= 2.02; a *= .5; } return r; };
export const ridge = (x, y, z, o = 4) => { let a = .5, r = 0; for (let i = 0; i < o; i++) { r += a * (1 - Math.abs(noise(x, y, z)) * 2); x *= 2.03; y *= 2.01; z *= 2.02; a *= .5; } return r; };
// komórki: [odległość do najbliższego punktu, odległość do granicy z sąsiadem, numer 0–255]; sc rozciąga komórki w pionie
export function komorki(x, y, z, jit = .9) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let b = 1e9, bx = 0, by = 0, bz = 0, id = 0; const n = 27, q = komorki.q ||= new Float32Array(81); let m = 0;
  for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const h = P[P[P[(X + i) & 255] + ((Y + j) & 255)] + ((Z + k) & 255)], o = (1 - jit) * .5, dx = X + i + o + jit * J[h * 3] - x, dy = Y + j + o + jit * J[h * 3 + 1] - y, dz = Z + k + o + jit * J[h * 3 + 2] - z, d = dx * dx + dy * dy + dz * dz; q[m++] = dx; q[m++] = dy; q[m++] = dz; if (d < b) { b = d; bx = dx; by = dy; bz = dz; id = h; } }
  let g = 1e9; for (let i = 0; i < n * 3; i += 3) { const ux = q[i] - bx, uy = q[i + 1] - by, uz = q[i + 2] - bz, l = ux * ux + uy * uy + uz * uz; if (l > 1e-6) { const d = ((q[i] + bx) * ux + (q[i + 1] + by) * uy + (q[i + 2] + bz) * uz) * .5 / Math.sqrt(l); if (d < g) g = d; } }
  return [Math.sqrt(b), g, id];
}
// Bryły
export const sph = (x, y, z, cx, cy, cz, r) => Math.hypot(x - cx, y - cy, z - cz) - r;
export const ell = (x, y, z, cx, cy, cz, rx, ry, rz) => { x -= cx; y -= cy; z -= cz; const a = Math.hypot(x / rx, y / ry, z / rz), b = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return b < 1e-9 ? -Math.min(rx, ry, rz) : a * (a - 1) / b; };
export const box = (x, y, z, cx, cy, cz, hx, hy, hz, r = 0) => { const a = Math.abs(x - cx) - hx + r, b = Math.abs(y - cy) - hy + r, c = Math.abs(z - cz) - hz + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - r; };
export const cap = (x, y, z, a, b, r0, r1 = r0) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = sat((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)); return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - mix(r0, r1, t); };
export const cyl = (x, y, z, cx, cy, cz, r, h, e = 0) => { const a = Math.hypot(x - cx, z - cz) - r + e, b = Math.abs(y - cy) - h + e; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - e; };
export const tor = (x, y, z, R, r) => Math.hypot(Math.hypot(x, y) - R, z) - r;
export const pol = (x, z, n, r, ob = 0) => { let d = -1e9; for (let i = 0; i < n; i++) { const a = ob + i / n * 6.283185; d = Math.max(d, x * Math.cos(a) + z * Math.sin(a) - r); } return d; }; // wielokąt foremny w rzucie
// Obrót punktu wokół osi (stopnie), wokół środka c
export const rx = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), y = p[1] - c[1], z = p[2] - c[2]; return [p[0], c[1] + y * k - z * s, c[2] + y * s + z * k]; };
export const ry = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), x = p[0] - c[0], z = p[2] - c[2]; return [c[0] + x * k + z * s, p[1], c[2] - x * s + z * k]; };
export const rz = (p, a, c = [0, 0, 0]) => { const q = a * Math.PI / 180, s = Math.sin(q), k = Math.cos(q), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k, p[2]]; };
// Profil: gładka interpolacja klatek [y, a, b, …]
export const prof = (K, y) => { if (y <= K[0][0]) return K[0]; for (let i = 1; i < K.length; i++) if (y < K[i][0]) { const a = K[i - 1], b = K[i], t = ss(a[0], b[0], y); return a.map((v, j) => mix(v, b[j], t)); } return K[K.length - 1]; };
// Rzeźba powierzchni: d – gładka bryła, wys() – wypukłość w metrach (najwyżej ±a), L – jej największe nachylenie: amplituda × gęstość × 2,2 dla szumu, × 4,7 dla grzbietów, × 1 dla komórek. Liczona tylko blisko powierzchni.
export const relief = (d, a, L, wys) => (Math.abs(d) > a * 2.5 ? d - Math.sign(d) * a : (d - wys()) / (1 + .7 * L));
