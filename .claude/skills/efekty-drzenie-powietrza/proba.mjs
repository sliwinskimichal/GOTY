import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from './kod.mjs';
// wieża 90 m od kamery (przeszkoda) i dwie dalekie skały: kamera jak w grze, 14 m nad ziemią
const KLOCKI = [{ s: [14, 16, 96], p: [5, 16, 5] }, { s: [-260, 30, 1500], p: [90, 34, 60] }, { s: [420, 24, 2300], p: [160, 30, 80] }];
// zbliżenie na horyzont do obrazu: dwa razy gęstszy ekran
const LUPA = { w: 400, h: 170, ss: 2, oko: [0, 14, 0], na: [-4, 13.7, 60], ognisko: 1260, akt: AKTY.I, klocki: [{ s: [14, 16, 96], p: [5, 16, 5] }, { s: [-120, 30, 900], p: [30, 34, 30] }, { s: [-30, 20, 1300], p: [14, 40, 14] }, { s: [60, 24, 1700], p: [40, 30, 30] }] };
const KAM = { w: 412, h: 560, oko: [0, 14, 0], na: [0, 12.2, 60], ognisko: 630, akt: AKTY.I, klocki: KLOCKI };
// zwykły sposób: cały obraz faluje sinusem
const SINUS = { glsl: `uniform float uCz;vec3 po(vec2 p){return scena(p+vec2(sin(p.y*.06+uCz*5.)*2.2,sin(p.x*.05+uCz*4.)*1.4)).rgb;}`, u: (t) => ({ uCz: t }) };
// częsty sposób: falowanie rosnące z odległością, szum zamiast sinusa, bez pytania, do czego należy próbka
const GLEBIA = { glsl: D.GLSL.replace('vec3 po(vec2 p){', 'vec3 stare(vec2 p){') + `vec3 po(vec2 p){vec4 s=scena(p);float w=smoothstep(60.,900.,s.w);vec2 q=p/uF0*vec2(150.,520.);return scena(p+vec2(gs(q*vec2(.8,1.)+vec2(31.,-uCz*4.2))-.5,gs(q+vec2(0.,-uCz*5.5))-.5)*4.*w).rgb+0.*uGor.x;}`, u: (t) => D.u(t) };
export const WAR = { 'zwykła wersja': SINUS, 'falowanie rośnie z odległością': GLEBIA, przepis: { glsl: D.GLSL, u: (t) => D.u(t) } };
// wszystko mierzone na gotowym obrazie; 30 klatek co 1/30 s
async function licz(lab, w) {
  const e = await efekt(lab, KAM), k0 = jasnosc(await e.klatka(0, [], { glsl: w.glsl.replace(/vec3 po\(vec2 p\)\{/, 'vec3 po(vec2 p){return scena(p).rgb;'), u: w.u(0) })), W = k0.w, H = k0.h, F = []; for (let i = 0; i < 24; i++) F.push(jasnosc(await e.klatka(0, [], { glsl: w.glsl, u: w.u(3 + i / 24) })));
  // krawędzie: w pasie wokół pionowej krawędzi szukamy przejścia przez połowę skoku jasności, wiersz po wierszu
  const kr = (k, x0, x1, y, o = (x0 + x1) / 2) => { const a = k0[y * W + x0], b = k0[y * W + x1], m = (a + b) / 2; let r = NaN; for (let x = x0; x < x1; x++) { const u = k[y * W + x], v = k[y * W + x + 1]; if ((u - m) * (v - m) > 0 || u === v) continue; const q = x + (m - u) / (v - u); if (r !== r || Math.abs(q - o) < Math.abs(r - o)) r = q; } return r; };
  const odch = (x0, x1, ys) => { const r = []; for (const y of ys) { const o = kr(k0, x0, x1, y); for (const f of F) { const v = kr(f, x0, x1, y, o); if (v === v && o === o) r.push(Math.abs(v - o)); } } r.sort((a, b) => a - b); return r.length ? r[Math.floor(r.length * .95)] : 0; }, ry = (a, b) => Array.from({ length: 12 }, (_, i) => Math.round(a + (b - a) * (i + .5) / 12)), rz = (q) => e.rzut(q);
  const we = [rz([9, 30, 91]), rz([9, 2, 91])], da = [rz([-170, 60, 1440]), rz([-170, 6, 1440])] , X = ([a, b], s) => [Math.round(a[0] - s), Math.round(a[0] + s)];
  const dale = odch(...X(da, 12), ry(da[0][1] + 2, da[1][1] - 2)), wieza = odch(...X(we, 12), ry(we[0][1] + 6, we[1][1] - 6));
  // ile pasa 3–9 px pod horyzontem ma barwę nieba zamiast piasku
  const hor = Math.round(rz([0, 14, 3000])[1]); const mir = []; for (let y = hor + 3; y < hor + 9; y++) for (let x = 0; x < W; x++) { const i = (hor - 5) * W + x, a = Math.abs(k0[y * W + x] - k0[i]); if (a > .03) mir.push(1 - Math.min(1, Math.abs(F[9][y * W + x] - k0[i]) / a)); }
  await e.zamknij(); return [wieza, dale, 100 * mir.reduce((a, b) => a + Math.max(0, b), 0) / mir.length]; }
export default { pytanie: 'Jak pokazać żar nad pustynią, żeby daleki horyzont drżał, a przeszkoda 90 metrów przed graczem stała nieruchomo?', miary: [{ n: 'krawędź wieży 90 m przed graczem przesuwa się o', j: 'px', cel: '<', prog: .35 }, { n: 'krawędź skały 1,5 km dalej drży o', j: 'px', cel: '>', prog: .6 }, { n: 'miraż: pas pod horyzontem ma barwę nieba', j: '%', cel: '>', prog: 20 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, w]) => [k, (lab) => licz(lab, w)])),
  async obraz(lab) { const e = await efekt(lab, LUPA), o = []; for (const [n, k] of [['bez żaru', null], ['cały obraz faluje', 'zwykła wersja'], ['przepis', 'przepis']]) o.push({ plik: await e.plik(0, [], lab.tmp + `/dp-${o.length}.png`, k && { glsl: WAR[k].glsl, u: WAR[k].u(3.4) }), podpis: n }); await e.zamknij(); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 800, kol: 1, limit: 88000 }); } };
