// Dwadzieścia prawdziwych płyt i grzbietów z gry, prawdziwy teren i kamera: z ilu sekund przed przeszkodą gracz odróżni cztery znaki i czy zdąży wtedy z manewrem.
import fs from 'node:fs';
import path from 'node:path';
import { lab } from '../../warsztat/lab.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
import { ekran, OPIS } from '../../warsztat/sceny/ekran.mjs';
import { TRASA, rzutnia } from '../../warsztat/sceny/hud.mjs';
import { skalaOka, tla } from '../../warsztat/sceny/katem.mjs';
import { warstwy } from '../../warsztat/sceny/oko.mjs';
import { trafneS, OSTROSC } from '../../warsztat/sceny/oko-szybkie.mjs';
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { Zbior } from '../obiekty-zestaw-klockow/kod.mjs';
import { DWIE, plytka } from '../obiekty-kamien-trzyplaszczyznowy/kod.mjs';
import { STARCIE } from '../obiekty-wietrzenie-krawedzi/kod.mjs';
import { KSZTALT, CZAS, GLSL } from './kod.mjs';
const CO = Object.keys(KSZTALT), V = 60, W = 412, H = 915, F = H / 2 / Math.tan(36 * Math.PI / 180), MGLA = .0035, MAN = { slab: .6, ridge: 2.05 }, KAMIEN = [.36, .25, .19], ZNAK = [.95, .88, .76], CIEMNY = [.15, .08, .04];
const wsrod = (k, x, y) => k.some((w) => { let c = false; for (let i = 0, j = w.length - 1; i < w.length; j = i++) if ((w[i][1] > y) !== (w[j][1] > y) && x < (w[j][0] - w[i][0]) * (y - w[i][1]) / (w[j][1] - w[i][1]) + w[i][0]) c = !c; return c; });
const N = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// kamera gry w pionie: 32 m za głową, ok. 15 m nad piaskiem (mediana z dziesięciu kadrów)
export function kamera(P, s) { const o = [P.trasa(s - 32) + 3, Math.max(P.wysokosc(P.trasa(s - 32), s - 32) + 15, P.wysokosc(P.trasa(s), s) + 9), s - 32], n = [P.trasa(s + 16), P.wysokosc(P.trasa(s + 16), s + 16) + 4, s + 16], f = N([n[0] - o[0], n[1] - o[1], -(n[2] - o[2])]), r = N(X(f, [0, 1, 0])), u = X(r, f); return { o, rzut: (x, y, z) => { const d = [x - o[0], y - o[1], -(z - o[2])], g = D(d, f); return { x: W / 2 + D(d, r) / g * F, y: H / 2 - D(d, u) / g * F, z: g }; }, widac: (x, y, z) => { for (let t = .04; t < .97; t += .03) { const X0 = o[0] + (x - o[0]) * t, S = o[2] + (z - o[2]) * t; if (P.wysokosc(X0, S) > o[1] + (y - o[1]) * t) return false; } return true; } }; }
// znak → funkcja (a, b) z kwadratu 24 × 24 do punktu świata; plyta – czy pod znakiem jest kamień
const naPiasku = (P, s, szer, dl) => ({ plyta: 0, barwa: CIEMNY, p: (a, b) => { const z = s - b / 24 * dl, x = P.trasa(s) + a / 24 * szer; return [x, P.wysokosc(x, z) + .1, z]; } });
const stojacy = (P, s, x, y0, w, plyta = 1) => ({ plyta, barwa: ZNAK, p: (a, b) => [x + a / 24 * w, y0 + (.5 - b / 26) * w, s] });
// wersja → (P, rzecz, s początku manewru) → znak
export const WAR = {
  'zwykła wersja (kwadrat na piasku)': (P, r, s) => naPiasku(P, s, 8, 8),
  'wydłużony 2,5 raza (norma USA)': (P, r, s) => naPiasku(P, s, 8, 20),
  'wydłużony 5 razy': (P, r, s) => naPiasku(P, s, 8, 40),
  'tablica przy trasie': (P, r, s) => { const x = P.trasa(s) + 13; return stojacy(P, s, x, P.wysokosc(x, s) + 1, 6); },
  przepis: (P, r) => { const g = P.wysokosc(P.trasa(r.s), r.s), h = r.k === 'slab' ? 6 : r.h; return stojacy(P, r.s - (r.k === 'slab' ? 6 : 4), P.trasa(r.s), g + (r.k === 'slab' ? 4.8 : 0) + h * .06, Math.max(h * .88, 4.4)); },
};
// obraz znaku w pikselach ekranu: krycie (razem z zasłonięciem przez wydmy i mgłą) i barwa
export function obraz(P, K, z, co) { const C = [[-13, -13], [13, -13], [13, 13], [-13, 13]].map(([a, b]) => K.rzut(...z.p(a, b))), x0 = Math.floor(Math.min(...C.map((q) => q.x))) - 3, x1 = Math.ceil(Math.max(...C.map((q) => q.x))) + 3, y0 = Math.floor(Math.min(...C.map((q) => q.y))) - 3, y1 = Math.ceil(Math.max(...C.map((q) => q.y))) + 3, w = x1 - x0, h = y1 - y0; if (!(w > 0 && h > 0 && w < 900 && h < 900) || C.some((q) => q.z < 5)) return null;
  const n = Math.max(24, Math.min(150, Math.ceil(Math.max(w, h) * 1.7))), kr = new Float32Array(w * h), zn = new Float32Array(w * h), Wi = new Map(), wid = (a, b) => { const k = Math.round(a / 3) * 100 + Math.round(b / 3); if (!Wi.has(k)) Wi.set(k, K.widac(...z.p(Math.round(a / 3) * 3, Math.round(b / 3) * 3).map((v, i) => v + (i === 1 ? .3 : 0)))); return Wi.get(k); }; let widac = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = ((i + .5) / n - .5) * 26, b = ((j + .5) / n - .5) * 26, w1 = wsrod(KSZTALT[co], a, b); if (!w1 && !z.plyta) continue; if (!wid(a, b)) continue; widac++; const q = K.rzut(...z.p(a, b)), q2 = K.rzut(...z.p(a + 26 / n, b)), q3 = K.rzut(...z.p(a, b + 26 / n)), pole = Math.abs((q2.x - q.x) * (q3.y - q.y) - (q2.y - q.y) * (q3.x - q.x)), X0 = q.x - x0 - .5, Y0 = q.y - y0 - .5, u = Math.floor(X0), v = Math.floor(Y0); for (const [dx, dy, g] of [[0, 0, (1 - X0 + u) * (1 - Y0 + v)], [1, 0, (X0 - u) * (1 - Y0 + v)], [0, 1, (1 - X0 + u) * (Y0 - v)], [1, 1, (X0 - u) * (Y0 - v)]]) { const X1 = u + dx, Y1 = v + dy; if (X1 < 0 || Y1 < 0 || X1 >= w || Y1 >= h) continue; kr[Y1 * w + X1] += pole * g; if (w1) zn[Y1 * w + X1] += pole * g; } }
  const T = Math.exp(-MGLA * C[0].z), d = new Float32Array(w * h * 4), m = new Float32Array(w * h); for (let i = 0; i < w * h; i++) { const k = Math.min(1, kr[i]), t = kr[i] > 1e-4 ? Math.min(1, zn[i] / kr[i]) : 0; m[i] = k * T * (z.plyta ? 1 : .85); for (let c = 0; c < 3; c++) d[i * 4 + c] = z.barwa[c] * t + KAMIEN[c] * (1 - t); } d.w = w; d.h = h; return { ...warstwy(d), m, sx: (x0 + x1) / 2, sy: (y0 + y1) / 2, wysPx: Math.max(...C.map((q) => q.y)) - Math.min(...C.map((q) => q.y)) }; }
// % rozpoznanych znaków z głową czerwia w miejscu s
function czyta(P, T, z, s) { const K = kamera(P, s), O = CO.map((co) => obraz(P, K, z, co)); if (O.some((o) => !o || o.sx < 0 || o.sx > W || o.sy < 0 || o.sy > H)) return { p: 0, px: 0 }; const gl = s + 2 * V, g = K.rzut(P.trasa(gl), P.wysokosc(P.trasa(gl), gl) + 2, gl), E = Math.atan(Math.hypot(O[0].sx - Math.max(0, Math.min(W, g.x)), O[0].sy - Math.max(0, Math.min(H, g.y))) * .1646 / 350) * 57.3, sk = Math.max(OSTROSC, skalaOka(E)), f = Math.max(sk, Math.sqrt(O[0].w * O[0].h / 6000)); return { p: trafneS(O.map((o) => [o]), T, O[0].h, O[0].h / f, { n: 200, ujec: 4 }).p, px: O[0].wysPx, E }; }
const PORA = CZAS.czytanie + CZAS.odruch + CZAS.zapas; let B = null; const miejsca = async () => { if (B) return B; const P = await poziom(); return (B = { P, R: P.rzeczy.filter((r) => r.k === 'slab' || r.k === 'ridge'), T: await tla(TRASA, [150, 330, 200, 200]) }); };
// średnia ze wszystkich miejsc: ostatnia chwila na przeczytanie (i 0,2 s wcześniej) oraz 2,5 s przed najpóźniejszym manewrem
export async function zmierz(f, pisz) { const { P, R, T } = await miejsca(); let w = 0, c = 0, od = 0; const N = []; for (const r of R) { const sm = r.s - V * MAN[r.k], z = f(P, r, sm), [a, b, d] = [PORA, PORA + .2, 2.5].map((q) => czyta(P, T, z, sm - V * q)); w += (a.p + b.p) / 2 / R.length; c += d.p / R.length; od += Math.abs(z.p(0, 0)[2] - r.s) / R.length; N.push([r.k + ' ' + r.s, a.p, b.p, d.p, a.px]); } if (pisz) console.log(N.map((n) => n.map((v) => (typeof v === 'string' ? v : v.toFixed(0))).join(' ')).join(' | ')); return [w, c, od]; }
export default {
  pytanie: 'Czy znak namalowany w świecie da się przeczytać, zanim będzie za późno na manewr?',
  miary: [{ n: 'znaki odczytane w ostatniej chwili, w której jeszcze można zareagować (25 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'znaki odczytane 2,5 s przed najpóźniejszym manewrem', j: '%', cel: '>', prog: 75 }, { n: 'odległość znaku od rzeczy, o której mówi', j: 'm', cel: '<', prog: 10 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, () => zmierz(f)])),
  // płyta, pod którą trzeba zanurkować, z kamery gry 78 m przed nią; na dole ten sam znak jako kwadrat na piasku
  async obraz(lab) { const z = new Zbior(4), L = []; for (let i = -4; i <= 4; i++) z.blok([i * 17, 7.8, -6], [8.42, 3, 6], { f: .25 }); for (const x of [-34, 34]) for (let j = 0; j < 3; j++) z.blok([x, 1.1 + j * 1.75, -6], [3.4 - j * .2, .86, 4.6], { f: .2 }); const M = z.gotowe({ gy: 0 }), mat = (ws) => 'uniform sampler2D tK;' + DWIE + STARCIE + GLSL + `void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ if(e.z>6.){ m.alb=vec3(.16,.09,.05); return; } Kam k=dwie(tK,pw/3.4,m.N); vec3 a=mix(vec3(.30,.19,.13),vec3(.50,.35,.24),clamp(k.t*.8+e.w*.35,0.,1.))*mix(1.,.72,smoothstep(.4,.9,fbm3(pw*.09,3)+.5)); vec3 N0=m.N; m.N=pochyl(m.N,k.G,.55); m.alb=zuzyty(a,pw,m.N,vec4(e.x,e.y,0.,0.),1.); if(N0.z>.7&&pw.y>4.9&&${ws ? 'true' : 'false'}){ float x=mod(pw.x+17.,34.)-17.; vec2 q=vec2(x,7.8-pw.y)*24./5.3; ${ws === 'naklejka' ? 'float d=znakD(q,0.); m.alb=mix(m.alb,vec3(.86,.77,.62),smoothstep(.2,-.2,d));' : `znakM(q,0.,1.,pw,vec3(1,0,0),m.alb,m.N,m.ao);`} } }`;
    const pl = { P: [], N: [], T: [], W: [], K: [], G: [], U: [], B: [] }; for (const w of KSZTALT.nurkuj) { const b = pl.P.length / 3; for (const [a, c] of w) { pl.P.push(a / 3, .8 * Math.sin(a / 3 * .05 + 1) * Math.sin((42 + c / 3) * .04) + .07, 42 + c / 3); pl.N.push(0, 1, 0); pl.W.push(.5); pl.K.push(7); pl.G.push(.5); pl.U.push(0, 0); } pl.T.push(b, b + 5, b + 1, b + 5, b + 4, b + 1, b + 1, b + 4, b + 2, b + 4, b + 3, b + 2); }
    for (const [n, ws, na] of [['kwadrat 8 m na piasku', '', true], ['sama farba na płycie', 'naklejka', false], ['przepis: jasny znak w ciemnym bazalcie', 'znak', false]]) L.push({ plik: (await bryly(lab, { czesci: [{ M }, ...(na ? [{ M: pl, plask: 1 }] : [])], mat: mat(ws), tek: { tK: plytka(256, 3) }, ziemia: grunt((x, z2) => .8 * Math.sin(x * .05 + 1) * Math.sin(z2 * .04), { r: 260 }), z: [3, 15, 110], na: [0, 4.5, 62], pole: 37, az: 34, el: 22, mgla: .003, w: 412, h: 330 })).plik, podpis: n }); return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 412, kol: 1, limit: 88000 }); },
};
