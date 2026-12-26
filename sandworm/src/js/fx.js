// Piasek i pył: pierścieniowe pule cząstek, cała fizyka w shaderze.
import * as S from './sh_fx.js';
import { FST } from './sh_world.js';
import { v3, sat, clamp, lerp } from './math.js';
import { RIDER, R } from './sim.js';
const rn = Math.random;
class Pool { constructor(x, n) { this.x = x; this.n = n; this.d = new Float32Array(n * 12); for (let i = 0; i < n; i++) this.d[i * 12 + 3] = -1e4; this.b = x.buf(this.d, true); this.h = 0; this.a = 0; const q = x.buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.v = x.vao([[q, 0, 2], [this.b, 1, 4, 48, 0, 1], [this.b, 2, 4, 48, 16, 1], [this.b, 3, 4, 48, 32, 1]]); }
  add(x, y, s, t, vx, vy, vs, sz, life, k, g, m) { const o = this.h * 12, d = this.d; d[o] = x; d[o + 1] = y; d[o + 2] = s; d[o + 3] = t; d[o + 4] = vx; d[o + 5] = vy; d[o + 6] = vs; d[o + 7] = sz; d[o + 8] = life; d[o + 9] = k; d[o + 10] = g; d[o + 11] = m; this.h = (this.h + 1) % this.n; this.a++; }
  flush() { if (!this.a) return; const gl = this.x.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.b); if (this.a >= this.n) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.d); else { const e = this.h, s = (e - this.a + this.n) % this.n; if (s < e) gl.bufferSubData(gl.ARRAY_BUFFER, s * 48, this.d, s * 12, (e - s) * 12); else { gl.bufferSubData(gl.ARRAY_BUFFER, s * 48, this.d, s * 12, (this.n - s) * 12); if (e) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.d, 0, e * 12); } } this.a = 0; }
  clear() { for (let i = 0; i < this.n; i++) this.d[i * 12 + 3] = -1e4; this.a = this.n; } }

export class Fx {
  constructor(course) { this.C = course; this.k = 1; this.acc = 0; this.ad = 0; this.aw = 0; this.pe = null; this.cv = [0, 0, 0]; }
  init(r) { this.r = r; this.x = r.x; }
  programs(x, D, T) { this.T = T; const p = this.p = {}; p.grain = x.program('grain', S.GRAIN_VS, S.GRAIN_FS, D); p.dust = x.program('dust', S.DUST_VS, S.DUST_FS, D); const sd = D + `\n#define STEPS ${T.steps * 2}\n#define QV ${T.QUAL + 2}`; p.storm = x.program('storm', FST, S.STORM_FS, sd); p.back = x.program('storm-tlo', FST, S.STORM_FS, sd + '\n#define BG'); p.wind = x.program('wind', S.GRAIN_VS, S.WIND_FS, D); this.w = new Pool(x, 260 + T.QUAL * 220); this.g = new Pool(x, T.grains); this.d = new Pool(x, T.dust); this.k = T.grains / 9000; this.kd = T.dust / 620; }
  grain(x, y, s, t, vx, vy, vs, sz, life, k = .25, g = 20, m = rn() * .98) { this.g.add(x, y, s, t, vx, vy, vs, sz, life, k, g, m); }
  dust(x, y, s, t, vx, vy, vs, sz, life, grow, a, m = rn() * .98) { this.d.add(x, y, s, t, vx, vy, vs, sz, life, grow, a, m); }
  // Ciągła emisja wzdłuż styku ciała z piaskiem
  ride(m, W, dt, t, o = {}) {
    if (dt <= 0) return; const C = this.C, w = W.player, org = this.r.org, sp = sat(m.v / 60) * (o.power === undefined ? 1 : o.power), h = m.y - C.height(m.x, m.s), con = sat((5.4 - h) / 3) * sp, dv = m.dep; const sx = Math.sin(m.psi), cs = Math.cos(m.psi);
    this.acc += dt * 6600 * this.k * (.35 + .65 * sp); let n = Math.min(420, Math.floor(this.acc)); this.acc -= n; const p = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const head = rn() < .52, d = head ? rn() * 7 - 3 : 4 + Math.pow(rn(), 1.5) * 74, sd = rn() < .5 ? -1 : 1; m.path(Math.max(0, d), p); const wx = cs * sd, ws = -sx * sd; const gx = p[0], gs = p[2] - Math.min(0, d) * cs, gy = C.height(gx, gs), ab = p[1] - gy; const off = R * Math.sqrt(Math.max(.05, 1 - Math.pow(clamp(ab / R, -1, 1), 2))) + rn() * 1.3; if (ab > 5.2) { if (rn() < .5) { const a = rn() * 6.28; this.grain(gx + Math.cos(a) * 3, p[1] - 3 - rn(), gs + Math.sin(a) * 3, t, sx * m.v * .55 + (rn() - .5) * 4, -2 - rn() * 4, cs * m.v * .55, .02 + rn() * .06, 1.6, .5); } continue; }
      const f = head ? .30 + rn() * .55 : .04 + rn() * .2, out = (head ? 3 + rn() * 12 : 1.5 + rn() * 5) * sp, up = (head ? 4 + rn() * 13 * (1 - dv * .3) : 1.5 + rn() * 6) * sp; const sz = .02 + Math.pow(rn(), 8) * .17; this.grain(gx + wx * off, gy + rn() * .8, gs + ws * off, t - rn() * dt, sx * m.v * f + wx * out, up, cs * m.v * f + ws * out, sz, .7 + rn() * 1.1, .3); }
    this.ad += dt * 250 * this.kd * con; n = Math.min(24, Math.floor(this.ad)); this.ad -= n;
    for (let i = 0; i < n; i++) { const head = rn() < .45, d = head ? rn() * 5 : 6 + rn() * 70, sd = rn() < .5 ? -1 : 1; m.path(d, p); const gy = C.height(p[0], p[2]); if (p[1] - gy > 5.5) continue; const off = R * .95 + rn() * 2.2, f = head ? .30 : .10; this.dust(p[0] + cs * sd * off, gy + .4 + rn(), p[2] - sx * sd * off, t, sx * m.v * f + cs * sd * (2 + rn() * 5), 1.4 + rn() * (head ? 5 : 2.4), cs * m.v * f - sx * sd * (2 + rn() * 5), (head ? 2.8 : 3.6) + rn() * 3.6, 1.3 + rn() * 1.6, .7, (.30 + rn() * .34) * sp); }
  }
  air(cam, env, dt, t, m) { // smugi piasku niesione wiatrem przy kamerze
    const w = lerp(7, 34, env.ins) + env.near * 14; this.aw += dt * (60 + 900 * env.ins + 420 * env.near + (m.spur ? 160 : 0)) * this.k; let n = Math.min(90, Math.floor(this.aw)); this.aw -= n; const f = v3.norm(v3.sub(cam.at, cam.eye)); for (let i = 0; i < n; i++) { const d = 8 + rn() * 42 + m.v * .35, a = (rn() - .5) * 46, b = (rn() - .35) * 22; this.w.add(cam.eye[0] + f[0] * d + f[2] * a, cam.eye[1] + f[1] * d + b, cam.eye[2] + f[2] * d - f[0] * a, t, .30 * w + (rn() - .5) * 4, (rn() - .5) * 3, w * .95, .012 + rn() * .020, .6 + rn() * .5, 0, 0, rn() * .9); }
    if (env.ins > .3 && rn() < dt * 9 * this.kd) { const d = 60 + rn() * 80, a = (rn() - .5) * 120; const x = cam.eye[0] + f[0] * d + f[2] * a, s = cam.eye[2] + f[2] * d - f[0] * a; this.dust(x, this.C.height(x, s) + 2 + rn() * 10, s, t, 6, 1, 20, 16 + rn() * 18, 2.6, .5, .20 * env.ins); }
  }
  burst(x, y, s, t, o) { // {n, up, out, dirx, dirs, r, dust, ds, dark}
    const k = this.k, C = this.C; const n = Math.round((o.n || 100) * 2.4 * k); for (let i = 0; i < n; i++) { const a = rn() * 6.283, r = (o.r || 2) * Math.sqrt(rn()), q = (o.out || 8) * (.3 + rn()); this.grain(x + Math.cos(a) * r, y + rn() * (o.h || 1), s + Math.sin(a) * r, t + rn() * (o.sp || .05), (o.dx || 0) * (.3 + rn() * .8) + Math.cos(a) * q, (o.up || 10) * (.25 + rn()), (o.ds || 0) * (.3 + rn() * .8) + Math.sin(a) * q, .03 + Math.pow(rn(), 5) * (o.sz || .26), 1 + rn() * 1.3, .22, 20, (o.dark ? 1 : 0) + rn() * .95); }
    const m = Math.round((o.dust || 10) * this.kd); for (let i = 0; i < m; i++) { const a = rn() * 6.283, r = (o.r || 2) * Math.sqrt(rn()), q = (o.out || 8) * .5 * (.3 + rn()); this.dust(x + Math.cos(a) * r, y + rn() * (o.h || 1), s + Math.sin(a) * r, t + rn() * (o.sp || .05), (o.dx || 0) * .4 * rn() + Math.cos(a) * q, (o.up || 10) * .30 * rn(), (o.ds || 0) * .4 * rn() + Math.sin(a) * q, (o.big || 5) * (.6 + rn() * .8), 1.6 + rn() * 2.2, .6, (o.a || .5) * (.5 + rn() * .5), (o.dark ? 1 : 0) + rn() * .95); }
  }
  ring(x, s, t, r, pw) { const n = Math.round(520 * pw * this.k), C = this.C; for (let i = 0; i < n; i++) { const a = rn() * 6.283, q = 8 + rn() * 15 * pw, X = x + Math.cos(a) * r, Q = s + Math.sin(a) * r; this.grain(X, C.height(X, Q), Q, t + rn() * .06, Math.cos(a) * q, 5 + rn() * 15 * pw, Math.sin(a) * q + 12, .03 + Math.pow(rn(), 6) * .36, 1.2 + rn() * 1.2); } const m = Math.round(44 * pw * this.kd); for (let i = 0; i < m; i++) { const a = i / m * 6.283 + rn() * .3, X = x + Math.cos(a) * r, Q = s + Math.sin(a) * r; this.dust(X, C.height(X, Q) + 1, Q, t, Math.cos(a) * 17, 2 + rn() * 3, Math.sin(a) * 17 + 10, 5 + rn() * 5, 1.8 + rn() * 1.4, .7, .5 * pw); } }
  collapse(list, t, dark) { for (const [x, y, s, vx, vy, vs, dl, tl, lx, ls, big] of list) { const k = dark ? 1 : 0; if (rn() < this.kd + .2) this.dust(x, y, s, t + dl, vx * .35, vy * .3, vs * .35, 3 + big * 1.6, 1.8 + rn() * 1.6, .7, .42, k + rn() * .95); if (rn() < this.kd) this.dust(lx, this.C.height(lx, ls) + 1, ls, t + dl + tl, vx * .12, 2.5, vs * .12, 4 + big * 1.6, 2 + rn() * 1.5, .8, .46, rn() * .95); const n = Math.round(22 * this.k + rn()); for (let i = 0; i < n; i++) this.grain(x + (rn() - .5) * big * 2, y + (rn() - .5) * big * 2, s + (rn() - .5) * big * 2, t + dl + rn() * .1, vx * (.4 + rn() * .8) + (rn() - .5) * 9, vy * .8 + rn() * 7, vs * (.4 + rn() * .8) + (rn() - .5) * 9, .035 + Math.pow(rn(), 4) * .42, 1.2 + rn() * 1.4, .2, 20, k + rn() * .95); } }
  clear() { if (this.g) { this.g.clear(); this.d.clear(); this.w.clear(); } this.pe = null; }
  update(r, v) { const e = v.cam.eye; if (this.pe && v.dt > 1e-4) { const k = 1 / v.dt; this.cv = [(e[0] - this.pe[0]) * k, (e[1] - this.pe[1]) * k, -(e[2] - this.pe[2]) * k]; if (Math.hypot(...this.cv) > 200) this.cv = [0, 0, 0]; } this.pe = e.slice(); this.g.flush(); this.d.flush(); this.w.flush(); }
  opaque(r, v) { const x = this.x, gl = x.gl; x.use(this.p.grain, { uCv: [...this.cv, .0125] }); gl.bindVertexArray(this.g.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.g.n); }
  glow(r, v) { const x = this.x, gl = x.gl; x.use(this.p.wind, { uCv: [...this.cv, .022] }); gl.bindVertexArray(this.w.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.w.n); }
  // Burza na tle nieba, liczona przed sceną; volume dokłada ją tylko przed geometrią.
  backdrop(r, v) { this.on = v.wall[1]; if (!this.on) return false; this.x.use(this.p.back, {}); this.x.tri(); return true; }
  volume(r, v) {
    const x = this.x, gl = x.gl; if (this.on || v.env.ins > .02 || v.wall[2] < 1) { x.use(this.p.storm, {}); x.tri(); }
    x.use(this.p.dust, { uStB2: [r.vol.w, r.vol.h] }); gl.bindVertexArray(this.d.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.d.n);
  }
}
