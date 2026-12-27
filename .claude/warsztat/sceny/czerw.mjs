// Stanowisko czerwia: ciało na krzywej, rura skóry pod pancerzem i kamera z gry (32 m za głową, 10,6 m nad osią). Głowa w d = 0, ruch ku +z.
import { bryly, grunt, kopia } from './bryly.mjs';
export const R = 4.6, SEG = 7.4, JEZDZIEC = 15;
// oś ciała: wyg – wychylenie w bok (m), garb – w pionie (m)
export const os = ({ wyg = 5, garb = 1.6, wys = 0 } = {}) => (d) => [wyg * Math.sin(d / 34), wys + garb * Math.sin(d / 19 + .4), -d];
// łuk o stałym promieniu (m) w poziomie i w pionie; 0 – prosto
export const luk = (rp = 0, rv = 0, wys = 0) => (d) => [rp ? rp - rp * Math.cos(d / rp) : 0, wys + (rv ? rv * Math.cos(d / rv) - rv : 0), -(rp ? rp * Math.sin(d / rp) : rv ? rv * Math.sin(d / rv) : d)];
const je = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const rama = (o, e = .4) => { const pam = new Map(); return (d) => { if (pam.has(d)) return pam.get(d); const a = o(d - e), b = o(d + e), T = je([a[0] - b[0], a[1] - b[1], a[2] - b[2]]), Rr = je(kr([0, 1, 0], T)), q = { p: o(d), T, U: kr(T, Rr), R: Rr }; pam.set(d, q); return q; }; };
// promień skóry: węższa szyja, dalej pełne ciało
export const promien = (d) => R * (.80 + .20 * Math.min(1, Math.max(0, d / 11)));
export function rura(ra, pr = promien, { od = 0, dl = 60, n = 48, m = 240, odsun = -.02 } = {}) { const P = [], N = [], T = [], U = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const d = od + j / m * dl, q = ra(d), a = i / n * Math.PI * 2, r = pr(d, a) + odsun, x = [0, 1, 2].map((k) => q.U[k] * Math.cos(a) + q.R[k] * Math.sin(a)); P.push(...x.map((v, k) => q.p[k] + v * r)); N.push(...x); U.push(d, a); if (j < m && i < n) { const e = j * (n + 1) + i; T.push(e, e + 1, e + n + 1, e + 1, e + n + 2, e + n + 1); } } return { P, N, T, U }; }
export const SKORA0 = kopia(0, 0, 0, { los: [0, 0, 0, 0] }); // los.w = 0 mówi materiałowi, że to skóra, a nie płytka
export const kamera = (o) => ({ z: [o(32)[0] - 3.2, o(32)[1] + 10.6, o(32)[2]], na: [o(15)[0], o(15)[1] * .6 + 2.2, o(15)[2] + 34], pole: 68.75, w: 412, h: 915 });
export const SWIATLA = { 'z boku': { az: 62, el: 24 }, 'pod słońce': { az: 6, el: 12 }, 'zza pleców': { az: 195, el: 35 } };
const DACH = { P: [-150, 70, -170, 150, 70, -170, -150, 70, 130, 150, 70, 130], N: [0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0], T: [0, 1, 2, 1, 3, 2] };
// cien: całe ciało w cieniu wielkiej płyty nad kamerą (burza, kanion)
export const czerw = (lab, { czesci, wys = -2.2, cien = false, ...o }) => bryly(lab, { mgla: .003, ziemia: grunt(() => wys, { r: 160, n: 80 }), ...o, czesci: [...czesci, ...(cien ? [{ M: DACH, miejsca: [SKORA0] }] : [])] });
