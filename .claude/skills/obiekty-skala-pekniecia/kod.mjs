// Spękania zgodne z ułożeniem skały: w każdej ławicy osobne, w odstępach bliskich jej grubości, kończą się na granicy warstwy.
import { hash, sat } from '../obiekty-pole-odleglosci/kod.mjs';
const kres = (i, k) => i + (hash(i, k) - .5) * .72; // nierówne odstępy
const pole = (u, k) => { let i = Math.floor(u); if (u < kres(i, k)) i--; else if (u >= kres(i + 1, k)) i++; const a = u - kres(i, k), b = kres(i + 1, k) - u; return a < b ? [i, a, i] : [i, b, i + 1]; }; // [numer bloku, odległość do spękania, numer spękania]
// wersja do obiekty-skala-warstwy: q – odległość od ściany ławicy, w – ławica; dzieli ją na bloki, cofa je nierówno, niektóre wyjmuje
export const spekania = ({ ziarno = 1, odstep = 1.1, cof = .10, brak = .09, szcz = .16 } = {}) => (q, x, y, z, w) => {
  if (q > 1.8 || q < -3.4 || w.g < .3) return q; const s = Math.max(.5, Math.min(3.2, w.g * odstep)) * (.85 + .3 * w.odc), a = .35 + (hash(w.nr, 7) - .5) * .9, c = Math.cos(a), n = Math.sin(a), K = w.nr * 5 + ziarno * 977; // dwa kierunki spękań, prawie prostopadłe
  const [iu, du, bu] = pole((x * c + z * n) / s, K), [jv, dv, bv] = pole((z * c - x * n + .12 * (x * c + z * n)) / s, K + 1), t = sat(w.tw * 1.4), h = hash(iu * 57 + jv * 131 + K, 12), ot = (b, k) => { const v = hash(b, k); return v < .42 ? .25 : v < .85 ? .7 : 1.9; }; // spękania: zamknięte, wąskie, rozwarte
  let o = q + (h - .5) * 2 * cof * Math.min(1.8, w.g) * t; if (hash(iu * 13 + jv * 71 + K, 13) < brak * t) o += .5 * Math.min(1.6, w.g); // brakujący blok
  const gl = Math.max(szcz * ot(bu, K + 2) - du * s, szcz * ot(bv, K + 3) - dv * s) * t; return Math.max(o, o + gl * 1.6 > o ? Math.min(gl, gl * .8 + (o + .9) * .35) : o); }; // szczelina zwęża się w głąb
