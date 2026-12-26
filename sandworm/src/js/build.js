// Murarz: zamienia obiekty poziomu na bloki (pozycja, wymiary, obrót, materiał).
import { rng, lerp, clamp, sat } from './math.js';
export const BOX = 0, HEX = 1, DRUM = 2, BONE = 3;
export const STONE = 0, BASALT = 1, IVORY = 2, PALE = 3;
const qy = (a) => [0, Math.sin(a / 2), 0, Math.cos(a / 2)];
export const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qax = (x, y, z, a) => { const s = Math.sin(a / 2), l = Math.hypot(x, y, z) || 1; return [x / l * s, y / l * s, z / l * s, Math.cos(a / 2)]; };

// Zwraca listę: [typ, x, y, s, hx, hy, hz, q, materiał, zwężenie]
export function blocks(e, C) {
  const R = rng(e.id * 977 + 13), out = [], cx = C.center(e.s) + e.u, g = (x, s) => C.height(x, s), r1 = (a) => (R() * 2 - 1) * a; const yaw = -C.tangent(e.s);
  const put = (t, lx, y, ls, hx, hy, hz, q, m, tp = 1, base = 0) => { const c = Math.cos(yaw + base), s = Math.sin(yaw + base); out.push([t, cx + lx * c - ls * s * 1, y, e.s + ls * c + lx * s, hx, hy, hz, qmul(qy(yaw + base), q || [0, 0, 0, 1]), m, tp]); };
  const jit = (a) => qmul(qax(0, 1, 0, r1(a)), qax(R(), 0, R(), r1(a * .6)));
  const tower = (w, h, m, big) => {
    const rot = r1(.5), y0 = Math.min(g(cx - w / 2, e.s), g(cx + w / 2, e.s)) - 2; const lh = big ? 5.2 : 3.3, n = Math.max(4, Math.round((h + 2) / lh)), ruin = big ? .93 : .72 + R() * .2; let y = y0;
    put(BOX, 0, y0 + 1.6, 0, w * .5 + 1.5, 2.2, w * .5 + 1.5, jit(.02), m, .96, rot);
    for (let j = 0; j < n; j++) {
      const t = j / n, hh = lh * (.85 + R() * .3) * .5, ww = w * (1 - .20 * t) * .5, th = ww * .42, alt = j & 1, brk = t > ruin ? (t - ruin) / (1 - ruin) : 0; y += hh;
      for (let k = 0; k < 4; k++) { if (brk && R() < brk * .95) continue; const al = (k < 2) !== !!alt, sd = k & 1 ? 1 : -1, L = al ? ww : ww - th * 2, o = ww - th; const wx = al ? L : th, ws = al ? th : L, lx = al ? 0 : sd * o, ls = al ? sd * o : 0; if (!big && t > .1 && R() < .2 && al) { put(BOX, lx - L * .62, y, ls, L * .36, hh, th, jit(.03), m, 1, rot); put(BOX, lx + L * .62, y, ls, L * .36, hh, th, jit(.03), m, 1, rot); } else put(BOX, lx + r1(.10), y + r1(.04), ls + r1(.10), wx * (1 + r1(.03)), hh * (1 - brk * R() * .4), ws * (1 + r1(.03)), jit(.02), m, 1, rot); }
      if (j % (big ? 4 : 5) === (big ? 3 : 4) && t < ruin) put(BOX, 0, y + hh * .8, 0, ww + .75, .42, ww + .75, jit(.02), m, 1, rot);
      if (j % 2 === 0 && t < ruin * .92) for (let k = 0; k < 4; k++) if (R() < .85) put(BOX, (k & 1 ? 1 : -1) * (ww + .12), y + hh, (k & 2 ? 1 : -1) * (ww + .12), .62 + w * .02, lh * (.9 + R() * .25), .62 + w * .02, jit(.025), m, .96, rot);
      y += hh;
    }
    for (let k = 0; k < (big ? 9 : 5); k++) { const a = R() * 6.28, d = w * .5 + 2 + R() * 5, x = Math.cos(a) * d, s = Math.sin(a) * d, z = .5 + R() * 1.3; put(BOX, x, g(cx + x, e.s + s) + z * .25, s, z * 1.2, z * .8, z, jit(1.4), m); }
  };
  const column = (lx, ls, h, m, rr = 1.75) => { const x0 = g(cx + lx, e.s + ls) - 1.2; let y = x0; put(BOX, lx, y + 1.1, ls, rr * 1.45, 1.1, rr * 1.45, jit(.1), m); y += 2.1; const n = Math.max(2, Math.round(h / 3)); for (let j = 0; j < n; j++) { const t = j / n; put(DRUM, lx + r1(.08), y + 1.5, ls + r1(.08), rr * (1 - .16 * t), 1.5, rr * (1 - .16 * t), jit(.05), m, .975); y += 2.98; } if (R() < .72) { put(BOX, lx, y + .35, ls, rr * 1.25, .4, rr * 1.25, jit(.1), m, 1.25); put(BOX, lx + r1(.2), y + 1.1, ls, rr * 1.6, .45, rr * 1.35, jit(.12), m); } };
  const arch = (span, h, m, k = 1, broken = 0) => {
    const rad = span / 2, hs = h - rad, tk = 2.3 * k, n = Math.round(9 + 4 * k);
    for (const sd of [-1, 1]) { let y = g(cx + sd * rad, e.s) - 2; const top = Math.min(g(cx, e.s), 1e9) + hs; put(BOX, sd * rad, y + 1.4, 0, tk * 1.7, 2, tk * 1.6, jit(.03), m, .95); while (y < top) { const hh = (1.3 + R() * .8) * k; put(BOX, sd * rad + r1(.12), y + hh, r1(.12), tk * (1 + r1(.05)), hh, tk * (.95 + r1(.05)), jit(.03), m); y += hh * 2; } put(BOX, sd * rad, top + .3, 0, tk * 1.35, .55 * k, tk * 1.3, jit(.02), m); }
    const y0 = g(cx, e.s) + hs + .6; for (let j = 0; j < n; j++) { const a = (j + .5) / n * Math.PI; if (broken && Math.abs(a - 1.9) < broken) continue; const L = Math.PI * rad / n * .53; put(BOX, Math.cos(a) * (rad + .1), y0 + Math.sin(a) * rad, r1(.08), tk * .86, L, tk * .9, qmul(qax(0, 0, 1, a), jit(.02)), m, .93); }
    if (!broken) { put(BOX, 0, y0 + rad + tk * .5, 0, tk * 1.0, tk * .95, tk * 1.12, jit(.02), m, 1.2); for (let j = -2; j <= 2; j++) if (R() < .8) put(BOX, j * tk * 1.9, y0 + rad + tk * 1.4 - Math.abs(j) * .5, 0, tk * .93, .7 * k, tk * .8, jit(.05), m); }
  };
  switch (e.k) {
    case 'tower': tower(e.w, e.h, e.big ? PALE : STONE, e.big); break;
    case 'column': column(0, 0, e.h, STONE); break;
    case 'arch': arch(e.span, e.h, STONE, 1); break;
    case 'wall': { const rows = Math.max(2, Math.round(e.h / 2.3)), n = Math.round(e.len / 4.4); for (let j = 0; j < rows; j++) for (let i = 0; i <= n; i++) { const x = (i - n / 2 + (j & 1) * .5) * 4.4; if (Math.abs(x) > e.len / 2 + 1) continue; if (j === rows - 1 && R() < .38) continue; const y = g(cx + x, e.s) - .8 + j * 2.3 + 1.15; put(BOX, x + r1(.08), y, r1(.18), 2.17, 1.13 * (j === rows - 1 ? .7 + R() * .5 : 1), 1.55, jit(.03), STONE); } break; }
    case 'ridge': { const st = 3.45, n = Math.floor(e.len / st); for (let w = 0; w < 3; w++) for (let i = 0; i <= n; i++) { const x = (i - n / 2 + (w & 1) * .5) * st, s = (w - 1) * 2.95, far = sat((Math.abs(x) - 62) / 40), hh = e.h * (.62 + .36 * R() - Math.abs(w - 1) * .16 + far * R() * 1.6) + 2.5; put(HEX, x, g(cx + x, e.s + s) + hh / 2 - 2.5, s, 2.03, hh / 2, 2.03, qmul(qax(1, 0, 0, r1(.07)), qax(0, 0, 1, r1(.07))), BASALT); } break; }
    case 'slab': { const st = 3.45, n = Math.floor(e.len / st); for (let w = 0; w < 4; w++) for (let i = 0; i <= n; i++) { const x = (i - n / 2 + (w & 1) * .5) * st, s = (w - 1.5) * 2.95, gg = g(cx + x, e.s + s), b = gg + e.clear + R() * R() * 1.1, tp = gg + e.h + R() * 2.1 + (w === 1 || w === 2 ? .8 : 0); put(HEX, x, (b + tp) / 2, s, 2.03, (tp - b) / 2, 2.03, qax(1, 0, 0, r1(.02)), BASALT); } break; }
    case 'fang': { const rr = e.pillar ? 1.75 : 2.15; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = (i + j * .5) * rr * 1.72, s = j * rr * 1.49, d = Math.hypot(x, s); if (d > e.r - .4) continue; const hh = e.pillar ? e.h + 2 + R() * 1.4 : e.h * Math.pow(1 - d / (e.r + 2.6), .8) * (.72 + .4 * R()) + 3.5; const ln = e.pillar ? 0 : d / e.r * .13; put(HEX, x, g(cx + x, e.s + s) + hh / 2 - 2.6, s, rr, hh / 2, rr, qmul(qax(s, 0, -x, ln), qax(1, 0, 1, r1(.03))), BASALT); } if (!e.pillar) for (let k = 0; k < 6; k++) { const a = R() * 6.28, d = e.r + R() * 4, x = Math.cos(a) * d, s = Math.sin(a) * d, z = 1 + R() * 2.4; put(HEX, x, g(cx + x, e.s + s) + z * .3, s, 1 + R() * .7, z, 1 + R() * .7, jit(1.1), BASALT); } break; }
    case 'rib': { const n = 9, y0 = g(cx, e.s) - 3, H = e.h - e.i * .35, W = e.w; let px = 0, py = y0; for (let j = 0; j < n; j++) { const t0 = j / n, t1 = (j + 1) / n, f = (t) => { const a = t * Math.PI * .5; return [-e.side * (W * (1 - Math.cos(a)) - 3.4 * Math.sin(Math.min(1, t * 1.4) * Math.PI)), y0 + H * Math.sin(a) * 1.06]; }; const [x0, ya] = f(t0), [x1, yb] = f(t1), dx = x1 - x0, dy = yb - ya, L = Math.hypot(dx, dy), th = lerp(1.65, .34, Math.pow(t0, .85)), tn = lerp(1.65, .34, Math.pow(t1, .85)); put(BONE, (x0 + x1) / 2, (ya + yb) / 2, Math.sin(t0 * 3) * .6, th, L / 2 * 1.06, th * .82, qax(0, 0, 1, -Math.atan2(dx, dy)), IVORY, tn / th); } if (e.side < 0) { const x = W, y = g(cx + x, e.s) + H * .97; put(BONE, x, y, 0, 1.7, 1.5, 1.7, qax(1, 0, 0, 1.57), IVORY, .9); put(BONE, x, y + 2.6, -.5, .55, 2.4, .9, qax(1, 0, 0, .35), IVORY, .25); } break; }
    case 'decor': if (e.what === 'tower') tower(e.w, e.h, STONE); else arch(e.span, e.h, STONE, 1.15, R() < .65 ? .45 + R() * .6 : 0); break;
    case 'gate': arch(66, 92, PALE, 3.1); break;
    default: break;
  }
  return out;
}
