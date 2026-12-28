// Prawdziwe płótno WebGL2 bez preserveDrawingBuffer, tak jak w grze: czy zapisane zdjęcie coś zawiera, jaką ma wielkość i czy gra rysuje dalej w swojej rozdzielczości.
import fs from 'node:fs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
const KOD = fs.readFileSync(new URL('./kod.mjs', import.meta.url), 'utf8').replace(/export /g, '');
export const WAR = {
  'zwykła wersja': 'await new Promise((r) => setTimeout(r, 40)); return new Promise((ok) => c.toBlob(ok));',
  'po następnej klatce': 'await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))); return new Promise((ok) => c.toBlob(ok));',
  'zrzut ekranu telefonu (z interfejsem)': 'zrzut',
  przepis: 'z.ukryj(true); return z.zrob();',
};
async function zmierz(f) { const p = await ekran({ html: '<canvas id=c width=618 height=1372 style="position:absolute;inset:0;width:412px;height:915px"></canvas><div id=ui style="position:absolute;left:16px;top:16px;width:150px;height:40px;background:#f0f"></div>' }); await p.evaluate((KOD) => { const c = document.getElementById('c'), gl = c.getContext('webgl2', { alpha: false, antialias: false }); window.t = 0; window.rysuj = () => { gl.viewport(0, 0, c.width, c.height); gl.clearColor(.8, .5, .2, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.scissor(c.width / 4, c.height / 4, c.width / 2, c.height / 2); gl.clearColor(.1, .2, .5, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); }; const petla = () => { window.rysuj(); window.t++; requestAnimationFrame(petla); }; petla(); const { Zdjecie } = new Function(KOD + ';return { Zdjecie };')(); window.z = new Zdjecie(c, window.rysuj, document.getElementById('ui')); }, KOD);
  let dobre = 0, ui = 0, sz = 0; const n = 12; for (let i = 0; i < n; i++) { let r; if (f === 'zrzut') { const b = (await p.screenshot()).toString('base64'); r = await p.evaluate(async (b) => { const o = await createImageBitmap(await (await fetch('data:image/png;base64,' + b)).blob()); return window.ocen(o); }, b).catch(async () => { await p.evaluate(OCEN); return null; }); if (!r) { i--; continue; } } else { await p.evaluate(OCEN); r = await p.evaluate(async (f) => { const c = document.getElementById('c'), b = await new (Object.getPrototypeOf(async () => {}).constructor)('c', 'z', f)(c, window.z); return window.ocen(await createImageBitmap(b)); }, f); } dobre += r.pelne; ui += r.ui; sz = r.w; await p.evaluate(() => window.z.ukryj(false)); }
  const po = await p.evaluate(() => [document.getElementById('c').width, getComputedStyle(document.getElementById('ui')).visibility]); await p.context().close(); return [100 - dobre / n * 100, ui / n * 100, sz, po[0] === 618 && po[1] === 'visible' ? 0 : 1]; }
const OCEN = () => { window.ocen = (o) => { const k = new OffscreenCanvas(o.width, o.height), x = k.getContext('2d'); x.drawImage(o, 0, 0); const q = (u, v) => [...x.getImageData(Math.floor(o.width * u), Math.floor(o.height * v), 1, 1).data]; const s = q(.5, .5), r = q(.9, .9), i = q(.12, .035); return { pelne: s[2] > 90 && r[0] > 150 ? 1 : 0, ui: i[0] > 200 && i[2] > 200 ? 1 : 0, w: o.width }; }; };
export default {
  pytanie: 'Czy zdjęcie z gry coś zawiera, i czy nie ma na nim interfejsu?',
  miary: [{ n: 'puste zdjęcia', j: '%', cel: '<', prog: 1 }, { n: 'zdjęcia z interfejsem w kadrze', j: '%', cel: '<', prog: 1 }, { n: 'szerokość zdjęcia', j: 'px', cel: '>', prog: 900 }, { n: 'gra zepsuta po zdjęciu (rozdzielczość, interfejs)', cel: '<', prog: .5 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, () => zmierz(f)])),
};
