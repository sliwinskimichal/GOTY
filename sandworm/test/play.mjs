// Przejazd poziomu botami. Uruchom: node test/play.mjs
import { buildTerrain, finish } from '../src/js/terrain.js';
import { Course, ACTS } from '../src/js/course.js';
import { makeLevel } from '../src/js/level.js';
import { Sim, Bot } from '../src/js/sim.js';
const T = finish(buildTerrain());
export function run(o, { maxDeaths = 12, log = false } = {}) {
  const L = makeLevel(), C = new Course(T.h, L.flats), m = new Sim(C, L), b = new Bot(m, o); m.v = 20;
  const dt = 1 / 60; let t = 0, minGap = 1e9; const log2 = [], cnt = {}; let deaths = 0, gaps = [], vs = 0, n = 0;
  while (!m.done && t < 900) {
    m.step(dt, b.run(dt)); t += dt; n++; vs += m.v; if (m.gap < minGap) minGap = m.gap;
    for (const e of m.ev) { cnt[e.t] = (cnt[e.t] || 0) + 1; if (e.t === 'act') gaps.push(Math.round(m.gap)); if (e.t === 'crash' || e.t === 'dead') log2.push(`${e.t}:${e.why || ''}@${Math.round(m.s)}(${m.grip | 0})`); }
    m.ev.length = 0;
    if (m.dead) { deaths++; if (deaths > maxDeaths) break; m.save && (m.save.deaths = deaths); m.reset(m.cp); m.ev.length = 0; b.q.length = 0; }
  }
  return { ok: m.done, t: +t.toFixed(0), s: m.s | 0, deaths, minGap: minGap | 0, gaps: gaps.join('/'), v: +(vs / n).toFixed(1), score: m.score, bells: m.nBells, amber: `${m.nAmber}/${L.amber.length}`, smashed: m.smashed, near: m.nNear, leap: m.leapMax | 0, chain: m.chainMax, clean: m.nClean, log: log ? log2.slice(0, 14).join(' ') + (log2.length > 14 ? ' …' + log2.length : '') : log2.length };
}
const only = process.argv[2];
const K = {
  mistrz: {}, 'bez ostrogi': { spur: false }, 'bez pompowania': { pump: false }, nowicjusz: { lag: 0.22, pump: false }, 'spóźniony': { lag: 0.38, pump: false, spur: false },
  'ostrożny (nic nie taranuje)': { smash: false, pump: false, spur: false, amber: false }, 'bez nurkowania i skoków': { dive: false, leap: false, pump: false },
};
if (import.meta.url === `file://${process.argv[1]}`) for (const k in K) if (!only || k.startsWith(only)) console.log(k, JSON.stringify(run(K[k], { log: true })));
