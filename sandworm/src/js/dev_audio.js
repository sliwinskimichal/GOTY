import { buildTerrain, finish } from './terrain.js';
import { Course } from './course.js';
import { makeLevel } from './level.js';
import { Sim, Bot } from './sim.js';
import { Audio } from './audio.js';
import { Director } from './director.js';
const T = finish(buildTerrain()), L = makeLevel(), C = new Course(T.h, L.flats), nop = new Proxy({}, { get: () => () => {} });
window.rend = async (s0, sec, mode, solo) => {
  const m = new Sim(C, L); m.reset(0, true); m.v = 20; const b = new Bot(m); let g = 0; while (m.s < s0 && g++ < 6e4) { m.step(1 / 60, b.run(1 / 60)); m.ev.length = 0; m.grip = 100; }
  const sr = 44100, c = new OfflineAudioContext(2, sr * sec, sr), A = new Audio(); A.test = true; if (solo === 'sfx') A.mus = false; A.build(c); if (solo === 'mus') { A.am.disconnect(); A.sfx.disconnect(); } A.act_ = m.act; if (mode === 'ride') A.act(m.act);
  const Q = { spots: [], swing: [0, 0, 0, 0, 0], hot: [0, 0, 0, 0, 0], shatter: () => [], bolt() {}, restore() {}, boltK: 0 }, W = { wild: {}, setCurve() {} }; const D = new Director({ sim: m, stage: { shake: 0, flash: 0, stamps: [], r: { org: 0 }, snap() {} }, worm: W, ruins: Q, fx: Object.assign(Object.create(nop), { k: 0, collapse() {}, burst() {}, ring() {}, grain() {}, dust() {} }), rider: {}, audio: A }); const log = [];
  const dt = 1 / 30; for (let i = 1; i * dt < sec; i++) c.suspend(i * dt).then(() => { if (mode === 'ride') { for (let k = 0; k < 2; k++) { m.step(1 / 60, b.run(1 / 60)); } for (const e of m.ev) if (e.t !== 'amber' && e.t !== 'score' && e.t !== 'say') log.push((i * dt).toFixed(1) + e.t); m.grip = 100; D.drain(i * dt); D.update(dt, i * dt); } A.frame(m, null, { mode, ins: m.s > 9000 && m.s < 11500 ? 1 : 0, quiet: mode === 'title' ? .35 : 0 }); c.resume(); });
  const r = await c.startRendering(), l = r.getChannelData(0), q = r.getChannelData(1); const o = new Int16Array(l.length * 2); let pk = 0; const rms = []; for (let s = 0; s < sec; s++) { let a = 0; for (let i = s * sr; i < (s + 1) * sr; i++) { a += l[i] * l[i] + q[i] * q[i]; pk = Math.max(pk, Math.abs(l[i]), Math.abs(q[i])); } rms.push(Math.round(10 * Math.log10(a / sr / 2 + 1e-12))); } for (let i = 0; i < l.length; i++) { o[i * 2] = Math.max(-1, Math.min(1, l[i])) * 32767; o[i * 2 + 1] = Math.max(-1, Math.min(1, q[i])) * 32767; }
  let bin = ''; const u = new Uint8Array(o.buffer); for (let i = 0; i < u.length; i += 32768) bin += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return { pk: +pk.toFixed(3), rms: rms.join(' '), log: log.join(' ').slice(0, 500), b64: btoa(bin) };
};
