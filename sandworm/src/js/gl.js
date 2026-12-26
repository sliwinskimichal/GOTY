// Cienka warstwa nad WebGL2: programy, tekstury, cele renderowania, siatki.
export const UNIT = { tH: 0, tG: 1, tAux: 2, tCourse: 3, tTrail: 4, tNoise: 5, tSand: 6, tWorm: 7, tRock: 8, tSh0: 9, tSh1: 10, tCurve: 11, tVol: 12, tDepth: 13, tA: 14, tB: 15, tBk: 15 };

export class GLX {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', desynchronized: false });
    if (!gl) throw new Error('webgl2');
    this.cbf = gl.getExtension('EXT_color_buffer_float'); this.cbh = gl.getExtension('EXT_color_buffer_half_float');
    if (!this.cbf && !this.cbh) throw new Error('hdr');
    this.aniso = gl.getExtension('EXT_texture_filter_anisotropic'); this.par = gl.getExtension('KHR_parallel_shader_compile');
    this.maxSamples = gl.getParameter(gl.MAX_SAMPLES); this.programs = []; this.cur = null;
    const e = gl.getExtension('WEBGL_debug_renderer_info'); this.name = e ? String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)) : '';
  }
  program(name, vs, fs, defs = '') {
    const gl = this.gl, head = `#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;\n${defs}\n`;
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, head + s); gl.compileShader(o); return o; };
    const p = { name, id: gl.createProgram(), v: mk(gl.VERTEX_SHADER, vs), f: mk(gl.FRAGMENT_SHADER, fs), u: null, src: [head + vs, head + fs] };
    gl.attachShader(p.id, p.v); gl.attachShader(p.id, p.f); gl.linkProgram(p.id); this.programs.push(p); return p;
  }
  ready() { if (!this.par) return 1; let n = 0; for (const p of this.programs) if (p.u || this.gl.getProgramParameter(p.id, this.par.COMPLETION_STATUS_KHR)) n++; return n / this.programs.length; }
  link(p) {
    const gl = this.gl; if (!gl.getProgramParameter(p.id, gl.LINK_STATUS)) {
      const l = gl.getShaderInfoLog(p.v) || gl.getShaderInfoLog(p.f) || gl.getProgramInfoLog(p.id); throw new Error('shader ' + p.name + ': ' + l);
    }
    p.u = {}; gl.useProgram(p.id); this.cur = p; const n = gl.getProgramParameter(p.id, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p.id, i), nm = a.name.replace('[0]', ''), loc = gl.getUniformLocation(p.id, a.name); if (!loc) continue; p.u[nm] = { loc, t: a.type, n: a.size }; if (nm in UNIT) gl.uniform1i(loc, UNIT[nm]); }
    const b = gl.getUniformBlockIndex(p.id, 'Frame'); if (b !== gl.INVALID_INDEX) gl.uniformBlockBinding(p.id, b, 0);
  }
  use(p, set) {
    const gl = this.gl; if (!p.u) this.link(p); if (this.cur !== p) { gl.useProgram(p.id); this.cur = p; }
    if (set) for (const k in set) { const q = p.u[k]; if (!q) continue; const v = set[k]; switch (q.t) {
      case 5126: q.n > 1 ? gl.uniform1fv(q.loc, v) : gl.uniform1f(q.loc, v); break; case 35664: gl.uniform2fv(q.loc, v); break; case 35665: gl.uniform3fv(q.loc, v); break; case 35666: gl.uniform4fv(q.loc, v); break;
      case 5124: gl.uniform1i(q.loc, v); break; case 35676: gl.uniformMatrix4fv(q.loc, false, v); break; default: break; } }
    return p;
  }
  bind(unit, tex, target) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target || gl.TEXTURE_2D, tex); }
  tex(w, h, ifmt, fmt, type, data, o = {}) {
    const gl = this.gl, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + 15); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data || null); const wr = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE, near = o.nearest;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : o.mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (o.mips && data) gl.generateMipmap(gl.TEXTURE_2D); if (o.aniso && this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, o.aniso); return t;
  }
  // Cel renderowania: kolor (opcjonalnie MSAA) i głębia jako tekstura.
  rt(w, h, o = {}) {
    const gl = this.gl, r = { w, h, samples: o.samples || 0 }, F = o.fmt || [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT];
    if (o.color !== false) r.tex = this.tex(w, h, F[0], F[1], F[2], null, { repeat: o.repeat, mips: o.mips });
    if (o.depth) { r.dep = this.tex(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null, { nearest: !o.compare }); if (o.compare) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); } }
    r.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, r.fbo); if (r.tex) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, r.tex, 0); else { gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); }
    if (r.dep) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, r.dep, 0);
    if (r.samples) {
      r.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, r.ms); r.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, r.samples, F[0], w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r.rc);
      r.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, r.samples, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r.rd);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { this.free({ fbo: r.ms, rc: r.rc, rd: r.rd }); r.samples = 0; r.ms = null; }
    }
    return r;
  }
  free(r) { const gl = this.gl; if (!r) return; if (r.tex) gl.deleteTexture(r.tex); if (r.dep) gl.deleteTexture(r.dep); if (r.fbo) gl.deleteFramebuffer(r.fbo); if (r.ms) gl.deleteFramebuffer(r.ms); if (r.rc) gl.deleteRenderbuffer(r.rc); if (r.rd) gl.deleteRenderbuffer(r.rd); }
  target(r, ms) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, r ? (ms && r.ms ? r.ms : r.fbo) : null); if (r) gl.viewport(0, 0, r.w, r.h); }
  resolve(r) {
    if (!r.ms) return; const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, r.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, r.fbo);
    gl.blitFramebuffer(0, 0, r.w, r.h, 0, 0, r.w, r.h, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
  }
  buf(data, dyn, target) { const gl = this.gl, b = gl.createBuffer(); gl.bindVertexArray(null); const t = target || gl.ARRAY_BUFFER; gl.bindBuffer(t, b); gl.bufferData(t, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); return b; }
  // attrs: [buffer, location, size, stride, offset, divisor]
  vao(attrs, index) {
    const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); for (const a of attrs) { gl.bindBuffer(gl.ARRAY_BUFFER, a[0]); gl.enableVertexAttribArray(a[1]); gl.vertexAttribPointer(a[1], a[2], gl.FLOAT, false, a[3] || 0, a[4] || 0); if (a[5]) gl.vertexAttribDivisor(a[1], a[5]); }
    if (index) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index); gl.bindVertexArray(null); return v;
  }
  tri() { const gl = this.gl; if (!this._tri) this._tri = gl.createVertexArray(); gl.bindVertexArray(this._tri); gl.drawArrays(gl.TRIANGLES, 0, 3); }
}
