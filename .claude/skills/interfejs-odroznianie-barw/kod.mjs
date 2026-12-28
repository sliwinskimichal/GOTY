// Czy dwa stany różnią się także dla osoby, która nie odróżnia czerwieni od zieleni albo niebieskiego od żółtego.
// Macierze Viénot 1999 (protan, deutan) i Brettel 1997 (tritan) z libDaltonLens, domena publiczna. Liczby 0…255 w sRGB.
const lin = (v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, srgb = (v) => 255 * Math.max(0, Math.min(1, v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055));
const V = { protan: [.11238, .88762, 0, .11238, .88762, 0, .00401, -.00401, 1], deutan: [.29275, .70725, 0, .29275, .70725, 0, -.02234, .02234, 1] }, T1 = [1.01277, .13548, -.14826, -.01243, .86812, .14431, .07589, .805, .11911], T2 = [.93678, .18979, -.12657, .06154, .81526, .1232, -.37562, 1.12767, .24796];
export const TYPY = ['zwykle', 'protan', 'deutan', 'tritan']; // protan i deutan: ok. 2% mężczyzn w pełnej postaci, ok. 8% z łagodnymi
const mnoz = (m, r, g, b) => [m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b];
// liniowe RGB 0…1 → to samo oczami danego typu
export const oczami = (typ, r, g, b) => (typ === 'zwykle' ? [r, g, b] : mnoz(V[typ] || (.03901 * r - .02788 * g - .01113 * b >= 0 ? T1 : T2), r, g, b)).map((v) => Math.max(0, Math.min(1, v)));
export const barwa = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); // '#rrggbb'
export const widzi = (typ, h) => '#' + oczami(typ, ...barwa(h).map(lin)).map((v) => Math.round(srgb(v)).toString(16).padStart(2, '0')).join('');
export function oklab(r, g, b) { const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; }
// różnica dwóch barw: jasność i całość (Oklab), najgorszy typ widzenia
export function roznica(a, b, typy = TYPY) { let w = { d: 9 }; for (const typ of typy) { const [p, q] = [a, b].map((h) => oklab(...oczami(typ, ...barwa(h).map(lin)))), d = Math.hypot(...p.map((v, i) => v - q[i])); if (d < w.d) w = { typ, d, jasnosc: Math.abs(p[0] - q[0]) }; } return w; }
// pary: { nazwa: [barwa stanu A, barwa stanu B] } → te, których nie da się odróżnić samą barwą; dla nich potrzebny jest kształt, długość albo ruch
export const slabe = (pary, min = .2) => Object.entries(pary).map(([n, [a, b]]) => ({ n, ...roznica(a, b) })).filter((q) => q.d < min);
// drugi sygnał obok barwy: gruba ciemna ramka. Działa w słońcu i przy każdym typie widzenia, bo zmienia kształt; wybory: selektory stanów alarmowych
export const drugi = (wybory, px = 6) => `${wybory.map((w) => w + ':not(.trafiony)').join(',')}{box-shadow:0 0 0 ${px}px #1c0c03}`;
