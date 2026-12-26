// Potok: ślad w piasku, cienie, scena HDR z MSAA, objętości w pół rozdzielczości, złożenie, poświata, tonowanie.
import { GLX, UNIT } from './gl.js';
import { m4, v3, clamp, sat, lerp } from './math.js';
import { HN, SUN_AZ } from './terrain.js';
import { CN, GATE } from './course.js';
import * as W from './sh_world.js';
import { FRAME, TERR } from './sh_common.js';

export const TIERS = [
  { name: 'niska', scale: .62, dpr: 1.5, ms: 0, patch: 16, sh: 1024, sh1: 512, vol: .34, steps: 9, bloom: 4, grains: 1700, dust: 170, QUAL: 0 },
  { name: 'średnia', scale: .74, dpr: 1.75, ms: 2, patch: 20, sh: 1536, sh1: 1024, vol: .42, steps: 14, bloom: 5, grains: 4200, dust: 340, QUAL: 1 },
  { name: 'wysoka', scale: .92, dpr: 2, ms: 4, patch: 32, sh: 2048, sh1: 1024, vol: .5, steps: 20, bloom: 6, grains: 9000, dust: 620, QUAL: 2 },
];
const FRAME_FLOATS = 5 * 16 + 20 * 4;

export class Renderer {
  constructor(canvas) {
    this.cv = canvas; this.x = new GLX(canvas); this.gl = this.x.gl; this.fd = new Float32Array(FRAME_FLOATS); this.mods = []; this.tier = null; this.scaleK = 1;
    this.V = m4.make(); this.P = m4.make(); this.VP = m4.make(); this.IVP = m4.make(); this.PVP = m4.make(); this.S0 = m4.make(); this.S1 = m4.make(); this.first = true; this.org = 0; this.po = 0; this.W = 0; this.H = 0; this.trail = { cx: null, cs: null };
    const gl = this.gl; this.ubo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferData(gl.UNIFORM_BUFFER, this.fd.byteLength, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);
  }
  setTier(i) {
    this.ti = i; this.tier = TIERS[i]; const x = this.x, T = this.tier, D = this.D = `#define QUAL ${T.QUAL}`; if (this.pr) for (const p of this.x.programs) if (!p.keep) this.gl.deleteProgram(p.id);
    x.programs = x.programs.filter((p) => p.keep); x.cur = null; const P = this.pr = {}; if (x.aniso) for (const [u, a] of [['tG', [1, 2, 4]], ['tNoise', [1, 2, 4]], ['tSand', [2, 4, 8]], ['tWorm', [2, 4, 8]], ['tRock', [2, 3, 8]]]) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + UNIT[u]); gl.texParameterf(gl.TEXTURE_2D, x.aniso.TEXTURE_MAX_ANISOTROPY_EXT, a[T.QUAL]); }
    P.sky = x.program('sky', W.FST.replace('0.,1.);}', '1.,1.);}'), W.SKY_FS, D); P.terrain = x.program('terrain', W.TERRAIN_VS, W.TERRAIN_FS, D);
    P.comp = x.program('comp', W.FST, W.COMP_FS, D); P.final = x.program('final', W.FST, W.FINAL_FS, D); P.bright = x.program('bright', W.FST, W.BRIGHT_FS); P.down = x.program('down', W.FST, W.DOWN_FS); P.up = x.program('up', W.FST, W.UP_FS);
    P.trail = x.program('trail', TRAIL_VS, TRAIL_FS);
    for (const m of this.mods) m.programs(x, D, T);
    this.patch(T.patch); x.free(this.sh0); x.free(this.sh1); this.sh0 = x.rt(T.sh, T.sh, { color: false, depth: true, compare: true }); this.sh1 = x.rt(T.sh1, T.sh1, { color: false, depth: true, compare: true });
    x.bind(UNIT.tSh0, this.sh0.dep); x.bind(UNIT.tSh1, this.sh1.dep); this.W = 0; this.first = true; this.frameN = 0;
  }
  initStatic(terr, course) {
    const x = this.x, gl = this.gl; this.course = course;
    const F = gl.FLOAT, H = gl.HALF_FLOAT;
    x.bind(UNIT.tH, x.tex(HN, HN, gl.R32F, gl.RED, F, terr.h, { nearest: true, repeat: true }));
    x.bind(UNIT.tG, x.tex(HN, HN, gl.RGBA16F, gl.RGBA, H, terr.g, { repeat: true, mips: true, aniso: 4 }));
    x.bind(UNIT.tAux, x.tex(HN, HN, gl.R8, gl.RED, gl.UNSIGNED_BYTE, terr.aux, { repeat: true, mips: true }));
    const c = new Float32Array(CN * 4); for (let i = 0; i < CN; i++) { c[i * 4] = course.C[i]; c[i * 4 + 1] = course.A[i]; c[i * 4 + 2] = course.W[i]; c[i * 4 + 3] = course.V[i]; }
    x.bind(UNIT.tCourse, x.tex(CN, 1, gl.RGBA32F, gl.RGBA, F, c, { nearest: true }));
    this.trailRT = x.rt(512, 512, { repeat: true }); x.bind(UNIT.tTrail, this.trailRT.tex); this.trailVB = x.buf(new Float32Array(6 * 64 * 6), true); this.trailVA = x.vao([[this.trailVB, 0, 4, 24, 0], [this.trailVB, 1, 2, 24, 16]]);
    this.nodeB = x.buf(new Float32Array(4 * 512), true); this.nodes = new Float32Array(4 * 512);
  }
  // Pieczenie tekstur szumu, piasku, skóry, skały i chmury 3D.
  bake(big) {
    const x = this.x, gl = this.gl, keep = (p) => { p.keep = true; return p; }; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    const out = (n) => { const t = x.tex(n, n, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null, { repeat: true, mips: true, aniso: 8 }), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, n, n); return [t, f]; };
    const fin = (t, f, u) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); gl.deleteFramebuffer(f); x.bind(u, t); };
    let [t, f] = out(512); x.use(keep(x.program('bnoise', W.FST, W.BAKE_NOISE))); x.tri(); gl.activeTexture(gl.TEXTURE15); fin(t, f, UNIT.tNoise);
    const ph = keep(x.program('bh', W.FST, W.BAKE_H)), pn = keep(x.program('bn', W.FST, W.BAKE_N)), n = big ? 1024 : 512;
    [[0, UNIT.tSand, 5.2], [1, UNIT.tWorm, 7.5], [2, UNIT.tRock, 6.5]].forEach(([k, u, s]) => { const h = x.rt(n, n, { repeat: true }); x.target(h); x.use(ph, { uKind: k }); x.tri(); [t, f] = out(n); x.bind(UNIT.tA, h.tex); x.use(pn, { uStr: s * n / 1024 }); x.tri(); gl.activeTexture(gl.TEXTURE15); fin(t, f, u); x.free(h); });
    const m = big ? 64 : 48, v = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + UNIT.tVol); gl.bindTexture(gl.TEXTURE_3D, v); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, m, m, m, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, p, gl.REPEAT); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const pv = keep(x.program('bvol', W.FST, W.BAKE_VOL)); f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, m, m); for (let i = 0; i < m; i++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, v, 0, i); x.use(pv, { uZ: (i + .5) / m }); x.tri(); } gl.deleteFramebuffer(f); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  patch(n) {
    const x = this.x, gl = this.gl, v = new Float32Array((n + 1) * (n + 1) * 2), id = new Uint16Array(n * n * 6); let q = 0; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { v[q++] = i / n; v[q++] = j / n; }
    q = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if ((i + j) & 1) { id.set([a, c, b, b, c, d], q); } else { id.set([a, c, d, a, d, b], q); } q += 6; }
    this.pn = n; this.pc = id.length; this.pv = x.vao([[x.buf(v), 0, 2], [this.nodeB, 1, 4, 16, 0, 1]], x.buf(id, false, gl.ELEMENT_ARRAY_BUFFER));
  }
  resize(w, h) {
    const T = this.tier, dpr = Math.min(window.devicePixelRatio || 1, T.dpr), k = dpr * T.scale * this.scaleK; let W0 = Math.max(160, Math.round(w * k)), H0 = Math.max(160, Math.round(h * k)); const cap = T.QUAL > 1 ? 2.6e6 : T.QUAL ? 1.7e6 : 1.05e6, a = W0 * H0; if (a > cap) { const q = Math.sqrt(cap / a); W0 = Math.round(W0 * q); H0 = Math.round(H0 * q); }
    W0 &= ~1; H0 &= ~1; if (W0 === this.W && H0 === this.H) return; const x = this.x; this.W = W0; this.H = H0; this.cv.width = W0; this.cv.height = H0;
    for (const r of [this.scene, this.vol, this.back, this.comp, ...(this.bl || [])]) x.free(r); const gl = this.gl;
    this.scene = x.rt(W0, H0, { depth: true, samples: Math.min(T.ms, x.maxSamples) }); this.vol = x.rt(Math.max(2, Math.round(W0 * T.vol)), Math.max(2, Math.round(H0 * T.vol))); this.back = x.rt(this.vol.w, this.vol.h); const F = this.x.cbf ? [gl.R11F_G11F_B10F, gl.RGB, gl.HALF_FLOAT] : undefined;
    this.comp = x.rt(W0, H0, { fmt: F }); this.bl = []; let a1 = W0 >> 1, b1 = H0 >> 1; for (let i = 0; i < T.bloom && a1 > 4 && b1 > 4; i++) { this.bl.push(x.rt(a1, b1, { fmt: F })); a1 >>= 1; b1 >>= 1; } this.first = true;
  }
  loc(p) { return [p[0], p[1], this.org - p[2]]; } // (x, y, s) -> lokalnie (x, y, z)

  camera(c) {
    const org = this.org, shift = org - this.po; /* początek układu ustala scena, ten sam dla krzywych i kamery */ if (shift && !this.first) { const T = m4.make(); T[14] = -shift; m4.mul(this.PVP, this.PVP.slice(), T); } this.po = org;
    const e = this.loc(c.eye), t = this.loc(c.at), f = v3.norm(v3.sub(t, e)); let up = [0, 1, 0]; const r0 = v3.norm(v3.cross(f, up)), u0 = v3.cross(r0, f), cr = Math.cos(c.roll || 0), sr = Math.sin(c.roll || 0); const u = [u0[0] * cr + r0[0] * sr, u0[1] * cr + r0[1] * sr, u0[2] * cr + r0[2] * sr], r = v3.cross(f, u);
    m4.look(this.V, e, v3.add(e, f), u); const asp = this.W / this.H; m4.persp(this.P, c.fov, asp, .4, 9000); m4.mul(this.VP, this.P, this.V); m4.inv(this.IVP, this.VP); if (this.first) { this.PVP.set(this.VP); this.first = false; }
    this.e = e; this.f = f; this.r = r; this.u = u; this.th = Math.tan(c.fov / 2); this.asp = asp;
  }
  shadowMats(focus, sun) {
    const mk = (o, c, rad, res) => { const V = m4.make(), P = m4.make(), up = Math.abs(sun[1]) > .95 ? [1, 0, 0] : [0, 1, 0]; const z = sun, x = v3.norm(v3.cross(up, z)), y = v3.cross(z, x), px = 2 * rad / res; const a = Math.round(v3.dot(c, x) / px) * px, b = Math.round(v3.dot(c, y) / px) * px, d = v3.dot(c, z); const q = [x[0] * a + y[0] * b + z[0] * d, x[1] * a + y[1] * b + z[1] * d, x[2] * a + y[2] * b + z[2] * d]; m4.look(V, v3.mad(q, sun, 500), q, up); m4.ortho(P, -rad, rad, -rad, rad, 1, 1000); return m4.mul(o, P, V); };
    const c = this.loc(focus); mk(this.S0, [c[0] + this.f[0] * 14, c[1], c[2] + this.f[2] * 14], 62, this.tier.sh); mk(this.S1, [c[0] + this.f[0] * 330, 0, c[2] + this.f[2] * 330], 430, this.tier.sh1);
  }
  // Ściana burzy: otulenie boków, czy w ogóle widoczna, krycie (rzednie, gdy pochłania kamerę), odsunięcie.
  wall(v) { const gap = v.cam.eye[2] - v.stormS, fw = v.cam.at[2] >= v.cam.eye[2], a = clamp((820 - gap) / 560, 0, 1), op = v.noStorm ? 1 : clamp((gap - 20) / 90, 0, 1); return [a * a * (3 - 2 * a) * (1 - v.env.ins * .8), !v.noStorm && op > .01 && (!fw || a > 0) ? 1 : 0, op, v.stormPad || 0]; }
  uniforms(v) {
    const d = this.fd, e = v.env, o = this.org; d.set(this.VP, 0); d.set(this.IVP, 16); d.set(this.PVP, 32); d.set(this.S0, 48); d.set(this.S1, 64); let q = 80; const p = (a, b, c, w) => { d[q] = a; d[q + 1] = b; d[q + 2] = c; d[q + 3] = w; q += 4; };
    const s = this.sun; p(...this.e, v.time % 4096); p(...this.f, this.th); p(...this.r, this.asp); p(...this.u, v.flash || 0); p(...s, s[1] / Math.hypot(s[0], s[2])); p(...e.sun, e.az); p(...e.amb, e.bo); p(...e.haze, e.den); p(...e.glow, e.hf); p(...e.mid, e.hs); p(...e.zen, e.cl);
    p(o - v.stormS, v.cx, e.dark, e.ins); p(...e.sa, 620); p(...e.sb, v.stormFlash || 0); const w = v.wind; p(w[0], w[1], w[2], w[3]); p(o, this.trail.cx || 0, this.trail.cs || 0, 0); const F = v.bolt; if (F) p(F.x, F.y, o - F.s, F.k); else p(0, 0, 0, 0); p(this.W, this.H, 1 / this.W, 1 / this.H); p(this.e[2] - (o - GATE) > 0 ? this.e[2] - (o - GATE) : -1, this.course.center(GATE), GATE - v.cam.eye[2], this.tier.QUAL); p(...v.wall);
    const gl = this.gl; gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, d);
  }
  // Drzewo czwórkowe terenu z odrzucaniem poza kadrem.
  terrainNodes() {
    const N = this.nodes, e = this.e, P = this.VP, pl = []; const row = (a, s) => { const p = [P[3] + s * P[a], P[7] + s * P[4 + a], P[11] + s * P[8 + a], P[15] + s * P[12 + a]]; pl.push(p); }; row(0, 1); row(0, -1); row(1, 1); row(1, -1); let n = 0; const S0 = 16, RG = 3.0;
    const vis = (x, z, s) => { for (const p of pl) { const a = p[0] > 0 ? x + s : x, b = p[1] > 0 ? 78 : -14, c = p[2] > 0 ? z + s : z; if (p[0] * a + p[1] * b + p[2] * c + p[3] < 0) return false; } return true; };
    const go = (x, z, L) => { const s = S0 * (1 << L); if (!vis(x, z, s)) return; if (L > 0) { const r = RG * S0 * (1 << (L - 1)), dx = Math.max(x - e[0], 0, e[0] - x - s), dz = Math.max(z - e[2], 0, e[2] - z - s); if (dx * dx + dz * dz < r * r) { const h = s / 2; go(x, z, L - 1); go(x + h, z, L - 1); go(x, z + h, L - 1); go(x + h, z + h, L - 1); return; } } if (n < 512) { const o = n * 4; N[o] = x; N[o + 1] = z; N[o + 2] = s; N[o + 3] = RG * s; n++; } };
    const L = 7, s = S0 * (1 << L), cx = Math.floor(e[0] / s), cz = Math.floor(e[2] / s); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) go((cx + i) * s, (cz + j) * s, L); this.nn = n; return n;
  }
  // Ślad w piasku: przewijane okno 256 m, stemplowane przejazdem czerwia.
  trailPass(v) {
    const x = this.x, gl = this.gl, t = this.trail, [fx, fs] = v.trailC; gl.bindFramebuffer(gl.FRAMEBUFFER, this.trailRT.fbo); gl.viewport(0, 0, 512, 512); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0);
    const sn = (a) => Math.round(a * 2) / 2, nx = sn(fx), ns = sn(fs); if (t.cx === null || Math.abs(nx - t.cx) > 100 || Math.abs(ns - t.cs) > 100 || v.trailClear) { gl.clear(gl.COLOR_BUFFER_BIT); t.cx = nx; t.cs = ns; } else {
      gl.enable(gl.SCISSOR_TEST); const strip = (ax, from, to) => { let a = Math.round(from * 2), b = Math.round(to * 2); while (a < b) { const k = ((a % 512) + 512) % 512, m = Math.min(b - a, 512 - k); ax ? gl.scissor(0, k, 512, m) : gl.scissor(k, 0, m, 512); gl.clear(gl.COLOR_BUFFER_BIT); a += m; } };
      if (nx > t.cx) strip(0, t.cx + 128, nx + 128); else if (nx < t.cx) strip(0, nx - 128, t.cx - 128); if (ns > t.cs) strip(1, t.cs + 128, ns + 128); else if (ns < t.cs) strip(1, ns - 128, t.cs - 128); gl.disable(gl.SCISSOR_TEST); t.cx = nx; t.cs = ns;
    }
    const q = v.stamps; if (q && q.length) {
      const a = []; for (const k of q) { // k: [x0,s0,x1,s1,szer,typ,siła,ziarno]
        const [x0, s0, x1, s1, w, ty, am, sd] = k; let dx = x1 - x0, ds = s1 - s0; const l = Math.hypot(dx, ds) || 1; dx /= l; ds /= l; const ex = ty === 2 ? w : 1.2, nxv = ds, nsv = -dx; const P = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const bx = Math.floor((x0) / 256) * 256 + ox * 256, bs = Math.floor((s0) / 256) * 256 + oy * 256; if (x0 - bx < -w - 2 || x0 - bx > 256 + w + 2 || s0 - bs < -w - 2 || s0 - bs > 256 + w + 2) continue; for (const [c, e] of P) { const along = e ? l + ex : -ex, px = x0 + dx * along + nxv * c * w, ps = s0 + ds * along + nsv * c * w; a.push((px - bx) / 128 - 1, (ps - bs) / 128 - 1, c, ty === 2 ? (e ? 1 : -1) : e, ty + sd * .001, am); } }
      }
      const n = Math.min(a.length / 6, 6 * 64); gl.bindBuffer(gl.ARRAY_BUFFER, this.trailVB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(a.slice(0, n * 6))); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); x.use(this.pr.trail); gl.bindVertexArray(this.trailVA); gl.drawArrays(gl.TRIANGLES, 0, n); gl.disable(gl.BLEND);
    }
  }
  render(v) {
    const x = this.x, gl = this.gl, P = this.pr, T = this.tier, e = v.env; this.frameN++;
    const el = e.el * Math.PI / 180, az = lerp(SUN_AZ[0], SUN_AZ[1], e.az); this.sun = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
    this.trailPass(v); this.camera(v.cam); this.shadowMats(v.focus, this.sun); v.wall = this.wall(v); this.uniforms(v); for (const m of this.mods) if (m.update) m.update(this, v);
    // Cienie
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4); gl.disable(gl.CULL_FACE);
    x.target(this.sh0); gl.clear(gl.DEPTH_BUFFER_BIT); this.pass = 1; for (const m of this.mods) if (m.shadow) m.shadow(this, v, 0, this.S0);
    x.target(this.sh1); gl.clear(gl.DEPTH_BUFFER_BIT); for (const m of this.mods) if (m.shadow) m.shadow(this, v, 1, this.S1); gl.disable(gl.POLYGON_OFFSET_FILL);
    // Tło burzy, potem scena
    let bk = 0; gl.disable(gl.DEPTH_TEST); x.target(this.back); for (const m of this.mods) if (m.backdrop && m.backdrop(this, v)) bk = 1; gl.enable(gl.DEPTH_TEST);
    x.target(this.scene, true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); x.bind(UNIT.tB, this.back.tex); for (const m of this.mods) if (m.opaque) m.opaque(this, v);
    const n = this.terrainNodes(); gl.bindBuffer(gl.ARRAY_BUFFER, this.nodeB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.nodes, 0, n * 4); gl.disable(gl.CULL_FACE); x.use(P.terrain, { uPatch: this.pn }); gl.bindVertexArray(this.pv); gl.drawElementsInstanced(gl.TRIANGLES, this.pc, gl.UNSIGNED_SHORT, 0, n);
    x.use(P.sky, { uBk: bk }); x.tri(); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); for (const m of this.mods) if (m.glow) m.glow(this, v); gl.disable(gl.BLEND); x.resolve(this.scene);
    // Objętości
    gl.disable(gl.DEPTH_TEST); x.target(this.vol); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); x.bind(UNIT.tDepth, this.scene.dep); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); for (const m of this.mods) if (m.volume) m.volume(this, v); gl.disable(gl.BLEND);
    // Złożenie i poświata
    x.target(this.comp); x.bind(UNIT.tA, this.scene.tex); x.bind(UNIT.tB, this.vol.tex); x.use(P.comp, { uBlur: [v.blur, .055, 0, 0] }); x.tri(); const B = this.bl; let src = this.comp; B.forEach((b, i) => { x.target(b); x.bind(UNIT.tA, src.tex); x.use(i ? P.down : P.bright, { uPx: [(i ? 1 : .5) / src.w, (i ? 1 : .5) / src.h] }); x.tri(); src = b; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = B.length - 1; i > 0; i--) { x.target(B[i - 1]); x.bind(UNIT.tA, B[i].tex); x.use(P.up, { uPx: [1 / B[i].w, 1 / B[i].h] }); x.tri(); } gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H); x.bind(UNIT.tA, this.comp.tex); x.bind(UNIT.tB, B[0].tex); x.use(P.final, { uG: [e.exp * (v.exposure || 1), .085, v.ca || .012, .62], uTint: v.tint || [0, 0, 0, 0], uFade: v.fade === undefined ? 1 : v.fade }); x.tri(); gl.depthMask(true); this.PVP.set(this.VP);
  }
}
const TRAIL_VS = `layout(location=0) in vec4 a;layout(location=1) in vec2 b;out vec4 vA;out vec2 vB;void main(){vA=vec4(a.zw,b);vB=a.xy;gl_Position=vec4(a.xy,0.,1.);}`;
// Bruzda z wałami (0), kopiec nad zanurzonym czerwiem (1), krater po lądowaniu (2).
const TRAIL_FS = FRAME + `in vec4 vA;in vec2 vB;out vec4 o;uniform sampler2D tNoise;void main(){float ty=floor(vA.z+.0005),q=abs(vA.x),n=texture(tNoise,vB*3.1).r-.5,m=texture(tNoise,vB*9.7).r-.5;float h,a,d;
 if(ty<.5){float w=q*15.+n*3.;h=-1.9*smoothstep(5.2,2.,w)+(1.55+n*1.6+m*1.3)*exp(-pow((w-6.9)/2.1,2.))+m*.5*smoothstep(13.,6.,w);a=smoothstep(14.,9.5,w);d=1.;}
 else if(ty<1.5){float w=q*15.+n*2.;h=(1.15+m*1.2+n*.8)*exp(-pow(w/5.2,2.))+m*.35*smoothstep(12.,5.,w);a=smoothstep(13.5,8.,w);d=.9;}
 else{float r=length(vA.xy)*(1.+n*.35);h=(-1.6*smoothstep(.55,.0,r)+2.3*exp(-pow((r-.62)/.13,2.))*(1.+m*1.6));a=smoothstep(1.,.75,r);d=1.;}
 o=vec4(h*vA.w,d,0.,a);}`;
