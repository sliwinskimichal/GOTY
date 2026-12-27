// Prawdziwy przejazd bota przez poziom gry: tor głowy, prędkość i zdarzenia co klatkę. Próby ruchu, kamery i sterowania biorą stąd dane zamiast wymyślonej sinusoidy.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import v8 from 'node:v8';
import crypto from 'node:crypto';
const JS = new URL('../../sandworm/src/js/', import.meta.url), PLIKI = ['terrain', 'course', 'level', 'sim'];
// → {dt, n, k: 9 liczb na klatkę [x, y, s, v, roll, dep, air, dive, slope], ev: [[klatka, nazwa, siła]…]}. od – sekunda startu, ile – sekund. Wynik zostaje na dysku, dopóki kod gry się nie zmieni
export async function przejazd({ bot = {}, od = 20, ile = 60, dt = 1 / 60 } = {}) { const h = crypto.createHash('sha1').update(JSON.stringify([bot, od, ile, dt, 1])); for (const n of PLIKI) h.update(fs.readFileSync(new URL(n + '.js', JS))); const d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, 'przejazd-' + h.digest('hex').slice(0, 16) + '.bin'); if (fs.existsSync(p)) return v8.deserialize(fs.readFileSync(p));
  const [{ buildTerrain, finish }, { Course }, { makeLevel }, { Sim, Bot }] = await Promise.all(PLIKI.map((n) => import(new URL(n + '.js', JS).href))), T = finish(buildTerrain()), L = makeLevel(), C = new Course(T.h, L.flats), m = new Sim(C, L), b = new Bot(m, bot); m.v = 20; const k = [], ev = []; for (let t = 0; t < od + ile && !m.done && !m.dead; t += dt) { m.step(dt, b.run(dt)); if (t >= od) { const j = k.length / 9; for (const e of m.ev) ev.push([j, e.t, e.c || 0]); k.push(m.x, m.y, m.s, m.v, m.roll, m.dep, m.air ? 1 : 0, m.diving ? 1 : 0, m.slope); } m.ev.length = 0; }
  const w = { dt, n: k.length / 9, k: Float32Array.from(k), ev }; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, v8.serialize(w)); fs.renameSync(p + process.pid, p); return w; }
