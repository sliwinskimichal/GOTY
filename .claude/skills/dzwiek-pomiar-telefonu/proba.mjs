import { spawnSync } from 'node:child_process';
import { lufs } from './kod.mjs';
import { SR, krz } from '../dzwiek-klocki/kod.mjs';
import { wiatr } from '../dzwiek-wiatr-predkosci/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { klekot } from '../dzwiek-klekot-plytek/kod.mjs';
import { dzwon } from '../dzwiek-dzwon-niestrojny/kod.mjs';
const N = [wiatr(8, krz(0, .2, 4, 1, 8, .3), 5), wydma(73.42, 8, () => 1), klekot(8, () => 30, 3), dzwon(146.83, 8)];
const wzor = async (lab, x) => { const p = await lab.wav(x), r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; return +[...r.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()[1]; };
const mierz = async (lab, g) => { const E = []; let t = 0; for (const q of N) { const x = lab.norm(q, .5), w = await wzor(lab, x), t0 = performance.now(), v = g(x); t += performance.now() - t0; E.push(v - w); } const m = lab.srednia(E); return [Math.max(...E.map((e) => Math.abs(e - (Math.abs(m) > 2 ? m : 0)))), t / 32 * 60]; };
export default { pytanie: 'Czy własny miernik głośności zgadza się z ffmpeg na wietrze, basie, klekocie i dzwonie?', miary: [{ n: 'największy błąd względem ffmpeg', j: 'LU', cel: '<', prog: .3 }, { n: 'czas na minutę nagrania', j: 'ms', cel: '<', prog: 700 }],
  warianty: { 'średnia energia (po odjęciu stałej różnicy)': async (lab) => mierz(lab, (x) => lab.db(lab.rms(x))), 'przepis': async (lab) => mierz(lab, (x) => lufs(x)) } };
