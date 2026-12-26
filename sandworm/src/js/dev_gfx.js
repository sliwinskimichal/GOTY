import { buildTerrain, finish } from './terrain.js';
import { Course } from './course.js';
import { makeLevel } from './level.js';
import { Renderer } from './renderer.js';
import { Sim, Bot } from './sim.js';
import { WormGfx } from './wormgfx.js';
import { Rider } from './rider.js';
import { Stage } from './stage.js';
import { Ruins } from './ruins.js';
import { Fx } from './fx.js';
import { Director } from './director.js';
const cv = document.createElement('canvas'); document.body.append(cv); document.body.style.margin = 0; cv.style.cssText = 'width:100vw;height:100vh;display:block';
const T = finish(buildTerrain()), L = makeLevel(), C = new Course(T.h, L.flats), R = new Renderer(cv);
const W = new WormGfx(), J = new Rider(), Q = new Ruins(L, C), X = new Fx(C), m = new Sim(C, L), S = new Stage(R, m, { worm: W, rider: J }); let bot = null, G = null;
window.shot = (o) => {
  if (!window._i) { R.initStatic(T, C); R.bake(true); R.mods.push(W, J, Q, X); for (const q of R.mods) q.init(R); R.setTier(o.tier ?? 2); window._i = 1; m.v = 40; G = new Director({ sim: m, stage: S, worm: W, ruins: Q, fx: X, rider: J }); }
  R.resize(innerWidth, innerHeight); if (!bot) bot = new Bot(m, o.bot || {}); if (o.s !== undefined) { let g = 0; while (m.s < o.s - 160 && g++ < 60000) { m.step(1 / 60, bot.run(1 / 60)); m.ev.length = 0; m.grip = 100; m.gap < 200 && (m.S = m.s - 300); } G.reset(); }
  let v; const st = Object.assign({ wind3: [3, 0, -8] }, o.st || {}); const n = o.n ?? 200; for (let i = 0; i < n && !(o.s !== undefined && m.s >= o.s); i++) { m.step(1 / 60, bot.run(1 / 60)); G.drain(S.t || 5); m.grip = 100; v = S.update(1 / 60, (S.t || 5) + 1 / 60, st); G.update(1 / 60, S.t); X.ride(m, W, 1 / 60, S.t); X.air(S.cam, v.env, 1 / 60, S.t, m); X.update(R, v); v.stamps.length && R.trailPass(v); v.stamps = []; }
  if (o.gap) m.S = m.s - o.gap; m.gap = m.s - m.S; if (o.back) { st.lookBack = true; S.back = 1; } else S.back = 0; if (o.cam) { const F = S.riderF, p = [F.p[0], F.p[1], R.org - F.p[2]], c = o.cam; st.cam = { eye: [p[0] + c[0], p[1] + c[1], p[2] + c[2]], at: [p[0] + (c[3] || 0), p[1] + (c[4] || 0), p[2] + (c[5] || 0)], fov: c[6] || .8 }; } if (o.open !== undefined) { st.open = o.open; S.open = o.open; }
  v = S.update(1e-5, S.t, st); if (o.blur !== undefined) v.blur = o.blur; R.first = true; R.render(v); if (o.blur) { v = S.update(1 / 60, S.t + 1 / 60, st); v.blur = o.blur; m.step(1 / 60, bot.run(1 / 60)); R.render(v); } R.gl.finish(); return [R.gl.getError(), m.s | 0, m.v | 0, R.nn];
};
