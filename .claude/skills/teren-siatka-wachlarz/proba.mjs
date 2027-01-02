// Czy z tej samej liczby wierzchołków widać wierniejsze wydmy i czy siatka nie wrze w trakcie jazdy?
import path from 'node:path';
import { Fale } from '../teren-wielkie-wydmy/kod.mjs';
import { panorama, barwa, zapisz, dzis, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
import { Wachlarz, wezly, polozenia, miejsce, wzdluzGrani, kolumnaW, rzedy, wBok, glsl } from './kod.mjs';
import { drzewo, biegunowa, wachlarz } from '../../warsztat/sceny/siatki.mjs';
const G = await dzis(), F = new Fale(G.pas), h = (x, s) => G.bezRynny(x, s) + F.wysokosc(x - G.srodek(s), s);
const rowna = (h) => { const n = 214, c = 7168 / n, w = new Map(), g = (i, j) => { const k = i * 1e5 + j; let v = w.get(k); if (v === undefined) w.set(k, v = h(i * c, j * c)); return v; }; return { f: (x, s) => { const i = Math.floor(x / c), j = Math.floor(s / c), p = x / c - i, q = s / c - j; return (g(i, j) * (1 - p) + g(i + 1, j) * p) * (1 - q) + (g(i, j + 1) * (1 - p) + g(i + 1, j + 1) * p) * q; }, wierzcholki: n * n, kawalki: 1 }; };
export const UKLAD = { G: F, w: wezly(F), srodek: G.srodek };
export const SIATKI = { 'zwykła wersja': rowna, 'dzisiejsza: kwadraty': (h, o, k, a = {}) => drzewo(h, o, k, { n: 27, ...a }), 'wachlarz przyklejony do kamery': (h, o, k, { pol = .345 } = {}) => biegunowa(h, o, k, { kol: 120, wie: 380, pol }), 'prostokąty o prostych kolumnach': (h, o, k, a) => wachlarz(h, o, k, a), 'tyle samo rzędów w każdym kadrze': (h, o, k, a = {}) => wachlarz(h, o, k, { uklad: UKLAD, ...a, wie: 56 }), przepis: (h, o, k, a) => wachlarz(h, o, k, { uklad: UKLAD, ...a }) };
// kadr poziomy 852 × 393: 340 px na radian w środku, kamera 3 m niżej, w bok widać do 51° (panorama jest walcem, więc liczy się kąt, a nie px)
const POZ = { pol: wBok(.93, .56, .17), wie: rzedy(340) }, PP = new Map();
export function poziomo(S) { let zle = 0, n = 0, v = 0; for (const i of [2, 7, 10]) { const o = OKA[i], oko = [o.oko[0], o.oko[1] - 3, o.oko[2]], q = S(h, oko, o.kier, POZ), kad = (f) => panorama(f, { oko, kier: o.kier, w: 150, px: 75 / .897, akt: AKTY.II, geste: .002, gora: 16, dol: -14, zasieg: 7000, cien: false }), a = kad(q.f), b = PP.get(i) || kad(h); PP.set(i, b); v += q.wierzcholki / 3; for (let k = 0; k < a.w * a.h; k++) if (b.D[k] > 40 || a.D[k] > 40) { n++; if (!a.D[k] !== !b.D[k] || Math.abs(a.D[k] / b.D[k] - 1) > .1) zle++; } } return [100 * zle / n, v / 1000]; }
const widok = (f, oko, kier, w = 103, geste = .0015, akt = AKTY.II, cien = false) => panorama(f, { oko, kier, w, px: 630 * w / 412, akt, geste, gora: 13, dol: -8, zasieg: 7000, cien });
const PRAWDA = new Map(), prawda = (i, oko, kier) => { const k = i + ':' + oko[2]; if (!PRAWDA.has(k)) PRAWDA.set(k, widok(h, oko, kier)); return PRAWDA.get(k); };
export function mierz(S) {
  let zle = 0, n = 0, wrz = 0, nw = 0, blad = 0, k = 0, v = 0, kaw = 0, bl = 0, nb = 0; const M = [2, 7, 10];
  for (const i of M) { const o = OKA[i], e = [];
    for (const d of [0, 8, 16]) { const oko = [o.oko[0], o.oko[1], o.oko[2] + d], s = S(h, oko, o.kier), a = widok(s.f, oko, o.kier), b = prawda(i, oko, o.kier); e.push(a.sky.map((q, x) => (q - b.sky[x]) / 57.29578 * 630)); if (d) continue;
      v += s.wierzcholki / M.length; kaw += s.kawalki / M.length; for (let q = 0; q < a.w * a.h; q++) if (b.D[q] > 40 || a.D[q] > 40) { n++; if (!a.D[q] !== !b.D[q] || Math.abs(a.D[q] / b.D[q] - 1) > .1) zle++; }
      for (let z = 20; z < 120; z += 3) for (let u = -20; u <= 20; u += 5) { const X = o.oko[0] + u + Math.tan(o.kier) * z, Z = o.oko[2] + z; bl += Math.abs(s.f(X, Z) - h(X, Z)); nb++; } }
    for (let x = 0; x < e[0].length; x++) { blad += Math.abs(e[0][x]); k++; for (const j of [1, 2]) { wrz += Math.abs(e[j][x] - e[j - 1][x]) / (8 / 60); nw++; } } }
  return [100 * zle / n, blad / k, wrz / nw, 100 * bl / nb, v / 1000, ...poziomo(S), kaw];
}
// największa różnica między miejscem wierzchołka policzonym w GLSL i w JS, w cm; kamera skręcona o 40°, więc rysują trzy ćwiartki
export async function zgodnosc(lab) { const W = new Wachlarz(), o = OKA[4], ile = W.ustaw(o.oko[0], o.oko[2], .7, 1, kolumnaW(F, UKLAD.w, G.srodek), 28); let max = 0; for (const b of [0, 9, Math.round(ile * .6), ile - 2]) { const N = [...W.kloc.subarray(b * 4, b * 4 + 4)], w = polozenia(F, UKLAD.w, o.oko[2] + 900), n = w.length, r = await lab.licz(`uniform vec4 uKl;uniform vec3 uOko;uniform vec2 uW[${n}];${glsl(n)}void main(){vec2 a=floor(gl_FragCoord.xy),q=wachlarz(a,uKl,uOko);o=vec4(q,wzdluzGrani(q.x,uW),1);}`, { w: W.C + 1, h: W.R + 5, u: { uKl: N, uOko: W.oko, uW: w.flat() } }); for (let j = 0; j < W.R + 5; j++) for (let k = 0; k <= W.C; k++) { const [u, s] = miejsce(k, j, N, W.oko), q = (j * (W.C + 1) + k) * 4; max = Math.max(max, Math.abs(r[q] - u), Math.abs(r[q + 1] - s), Math.abs(r[q + 2] - wzdluzGrani(u, w))); } } return max * 100; }
export default {
  pytanie: 'Czy z tej samej liczby wierzchołków widać wierniejsze wydmy i czy siatka nie wrze w trakcie jazdy?',
  miary: [{ n: 'piksele, w których widać nie to miejsce', j: '%', cel: '<', prog: 2 }, { n: 'błąd linii nieba', j: 'px', cel: '<', prog: .8 }, { n: 'wrzenie grani przy 60 m/s', j: 'px/s', cel: '<', prog: 1.5 }, { n: 'błąd gruntu do 120 m przed czerwiem', j: 'cm', cel: '<', prog: 1 }, { n: 'wierzchołki', j: 'tys.', cel: '<', prog: 50 }, { n: 'kadr poziomy: piksele, w których widać nie to miejsce', j: '%', cel: '<', prog: 2 }, { n: 'kadr poziomy: wierzchołki', j: 'tys.', cel: '<', prog: 60 }, { n: 'kawałki siatki' }, { n: 'GLSL wobec JS', j: 'cm', cel: '<', prog: 1 }],
  warianty: Object.fromEntries(Object.entries(SIATKI).map(([k, S]) => [k, async (lab) => [...mierz(S), k === 'przepis' ? await zgodnosc(lab) : null]])),
  async obraz(lab) { const o = [], q = OKA[2]; for (const [k, S] of [['prawdziwy teren', null], ...Object.entries(SIATKI).filter(([k]) => !/kamery|zwykła|tyle samo/.test(k))]) o.push({ plik: zapisz(path.join(lab.tmp, `sw${o.length}.ppm`), barwa(widok(S ? S(h, q.oko, q.kier).f : h, q.oko, q.kier, 412, .004, AKTY.II, true))), podpis: k }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 380, kol: 2, limit: 86000 }); },
};
