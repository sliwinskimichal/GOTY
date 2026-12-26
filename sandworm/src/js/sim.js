// Zasady gry i fizyka. Bez DOM i bez WebGL, dzięki czemu poziom można przejechać botem w Node.
import { clamp, sat, lerp, damp, sgn, sstep } from './math.js';
import { ACTS, actAt, END } from './course.js';
export const R = 4.6;          // promień czerwia
export const RIDER = 15;       // odległość jeźdźca od czoła
export const BODY = 132;       // długość widocznego ciała
const PN = 512, PD = 0.75;     // historia toru: próbka co 0,75 m
const SMASH = {
  tower: [9, 5, 1, 250], column: [3.5, 2, 0.5, 90], wall: [8, 4, 1, 200], arch: [8, 3, 1, 220], rib: [5, 2, 0.5, 120],
};
export const START_GAP = 640;

export class Sim {
  constructor(course, level) { this.C = course; this.L = level; this.ev = []; this.px = new Float64Array(PN); this.py = new Float64Array(PN); this.ps = new Float64Array(PN); this.save = null; this.reset(0, true); }
  emit(t, o) { this.ev.push(Object.assign({ t }, o)); }
  reset(cp, fresh) {
    const C = this.C, L = this.L; this.cp = cp;
    if (fresh || !this.save) this.save = { score: 0, time: 0, amber: 0, smashed: 0, bells: 0, near: 0, leap: 0, deaths: fresh ? 0 : 0, chainMax: 0, clean: 0 };
    const k = this.save;
    this.score = k.score; this.time = k.time; this.nAmber = k.amber; this.smashed = k.smashed; this.nBells = k.bells; this.nNear = k.near; this.leapMax = k.leap; this.chainMax = k.chainMax; this.nClean = k.clean; this.deaths = k.deaths;
    this.s = ACTS[cp].s + (cp ? 25 : 0); this.x = C.center(this.s); this.psi = C.tangent(this.s); this.psiV = 0; this.st = 0;
    this.v = cp ? 46 : 0; this.vy = 0; this.y = C.body(this.x, this.s) + 0.9; this.air = false; this.airT = 0; this.diving = false; this.hold = 0; this.dep = 0; this.charge = 0;
    this.grip = 100; this.fuel = cp ? 45 : 0; this.fr = 0; this.frT = 0; this.chain = 0; this.chainT = 0; this.hurtT = 9; this.safe = 0; this.spur = false; this.pump = 0; this.leapS = 0; this.brace = 0;
    this.S = this.s - (cp ? 520 : START_GAP); this.gap = this.s - this.S; this.act = actAt(this.s); this.dead = null; this.done = false; this.stormV = 0; this.slope = 0; this.vt = 0; this.roll = 0;
    for (const e of L.solids) if (e.s >= this.s - 60 || fresh) { e.hit = false; e.seen = false; }
    for (const a of L.amber) if (a.s >= this.s - 30 || fresh) a.got = false;
    for (const b of L.bells) if (b.s >= this.s - 30 || fresh) b.rung = false;
    for (const p of L.prompts) if (p.s >= this.s - 30 || fresh) p.done = false;
    for (const q of L.strikes) if (q.s >= this.s - 30 || fresh) q.done = 0;
    for (const q of L.events) if (q.s >= this.s - 30 || fresh) q.on = false;
    this.deadT = 0; this.lo = 0; this.la = 0; this.pi = 0; this.pd = 0; const dx = Math.sin(this.psi), ds = Math.cos(this.psi);
    for (let i = 0; i < PN; i++) { const d = (PN - 1 - i) * PD, x = this.x - dx * d, s = this.s - ds * d; this.px[i] = x; this.ps[i] = s; this.py[i] = C.body(x, s) + 0.9; }
    this.pi = PN - 1; this.ev.length = 0; this.emit('reset', { cp });
  }
  checkpoint(i) {
    this.cp = i; this.save = { score: this.score, time: this.time, amber: this.nAmber, smashed: this.smashed, bells: this.nBells, near: this.nNear, leap: this.leapMax, deaths: this.deaths, chainMax: this.chainMax, clean: this.nClean };
  }
  // Punkt na torze d metrów za czołem.
  path(d, o) {
    let f = d - this.pd; const i = this.pi;
    if (f <= 0) { const t = this.pd > 1e-6 ? sat(d / this.pd) : 0; o[0] = lerp(this.x, this.px[i], t); o[1] = lerp(this.y, this.py[i], t); o[2] = lerp(this.s, this.ps[i], t); return o; }
    f /= PD; let k = Math.floor(f); const t = f - k; if (k > PN - 2) k = PN - 2;
    const a = (i - k + PN * 2) % PN, b = (a - 1 + PN) % PN;
    o[0] = lerp(this.px[a], this.px[b], t); o[1] = lerp(this.py[a], this.py[b], t); o[2] = lerp(this.ps[a], this.ps[b], t); return o;
  }
  link(kind, pts, extra) {
    this.chain++; this.chainT = 4.2; if (this.chain > this.chainMax) this.chainMax = this.chain;
    const m = 1 + Math.min(20, this.chain - 1) * 0.1, p = Math.round(pts * m); this.score += p; this.emit('score', Object.assign({ kind, p, m, chain: this.chain }, extra)); return p;
  }
  hurt(g, why) { this.grip -= g * (1 - 0.11 * (this.ease || 0)); this.hurtT = 0; if (this.grip <= 0 && !this.dead) { this.grip = 0; this.dead = 'thrown'; this.emit('dead', { why: 'thrown', by: why }); } }
  bad(e, g, why) {
    if (this.safe > 0) return; this.safe = 1.0; this.v *= 0.62; this.fr = 0; this.chain = 0; this.chainT = 0; this.emit('crash', { e, why, x: this.x, y: this.y, s: this.s }); this.hurt(g, why);
  }
  smash(e, key) {
    const q = SMASH[key], big = e.big ? 1 : 0; e.hit = true; this.smashed++;
    this.v += q[1] + big * 6; this.fr = Math.min(5, this.fr + q[2] + big); this.frT = 0;
    this.emit('smash', { e, key, x: this.x, y: this.y, s: this.s, v: this.v, psi: this.psi }); this.link(big ? 'colossus' : key, big ? 1500 : q[3], { x: this.x, y: this.y, s: this.s });
    this.hurt((q[0] + big * 7) * (this.brace > 0 ? 0.5 : 1), key);
  }
  step(dt, inp) {
    if (this.dead || this.done) { this.drift(dt); return; }
    const C = this.C; this.time += dt; this.hurtT += dt; this.safe -= dt; this.brace -= dt;
    // Kierunek
    this.st = damp(this.st, clamp(inp.steer, -1, 1), 10, dt);
    const cen = C.center(this.s), u = this.x - cen, lim = C.at(C.W, this.s) - 12;
    let tg = C.tangent(this.s + 18) + this.st * 0.62; const over = Math.abs(u) - lim;
    if (over > 0) tg = lerp(tg, C.tangent(this.s) - sgn(u) * 0.35, sat(over / 14));
    this.psiV = damp(this.psiV, (tg - this.psi) * (this.air ? 2.2 : 5), 8, dt); this.psi += this.psiV * dt;
    const sx = Math.sin(this.psi), cs = Math.cos(this.psi);
    // Prędkość: szał po taranowaniu, ostroga za bursztyn, pompowanie wydm przy nurkowaniu
    const want = !!inp.spur && this.fuel > 0.5; if (want && !this.spur) this.emit('spur', {}); this.spur = want;
    if (this.spur) this.fuel = Math.max(0, this.fuel - 21 * dt);
    this.frT += dt; if (this.frT > 4.5) { this.frT = 2.6; this.fr = Math.max(0, this.fr - 1); }
    this.slope = C.slope(this.x, this.s, sx, cs);
    const tv = 46 + this.fr * 2.9 + (this.spur ? 15 : 0) - (this.diving && !this.air ? 4 : 0);
    let a = (tv - this.v) * (this.v > tv ? 0.3 : 0.95);
    if (!this.air) { const k = -this.slope * (this.diving ? 46 : 8); a += k; this.pump = damp(this.pump, this.diving ? clamp(k / 6, -1, 1) : 0, 6, dt); } else this.pump = damp(this.pump, 0, 4, dt);
    this.v = clamp(this.v + a * dt, 18, 96);
    // Pion
    if (inp.dive) { if (!this.diving) { this.diving = true; this.hold = 0; this.emit(this.air ? 'pike' : 'dive', {}); } if (!this.air) this.hold += dt; } else if (this.diving) {
      this.diving = false; if (!this.air && this.hold > 0.16) { const c = sat((this.hold - 0.1) / 0.85); this.charge = c; this.air = true; this.airT = 0; this.leapS = this.s; this.vy = Math.max(this.vt, this.vt * 0.3) + lerp(9, 26.5, Math.pow(c, 0.8)); this.emit('leap', { c }); }
    }
    this.dep = damp(this.dep, this.diving && !this.air ? 1 : 0, this.diving ? 7.5 : 9, dt);
    this.s += this.v * cs * dt; this.x += this.v * sx * dt;
    const g = 20 + (this.air && this.diving ? 26 : 0), hb = C.body(this.x, this.s), ty = hb + lerp(0.9, -4.4, this.dep); this.vt = this.slope * this.v;
    if (this.air) {
      this.vy -= g * dt; this.y += this.vy * dt; this.airT += dt;
      if (this.y <= hb + 0.9 && this.vy < this.vt) this.land();
    } else {
      let f = (ty - this.y) * 70 + (this.vt - this.vy) * 13; const lo = -(g * 1.0 + (this.diving ? 60 : 0)); if (f < lo) f = lo;
      this.vy += f * dt; this.y += this.vy * dt; if (this.y < ty - 3.5) { this.y = ty - 3.5; this.vy = Math.max(this.vy, this.vt); }
      if (!this.diving && this.y - ty > 1.6 && this.vy - this.vt > 3.2 && this.dep < 0.2) { this.air = true; this.airT = 0; this.leapS = this.s; this.charge = 0; this.emit('crest', {}); }
    }
    this.roll = damp(this.roll, clamp(this.psiV * 0.75, -0.42, 0.42), 5, dt);
    this.record(); this.hits(u, dt); this.storm(dt);
    if (this.dead) return;
    // Chwyt i łańcuch
    if (this.hurtT > 1.8 && this.gap > 0) this.grip = Math.min(100, this.grip + 4.2 * dt);
    if (this.chain > 0) { this.chainT -= dt; if (this.chainT <= 0) { this.emit('chainend', { chain: this.chain }); this.chain = 0; } }
    const ac = actAt(this.s); if (ac !== this.act) { this.act = ac; this.checkpoint(ac); this.grip = Math.min(100, this.grip + 35); this.emit('act', { act: ac }); }
    if (this.s >= END) { this.done = true; this.score += Math.round(this.grip * 10); this.emit('finish', {}); }
  }
  land() {
    const close = this.vt - this.vy, t = this.airT, dist = this.s - this.leapS; this.air = false; this.y = Math.max(this.y, this.C.body(this.x, this.s) - 1.5);
    if (t > 0.45) {
      if (dist > this.leapMax && t > 0.8) this.leapMax = dist;
      if (this.diving) { this.hold = 0.12; this.vy = this.vt - Math.min(16, close * 0.55); this.v += 3 + Math.min(5, t * 2.4); this.brace = 0.7; this.nClean++; this.emit('clean', { air: t, close, x: this.x, s: this.s }); if (t > 0.8) this.link('clean', Math.round(60 + t * 70), { x: this.x, y: this.y, s: this.s }); } else {
        this.vy = this.vt - Math.min(7, close * 0.28); this.v -= Math.min(4, close * 0.12); this.emit('land', { air: t, close, x: this.x, s: this.s }); const d = Math.max(0, (close - 15) * 0.62); if (d > 0) this.hurt(d, 'land');
      }
    } else this.vy = this.vt;
  }
  record() {
    for (;;) {
      const i = this.pi, dx = this.x - this.px[i], dy = this.y - this.py[i], ds = this.s - this.ps[i], d = Math.sqrt(dx * dx + dy * dy + ds * ds); this.pd = d; if (d < PD) break;
      const t = PD / d, n = (i + 1) % PN; this.px[n] = this.px[i] + dx * t; this.py[n] = this.py[i] + dy * t; this.ps[n] = this.ps[i] + ds * t; this.pi = n;
    }
  }
  hits(u, dt) {
    const L = this.L.solids, s = this.s, C = this.C, rp = this._rp || (this._rp = [0, 0, 0]); this.path(RIDER, rp);
    let i = this.lo || 0; while (i > 0 && L[i - 1].s > s - 40) i--; while (i < L.length && L[i].s < s - 40) i++; this.lo = i;
    for (; i < L.length && L[i].s < s + 40; i++) {
      const e = L[i]; if (e.k === 'decor' || e.hit) continue;
      const ex = C.center(e.s) + e.u, dx = this.x - ex, ds = s - e.s; if (e.gy === undefined) e.gy = C.height(ex, e.s);
      const top = e.gy + e.h, k = e.k;
      if (k === 'tower' || k === 'column' || k === 'rib' || k === 'fang') {
        const rr = e.r + R - 0.6, d2 = dx * dx + ds * ds;
        if (d2 < rr * rr && this.y - 2 < top) { if (k === 'fang') { if (this.safe <= 0) { e.hit = true; this.psi += sgn(dx) * 0.16; this.bad(e, 30, 'fang'); } } else this.smash(e, k); if (this.dead) return; } else if (k === 'fang' && !e.seen && ds > 0) { e.seen = true; const g = Math.abs(dx) - e.r - R; if (g < 4.5 && this.safe <= 0) { this.nNear++; this.link('near', 140, { x: ex, y: this.y, s }); } }
      } else if (k === 'arch') {
        for (const q of [-1, 1]) { const ax = dx - q * e.span / 2; if (ax * ax + ds * ds < (e.r + R - 0.8) ** 2) { this.smash(e, 'arch'); break; } } if (this.dead) return;
        if (!e.hit && !e.seen && ds > 2) { e.seen = true; if (Math.abs(dx) < e.span / 2 - 4) this.link('thread', 120, { x: ex, y: this.y, s }); }
      } else if (k === 'wall') { if (Math.abs(dx) < e.len / 2 + 2 && Math.abs(ds) < 4 && this.y - 2.4 < top) this.smash(e, 'wall'); if (this.dead) return; } else if (k === 'ridge') {
        if (Math.abs(dx) < e.len / 2 && Math.abs(ds) < 4) { if (this.y - 2.2 < C.height(this.x, e.s) + e.h) { e.hit = true; e.hx = this.x; this.bad(e, 30, 'ridge'); if (this.dead) return; } }
      } else if (k === 'slab') {
        const rd = rp[2] - e.s; // o płytę zahacza jeździec, nie czoło
        if (Math.abs(rp[0] - ex) < e.len / 2 && Math.abs(rd) < e.r) { const g = C.height(rp[0], e.s), lowTop = rp[1] + R + 0.6, belly = rp[1] - 2.5; if (lowTop > g + e.clear && belly < g + e.h) { e.hit = true; e.hx = rp[0]; this.bad(e, 30, 'slab'); if (this.dead) return; } else if (!e.seen) { e.seen = true; this.link(belly >= g + e.h ? 'over' : 'under', 90, { x: rp[0], y: rp[1], s }); } }
      }
    }
    // Bursztyn i dzwony
    const Q = this.L.amber; let j = this.la || 0; while (j > 0 && Q[j - 1].s > s - 30) j--; while (j < Q.length && Q[j].s < s - 30) j++; this.la = j;
    for (; j < Q.length && Q[j].s < s + 8; j++) {
      const q = Q[j]; if (q.got) continue; if (q.x === undefined) { q.x = C.center(q.s) + q.u; q.gy = C.height(q.x, q.s) + q.y; }
      const dx = this.x - q.x, ds = s - q.s, dy = this.y + 3 - q.gy; const rx = rp[0] - q.x, rs = rp[2] - q.s, ry = rp[1] + 5.5 - q.gy;
      if ((dx * dx + ds * ds < 64 && Math.abs(dy) < 6.5) || (rx * rx + rs * rs < 49 && Math.abs(ry) < 6)) { q.got = true; this.nAmber++; this.fuel = Math.min(100, this.fuel + 5); this.grip = Math.min(100, this.grip + 1); this.score += 25; this.emit('amber', { q }); }
    }
    for (const b of this.L.bells) if (!b.rung && Math.abs(b.s - s) < 40) {
      const x = C.center(b.s) + b.u; if (b.gy === undefined) b.gy = C.height(x, b.s) + b.y;
      const d1 = Math.hypot(this.x - x, this.y + 1 - b.gy, s - b.s), d2 = Math.hypot(rp[0] - x, rp[1] + 6 - b.gy, rp[2] - b.s);
      if (Math.min(d1, d2) < 9) { b.rung = true; this.nBells++; this.emit('bell', { b, x }); this.link('bell', 1000, { x, y: b.gy, s: b.s }); }
    }
    for (const q of this.L.strikes) if (q.done < 2 && q.s - s < 190 && q.s > s - 40) {
      const x = C.center(q.s) + q.u; if (!q.done) { q.done = 1; q.x = x; q.gy = C.height(x, q.s); this.emit('warn', { q }); }
      if (q.s - s < 8) { q.done = 2; const d = Math.hypot(this.x - x, q.s - s); this.emit('strike', { q, d }); if (d < 14.5) this.bad(null, 22, 'strike'); else if (d < 27) { this.nNear++; this.link('near', 140, { x, y: this.y, s }); } if (this.dead) return; }
    }
    for (const q of this.L.events) if (!q.on && s > q.s - this.v * 3.1) { q.on = true; this.emit('wild', { q }); }
    for (const p of this.L.prompts) if (!p.done && s > p.s) { p.done = true; this.emit('say', { id: p.id }); }
  }
  storm(dt) {
    const b = [43, 47.4, 49.7, 51.4, 54.4][this.act]; this.gap = this.s - this.S;
    let sv = b + clamp((this.gap - 330) * 0.028, -3, 16); if (this.gap < 130) sv -= 1.5; if (this.gap < 0) sv += 5; sv -= 1.2 * (this.ease || 0);
    if (this.v < 1) sv = 0; this.stormV = sv; this.S += sv * dt; this.gap = this.s - this.S;
    if (this.gap < 0) { this.hurt((7 + Math.min(20, -this.gap * 0.12)) * dt, 'storm'); this.hurtT = Math.min(this.hurtT, 1); if (this.gap < -130 && !this.dead) { this.dead = 'storm'; this.emit('dead', { why: 'storm' }); } }
  }
  // Po śmierci albo za metą czerw jedzie dalej sam.
  drift(dt) {
    const C = this.C, dn = this.done; this.st = damp(this.st, 0, 3, dt); const tg = C.tangent(this.s + 18) - clamp((this.x - C.center(this.s)) * 0.01, -0.3, 0.3); this.psi = damp(this.psi, tg, 1.4, dt);
    this.v = damp(this.v, dn ? 30 : 44, 0.55, dt); const sx = Math.sin(this.psi), cs = Math.cos(this.psi); this.slope = C.slope(this.x, this.s, sx, cs); this.vt = this.slope * this.v; this.s += this.v * cs * dt; this.x += this.v * sx * dt;
    const hb = C.body(this.x, this.s), ty = hb + (dn ? 1.2 : -9 * sstep(0, 2.5, (this.deadT = (this.deadT || 0) + dt)) + 0.9); if (!this.dead) this.deadT = 0;
    if (this.air) { this.vy -= 20 * dt; this.y += this.vy * dt; if (this.y <= hb + 0.9 && this.vy < this.vt) { const close = this.vt - this.vy; this.air = false; this.vy = this.vt - 5; this.emit('land', { air: 1.2, close, x: this.x, s: this.s }); } } else { const f = Math.max(-60, (ty - this.y) * 40 + (this.vt - this.vy) * 11); this.vy += f * dt; this.y += this.vy * dt; }
    this.dep = damp(this.dep, 0, 6, dt); this.roll = damp(this.roll, 0, 3, dt); this.diving = false; this.spur = false; this.record(); if (!dn) { this.S += 40 * dt; this.gap = this.s - this.S; }
  }
}

// Autopilot: do testów trudności i do nagrań. skill 0..1, opts wyłącza zachowania.
export class Bot {
  constructor(sim, o = {}) { this.m = sim; this.o = Object.assign({ smash: true, spur: true, pump: true, leap: true, dive: true, dodge: true, lag: 0, amber: true }, o); this.inp = { steer: 0, dive: false, spur: false }; this.tu = 0; this.q = []; }
  think() {
    const m = this.m, C = m.C, o = this.o, s = m.s, u0 = m.x - C.center(s), v = m.v, L = m.L.solids; const inp = { steer: 0, dive: false, spur: false };
    const lim = C.at(C.W, s + 40) - 16; let best = 1e9, bu = 0;
    for (let c = -lim; c <= lim; c += 3) {
      let cost = Math.abs(c - u0) * 0.09 + Math.abs(c - this.tu) * 0.12 + Math.abs(c) * 0.03;
      for (let i = m.lo || 0; i < L.length && L[i].s < s + 210; i++) {
        const e = L[i]; if (e.hit || e.k === 'decor') continue; const ds = e.s - s; if (ds < -4) continue; const near = 1 / (1 + ds / 60), d = Math.abs(c - e.u);
        const reach = Math.abs(c - u0) / Math.max(4, ds) * v; if (reach > 26) cost += 6 * near;
        if (e.k === 'fang') { const g = d - e.r - 5.5; if (g < 3 && o.dodge) cost += (g < 0 ? 60 : 20) * near; } else if (e.k === 'tower' || e.k === 'column' || e.k === 'rib') { const hit = d < e.r + 4; const w = o.smash && m.grip > (e.big ? 40 : 45); if (hit) cost += (w ? (e.k === 'tower' ? -16 : -5) : 30) * near; } else if (e.k === 'wall') { const hit = d < e.len / 2 + 2; const w = o.smash && m.grip > 45; if (hit) cost += (w ? -10 : 26) * near; } else if (e.k === 'arch') { const a = Math.abs(d - e.span / 2) < e.r + 5; if (a) cost += (o.smash && m.grip > 50 ? -4 : 26) * near; else if (e.bell >= 0 && d < 5 && o.leap) cost -= 14 * near; }
      }
      for (const q of m.L.strikes) if (q.done < 2 && q.s > s && q.s < s + 190 && o.dodge) { const d = Math.abs(c - q.u); if (d < 20) cost += 50 / (1 + (q.s - s) / 80); }
      if (o.amber) for (let i = m.la || 0; i < m.L.amber.length && m.L.amber[i].s < s + 150; i++) { const q = m.L.amber[i]; if (!q.got && q.s > s + 3) { const d = Math.abs(c - q.u); if (d < 7) cost -= 3.2 / (1 + (q.s - s) / 40); } }
      if (cost < best) { best = cost; bu = c; }
    }
    this.tu = bu; inp.steer = clamp((bu - u0) * 0.055 - (m.psi - C.tangent(s + 18)) * 1.1 - m.psiV * 0.15, -1, 1);
    // Płyty i progi: nurkuj pod płytą, wyjdź z nurkowania ok. sekundy przed progiem.
    let need = null; for (let i = m.lo || 0; i < L.length && L[i].s < s + 420; i++) { const e = L[i]; if (e.hit || (e.k !== 'slab' && e.k !== 'ridge')) continue; if (e.s < s - (e.k === 'slab' ? RIDER + e.r + 1 : -3)) continue; need = e; break; }
    const bell = m.L.bells.find((q) => !q.rung && q.s > s && q.s - s < 420); let bk = need ? need.k : '', bs = need ? need.s : 1e9;
    if (bell && o.leap && bell.s < bs - 60) { bk = 'ridge'; bs = bell.s; }
    const ds = bs - s, t = ds / v;
    if (bk === 'slab' && o.dive) { if (ds < v * 0.8 + 6 || (m.diving && t < 2.2)) inp.dive = true; }
    if (bk === 'ridge' && o.leap) { if (t > 0.98 && (t < 2.05 || (m.diving && t < 3.2))) inp.dive = true; }
    if (m.air && m.vy < 0) { const h = m.y - C.body(m.x, s); if (h < 5 && o.pump && t > 1.2) inp.dive = true; if (t < 3 && t > 1 && (o.leap || o.dive)) inp.dive = true; }
    if (o.pump && t > 6 && !m.air) { const sl = C.slope(m.x, s + 6, Math.sin(m.psi), Math.cos(m.psi)); if (sl < -0.07 || (m.diving && sl < -0.02)) inp.dive = true; }
    if (o.spur && m.fuel > 30 && (m.gap < 420 || m.fuel > 85)) this.sp = true; if (m.fuel < 3 || m.gap > 700) this.sp = false; inp.spur = !!this.sp;
    return inp;
  }
  run(dt) { this.q.push(this.think()); while (this.q.length > 1 + Math.round(this.o.lag / dt)) this.q.shift(); return this.q[0]; }
}
