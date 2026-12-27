// Zapowiedź: mały ruch przed dużym. Gracz nie płaci za nią opóźnieniem: na jego polecenie ruch główny rusza w tej samej klatce, a zapowiedź idzie wierzchem. Prawdziwe wyprzedzenie dostaje to, co gra zna z góry: lądowanie i zderzenie.
const { sqrt, exp, max, min, hypot } = Math, sstep = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// ile trwa zamach ciała wielkości m metrów: ćwierć jego naturalnego cyklu. Człowiek 0,28 s, posąg 30 m 1,1 s
export const zamach = (m) => .25 * 1.1 * sqrt(m / 1.8);
// Warstwa na polecenie gracza: 0 w chwili t = 0, szczyt po tau sekundach, potem gaśnie. Dodaj ją do pozy (przysiad, cofnięcie barków), nigdy do toru
export const wierzch = (t, tau = .08) => (t <= 0 ? 0 : t / tau * exp(1 - t / tau));
// Za ile sekund ciało lecące dotknie ziemi. p [x, y, s], v [x, y, s] m/s, ziemia(x, s) → wysokość, na której ląduje
export function doZiemi(p, v, ziemia, { g = 20, dalej = 1.2, krok = .05 } = {}) { let a = p[1] - ziemia(p[0], p[2]); if (a <= 0) return 0; for (let t = krok; t <= dalej; t += krok) { const b = p[1] + v[1] * t - g * t * t / 2 - ziemia(p[0] + v[0] * t, p[2] + v[2] * t); if (b <= 0) return t - krok * b / (b - a); a = b; } return Infinity; }
// Za ile sekund zderzenie z najbliższą rzeczą {x, s, r, y1}: bieg po prostej, r – suma promieni, y1 – jej wierzchołek
export function doRzeczy(p, v, rzeczy, { dalej = 1.2, g = 0 } = {}) { let n = Infinity; for (const e of rzeczy) { const dx = e.x - p[0], ds = e.s - p[2], vv = v[0] * v[0] + v[2] * v[2], b = (dx * v[0] + ds * v[2]) / vv; if (b < 0 || b > dalej + .3) continue; const d = hypot(dx - v[0] * b, ds - v[2] * b); if (d > e.r) continue; const t = max(0, b - sqrt(max(0, e.r * e.r - d * d) / vv)); if (t < n && t <= dalej && p[1] + v[1] * t - g * t * t / 2 < e.y1) n = t; } return n; }
// 0…1: jak bardzo ciało ma już być gotowe. T – ile sekund przed zdarzeniem zaczyna, pełna gotowość na jedną trzecią T przed
export const gotowosc = (zaIle, T = .45) => 1 - sstep(T * .33, T, zaIle);
