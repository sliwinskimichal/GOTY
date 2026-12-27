// Próba: ta sama lina w dwudziestu ustawieniach dłoni i haka. Zwis z suwaka, parabola, przepis (krzywa łańcuchowa stałej długości).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { rura, scal } from '../obiekty-szkielet-olbrzyma/kod.mjs';
import { lina, Lina } from './kod.mjs';
const L0 = 6, los = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
const PARY = Array.from({ length: 20 }, () => { const D = L0 * (.62 + .375 * los()), a = [0, 1.2 + .4 * los(), 0], k = -.35 + .3 * los(), b = (los() - .5) * .5; return [a, [a[0] + D * Math.sin(b), a[1] + D * Math.sin(k), a[2] + D * Math.cos(k) * Math.cos(b)]]; });
const dl = (P) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]); return s; };
const luk = (a, b, zw, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return a.map((v, k) => v + (b[k] - v) * t - (k === 1 ? 4 * zw * t * (1 - t) : 0)); });
const D = (a, b) => Math.hypot(...a.map((v, i) => b[i] - v));
// pierwsza wersja gry: zwis od 2 do 50 cm zależnie od umownego napięcia; druga: parabola z przybliżenia na małe zwisy
const suwak = (a, b) => luk(a, b, .02 + .48 * (1 - Math.min(1, D(a, b) / L0))), parabola = (a, b) => { const d = D(a, b); return luk(a, b, d * Math.sqrt(Math.max(0, 3 / 8 * (L0 / d - 1)))); };
const blad = (f) => { let m = 0; for (const [a, b] of PARY) { const P = f(a, b), k = P[P.length - 1]; m = Math.max(m, Math.abs(dl(P) / Math.max(L0, D(a, b)) - 1) * 100 + D(k, b) * 100); } return m; };
// szarpnięcie: ile sekund lina drga po napięciu i o ile zmienia długość w czasie dziesięciu sekund jazdy
function jazda() { const l = new Lina(L0); let m = 0, dr = 0; for (let i = 0; i < 600; i++) { const t = i / 60, a = [0, 1.3 + .1 * Math.sin(t * 7), 0], b = [.4 * Math.sin(t * .7), .3, 5.75 + .28 * Math.sin(t * 1.9)], P = l.krok(a, b, 1 / 60, [0, 0, -24]); m = Math.max(m, Math.abs(dl(P) / Math.max(L0, D(a, b)) - 1) * 100); if (l.A > .004) dr++; } return [m, dr / 60]; }
export default {
  pytanie: 'Czy lina między dłonią a hakiem zachowuje swoją długość, kiedy jeździec się zbliża, oddala i skręca?',
  miary: [{ n: 'największy błąd długości w 20 ustawieniach', j: '%', cel: '<', prog: 1 }, { n: 'błąd długości w czasie jazdy z wiatrem i drganiem', j: '%' }, { n: 'drganie po szarpnięciach', j: 's na 10 s' }],
  warianty: { 'zwykła wersja': async () => [blad(suwak), 0, 0], 'parabola na mały zwis': async () => [blad(parabola), 0, 0], przepis: async () => [blad((a, b) => lina(a, b, L0, { n: 24 })), ...jazda()] },
  async obraz(lab) { const o = [], h = [0, .35, 5.2]; for (const [podpis, f] of [['suwak: ta sama lina ma 5 długości', suwak], ['przepis: jedna długość', (a, b) => lina(a, b, L0, { n: 24 })], ['przepis z wiatrem 24 m/s', (a, b) => lina(a, b, L0, { n: 24, wiatr: [7, 0, -24] })]]) { const M = scal([[0, 1.5, .9], [0, 1.5, 0], [0, 1.4, -.45], [0, 1.25, -.72]].map((a, i) => rura(f([(i - 1.5) * 1.1, a[1], a[2]], [(i - 1.5) * 1.1, h[1], h[2]]), () => [.022, .022], { n: 8, k: 1 }))); o.push({ plik: (await bryly(lab, { czesci: [{ M, miejsca: [kopia(0, 0, 0)] }], ziemia: grunt(() => -.9, { r: 20, n: 60 }), mat: 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ m.alb=vec3(.10,.07,.045); m.szor=.9; }', z: [-7.5, 2.6, 1.2], na: [0, .55, 2.5], pole: 38, az: 60, el: 34, w: 400, h: 260, ss: 3, mgla: .002 })).plik, podpis }); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 400, kol: 3 }); },
};
