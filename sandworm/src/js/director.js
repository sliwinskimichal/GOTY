// Reżyser: zamienia zdarzenia symulacji na gruz, pył, pioruny, dzikiego czerwia, wstrząsy i dźwięk.
import { clamp, sat, sstep, lerp } from './math.js';
const rn = Math.random, VR = 120, VH = 78, VA = Math.acos(VH / VR), VL = VR * VA, VV = 76;
const NOP = new Proxy({}, { get: () => () => {} });
export class Director {
  constructor(o) { this.m = o.sim; this.S = o.stage; this.W = o.worm; this.Q = o.ruins; this.X = o.fx; this.R = o.rider; this.C = o.sim.C; this.au = o.audio || NOP; this.ui = o.ui || NOP; this.tele = []; this.fl = []; this.wild = null; this.amb = 3; this.streak = 0; this.streakT = 0; this.shakeK = 1; }
  reset() { this.tele.length = 0; this.fl.length = 0; this.wild = null; this.W.wild.on = false; this.amb = 3; this.streak = 0; this.Q.restore(this.m.s); this.Q.boltK = 0; this.Q.swing.fill(0); this.Q.hot.fill(0); this.X.clear(); this.S.snap(); this.S.flash = 0; this.S.bolt = null; this.S.openT = 0; this.R.on = true; this.R.ropeOn = 1; }
  shake(a) { this.S.shake = Math.min(2.4, this.S.shake + a * this.shakeK); }
  glow(x, y, s, r, c, k = 1, d = 4) { this.fl.push({ x, y, s, r, c, k, d }); }
  drain(t) {
    const m = this.m, S = this.S, X = this.X, Q = this.Q, au = this.au, ui = this.ui, E = m.ev.splice(0);
    for (const e of E) switch (e.t) {
      case 'score': ui.score(e); break;
      case 'smash': { const big = e.e.big ? 1 : 0; X.collapse(Q.shatter(e.e, e, t), t, false); X.burst(e.x, e.y + 1, e.s, t, { n: big ? 260 : 120, up: 15 + big * 8, out: 10 + big * 8, dx: Math.sin(e.psi) * e.v * .7, ds: Math.cos(e.psi) * e.v * .7, r: 4 + big * 4, h: 7 + big * 10, dust: big ? 26 : e.key === 'column' ? 6 : 14, big: big ? 10 : 6, a: .62 }); this.shake(big ? 1.9 : { tower: .95, wall: .85, arch: .8, rib: .5, column: .42 }[e.key]); S.openT = big ? .9 : .42; this.R.jolt = Math.min(1, this.R.jolt + (big ? 1 : .55)); au.smash(big ? 2 : e.key === 'column' ? 0 : 1, e.key); ui.buzz(big ? 90 : e.key === 'column' ? 18 : 38); break; }
      case 'crash': { if (e.e) X.collapse(Q.shatter(e.e, { x: e.e.hx === undefined ? e.x : e.e.hx, y: e.y, s: e.s, v: m.v * .7, psi: m.psi }, t), t, true); X.burst(e.x, e.y + 1, e.s, t, { n: 150, up: 13, out: 13, dx: Math.sin(m.psi) * m.v * .5, ds: Math.cos(m.psi) * m.v * .5, r: 4, h: 6, dust: 16, big: 6, a: .6, dark: !!e.e }); this.shake(1.55); this.R.jolt = 1; S.openT = .5; au.crash(e.why); ui.hit(e.why); ui.buzz([60, 40, 80]); break; }
      case 'spur': S.openT = .55; au.spur(); this.shake(.35); ui.buzz(20); break;
      case 'dive': X.burst(m.x, this.C.height(m.x, m.s), m.s, t, { n: 70, up: 11, out: 9, ds: m.v * .5, r: 5, dust: 9, big: 5, a: .5 }); au.dive(); break;
      case 'pike': au.pike(); break;
      case 'leap': X.ring(m.x, m.s, t, 6, .5 + e.c * .7); X.burst(m.x, this.C.height(m.x, m.s) + 1, m.s, t, { n: 160 * e.c, up: 20 * e.c + 6, out: 7, dx: Math.sin(m.psi) * m.v * .55, ds: Math.cos(m.psi) * m.v * .55, r: 5, dust: 16 * e.c, big: 6, a: .55 }); S.stamps.push([m.x, m.s, m.x, m.s, 13, 2, .8, rn() * 99 | 0]); au.leap(e.c); this.shake(.25 + e.c * .4); if (e.c > .6) S.openT = .5; break;
      case 'crest': au.leap(.15); break;
      case 'clean': case 'land': { const p = clamp((e.close - 6) / 26, .12, 1.25), cl = e.t === 'clean'; X.ring(e.x, e.s, t, 6, (cl ? .7 : 1) * p + .15); S.stamps.push([e.x, e.s, e.x, e.s, 12 + p * 7, 2, .55 + p * .45, rn() * 99 | 0]); this.shake((cl ? .55 : 1.15) * p); if (!cl) this.R.jolt = Math.min(1, this.R.jolt + p); au.land(p, cl); if (p > .4) ui.buzz(cl ? 22 : 45); break; }
      case 'chainend': ui.chain(0, e.chain); break;
      case 'act': ui.act(e.act); au.act(e.act); break;
      case 'amber': { const q = e.q; this.streak = this.streakT > 0 ? this.streak + 1 : 0; this.streakT = 1.6; this.glow(q.x, q.gy, q.s, 3.6, [.62, .29, .07], 1, 6); au.amber(this.streak); ui.amber(); break; }
      case 'bell': { const i = e.b.i; Q.swing[i] = 1.15; Q.hot[i] = .75; this.glow(e.x, e.b.gy, e.b.s, 22, [.75, .38, .12], 1, 1.6); this.glow(e.x, e.b.gy, e.b.s, 52, [.34, .18, .06], 1, 2.4); X.burst(e.x, e.b.gy, e.b.s, t, { n: 60, up: 6, out: 14, r: 2, dust: 6, big: 4, a: .4 }); this.shake(.3); au.bell(i); ui.bell(m.nBells, i); ui.buzz(30); break; }
      case 'warn': this.tele.push({ q: e.q, t0: t }); au.warn(); break;
      case 'strike': { const q = e.q; this.tele = this.tele.filter((a) => a.q !== q); Q.bolt(q.x, q.gy, q.s, t, S.r.org); S.bolt = { x: q.x, y: q.gy + 6, s: q.s, k: 1.25 }; S.flash = Math.max(S.flash, .55 * this.flashK()); S.stFlash = 1.2 * this.flashK(); X.burst(q.x, q.gy, q.s, t, { n: 170, up: 24, out: 13, r: 3, dust: 16, big: 6, a: .6 }); this.glow(q.x, q.gy + 2, q.s, 30, [1.2, 1.5, 2.6], 1, 5); S.stamps.push([q.x, q.s, q.x, q.s, 11, 2, 1, 5]); this.shake(e.d < 27 ? .9 : .4); au.thunder(sat(1.2 - e.d / 90)); break; }
      case 'wild': { const q = e.q, cx = this.C.center(q.s); this.wild = { t: 0, q, cx, x0: cx - q.dir * VR * Math.sin(VA), x1: cx + q.dir * VR * Math.sin(VA), e: 0, land: false, up: false }; au.roar(2); this.shake(.5); break; }
      case 'say': ui.say(e.id); break;
      case 'dead': case 'finish': ui.stateEv(e); break;
      default: break;
    }
  }
  flashK() { return this.calmFlash ? .25 : 1; }
  // Łuk dzikiego czerwia nad trasą: l = długość łuku od wynurzenia.
  arc(l, o) { const w = this.wild, a = l / VR - VA, g = w.gy; o[0] = w.cx + w.q.dir * VR * Math.sin(a); o[1] = g + VR * Math.cos(a) - VH; o[2] = w.q.s + 20 * Math.sin(a) - 6; return o; }
  update(dt, t) {
    const m = this.m, S = this.S, X = this.X, C = this.C, Q = this.Q, W = this.W; this.streakT -= dt;
    // Dziki czerw
    const w = this.wild; if (w) {
      if (w.gy === undefined) w.gy = Math.min(C.height(w.x0, w.q.s), C.height(w.x1, w.q.s)) - 1; w.t += dt; const h = (w.t - .35) * VV, g = W.wild; w.e += dt; const p = [0, 0, 0];
      while (w.e > .05) { w.e -= .05; if (w.t < 1.5 || (h > 0 && h < g.L * .95)) { const k = w.t < .35 ? .4 : w.t < 1.1 ? 1.3 : .5; X.burst(w.x0, C.height(w.x0, w.q.s), w.q.s, t, { n: 46 * k, up: 26 * k, out: 13 * k, r: 10, dust: 7 * k, big: 9, a: .55 }); } if (h > VL * 2 && h < VL * 2 + g.L * .92) X.burst(w.x1, C.height(w.x1, w.q.s), w.q.s, t, { n: 46, up: 22, out: 17, r: 11, dust: 7, big: 10, a: .55 });
        for (let i = 0; i < 9 * X.k; i++) { const d = rn() * Math.min(g.L * .8, Math.max(0, h)); this.arc(h - d, p); if (p[1] > w.gy + 4) X.grain(p[0] + (rn() - .5) * 15, p[1] - 8 * rn(), p[2] + (rn() - .5) * 15, t, w.q.dir * 14, -3, 4, .05 + rn() * .16, 2.2, .3); } if (h > 0 && rn() < .8) { this.arc(h - rn() * Math.min(120, h), p); if (p[1] > w.gy) X.dust(p[0], p[1] - 7, p[2], t, w.q.dir * 6, -7, 2, 6 + rn() * 5, 2.2, .7, .34); } }
      if (!w.up && h > 0) { w.up = true; this.shake(1.1); X.ring(w.x0, w.q.s, t, 12, 1.4); this.au.smash(2, 'wild'); } if (!w.land && h > VL * 2) { w.land = true; this.shake(1.3); X.ring(w.x1, w.q.s, t, 13, 1.7); this.au.land(1.3, false); }
      if (h > 0) { W.setCurve(g, (d, o) => this.arc(h - d, o), { side: [0, 0, w.q.dir], sandy: (d) => sat(1.05 - Math.max(0, h - d) / 95) }); g.open = lerp(.85, .10, sstep(VL * .5, VL * 1.4, h)); g.glow = 1.3; } else g.on = false; if (h > VL * 2 + g.L) { this.wild = null; g.on = false; }
    }
    // Zapowiedź pioruna: krąg wyładowań na piasku
    for (const a of this.tele) { const q = a.q, ds = q.s - m.s, k = sat(1.15 - ds / 190), f = 5 + k * 16, pu = .55 + .45 * Math.sin((t - a.t0) * f), n = 24; for (let i = 0; i < n; i++) { const b = i / n * 6.283 + t * .9, X0 = q.x + Math.cos(b) * 14.5, S0 = q.s + Math.sin(b) * 14.5; Q.spots.push({ x: X0, y: C.height(X0, S0) + .6 + rn() * .5, s: S0, r: 2.3, c: [.34 * pu * (.5 + k), .54 * pu * (.5 + k), 1.3 * pu * (.5 + k)] }); } for (let j = 0; j < 5; j++) Q.spots.push({ x: q.x + (rn() - .5) * .8, y: q.gy + j * 5, s: q.s, r: 7 - j, c: [.22 * k, .34 * k, .95 * k * pu] }); if (rn() < dt * 26 * k) X.grain(q.x + (rn() - .5) * 20, q.gy + .5, q.s + (rn() - .5) * 20, t, 0, 7 + rn() * 9, 0, .05 + rn() * .07, 1, .2, 6); }
    this.tele = this.tele.filter((a) => a.q.s > m.s - 30);
    for (const g of this.fl) { g.k *= Math.exp(-dt * g.d); Q.spots.push({ x: g.x, y: g.y, s: g.s, r: g.r * (1.5 - g.k * .5), c: [g.c[0] * g.k, g.c[1] * g.k, g.c[2] * g.k] }); } this.fl = this.fl.filter((g) => g.k > .02);
    // Błyskawice w ścianie burzy i w jej wnętrzu
    this.amb -= dt; if (this.amb < 0) { const ins = m.s > 8950 && m.s < 11600; this.amb = ins ? 1.6 + rn() * 3 : 2.2 + rn() * 5; S.stFlash = (.35 + rn() * .55) * (m.done ? .5 : 1) * this.flashK(); if (ins && !this.tele.length && Q.boltK < .1) { const sd = rn() < .5 ? -1 : 1, s = m.s + 190 + rn() * 210, x = C.center(s) + sd * (75 + rn() * 130), y = C.height(x, s); Q.bolt(x, y, s, t, S.r.org); S.bolt = { x, y: y + 10, s, k: .95 }; S.flash = Math.max(S.flash, .16 * this.flashK()); this.au.thunder(.35); } else if (m.gap < 520) this.au.thunder(.12 + .2 * sat(1 - m.gap / 520)); }
  }
}
