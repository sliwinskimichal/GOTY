// Łuk skalny: płetwa z ławic, w niej otwór o zarysie wiszącego łańcucha odwróconego do góry nogami. Zwornik cieńszy niż filary, całość niesymetryczna.
import { noise, fbm, sat, ss, hash, mix } from '../obiekty-pole-odleglosci/kod.mjs';
import { skala, lawice } from '../obiekty-skala-warstwy/kod.mjs';
// rozp – szerokość otworu przy ziemi, H – wysokość ściany, klucz – grubość zwornika, przes – przesunięcie szczytu, gr – pół grubości płetwy
export function luk({ L = lawice(3), rozp = 17, H = 19, klucz = 3.6, przes = -.14, gr = 3.2, ziarno = 1, spek = null } = {}) {
  const top = H - klucz, cx = przes * rozp, c = 1.15; // c – smukłość krzywej: im mniej, tym ostrzejszy szczyt
  const poly = (y) => { const t = sat((top - y) / top), a = Math.acosh(1 + t * (Math.cosh(1 / c) - 1)) * c; return a * rozp / 2; }; // połowa otworu na wysokości y
  const otwor = (x, y, z, w) => { const X = x - cx * ss(0, top, y), s = X < 0 ? 1.12 : .90, lej = 1 + .055 * Math.max(0, Math.abs(z) - gr * .35), yy = y + .9 * noise(x * .16 + 3, y * .16, z * .2 + ziarno); const p = poly(yy) * s * lej, q = Math.abs(X) - p, nach = top / rozp * 2.1 * Math.sqrt(sat((top - yy) / top)) + .25; // leje się szerzej ku licu
    let d = Math.max(q * nach / Math.hypot(1, nach), yy - top); d = Math.min(Math.max(q * .8, yy - top), 9); d += .55 * noise(x * .33, y * .30, z * .33 + 7) + (w ? w.wys * .55 * ss(-2, 1, y - top + 6) : 0); return d; };
  const blok = (q, x, y, z, w) => Math.max(spek ? spek(q, x, y, z, w) : q, -otwor(x, y, z, w));
  const f = skala({ L, H, R: gr * 1.5, ziarno, wydl: 3.9, sciany: 7, filary: .55, blok, upad: .035 }), g0 = 1; // grzbiet nad otworem lekko zapadnięty, po jednej stronie wyższy
  return (x, y, z) => { const obn = 2.4 * ss(.15, 1, x / rozp + .35) + .9 * noise(x * .13, ziarno, 2) + klucz * .16 * ss(rozp * .5, 0, Math.abs(x - cx)); return Math.max(f(x, y, z), (y + obn - H) * .7 * g0 - .25 * fbm(x * .6, y * .6, z * .6, 3)); }; }
