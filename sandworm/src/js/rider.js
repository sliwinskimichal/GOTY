// Jeździec: bryły na 14 kościach, odwrotna kinematyka rąk i nóg, szal (Verlet), liny.
import * as S from './sh_worm.js';
import { m4, v3, basis, clamp, lerp, damp, sat, noise1, sstep } from './math.js';
const HIP = 0, CHEST = 1, HEAD = 2, UAL = 3, FAL = 4, UAR = 5, FAR = 6, THL = 7, SHL = 8, THR = 9, SHR = 10, PACK = 11, HKL = 12, HKR = 13;
const ROBE = [.215, .135, .078], WRAP = [.33, .235, .150], DARK = [.050, .032, .024], LEATH = [.135, .066, .030], SKIN = [.30, .16, .09], IRON = [.10, .085, .075], GOLD = [.62, .34, .10];

class Mesh { constructor() { this.v = []; this.i = []; } get n() { return this.v.length / 10; }
  // Rozpięcie po pierścieniach: [y, rx, rz, ox, oz, fałdy]
  loft(rings, seg, col, bone, o = {}) {
    const b = this.n, pt = (j, i) => { const r = rings[j], a = i / seg * 6.283185, f = 1 + (r[5] || 0) * (Math.sin(a * (o.nf || 7) + j * .5) * .7 + Math.sin(a * 3 + 1) * .5), p = Math.cos(a), q = Math.sin(a); return [(r[3] || 0) + p * r[1] * f, r[0], (r[4] || 0) + q * r[2] * f]; };
    for (let j = 0; j < rings.length; j++) for (let i = 0; i <= seg; i++) { const p = pt(j, i), e = pt(j, i + .5), g = pt(j, i - .5), k = Math.min(j + 1, rings.length - 1), h = Math.max(j - 1, 0), up = v3.sub(pt(k, i), pt(h, i)); let n = v3.cross(up, v3.sub(e, g)); if (v3.len(n) < 1e-7) n = [0, rings[k][0] >= rings[h][0] ? (j ? 1 : -1) : (j ? -1 : 1), 0]; n = v3.norm(n); const c = typeof col === 'function' ? col(j / (rings.length - 1), i / seg) : col; this.v.push(...p, ...n, ...c, bone); }
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < seg; i++) { const a = b + j * (seg + 1) + i, c = a + 1, d = a + seg + 1, e = d + 1; this.i.push(a, d, c, c, d, e); } return this;
  }
  ball(p, r, col, bone, sx = 1, sy = 1, sz = 1) { const R = []; for (let j = 0; j <= 7; j++) { const t = j / 7 * Math.PI, q = Math.sin(t) * r + 1e-4; R.push([p[1] - Math.cos(t) * r * sy, q * sx, q * sz, p[0], p[2]]); } return this.loft(R, 10, col, bone); }
}
function body() {
  const m = new Mesh();
  // Biodra i poły płaszcza
  m.loft([[-.62, .36, .40, 0, -.10, .16], [-.50, .345, .37, 0, -.07, .13], [-.30, .29, .30, 0, -.03, .09], [-.10, .225, .205, 0, 0, .05], [.04, .185, .150, 0, 0, .02], [.10, .175, .135, 0, 0, 0]], 28, (t) => (t < .12 ? DARK : ROBE), HIP);
  m.loft([[.02, .20, .162], [.05, .208, .172], [.10, .206, .168], [.13, .196, .156]], 18, LEATH, HIP); m.ball([0, .075, .17], .042, GOLD, HIP, 1, 1, .6);
  // Tors z pasami, naramienniki, sakwa
  m.loft([[0, .175, .128], [.12, .205, .142, 0, .008], [.26, .232, .152, 0, .012], [.38, .228, .142, 0, .004], [.46, .175, .115], [.52, .085, .080, 0, .01], [.55, .070, .070, 0, .02]], 20, (t, a) => (Math.abs(((a * 2 + t * 1.1) % 1) - .5) < .07 ? LEATH : ROBE), CHEST);
  m.loft([[.30, .265, .185, 0, 0, .05], [.39, .262, .176, 0, 0, .04], [.47, .205, .150, 0, 0, .03], [.545, .125, .118, 0, .012, .02], [.60, .098, .105, 0, .02], [.615, .080, .090, 0, .02]], 22, WRAP, CHEST, { nf: 9 });
  m.loft([[-.14, .115, .072], [-.12, .135, .085], [.10, .140, .088], [.16, .118, .075], [.18, .05, .04]], 12, LEATH, PACK); m.loft([[-.19, .045, .045], [-.18, .055, .055], [.12, .055, .055], [.13, .045, .045]], 10, [.20, .13, .07], PACK);
  // Głowa: kaptur, chusta, gogle
  m.ball([0, .115, .005], .112, SKIN, HEAD, .92, 1.12, 1); m.loft([[-.05, .118, .128, 0, -.012, .04], [.02, .142, .150, 0, -.016, .03], [.11, .150, .160, 0, -.022, .02], [.20, .132, .148, 0, -.034], [.262, .080, .100, 0, -.050], [.29, .020, .030, 0, -.066]], 18, WRAP, HEAD);
  m.loft([[-.045, .108, .118, 0, .020, .05], [.02, .112, .128, 0, .026, .05], [.075, .104, .122, 0, .024, .03]], 14, DARK, HEAD); for (const s of [-1, 1]) { m.ball([s * .047, .118, .122], .046, IRON, HEAD, 1, .92, .8); m.ball([s * .047, .118, .143], .037, [2, 0, 0], HEAD, 1, .92, .55); } m.loft([[.100, .149, .157, 0, -.018], [.112, .153, .163, 0, -.019], [.132, .152, .162, 0, -.021], [.143, .147, .156, 0, -.022]], 16, LEATH, HEAD);
  // Kończyny: oś -y od stawu
  const limb = (b, L, r0, r1, c0, c1, k) => m.loft([[.02, r0 * .6, r0 * .6], [0, r0 * .95, r0 * .95], [-.05, r0 * 1.08, r0 * 1.08], [-L * .35, r0 * 1.04, r0 * 1.04, 0, 0, .04], [-L * .7, lerp(r0, r1, .7), lerp(r0, r1, .7), 0, 0, .05], [-L, r1, r1], [-L - .03, r1 * .6, r1 * .6]], 11, (t) => (t > k ? c1 : c0), b);
  for (const [u, f] of [[UAL, FAL], [UAR, FAR]]) { limb(u, .30, .082, .062, WRAP, ROBE, .3); limb(f, .28, .062, .046, ROBE, LEATH, .5); m.ball([0, -.31, .01], .052, DARK, f, .9, 1.15, 1.1); }
  for (const [t, s] of [[THL, SHL], [THR, SHR]]) { limb(t, .44, .105, .078, ROBE, ROBE, .9); limb(s, .42, .078, .056, WRAP, LEATH, .45); m.loft([[-.47, .058, .13, 0, .055], [-.45, .066, .145, 0, .055], [-.40, .064, .12, 0, .035], [-.36, .058, .062, 0, 0]], 12, DARK, s); }
  // Haki: zakrzywiony żelazny szpon i ucho liny
  for (const b of [HKL, HKR]) { const N = 9; for (let k = 0; k < N; k++) { const a = k / N * 3.6 - .4, c = (k + 1) / N * 3.6 - .4, p = [Math.cos(a) * .30, Math.sin(a) * .36, 0], q = [Math.cos(c) * .30, Math.sin(c) * .36, 0], r0 = .075 * (1 - k / N * .8), r1 = .075 * (1 - (k + 1) / N * .8), o = m.n; for (const [e, r] of [[p, r0], [q, r1]]) for (let i = 0; i <= 7; i++) { const t = i / 7 * 6.2832, n = v3.norm([Math.cos(t) * e[0], Math.cos(t) * e[1], Math.sin(t) * .33]); m.v.push(e[0] + n[0] * r, e[1] + n[1] * r, n[2] * r, ...n, ...IRON, b); } for (let i = 0; i < 7; i++) m.i.push(o + i, o + i + 1, o + i + 8, o + i + 1, o + i + 9, o + i + 8); } m.ball([.30, -.12, 0], .13, [.42, .30, .17], b, 1, .8, 1); }
  return m;
}
// Dwuczłonowa odwrotna kinematyka: zwraca staw środkowy.
function ik(a, c, l1, l2, pole) { let d = v3.sub(c, a), L = v3.len(d); const m = (l1 + l2) * .995; if (L > m) { c = v3.mad(a, d, m / L); d = v3.sub(c, a); L = m; } const n = v3.norm(d), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); let p = v3.mad(pole, n, -v3.dot(pole, n)); p = v3.norm(p); return [v3.add(a, v3.add(v3.mad([0, 0, 0], n, x), v3.mad([0, 0, 0], p, h))), c]; }
function bone(o, a, b, fwd) { const y = v3.norm(v3.sub(a, b)); let z = v3.mad(fwd, y, -v3.dot(fwd, y)); z = v3.norm(z); const x = v3.cross(y, z); return basis(o, x, y, z, a); }

export class Rider {
  constructor() { this.B = new Float32Array(16 * 14); this.L = Array.from({ length: 14 }, () => m4.make()); this.M = m4.make(); this.on = true; this.nodes = new Float32Array(48 * 4); this.sc = [[], []]; this.lean = 0; this.cr = .3; this.pull = 0; this.rope = null; this.scale = 1.55; this.jolt = 0; this.fly = null; this.calm = 0; this.ropeOn = 1; }
  init(r) {
    const x = this.x = r.x, gl = x.gl; this.r = r; const m = body(), b = x.buf(new Float32Array(m.v)); this.n = m.i.length; this.vao = x.vao([[b, 0, 3, 40, 0], [b, 1, 3, 40, 12], [b, 2, 4, 40, 24]], x.buf(new Uint16Array(m.i), false, gl.ELEMENT_ARRAY_BUFFER));
    const v = [], id = [], nt = 56, nw = 6; for (let k = 0; k < 2; k++) { const o = v.length / 3; for (let i = 0; i <= nt; i++) for (let j = 0; j <= nw; j++) v.push(i / nt, j / nw * 2 - 1, k); for (let i = 0; i < nt; i++) for (let j = 0; j < nw; j++) { const a = o + i * (nw + 1) + j; id.push(a, a + 1, a + nw + 1, a + 1, a + nw + 2, a + nw + 1); } } this.sn = id.length; this.sv = x.vao([[x.buf(new Float32Array(v)), 0, 3]], x.buf(new Uint16Array(id), false, gl.ELEMENT_ARRAY_BUFFER));
    const q = []; for (let i = 0; i <= 24; i++) q.push(i / 24, -1, i / 24, 1); this.rn = 50; this.rv = x.vao([[x.buf(new Float32Array(q)), 0, 2]]);
  }
  programs(x, D) { const p = this.p = {}; for (const [n, v, f] of [['body', S.RIDER_VS, S.RIDER_FS], ['scarf', S.SCARF_VS, S.SCARF_FS], ['rope', S.ROPE_VS, S.ROPE_FS]]) { p[n] = x.program('rider-' + n, v, f, D); p[n + 'S'] = x.program('riderS-' + n, v, S.SH_FS, D + '\n#define SH'); } }
  // st: {steer, dive, air, hit, spur, calm(0 stoi swobodnie .. 1 trzyma liny)}; fr: ramka świata; hooks: [L, R] punkty
  pose(fr, st, hooks, dt, t, vel) {
    const k = 1 - Math.exp(-9 * dt), hold = st.hold; this.lean += (st.steer - this.lean) * k * .8; this.cr += (clamp(st.crouch, 0, 1) - this.cr) * k; this.jolt = damp(this.jolt, 0, 6, dt); const s = this.scale, M = basis(this.M, fr.R, fr.U, fr.T, fr.p, s), L = this.L;
    const br = Math.sin(t * 1.9) * .012, sh = noise1(t * 7, 3) * .012 * (hold + .2), c = this.cr, le = this.lean, jo = this.jolt; const hipY = lerp(lerp(.99, .90, hold), .52, c) + br * .3 + sh - jo * .16, hip = [le * .13 + noise1(t * .7, 1) * .012, hipY, -.10 - c * .16 * hold - jo * .1], fw = lerp(.03, .62, c) + jo * .35 - st.spur * .1 - (1 - hold) * .05, tw = le * -.35;
    // Kręgosłup
    const cx = Math.cos(le * .30), sx = Math.sin(le * .30), up = v3.norm([-sx * -1 * .9, cx * Math.cos(fw), Math.sin(fw)]), f0 = [Math.sin(tw), 0, Math.cos(tw)], bx = v3.norm(v3.cross(up, f0)), bz = v3.cross(bx, up); const hu = v3.norm(v3.lerp([0, 1, 0], up, .45)), hx = v3.norm(v3.cross(hu, [0, 0, 1])), hz = v3.cross(hx, hu); basis(L[HIP], hx, hu, hz, hip); const ch = v3.mad(hip, hu, .10); basis(L[CHEST], bx, up, bz, ch);
    const neck = v3.mad(ch, up, .54), look = v3.norm([Math.sin(le * .5 + st.look), .02 - st.pitch, Math.cos(le * .5 + st.look)]), nu = v3.norm(v3.lerp(up, [0, 1, 0], .75)), nx = v3.norm(v3.cross(nu, look)), nz = v3.cross(nx, nu); basis(L[HEAD], nx, nu, nz, v3.mad(neck, look, .035)); basis(L[PACK], bx, up, bz, v3.add(v3.mad(ch, up, .25), v3.mad([0, 0, 0], bz, -.20)));
    // Ręce do lin
    const toL = (p) => { const q = v3.sub(p, fr.p); return [v3.dot(q, fr.R) / s, v3.dot(q, fr.U) / s, v3.dot(q, fr.T) / s]; }; const hL = toL(hooks[0]), hR = toL(hooks[1]); this.hand = [];
    [[-1, UAL, FAL, hL], [1, UAR, FAR, hR]].forEach(([sd, u, f, hk], i) => { const sp = v3.add(v3.mad(ch, up, .41), v3.mad([0, 0, 0], bx, sd * .235)); const pull = clamp(sd * le, -1, 1), dir = v3.norm(v3.sub(hk, sp)), grip = v3.mad(sp, dir, .50 - Math.max(0, pull) * .24 + Math.max(0, -pull) * .05), rest = v3.add(sp, [sd * .10, -.52, .06 + Math.sin(t * .8 + i) * .02]); const h = v3.lerp(rest, grip, hold); const [e, w] = ik(sp, h, .30, .31, [sd * .75, -.55, -.5]); bone(L[u], sp, e, bz); bone(L[f], e, w, bz); this.hand.push(w); });
    // Nogi: stopy na łuskach
    [[-1, THL, SHL], [1, THR, SHR]].forEach(([sd, a, b]) => { const h = v3.add(hip, v3.mad([0, -.04, 0], hx, sd * .105)), wd = lerp(.13, .34, hold), ft = [sd * wd + le * .02, .085, sd * -.16 * hold + .02]; const [e, w] = ik(h, ft, .44, .44, [sd * .45, .1, 1]); bone(L[a], h, e, [0, 0, 1]); bone(L[b], e, w, [0, 0, 1]); });
    const T = m4.make(); for (let i = 0; i < 12; i++) { m4.mul(T, M, L[i]); this.B.set(T, i * 16); } hooks.forEach((h, i) => { const H = fr.hk[i]; basis(T, v3.norm(v3.mad(H.T, H.n, .3)), H.n, v3.cross(v3.norm(v3.mad(H.T, H.n, .3)), H.n), h, 1.25); this.B.set(T, (12 + i) * 16); });
    const w = (p) => [M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12], M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13], M[2] * p[0] + M[6] * p[1] + M[10] * p[2] + M[14]]; this.rope = this.hand.map((h, i) => ({ a: w(h), b: v3.mad(hooks[i], fr.hk[i].n, .16) })); const nk = w(v3.add(neck, v3.mad([0, .03, 0], bz, -.09))); this.neck = nk; this.chest = w(v3.mad(ch, up, .3)); this.scarf(nk, vel, st.wind, dt, t, fr); this.slack = lerp(.02, .5, 1 - st.tension);
  }
  scarf(a, vel, wind, dt, t, fr) {
    // Symulacja w układzie karku; wiatr pozorny = wiatr - prędkość czerwia.
    const n = 24, sub = Math.max(1, Math.min(4, Math.ceil(dt * 120))), h = Math.min(dt, .05) / sub, ap = [wind[0] - vel[0], wind[1] - vel[1], wind[2] - vel[2]], va = Math.hypot(...ap); this.va = va; const len = [.47, .36];
    for (let k = 0; k < 2; k++) { const P = this.sc[k]; if (!P.length) for (let i = 0; i < n; i++) P.push({ p: [0, -i * .1, i * .3], q: [0, -i * .1, i * .3] });
      for (let q = 0; q < sub; q++) { const g = t + q * h; for (let i = 1; i < n; i++) { const o = P[i], v = v3.mad([0, 0, 0], v3.sub(o.p, o.q), 1 / Math.max(h, 1e-4)), s = i / n, gu = va * (.16 + .32 * s); const w = [ap[0] + noise1(g * 2.6 - s * 3 + k * 9, 5) * gu + Math.sin(g * (7.2 + k) - s * 8 + k) * gu * .55, ap[1] + 2.4 + noise1(g * 3.1 - s * 4 + k * 5, 7) * gu * .8 + Math.sin(g * (9 - k) - s * 9.5 + 2) * gu * .5, ap[2] + noise1(g * 2.2 + k, 8) * gu * .4]; const cd = 1.5; const ax = (w[0] - v[0]) * cd, ay = (w[1] - v[1]) * cd - 9.8, az = (w[2] - v[2]) * cd, np = [o.p[0] + (v[0] * h) * .985 + ax * h * h, o.p[1] + v[1] * h * .985 + ay * h * h, o.p[2] + v[2] * h * .985 + az * h * h]; o.q = o.p; o.p = np; }
        P[0].p = [fr.R[0] * (k ? -.05 : .05) * 1.3, 0, 0]; P[0].q = P[0].p; for (let it = 0; it < 7; it++) for (let i = 1; i < n; i++) { const A = P[i - 1], B = P[i], d = v3.sub(B.p, A.p), l = v3.len(d) || 1e-4, e = (l - len[k]) / l; if (i === 1) B.p = v3.mad(B.p, d, -e); else { A.p = v3.mad(A.p, d, e * .42); B.p = v3.mad(B.p, d, -e * .58); } }
        const U = fr.U; for (let i = 1; i < n; i++) { const b = P[i].p, e = v3.dot(b, U) + 1.75 * this.scale; if (e < .1 && i < 16) P[i].p = v3.mad(b, U, .1 - e); } }
      for (let i = 0; i < n; i++) { const o = (k * n + i) * 4; this.nodes[o] = a[0] + P[i].p[0]; this.nodes[o + 1] = a[1] + P[i].p[1]; this.nodes[o + 2] = a[2] + P[i].p[2]; } }
  }
  draw(sfx, M, v) {
    if (!this.on || !this.rope) return; const x = this.x, gl = x.gl, p = this.p, base = M ? { uM: M } : {}; gl.disable(gl.CULL_FACE); x.use(p['body' + sfx], { ...base, uB: this.B }); gl.bindVertexArray(this.vao); gl.drawElements(gl.TRIANGLES, this.n, gl.UNSIGNED_SHORT, 0);
    x.use(p['scarf' + sfx], { ...base, uN: this.nodes, uSc: [v.time % 512, this.scale * 1.25, 0, 0] }); gl.bindVertexArray(this.sv); gl.drawElements(gl.TRIANGLES, this.sn, gl.UNSIGNED_SHORT, 0); if (this.ropeOn > .5) { gl.bindVertexArray(this.rv); this.rope.forEach((q, i) => { x.use(p['rope' + sfx], { ...base, uA: [...q.a, 0], uE: [...q.b, 0], uRp: [this.slack, v.time % 64 + i, 1, .058] }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.rn); }); }
  }
  shadow(r, v, c, M) { if (!c) this.draw('S', M, v); }
  opaque(r, v) { this.draw('', null, v); }
}
