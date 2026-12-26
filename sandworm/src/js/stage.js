// Scena: przekłada stan symulacji na krzywe, pozy, kamerę i pogodę dla renderera.
import { v3, clamp, lerp, damp, sat, sstep, noise1, sgn } from './math.js';
import { R, RIDER, BODY } from './sim.js';
import { GATE } from './course.js';
import { envAt } from './env.js';

// W wąskim kadrze jeździec nie może uciec za krawędź: obróć kamerę o tyle, ile trzeba.
export function keepIn(eye, at, p, fov, asp) {
  const lm = Math.atan(Math.tan(fov / 2) * asp) * .6, ya = Math.atan2(at[0] - eye[0], at[2] - eye[2]); let d = Math.atan2(p[0] - eye[0], p[2] - eye[2]) - ya; d = Math.atan2(Math.sin(d), Math.cos(d)); const e = Math.abs(d) - lm; if (e > 0) { const y = ya + sgn(d) * e, l = Math.hypot(at[0] - eye[0], at[2] - eye[2]); at[0] = eye[0] + Math.sin(y) * l; at[2] = eye[2] + Math.cos(y) * l; } return at;
}

export class Stage {
  constructor(r, sim, o) {
    this.r = r; this.m = sim; this.C = sim.C; this.worm = o.worm; this.rider = o.rider; this.t = 0; this.stamps = []; this.lx = 0; this.ls = 0; this.clear = true; this.shake = 0; this.kick = [0, 0, 0]; this.cam = { eye: [0, 10, 0], at: [0, 10, 10], fov: 1.1, roll: 0 };
    this.side = 1; this.sideT = 1; this.zoom = 0; this.look = 0; this.back = 0; this.open = 0; this.openT = 0; this.sandy = new Float32Array(BODY + 2); this.fovK = 0; this.camOv = null; this.lift = 0; this.flash = 0; this.stFlash = 0; this.bolt = null; this.dy = 0; this.smooth = null; this.rollC = 0; this.leapCam = 0; this.wide = 14; this.motion = 1; this.hist = 0;
  }
  snap() { this.r.first = true; this.smooth = null; this.clear = true; this.side = this.sideT; this.lx = this.m.x; this.ls = this.m.s; this.sandy.fill(0); this.hist = 0; this.leapCam = 0; this.shake = 0; }
  bank(d) { // przechył z krzywizny toru
    const m = this.m, a = m.path(Math.max(0, d - 5), [0, 0, 0]), b = m.path(d + 1, [0, 0, 0]), c = m.path(d + 7, [0, 0, 0]); const h1 = Math.atan2(a[0] - b[0], a[2] - b[2]), h2 = Math.atan2(b[0] - c[0], b[2] - c[2]); return clamp((h1 - h2) / 6 * 14, -.42, .42);
  }
  update(dt, t, st) {
    const m = this.m, C = this.C, W = this.worm, w = W.player, o = st.offY || 0; this.t = t; const P = [0, 0, 0];
    // Przesuń zapis "świeżo wynurzony" wzdłuż ciała
    const mv = m.v * dt; this.hist += mv; const g0 = C.height(m.x, m.s); const wet = (m.y + 2.2 < g0 ? 1 : m.dep > .3 ? .9 : 0); const S = this.sandy; while (this.hist >= 1) { S.copyWithin(1, 0, S.length - 1); S[0] = wet; this.hist -= 1; } for (let i = 0; i < S.length; i++) S[i] = Math.max(0, S[i] - dt * .42);
    this.r.org = Math.floor((m.s - 40) / 2048) * 2048;
    const wob = (d, t) => sstep(34, 90, d) * Math.sin(d * .085 - t * 2.1) * 1.3;
    W.setCurve(w, (d, q) => { m.path(d, q); q[1] += o + (st.riseF ? st.riseF(d) : 0) - sstep(BODY * .55, BODY, d) * 5.2; q[0] += wob(d, t); if (st.idle) q[1] += Math.sin(d * .09 - t * 1.3) * .12; }, { bank: (d) => this.bank(d), sandy: (d) => { const f = d - this.hist + 1, i = clamp(Math.floor(f), 0, S.length - 2); return Math.max(lerp(S[i], S[i + 1], sat(f - i)), st.sandy || 0); } });
    this.openT = Math.max(0, this.openT - dt); this.open = damp(this.open, this.openT > 0 ? .95 : st.open || .04, this.openT > 0 ? 9 : 3, dt); w.open = this.open; w.glow = damp(w.glow, m.spur ? 2.2 : this.openT > 0 ? 1.4 : .7, 4, dt);
    // Jeździec
    const F = W.frame(w, RIDER), rt = W.rad(w, RIDER) + .46; F.p = v3.mad(F.p, F.U, rt); if (st.stand) { const g = C.height(F.p[0], this.r.org - F.p[2]) - .05, k = sat((g + .5 - F.p[1]) / .5); if (F.p[1] < g) F.p[1] = g; if (k > 0) { F.U = v3.norm(v3.lerp(F.U, [0, 1, 0], k)); F.R = v3.norm(v3.cross(F.T, F.U)); F.T = v3.cross(F.U, F.R); } } const hd = RIDER - 6.4; F.hk = [-1, 1].map((q) => { const H = W.frame(w, hd), a = Math.PI / 2 - q * .62, n = v3.add(v3.mad([0, 0, 0], H.R, Math.cos(a)), v3.mad([0, 0, 0], H.U, Math.sin(a))); return { T: H.T, n, p: v3.mad(H.p, n, W.rad(w, hd) + .52) }; }); const hooks = F.hk.map((h) => h.p);
    let vel = [Math.sin(m.psi) * m.v, m.vy * .5, -Math.cos(m.psi) * m.v]; if (st.fly) { const f = st.fly; F.p = [f.p[0], f.p[1], this.r.org - f.p[2]]; F.R = f.R; F.U = f.U; F.T = f.T; vel = [f.v[0], f.v[1], -f.v[2]]; } const pose = Object.assign({ steer: m.st, crouch: m.air ? .25 : m.diving ? 1 : .34 + (m.hurtT < .5 ? .4 : 0), hold: 1, spur: m.spur ? 1 : 0, look: 0, pitch: 0, tension: m.air ? .4 : .92, wind: st.wind3 || [2, 0, -6] }, st.pose || {}); if (this.rider.on) this.rider.pose(F, pose, hooks, dt, t, vel); this.riderF = F;
    // Ślad na piasku za czołem
    if (this.clear) { this.lx = m.x; this.ls = m.s; } const dx = m.x - this.lx, ds = m.s - this.ls; const q = this.stamps; if (dx * dx + ds * ds > .36 || this.clear) { const h = m.y - C.height(m.x, m.s) + o; if (h < 4.2 && !st.noTrail) q.push([this.lx, this.ls, m.x, m.s, 15, h < -2.2 ? 1 : 0, sat((4.2 - h) / 2.5), 0]); this.lx = m.x; this.ls = m.s; }
    const env = envAt(m.s, m.gap); this.camera(dt, t, st); const cam = this.cam;
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 4.5); this.stFlash = damp(this.stFlash, 0, 5, dt); if (this.bolt) { this.bolt.k -= dt * 3.2; if (this.bolt.k <= 0) this.bolt = null; }
    const cx = C.center(m.s); const v = { time: t, dt, env, cam, focus: this.loc3(F.p), cx, stormS: m.S + (st.stormOff || 0), wind: [.30, -.954, 9 + env.ins * 26 + env.near * 14, clamp(.45 + env.ins * .5 + env.near * .4, 0, 1)], trailC: [m.x, m.s - 40], trailClear: this.clear, stamps: this.stamps, blur: st.blur === undefined ? (dt > 1e-4 ? clamp(.55 / 60 / dt, .15, .62) : 0) * this.motion : st.blur, flash: this.flash, stormFlash: this.stFlash, bolt: this.bolt, tint: st.tint, seg: st.seg && [st.seg[0], st.seg[1], this.r.org - st.seg[2], st.seg[3]], fade: st.fade, ca: .006 + (m.spur ? .011 : 0), exposure: st.exposure };
    this.stamps = []; this.clear = false; return v;
  }
  loc3(p) { return [p[0], p[1], this.r.org - p[2]]; }
  // Miejsce dla kamery: jak daleko w bok wolno jej odjechać od toru i jak nisko zejść, żeby nie weszła w skałę.
  room(x, s, side) {
    const m = this.m, C = this.C, L = m.L.solids, P = [0, 0, 0]; let i = m.lo || 0, wide = 99, top = 1e9, low = 0; while (i > 0 && L[i - 1].s > s - 40) i--;
    for (; i < L.length && L[i].s < s + 44; i++) {
      const e = L[i], d = e.s - s, ad = Math.abs(d); if (e.k === 'decor' || (e.hit && e.k !== 'fang')) continue; const ex = C.center(e.s) + e.u;
      if (e.k === 'slab') { if (Math.abs(x - ex) > e.len / 2 + 4) continue; m.path(clamp(m.s - e.s, 0, BODY), P); const g = C.height(P[0], e.s); if (P[1] > g + e.clear) continue; const k = d > 0 ? sstep(42, e.r + 9, d) : sstep(e.r + 13, e.r + 1, ad); if (k > low) { low = k; top = g + e.clear - 1.35; } continue; }
      const legs = e.k === 'arch' ? [-e.span / 2, e.span / 2] : e.k === 'fang' || e.k === 'tower' || e.k === 'column' || e.k === 'rib' ? [0] : null; if (!legs) continue;
      for (const o of legs) { const gap = (ex + o - x) * side - e.r - 2.4; if (gap < -e.r * 2) continue; const k = sstep(e.r + 24, e.r + 5, ad); wide = Math.min(wide, lerp(14, Math.max(gap, .6), k)); }
    }
    return [wide, top, low];
  }
  camera(dt, t, st) {
    const m = this.m, C = this.C, asp = this.r.W / this.r.H || 1.6, por = sstep(1.25, .62, asp), q = [0, 0, 0], p = [0, 0, 0]; const snap = !this.smooth;
    if (st.cam) { const c = this.cam; if (st.cam.blend === undefined || st.cam.blend >= 1) { c.eye = st.cam.eye; c.at = st.cam.at; c.fov = st.cam.fov; c.roll = st.cam.roll || 0; this.shakeIt(dt, t); this.smooth = null; return; } }
    // Kamera zaczepiona o ciało: nigdy nie przenika przez czerwia, bo liczy odsunięcie od jego toru.
    const air = m.air && m.airT > .12 ? sat((m.airT - .12) / .5) * sat(m.charge * 1.4) : 0; this.leapCam = damp(this.leapCam, air * (st.noLeapCam ? 0 : 1), air ? 2.6 : 4.2, dt); const L = this.leapCam * (1 - por * .45);
    const back = RIDER + lerp(12.5, 17, por) + m.spur * 1.5 + L * lerp(3, 7, por); m.path(back, q); m.path(back - 5, p); const h = Math.atan2(p[0] - q[0], p[2] - q[2]); m.path(RIDER, p); const Rx = Math.cos(h), Rs = -Math.sin(h);
    const u = m.x - C.center(m.s), W = C.at(C.W, m.s); if (Math.abs(u) > W * .55) this.sideT = u > 0 ? -1 : 1; this.side = damp(this.side, this.sideT, 1.6, dt);
    const rm = this.room(q[0], q[2], this.side > 0 ? 1 : -1); this.wide = damp(snap ? 14 : this.wide, rm[0], 6, dt); const dep = m.dep, sd = Math.min(lerp(7.0, 3.2, por) + L * lerp(9, 5, por), Math.max(this.wide, 0)) * this.side, up = lerp(8.2, 10.6, por) - dep * 1.4 - L * 5.5; let ey = q[1] + up + (1 - Math.abs(this.side)) * 5; const eye = [q[0] + Rx * sd, ey, q[2] + Rs * sd];
    const gy = Math.max(C.height(eye[0], eye[2]), C.height(eye[0], eye[2] + 6)); eye[1] = Math.max(eye[1], gy + lerp(3.2, 5.2, por)); if (rm[2] > 0) eye[1] = lerp(eye[1], Math.min(eye[1], Math.max(rm[1], gy + 2.2)), rm[2]); const fw = [Math.sin(m.psi), Math.cos(m.psi)]; const ah = lerp(24, 34, por) * (1 - L * .55); const at = [p[0] + fw[0] * ah - Rx * this.side * (L * 1.5 + por * 1.3), lerp(p[1], m.y, .4) + lerp(4.6, 2.2, por) + L * 2 - dep * .6, p[2] + fw[1] * ah];
    if (snap) this.smooth = { oy: 0, dy: eye[1], ay: at[1], ax: at[0] - p[0] }; const S = this.smooth; S.dy = damp(S.dy, eye[1], 7, dt); S.ay = damp(S.ay, at[1], 6, dt); S.ax = damp(S.ax, at[0] - p[0], 6, dt); eye[1] = Math.max(S.dy, gy + 2.2); at[1] = S.ay; at[0] = p[0] + S.ax;
    keepIn(eye, at, p, this.cam.fov, asp);
    this.back = damp(this.back, st.lookBack ? 1 : 0, 5, dt); if (this.back > .001) { // spojrzenie za siebie: jeździec na tle burzy
      const k = sstep(0, 1, this.back), a0 = Math.atan2(eye[0] - p[0], eye[2] - p[2]), r0 = Math.hypot(eye[0] - p[0], eye[2] - p[2]), a1 = Math.atan2(fw[0] * 15 + Rx * 4.5 * this.side, fw[1] * 15 + Rs * 4.5 * this.side); let da = a1 - a0; if (this.side > 0 && da > 0) da -= Math.PI * 2; if (this.side < 0 && da < 0) da += Math.PI * 2; if (Math.abs(da) > Math.PI * 1.5) da -= sgn(da) * Math.PI * 2;
      const an = a0 + da * k, rr = lerp(r0, lerp(14, 17, por), k); eye[0] = p[0] + Math.sin(an) * rr; eye[2] = p[2] + Math.cos(an) * rr; eye[1] = Math.max(lerp(eye[1], p[1] + lerp(7.6, 9.4, por), k), C.height(eye[0], eye[2]) + 2.4); const rb = this.room(eye[0], eye[2], 1); if (rb[2] > 0) eye[1] = lerp(eye[1], Math.min(eye[1], Math.max(rb[1], C.height(eye[0], eye[2]) + 2.2)), rb[2] * k); at[0] = lerp(at[0], p[0] - fw[0] * 6, k); at[2] = lerp(at[2], p[2] - fw[1] * 6, k); at[1] = lerp(at[1], p[1] + lerp(8.6, 10.5, por), k); }
    this.fovK = damp(this.fovK, clamp((m.v - 46) / 40, -.2, 1) + (m.spur ? .28 : 0), 2.4, dt); const c = this.cam; c.fov = lerp(lerp(.98, 1.20, por) + this.fovK * .27, .95, L * .5); this.rollC = damp(this.rollC, -m.psiV * .075 - L * .06 * this.side, 3, dt); c.roll = this.rollC; c.eye = eye; c.at = at;
    if (st.cam && st.cam.blend > 0) { const k = sstep(0, 1, st.cam.blend), B = st.cam; c.eye = v3.lerp(eye, B.eye, k); c.at = v3.lerp(at, B.at, k); c.fov = lerp(c.fov, B.fov, k); c.roll = lerp(c.roll, B.roll || 0, k); const g = C.height(c.eye[0], c.eye[2]); c.eye[1] = Math.max(c.eye[1], g + 1.4); }
    this.shakeIt(dt, t);
  }
  shakeIt(dt, t) { const m = this.m, c = this.cam; this.shake = damp(this.shake, 0, 3.4, dt); const a = (this.shake * .85 + (m.air ? .02 : .055) * sat(m.v / 60) + (m.spur ? .05 : 0)) * this.motion; if (a > .002) { c.eye = [c.eye[0] + noise1(t * 21, 1) * a, c.eye[1] + noise1(t * 23, 2) * a, c.eye[2] + noise1(t * 19, 3) * a * .5]; c.at = [c.at[0] + noise1(t * 17, 4) * a * 1.4, c.at[1] + noise1(t * 18, 5) * a * 1.6, c.at[2]]; c.roll += noise1(t * 13, 6) * a * .018; } }
}
