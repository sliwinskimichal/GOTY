// Czerw: krzywa ciała w teksturze, łuski, głowa z płatami, szczecina, kolce.
import { UNIT } from './gl.js';
import * as S from './sh_worm.js';
import { m4, v3, rng, sat, sstep, clamp, basis } from './math.js';
import { R, BODY, RIDER } from './sim.js';
const N = 128;

export class WormGfx {
  constructor() { this.w = []; }
  init(r) {
    const x = this.x = r.x, gl = x.gl; this.r = r;
    // spec: [promień, długość, liczba łusek, skala detalu, ziarno, kolce]
    this.make('player', { R, L: BODY, P: 3.5, k: 1, seed: 3, sp: 78 }); this.make('wild', { R: 9.6, L: 240, P: 7.4, k: 2.1, seed: 41, sp: 60 });
    const v = [], id = [], a = 15, b = 13; for (let i = 0; i < 5; i++) for (let s = 0; s < 2; s++) { const o = v.length / 4; for (let q = 0; q <= b; q++) for (let p = 0; p <= a; p++) v.push(i, p / a * 2 - 1, q / b, s); for (let q = 0; q < b; q++) for (let p = 0; p < a; p++) { const e = o + q * (a + 1) + p, f = e + 1, g = e + a + 1, h = g + 1; s ? id.push(e, g, f, f, g, h) : id.push(e, f, g, f, h, g); } }
    this.petN = id.length; this.petV = x.vao([[x.buf(new Float32Array(v)), 0, 4]], x.buf(new Uint16Array(id), false, gl.ELEMENT_ARRAY_BUFFER));
    // Szczecina i kolce: wygięty stożek
    const cone = (sd, sg) => { const V = [], I = []; for (let j = 0; j <= sg; j++) for (let i = 0; i < sd; i++) { const q = i / sd * 6.2832; V.push(Math.cos(q), j / sg, Math.sin(q)); } for (let j = 0; j < sg; j++) for (let i = 0; i < sd; i++) { const e = j * sd + i, f = j * sd + (i + 1) % sd; I.push(e, e + sd, f, f, e + sd, f + sd); } return [new Float32Array(V), new Uint16Array(I)]; };
    const Q = rng(5), B = [], n = 1300; for (let i = 0; i < n; i++) { const b = i < 420 ? Q() * .07 : Math.pow(Q(), .85) * .84 + .04; B.push(i % 5, Q() * 1.86 - .93, b, i < 420 ? 2.2 + Q() * 1.7 : 1.1 + Q() * 2.4 * (1.05 - b), Q(), Q()); } const [cv, ci] = cone(3, 4), bb = x.buf(new Float32Array(B)); this.brN = ci.length; this.brC = n; this.brV = x.vao([[x.buf(cv), 0, 3], [bb, 1, 4, 24, 0, 1], [bb, 2, 2, 24, 16, 1]], x.buf(ci, false, gl.ELEMENT_ARRAY_BUFFER));
    const [sv, si] = cone(5, 4); this.spI = x.buf(si, false, gl.ELEMENT_ARRAY_BUFFER); this.spB = x.buf(sv); this.spN = si.length; for (const w of this.w) { const q = rng(w.seed), D = []; for (let i = 0; i < w.sp; i++) { const d = 3 + (w.L * .72) * (i + q()) / w.sp; let a = Math.PI / 2 + (q() - .5) * 2.1; if (w.name === 'player' && Math.abs(d - RIDER) < 8) a = Math.PI / 2 + (q() < .5 ? -1 : 1) * (.85 + q() * .35); D.push(d, a, .7 + q() * q() * 1.9, q()); } const nh = 13; for (let i = 0; i < nh; i++) D.push(.9 + q() * 1.2, i / nh * 6.283 + q() * .3, 2.3 + q() * 1.9, .55 + q() * .45); w.sp += nh; w.spV = x.vao([[this.spB, 0, 3], [x.buf(new Float32Array(D)), 1, 4, 16, 0, 1]], this.spI); }
    const T = [], I = []; for (let j = 0; j <= 28; j++) for (let i = 0; i <= 24; i++) T.push(i / 24, j / 28); for (let j = 0; j < 28; j++) for (let i = 0; i < 24; i++) { const e = j * 25 + i; I.push(e, e + 1, e + 25, e + 1, e + 26, e + 25); } this.thN = I.length; this.thV = x.vao([[x.buf(new Float32Array(T)), 0, 2]], x.buf(new Uint16Array(I), false, gl.ELEMENT_ARRAY_BUFFER));
  }
  make(name, o) {
    const x = this.x, gl = x.gl, w = Object.assign({ name, on: false, open: 0, glow: 0, data: new Float32Array(N * 4 * 3), head: m4.make(), pts: [] }, o); w.K = Math.floor(o.L / o.P); w.tex = x.tex(N, 3, gl.RGBA32F, gl.RGBA, gl.FLOAT, w.data, { nearest: true }); for (let i = 0; i < N; i++) w.pts.push([0, 0, 0]); this.w.push(w); this[name] = w; return w;
  }
  programs(x, D, T) {
    const p = this.p = {}, two = (n, vs, fs) => { p[n] = x.program('worm-' + n, vs, fs, D); p[n + 'S'] = x.program('wormS-' + n, vs, S.SH_FS, D + '\n#define SH'); };
    two('body', S.BODY_VS, S.BODY_FS); two('petal', S.PETAL_VS, S.PETAL_FS); two('spine', S.SPINE_VS, S.SPINE_FS); p.bris = x.program('worm-bris', S.BRIS_VS, S.BRIS_FS, D); p.throat = x.program('worm-throat', S.THROAT_VS, S.THROAT_FS, D);
    const nc = T.QUAL > 1 ? 52 : T.QUAL ? 40 : 28, F = [0, .1, .26, .46, .68, .87, 1], gl = x.gl;
    for (const w of this.w) { const v = [], id = [], rows = F.length + 1; for (let k = 0; k < w.K; k++) for (let j = 0; j < rows; j++) for (let i = 0; i <= nc; i++) v.push(k, j < F.length ? F[j] : 1, i / nc, j < F.length ? 0 : 1); const M = w.K * rows; for (let j = 0; j < M - 1; j++) for (let i = 0; i < nc; i++) { const e = j * (nc + 1) + i, f = e + 1, g = e + nc + 1, h = g + 1; id.push(e, f, g, f, h, g); } w.bn = id.length; w.bv = x.vao([[x.buf(new Float32Array(v)), 0, 4]], x.buf(new Uint16Array(id), false, gl.ELEMENT_ARRAY_BUFFER)); w.row = nc * 6 * rows; }
  }
  // f(d, out) zwraca punkt [x, y, s]; o: bank(d), sandy(d), side
  setCurve(w, f, o = {}) {
    const r = this.r, D = w.data, P = w.pts, sp = w.L / (N - 1), org = r.org; for (let i = 0; i < N; i++) { f(i * sp, P[i]); }
    for (let i = 0; i < N; i++) {
      const a = P[Math.max(0, i - 2)], b = P[Math.min(N - 1, i + 2)], T = v3.norm([a[0] - b[0], a[1] - b[1], -(a[2] - b[2])]); let Rr, U;
      if (o.side) { Rr = o.side; U = v3.norm(v3.cross(Rr, T)); } else { Rr = v3.norm(v3.cross(T, [0, 1, 0])); U = v3.cross(Rr, T); const k = o.bank ? o.bank(i * sp) : 0; if (k) { const c = Math.cos(k), s = Math.sin(k), u = U, q = Rr; U = [u[0] * c + q[0] * s, u[1] * c + q[1] * s, u[2] * c + q[2] * s]; Rr = v3.cross(T, U); } }
      const q = i * 4, e = (N + i) * 4, g = (2 * N + i) * 4; D[q] = P[i][0]; D[q + 1] = P[i][1]; D[q + 2] = org - P[i][2]; D[q + 3] = o.sandy ? o.sandy(i * sp) : 0; D[e] = U[0]; D[e + 1] = U[1]; D[e + 2] = U[2]; D[g] = Rr[0]; D[g + 1] = Rr[1]; D[g + 2] = Rr[2];
      if (i === 0) basis(w.head, Rr, U, T, [D[0], D[1], D[2]]);
    }
    const x = this.x, gl = x.gl; x.bind(UNIT.tCurve, w.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, 3, gl.RGBA, gl.FLOAT, D); w.on = true;
  }
  // Ramka w punkcie d (dla jeźdźca, haków, kurzu)
  frame(w, d) { const f = clamp(d / (w.L / (N - 1)), 0, N - 1.001), i = Math.floor(f), t = f - i, D = w.data, g = (r, c) => D[(r * N + i) * 4 + c] * (1 - t) + D[(r * N + i + 1) * 4 + c] * t, p = [g(0, 0), g(0, 1), g(0, 2)], U = v3.norm([g(1, 0), g(1, 1), g(1, 2)]); let X = v3.norm([g(2, 0), g(2, 1), g(2, 2)]); X = v3.norm(v3.mad(X, U, -v3.dot(X, U))); return { p, U, R: X, T: v3.cross(U, X) }; }
  rad(w, d) { return w.R * (.84 + .16 * sstep(0, w.R * 2, d)) * (1 - .78 * sstep(w.L * .62, w.L, d)); }
  uni(w, v) { return { uWo: [w.P, w.R, w.L / (N - 1), w.seed], uWs: [w.k, v.time % 512, 0, 0], uHead: w.head, uJaw: [w.open, w.R * .86, w.R * 2.2, w.glow] }; }
  shadow(r, v, c, M) {
    const x = this.x, gl = x.gl; for (const w of this.w) { if (!w.on) continue; x.bind(UNIT.tCurve, w.tex); const u = this.uni(w, v); u.uM = M; x.use(this.p.bodyS, u); gl.bindVertexArray(w.bv); gl.drawElements(gl.TRIANGLES, w.bn, gl.UNSIGNED_SHORT, 0); x.use(this.p.petalS, u); gl.bindVertexArray(this.petV); gl.drawElements(gl.TRIANGLES, this.petN, gl.UNSIGNED_SHORT, 0); if (!c) { x.use(this.p.spineS, u); gl.bindVertexArray(w.spV); gl.drawElementsInstanced(gl.TRIANGLES, this.spN, gl.UNSIGNED_SHORT, 0, w.sp); } }
  }
  opaque(r, v) {
    const x = this.x, gl = x.gl, p = this.p; for (const w of this.w) {
      if (!w.on) continue; x.bind(UNIT.tCurve, w.tex); const u = this.uni(w, v); gl.enable(gl.CULL_FACE); x.use(p.body, u); gl.bindVertexArray(w.bv); gl.drawElements(gl.TRIANGLES, w.bn, gl.UNSIGNED_SHORT, 0); gl.disable(gl.CULL_FACE); x.use(p.petal, u); gl.bindVertexArray(this.petV); gl.drawElements(gl.TRIANGLES, this.petN, gl.UNSIGNED_SHORT, 0);
      x.use(p.spine, u); gl.bindVertexArray(w.spV); gl.drawElementsInstanced(gl.TRIANGLES, this.spN, gl.UNSIGNED_SHORT, 0, w.sp);
      if (w.open > .02) { x.use(p.throat, u); gl.bindVertexArray(this.thV); gl.drawElements(gl.TRIANGLES, this.thN, gl.UNSIGNED_SHORT, 0); x.use(p.bris, u); gl.bindVertexArray(this.brV); gl.drawElementsInstanced(gl.TRIANGLES, this.brN, gl.UNSIGNED_SHORT, 0, Math.min(this.brC, r.tier.QUAL > 1 ? 1300 : r.tier.QUAL ? 900 : 620)); }
    }
  }
}
