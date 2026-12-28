// Co gracz odczyta kątem oka, nie odrywając wzroku od trasy: wskaźnik wycięty z prawdziwej strony kładziony jest na kadrach z jazdy, a model oka (oko.mjs) zgaduje, w którym jest stanie.
// Ostrość spada z odległością od środka wzroku (Anstis 1974: najmniejsza czytelna litera 0,046·E − 0,031 stopnia), więc wskaźnik oddalony o E stopni widać tak, jakby był mniejszy.
import { ekran, foto } from './ekran.mjs';
import { warstwy, trafne, OKO } from './oko.mjs';
export const skalaOka = (E) => (.046 * E - .031) / (.046 * 6 - .031);
const naL = (w, h, f) => { const d = new Float32Array(w * h * 4); for (let i = 0; i < w * h; i++) { const q = f(i); d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = q[2]; } d.w = w; d.h = h; return warstwy(d); };
let S = null; const strona = async () => S || (S = await ekran({ w: 440, h: 932, html: '<div id=x style="position:absolute;left:0;top:0;overflow:hidden"></div>' }));
export const zamknij = async () => { if (S) { await S.context().close(); S = null; } };
// kawałek strony (html z własnym stylem) w w × h px CSS → {w, h, L: 3 warstwy, m: krycie}. Krycie wychodzi z dwóch zdjęć: na czarnym i na białym tle
export async function wytnij(html, w, h) { const p = await strona(), z = async (t) => { await p.evaluate(([html, w, h, t]) => { document.body.style.background = t; const x = document.getElementById('x'); x.style.width = w + 'px'; x.style.height = h + 'px'; x.innerHTML = html; }, [html, w, h, t]); return foto(p, { clip: { x: 0, y: 0, width: w, height: h } }); }, C = await z('#000'), B = await z('#fff'), m = new Float32Array(w * h); for (let i = 0; i < w * h; i++) m[i] = 1 - ((B.d[i * 3] - C.d[i * 3]) + (B.d[i * 3 + 1] - C.d[i * 3 + 1]) + (B.d[i * 3 + 2] - C.d[i * 3 + 2])) / 765; return { ...naL(w, h, (i) => [0, 1, 2].map((c) => (m[i] > .004 ? Math.min(1, C.d[i * 3 + c] / 255 / m[i]) : 0))), m }; }
const TLA = new Map();
// prostokąt [x, y, w, h] z każdego kadru jako tło
export async function tla(nazwy, [x, y, w, h]) { const W = []; for (const n of nazwy) { if (!TLA.has(n)) { const p = await ekran({ obraz: n }); TLA.set(n, await foto(p)); await p.context().close(); } const k = TLA.get(n); W.push(naL(w, h, (i) => { const j = ((y + Math.floor(i / w)) * k.w + x + i % w) * 3; return [k.d[j] / 255, k.d[j + 1] / 255, k.d[j + 2] / 255]; })); } return W; }
// klasy: [[wycinek, …odmiany], …]; E – ile stopni od środka wzroku. Zwraca {p: % trafnych, M: macierz pomyłek, blad: średnia pomyłka w stopniach skali}
export function katem(klasy, tla, E, o = {}) { const h = klasy[0][0].h, r = trafne(klasy, tla, h, h / skalaOka(E), o); let b = 0, n = 0; r.M.forEach((w, i) => w.forEach((v, j) => { b += v * Math.abs(i - j); n += v; })); return { ...r, blad: b / n }; }
export { OKO };
