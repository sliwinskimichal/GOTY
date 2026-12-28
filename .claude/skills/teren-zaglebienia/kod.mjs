// Ile nieba widać z danego miejsca, policzone raz przy starcie z tych samych przejazdów co dalekie cienie. Zmienia się powoli, więc wystarczy oczko 32 m i jeden bajt.
import { horyzont } from '../teren-cien-terenu/kod.mjs';
// światło z pasa nieba między kątem o tangensie T a zenitem, w jednym kierunku; g i w: normalna w poziomie wzdłuż tego kierunku i w pionie
const pas = (T, g, w) => { const q = 1 / (1 + T * T); return .5 * g * (Math.PI / 2 - Math.atan(T) - T * q) + .5 * w * q; };
// Część światła nieba, która dochodzi do pochylonego gruntu (gx, gs: nachylenia), gdy w kierunkach kier ([sin, cos] azymutu) widać przeszkody o tangensach kąta tan. 1: tyle, ile dostaje taki sam stok bez sąsiadów
export function ileNieba(tan, gx, gs, kier) {
  const l = 1 / Math.hypot(gx, 1, gs); let w = 0, c = 0;
  for (let i = 0; i < kier.length; i++) { const g = -(gx * kier[i][0] + gs * kier[i][1]) * l, styczna = -g / l; w += pas(Math.max(styczna, tan[i]), g, l); c += pas(styczna, g, l); }
  return w / c;
}
// Mapa dla wielkich form (wysokości W, nx × ns, oczko kx na ks metrów): Uint8Array, 255 = całe niebo. ile: liczba kierunków
export function niebo(W, nx, ns, kx, ks, ile = 8) {
  const kier = Array.from({ length: ile }, (_, i) => (i + .5) / ile * 2 * Math.PI), H = kier.map((a) => horyzont(W, nx, ns, kx, ks, a)), K = kier.map((a) => [Math.sin(a), Math.cos(a)]), o = new Uint8Array(nx * ns), t = new Array(ile).fill(0);
  for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) { const a = j * nx + i, b = i ? a - 1 : a, c = i < nx - 1 ? a + 1 : a, d = j ? a - nx : a, e = j < ns - 1 ? a + nx : a; for (let q = 0; q < ile; q++) t[q] = H[q][a]; o[a] = Math.round(255 * ileNieba(t, (W[c] - W[b]) / ((c - b) * kx), (W[e] - W[d]) / ((e - d) / nx * ks), K)); }
  return o;
}
// Dolinki średnich wydm, których mapa nie zna: na dnie ubywa do 8 % nieba. h: wysokość średniej wydmy w tym miejscu (0: dno), m: ile jej wpuszczono (0…1). Obie liczby są już policzone, więc nic nie trzeba czytać
export const dolinki = (h, m) => 1 - .08 * m * Math.max(0, 1 - h / 5);
export const GLSL = `float dolinki(float h,float m){return 1.-.08*m*max(0.,1.-h*.2);}`;
