// Cały nowy teren w prawdziwej grze: node wiedza/proby/pary/teren/proba.mjs [boty | ziemia | dziury | koszt | obraz [plik]]
// Bez nazwy części: wszystko po kolei, ok. 3 min na czterech rdzeniach. Koszt mierzony na procesorze, bez karty graficznej: liczy się stosunek nowego do dzisiejszego, a nie milisekundy.
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lab } from '../../../../.claude/warsztat/lab.mjs';
import { gra } from '../../../../.claude/warsztat/sceny/uczen.mjs';
import { dzis, zaStrome } from '../../../../.claude/warsztat/sceny/teren.mjs';
import { otworz, DZIURY, rozowe } from './gra.mjs';
import { Teren, POLE } from './swiat.mjs';
const ja = fileURLToPath(import.meta.url), MIEJSCA = [121, 1000, 2400, 3601, 4701, 5601, 7001, 8300, 8900, 10301, 11901, 13300], f = (v, n = 1) => v.toFixed(n).replace('.', ',');
const wiersz = (t, a, b) => console.log(t.padEnd(64), a, '→', b), osobno = (...a) => new Promise((ok, zle) => execFile(process.execPath, [ja, ...a], { maxBuffer: 1e8 }, (e, o) => (e ? zle(e) : ok(JSON.parse(o.trim().split('\n').pop())))));
// siedem botów na dzisiejszym i na nowym terenie: ten sam tor jazdy co do dziesiątej części milimetra
async function boty() {
  const { T, Course, makeLevel, Sim, Bot } = await gra(), BOTY = { mistrz: {}, 'bez ostrogi': { spur: false }, 'bez pompowania': { pump: false }, nowicjusz: { lag: .22, pump: false }, 'spóźniony': { lag: .38, pump: false, spur: false }, 'ostrożny': { smash: false, pump: false, spur: false, amber: false }, 'bez nurkowania i skoków': { dive: false, leap: false, pump: false } };
  const jazda = (o, nowy) => { const L = makeLevel(), C = new Course(T.h, L.flats); if (nowy) { const t = new Teren(C); C.height = (x, s) => t.wysokosc(x, s); } const m = new Sim(C, L), b = new Bot(m, o), dt = 1 / 60; m.v = 20; let t = 0, d = 0, h = 0; while (!m.done && t < 900) { m.step(dt, b.run(dt)); t += dt; h = (h * 31 + Math.round(m.x * 1e4) + Math.round(m.y * 1e4) * 7) % 1e9; m.ev.length = 0; if (m.dead) { if (++d > 12) break; m.reset(m.cp); m.ev.length = 0; b.q.length = 0; } } return `${m.score} ${d} ${h}`; };
  const K = Object.entries(BOTY), tak = K.filter(([, o]) => jazda(o, false) === jazda(o, true)).length; console.log(`boty, które jadą identycznie jak dziś: ${tak} z ${K.length}`);
}
// stok, pas jazdy i ozdoby na dzisiejszym i nowym terenie
async function ziemia() {
  const { T, Course, makeLevel } = await gra(), L = makeLevel(), C = new Course(T.h, L.flats), a = performance.now(), t = new Teren(C), M = t.mapy(), ms = performance.now() - a, H = { dzis: (x, s) => C.height(x, s), nowy: (x, s) => t.wysokosc(x, s) };
  let pas = 0; for (let s = 0; s < 13900; s += 7) { const c = C.center(s), w = C.at(C.W, s); for (let k = -6; k <= 6; k++) { const x = c + k / 6 * w; pas = Math.max(pas, Math.abs(H.dzis(x, s) - H.nowy(x, s))); } }
  const G = await dzis(), stok = (h) => { let n = 0, z = 0, pl = 0; for (let s = 200; s < 12800; s += 21) for (const zn of [-1, 1]) for (let d = 10; d < 500; d += 19) { const x = C.center(s) + zn * (C.at(C.W, s) + d), g = Math.hypot(h(x + 1, s) - h(x - 1, s), h(x, s + 1) - h(x, s - 1)) / 2; n++; if (g > .9) z++; if (g < .0875) pl++; } return [zaStrome(h, G), 100 * z / n, 100 * pl / n]; }; // .9: 42 stopnie; .0875: 5 stopni
  const wisi = (h, r) => L.solids.filter((e) => { if (e.k !== 'decor') return false; const cx = C.center(e.s) + e.u, nogi = e.what === 'tower' ? [[cx, e.w * .6 + 1.8, Math.min(h(cx - e.w / 2, e.s), h(cx + e.w / 2, e.s))]] : [-1, 1].map((z) => [cx + z * e.span / 2, 5.3, h(cx + z * e.span / 2, e.s)]); return nogi.some(([x, q, y]) => { const o = Array.from({ length: 8 }, (_, a) => h(x + Math.cos(a * .785) * q, e.s + Math.sin(a * .785) * q)); return (r ? Math.min(y, ...o) : y) - 2.6 - Math.min(...o) > .1; }); }).length;
  const A = stok(H.dzis), B = stok(H.nowy); wiersz('grunt stromszy, niż utrzyma piasek (%)', f(A[0]), f(B[0])); wiersz('w tym rażąco, ponad 42 stopnie (%)', f(A[1]), f(B[1])); wiersz('grunt prawie płaski, poniżej 5 stopni (%)', f(A[2], 0), f(B[2], 0)); wiersz('największa różnica wysokości na pasie jazdy (m)', '0', f(pas, 3)); wiersz('wieże i łuki wiszące nad stokiem, z 43', `${wisi(H.dzis)} (dziś)`, `${wisi(H.nowy)} (nowy teren) → ${wisi(H.nowy, true)} (i fundament do najniższego miejsca)`);
  console.log(`tabele i mapy: ${f(ms / 1000)} s raz przy starcie, ${f((t.K.length * 2 + t.F.t.length * 4 + M.cien.length + M.niebo.length) / 1048576)} MB w pamięci karty, pole ${POLE.nx} × ${POLE.ns}`);
}
// różowe niebo pod horyzontem: ile kadrów ma choć jeden dziurawy piksel
async function dziuraw(wer, co) {
  const poz = co === 'poziom', o = []; await lab.strona(64, 64); const g = await otworz({ nowy: wer === 'nowy', w: poz ? 852 : 412, h: poz ? 393 : 915, jeszcze: [DZIURY] }), spr = async () => o.push(rozowe(await g.kadr(undefined, 1))), klatki = (n) => g.zrob((G, n) => { const f = G.klatka; G.frame = f; G.noDraw = true; for (let i = 0; i < n; i++) f(1 / 60); G.noDraw = false; G.frame = () => {}; }, n);
  if (co === 'filmy') { await klatki(20); await spr(); await g.zrob((G) => { G.start(); }); for (const T of [30, 40, 40, 40, 40, 40]) { await klatki(T); await spr(); } await g.jedz(13905); for (let i = 0; i < 6; i++) { await klatki(i ? 90 : 10); await spr(); } } else for (const s of MIEJSCA) { await g.jedz(s); await spr(); }
  const b = g.p.bledy.filter((b) => !/ERR_FAILED/.test(b)); if (b.length) throw new Error(b[0]); await lab.koniec(); return o;
}
async function dziury() { const C = ['pion', 'poziom', 'filmy'], n = await Promise.all(C.map((c) => osobno('dziuraw', 'nowy', c))), d = await Promise.all(C.map((c) => osobno('dziuraw', 'dzis', c))), z = (l) => `${l.filter(Boolean).length} z ${l.length}`; C.forEach((c, i) => wiersz(`kadry z dziurą w ziemi: ${{ pion: 'telefon pionowo', poziom: 'telefon poziomo', filmy: 'tytuł, start i finał' }[c]}`, z(d[i]), z(n[i]))); }
// teren narysowany raz i sześć razy w tej samej klatce; różnica podzielona przez pięć to koszt samego terenu
async function mierz(wer) {
  await lab.strona(64, 64); const g = await otworz({ nowy: wer === 'nowy' }), o = []; for (const s of [1000, 5601, 11901]) { await g.jedz(s); await g.kadr([0, 0, 16, 16], 2);
    o.push(await g.zrob((G) => { const R = G.R, gl = R.gl, f = G.klatka, buf = new Uint8Array(4), T = gl.drawElementsInstanced.bind(gl); let ile = 1, tylko = 0; gl.drawElementsInstanced = (m, n, t, o, i) => { if (gl.getParameter(gl.CURRENT_PROGRAM) !== R.pr.terrain.id) return T(m, n, t, o, i); for (let k = 0; k < ile; k++) { if (tylko && k) gl.depthFunc(gl.NEVER); T(m, n, t, o, i); } gl.depthFunc(gl.LEQUAL); };
      const fin = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf); }, czas = (n, t) => { ile = n; tylko = t; const q = []; for (let k = 0; k < 6; k++) { fin(); const a = performance.now(); f(1e-5); fin(); q.push(performance.now() - a); } return q.sort((a, b) => a - b)[2]; }, a = czas(1, 0), b = czas(6, 0), c = czas(6, 1); ile = 1; delete gl.drawElementsInstanced; return [a, (b - a) / 5, (c - a) / 5]; })); }
  await lab.koniec(); return [0, 1, 2].map((k) => o.reduce((q, v) => q + v[k], 0) / o.length);
}
async function koszt() { const d = await osobno('mierz', 'dzis'), n = await osobno('mierz', 'nowy'), r = (k) => `${f(n[k] / d[k], 2)} raza więcej`; wiersz('cała klatka, średnio w trzech miejscach', `${f(d[0], 0)} ms`, `${f(n[0], 0)} ms, ${r(0)}`); wiersz('sam teren', `${f(d[1], 0)} ms`, `${f(n[1], 0)} ms, ${r(1)}`); wiersz('z tego wierzchołki', `${f(d[2], 0)} ms`, `${f(n[2], 0)} ms, ${r(2)}`); }
async function zdjecia(wer) { await lab.strona(64, 64); const g = await otworz({ nowy: wer === 'nowy' }), o = []; for (const s of [1000, 6600, 8300, 11901]) { await g.jedz(s); o.push({ plik: await g.plik(path.join(lab.tmp, `ter-${wer}-${s}.png`)), podpis: `${wer === 'nowy' ? 'nowy teren' : 'dziś'}, ${s} m` }); } console.log(JSON.stringify(o)); process.exit(0); }
async function obraz(plik = path.join(path.dirname(ja), 'wynik.webp')) { const [a, b] = await Promise.all([osobno('zdjecia', 'dzis'), osobno('zdjecia', 'nowy')]); await lab.arkusz(plik, [...a, ...b], { szer: 230, kol: 4, limit: 88000 }); await lab.koniec(); console.log('obraz:', plik); }
const CO = { boty, ziemia, dziury, koszt, obraz, zdjecia, dziuraw: async (...a) => console.log(JSON.stringify(await dziuraw(...a))), mierz: async (...a) => console.log(JSON.stringify(await mierz(...a))) };
if (process.argv[1] === ja) { const [co, ...a] = process.argv.slice(2); if (co) await CO[co](...a); else { await boty(); await ziemia(); await dziury(); await koszt(); } process.exit(0); }
