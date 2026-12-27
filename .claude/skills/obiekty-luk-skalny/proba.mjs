import * as D from '../obiekty-pole-odleglosci/kod.mjs';
import { siatka } from '../obiekty-siatka-z-pola/kod.mjs';
import { lawice, odcienLawicy, BARWA_WARSTW } from '../obiekty-skala-warstwy/kod.mjs';
import { spekania } from '../obiekty-skala-pekniecia/kod.mjs';
import { DWIE, plytka } from '../obiekty-kamien-trzyplaszczyznowy/kod.mjs';
import { luk } from './kod.mjs';
import { bryly, grunt, ubierz } from '../../warsztat/sceny/bryly.mjs';
const L = lawice(3), LO = [-24, -1, -9], HI = [24, 21, 9];
const zwykly = (x, y, z) => D.relief(Math.max(D.box(x, y, z, 0, 8, 0, 13, 11, 3.6, .2), -Math.max(Math.min(Math.hypot(x, y - 7) - 8, Math.max(Math.abs(x) - 8, y - 7)), -9)), .3, 1, () => .3 * D.fbm(x * .7, y * .7, z * .7, 4));
const nowy = luk({ L, spek: spekania({ ziarno: 4, cof: .06, brak: .05 }) });
const kam = { z: [2, 2.2, 52], na: [0, 9.3, 0], pole: 30, az: 118, el: 22, mgla: .002 };
const mierz = async (lab, f) => { const M = ubierz(f, siatka(f, LO, HI, .34)), s = await bryly(lab, { ...kam, czesci: [{ M }], ziemia: null, tryb: 'sylwetka', licz: true, w: 500, h: 360, ss: 1 }), W = 500, Hh = 360, o = (x, y) => (x >= 0 && y >= 0 && x < W && y < Hh && s.d[(y * W + x) * 4] < .5 ? 1 : 0);
  // ziemia na wysokości y=0: wiersz, od którego liczymy
  const y0 = Math.round(180 + Math.atan2(0 - 2.2, 52) / 1 * 0 + ((0 - 2.2) / 52 - (9.3 - 2.2) / 52) / Math.tan(15 * Math.PI / 180) * 180); const bok = []; for (let y = y0 + 4; y < Hh; y++) { let a = -1, b = -1, c = -1, d = -1; for (let x = 0; x < W; x++) if (o(x, y)) { if (a < 0) a = x; d = x; } if (a < 0) break; let best = 0, st = -1; for (let x = a; x <= d; x++) { if (!o(x, y)) { if (st < 0) st = x; if (x - st > best) { best = x - st; b = st; c = x + 1; } } else st = -1; } bok.push([a, b, c, d, best > 6 ? best : 0]); }
  const n = bok.findIndex((r) => !r[4]), top = bok.length - n, nogi = bok.slice(0, Math.round(n * .5)).map((r) => Math.min(r[1] - r[0], r[3] - r[2])), noga = lab.srednia(nogi); let roz = 0, pole = 0; const xs = bok[Math.max(0, n - 3)], sr = (bok[2][1] + bok[2][2]) / 2; for (const r of bok.slice(0, n)) { const l = sr - r[1], p = r[2] - sr; roz += Math.abs(l - p); pole += l + p; }
  // proste odcinki obrysu: piony ściany i poziomy szczytu dłuższe niż 6% szerokości
  const kr = []; for (let x = bok[0][0]; x < bok[0][3]; x++) { let y = Hh - 1; while (y > 0 && !o(x, y)) y--; kr.push(y); } let pr = 0, st = 0; for (let i = 1; i <= kr.length; i++) if (i === kr.length || Math.abs(kr[i] - kr[st]) > 1) { if (i - st > 22) pr += i - st; st = i; } return [top / noga, 100 * 2 * roz / pole, 100 * pr / kr.length]; };
export default { pytanie: 'Czy łuk ma lekki zwornik na mocnych, nierównych filarach, a nie wygląda jak brama z klocków?', miary: [{ n: 'grubość zwornika względem filaru', j: '×', cel: '<', prog: .7 }, { n: 'niesymetria otworu', j: '%', cel: '>', prog: 12 }, { n: 'proste odcinki szczytu', j: '%', cel: '<', prog: 45 }], warianty: { 'klocek z dziurą': (lab) => mierz(lab, zwykly), 'przepis': (lab) => mierz(lab, nowy) },
  async obraz(lab) { const o = [], tK = plytka(256, 3); for (const [n, f] of [['klocek z dziurą', zwykly], ['przepis', nowy]]) o.push({ plik: (await bryly(lab, { ...kam, z: [9, 2, 47], na: [0, 8.6, 0], pole: 34, czesci: [{ M: ubierz(f, siatka(f, LO, HI, .26), { odc: odcienLawicy(L, .035) }), plask: .25 }], tek: { tK }, mat: 'uniform sampler2D tK;' + DWIE + BARWA_WARSTW + 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ Kam k=dwie(tK,p/4.5,m.N); m.alb=barwaWarstw(p,e,m.N.y)*mix(.72,1.25,k.t); m.N=pochyl(m.N,k.G,1.2); }', ziemia: grunt(() => 0, { r: 160, f }), h: 330 })).plik, podpis: n }); lab.arkusz(lab.dir + '/wynik.webp', o, { limit: 60000 }); } };
