// Prawda dla odłamków: sztywny klocek na płaskiej ziemi, liczony małym krokiem (1/600 s), z tarciem i odbiciem w ośmiu narożnikach.
// opor: ile prędkości na sekundę zabiera sypki grunt, gdy klocek po nim jedzie (piasek ustępuje i hamuje toczenie; wartość przyjęta, nie zmierzona)
// kostka({ p, v, w, a: [pół-wymiary], e: odbicie, mi: tarcie, opor, g, czas, co }) → [{ t, p, q, v, w, styk }] co `co` sekund
const X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const obroc = (q, v) => { const t = X(q, v).map((c) => c * 2), u = X(q, t); return [v[0] + q[3] * t[0] + u[0], v[1] + q[3] * t[1] + u[1], v[2] + q[3] * t[2] + u[2]]; };
export function kostka({ p, v, w, q = [0, 0, 0, 1], a, e = .15, mi = .7, opor = 2.5, g = 9.8, czas = 5, co = 1 / 30 }) {
  p = [...p]; v = [...v]; w = [...w]; q = [...q]; const dt = 1 / 600, I = [(a[1] ** 2 + a[2] ** 2) / 3, (a[0] ** 2 + a[2] ** 2) / 3, (a[0] ** 2 + a[1] ** 2) / 3], N = [], o = []; for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) N.push([i * a[0], j * a[1], k * a[2]]);
  const odw = (m) => { const l = obroc([-q[0], -q[1], -q[2], q[3]], m); return obroc(q, [l[0] / I[0], l[1] / I[1], l[2] / I[2]]); }; let spi = 0, styk = 0, pierwszy = 0;
  for (let n = 0; n * dt <= czas; n++) {
    if (n % Math.round(co / dt) === 0) o.push({ t: n * dt, p: [...p], q: [...q], v: [...v], w: [...w], styk: pierwszy });
    if (spi > .25) continue; v[1] -= g * dt; const R = N.map((c) => obroc(q, c)), gl = R.map((r) => p[1] + r[1]), J = R.map(() => [0, 0, 0]), cel = R.map((r, i) => { if (gl[i] > 0) return 0; const u = v[1] + X(w, r)[1]; return (u < -.6 ? -e * u : 0) + Math.min(1.2, -gl[i] * 12); }); styk = 0;
    for (let it = 0; it < 10; it++) for (let i = 0; i < 8; i++) { if (gl[i] > 0) continue; styk = 1; const r = R[i], u = X(w, r).map((c, k) => c + v[k]), k = (d) => 1 + X(odw(X(r, d)), r).reduce((s, c, m) => s + c * d[m], 0), nj = Math.max(0, J[i][1] + (cel[i] - u[1]) / k([0, 1, 0])), dn = nj - J[i][1]; let tx = J[i][0] - u[0] / k([1, 0, 0]), tz = J[i][2] - u[2] / k([0, 0, 1]); const l = Math.hypot(tx, tz), m = mi * nj; if (l > m) { tx *= m / (l || 1); tz *= m / (l || 1); }
      const d = [tx - J[i][0], dn, tz - J[i][2]]; J[i] = [tx, nj, tz]; for (let c = 0; c < 3; c++) v[c] += d[c]; const dw = odw(X(r, d)); for (let c = 0; c < 3; c++) w[c] += dw[c]; }
    if (styk) { const k = Math.exp(-opor * dt); v = v.map((c) => c * k); w = w.map((c) => c * k); }
    if (styk && !pierwszy) pierwszy = n * dt; spi = styk && Math.hypot(...v) < .12 && Math.hypot(...w) * Math.max(...a) < .15 ? spi + dt : 0;
    for (let c = 0; c < 3; c++) p[c] += v[c] * dt; const h = qm([w[0] * dt / 2, w[1] * dt / 2, w[2] * dt / 2, 0], q); q = q.map((c, i) => c + h[i]); const l = Math.hypot(...q); q = q.map((c) => c / l);
  } return o;
}
