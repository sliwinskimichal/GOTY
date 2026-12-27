// Stanowisko do ekranów: prawdziwa strona w przeglądarce, kroje i kadry z gry, pomiar kontrastu, pól dotyku i czasu czytania.
// Telefon 6,5 cala, 412 × 915 px CSS, szerokość 67,8 mm: 1 px CSS = 0,1646 mm.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { lab } from '../lab.mjs';
const TU = path.dirname(fileURLToPath(import.meta.url)), GRA = path.resolve(TU, '../../../sandworm/src'), b64 = (p) => fs.readFileSync(p).toString('base64');
export const MM = .1646, OPIS = JSON.parse(fs.readFileSync(path.join(TU, 'ekrany/opis.json'), 'utf8'));
export const tlo = (n) => `data:image/webp;base64,${b64(path.join(TU, 'ekrany', n + '.webp'))}`;
let kr = null; export const KROJE = () => kr || (kr = [['Arsenal SC', 400, 'ArsenalSC-Regular'], ['National Park', 400, 'NationalPark-Regular'], ['National Park', 700, 'NationalPark-Bold']].map(([f, w, p]) => `@font-face{font-family:'${f}';font-weight:${w};src:url(data:font/ttf;base64,${b64(path.join(GRA, 'fonts', p + '.ttf'))})}`).join(''));
export const kroj = (n) => fs.readFileSync(path.join(GRA, 'fonts', n + '.ttf')); // np. 'ArsenalSC-Regular'
export const PAGE = () => fs.readFileSync(path.join(GRA, 'page.html'), 'utf8').replace(/<title>[\s\S]*?<!--BODY-->/, '').replace(/<script>[\s\S]*$/, '');
export const STYL = () => fs.readFileSync(path.join(GRA, 'style.css'), 'utf8').replace(/@font-face\{[^}]*\{\{[^}]*\}\}[^}]*\}/g, '');
// strona z tłem; html trafia nad obraz. dzis: true dokłada dzisiejszy arkusz stylów gry
export async function ekran({ w = 412, h = 915, dpr = 1, obraz = null, html = '', css = '', dzis = false, tel = true, spokoj = false } = {}) {
  const p = await lab.strona(w, h, { dpr, tel, spokoj }); await p.setContent(`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>${KROJE()}${dzis ? STYL() : `*{box-sizing:border-box;margin:0}html,body{height:100%;overflow:hidden;background:#160c07}body{font:400 17px/1.35 'National Park',sans-serif;color:#f8ecd6}button{font:inherit;color:inherit;border:0;background:none}[hidden]{display:none!important}`}#tlo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}${css}</style>${obraz ? `<img id=tlo src="${obraz.startsWith('data:') ? obraz : tlo(obraz)}">` : ''}${html}`);
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([400, 700].map((w) => document.fonts.load(`${w} 20px "National Park"`, 'aąż')).concat(document.fonts.load('40px "Arsenal SC"', 'Pż'))); const i = document.getElementById('tlo'); if (i) await i.decode(); }); return p;
}
// PNG 8 bitów z przeglądarki → { w, h, d: RGB }
export function png(b) { let i = 8, w = 0, h = 0, k = 3; const z = []; while (i < b.length) { const n = b.readUInt32BE(i), t = b.toString('latin1', i + 4, i + 8), d = b.subarray(i + 8, i + 8 + n); if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); k = d[9] === 6 ? 4 : 3; } else if (t === 'IDAT') z.push(d); i += 12 + n; } const r = zlib.inflateSync(Buffer.concat(z)), s = w * k, o = new Uint8Array(w * h * 3), a = new Uint8Array(s), c = new Uint8Array(s); for (let y = 0; y < h; y++) { const f = r[y * (s + 1)], q = y * (s + 1) + 1; for (let x = 0; x < s; x++) { const L = x >= k ? c[x - k] : 0, U = a[x], C = x >= k ? a[x - k] : 0; let v = r[q + x]; if (f === 1) v += L; else if (f === 2) v += U; else if (f === 3) v += (L + U) >> 1; else if (f === 4) { const e = L + U - C, pa = Math.abs(e - L), pb = Math.abs(e - U), pc = Math.abs(e - C); v += pa <= pb && pa <= pc ? L : pb <= pc ? U : C; } c[x] = v; } for (let x = 0; x < w; x++) for (let j = 0; j < 3; j++) o[(y * w + x) * 3 + j] = c[x * k + j]; a.set(c); } return { w, h, d: o }; }
export const foto = async (p, o = {}) => png(await p.screenshot({ type: 'png', timeout: 60000, ...o }));
const lin = Float32Array.from({ length: 256 }, (_, i) => (i /= 255) <= .04045 ? i / 12.92 : ((i + .055) / 1.055) ** 2.4);
export const jasnosc = (r, g, b) => .2126 * lin[r] + .7152 * lin[g] + .0722 * lin[b];
export const stosunek = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
// Kontrast napisu na prawdziwym tle: barwa liter wobec pierścienia 2 px CSS wokół nich, razem z cieniem pod napisem.
export async function kontrast(p, sel) {
  const A = await foto(p), st = await p.addStyleTag({ content: `${sel}{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important}` }), B = await foto(p); await st.evaluate((e) => e.remove());
  const E = await p.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length && e.textContent.trim()).map((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e), k = c.color.match(/[\d.]+/g).map(Number); return { t: e.textContent.trim().slice(0, 40), x: r.x, y: r.y, w: r.width, h: r.height, k, px: parseFloat(c.fontSize), gruby: +c.fontWeight >= 700 }; }), sel), f = A.w / (await p.evaluate(() => innerWidth)), R = Math.max(1, Math.round(2 * f));
  return E.map((e) => { const x0 = Math.max(0, Math.floor(e.x * f) - R), y0 = Math.max(0, Math.floor(e.y * f) - R), x1 = Math.min(A.w, Math.ceil((e.x + e.w) * f) + R), y1 = Math.min(A.h, Math.ceil((e.y + e.h) * f) + R), W = x1 - x0, H = y1 - y0, m = new Uint8Array(W * H); let n = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = ((y + y0) * A.w + x + x0) * 3, d = Math.abs(A.d[i] - B.d[i]) + Math.abs(A.d[i + 1] - B.d[i + 1]) + Math.abs(A.d[i + 2] - B.d[i + 2]); if (d > 90) { m[y * W + x] = 1; n++; } } const L = jasnosc(...e.k.slice(0, 3).map(Math.round)), v = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (m[y * W + x]) continue; let q = 0; for (let j = -R; j <= R && !q; j++) for (let i = -R; i <= R && !q; i++) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < W && Y < H && m[Y * W + X]) q = 1; } if (!q) continue; const i = ((y + y0) * A.w + x + x0) * 3; v.push(stosunek(L, jasnosc(B.d[i], B.d[i + 1], B.d[i + 2]))); } v.sort((a, b) => a - b); const cel = e.px >= 24 || (e.gruby && e.px >= 18.66) ? 3 : 4.5; return { ...e, n, p5: v[Math.floor(v.length * .05)] || 0, sr: v[v.length >> 1] || 0, cel, zle: v.length ? v.filter((q) => q < cel).length / v.length * 100 : 100 }; }); }
export const pudla = (p, sel) => p.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map((e) => { const r = e.getBoundingClientRect(); return { id: e.id, t: e.textContent.trim().slice(0, 30), x: r.x, y: r.y, w: r.width, h: r.height }; }), sel);
// Palec: rozrzut dobrany tak, żeby kwadrat 9,6 mm chybiał w 2–3%, a 7,7 mm w 8% (Parhi i in. 2006: od 9,6 mm błędy przestają maleć). Pośpiech w grze: 2,8 mm.
export const PALEC = { spokojnie: 1.9 / MM, wPospiechu: 2.8 / MM };
const erf = (x) => { const t = 1 / (1 + .3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; }, cz = (a, b, s) => .5 * (erf(b / (s * Math.SQRT2)) - erf(a / (s * Math.SQRT2)));
// szansa (0…1), że dotyk celowany w (x, y) trafi w prostokąt
export const trafi = (r, x, y, s = PALEC.spokojnie) => cz(r.x - x, r.x + r.w - x, s) * cz(r.y - y, r.y + r.h - y, s);
// Kciuk jednej ręki: łatwo do ok. 60 mm od stawu przy dolnym rogu, dalej trzeba przechwycić telefon. Zwraca odległość w mm (gorsza z rąk: prawa, lewa)
export const siega = (x, y, w = 412, h = 915) => Math.max(Math.hypot(w * 1.02 - x, h * .93 - y), Math.hypot(-w * .02 - x, h * .93 - y)) * MM;
// Czytanie po polsku: ok. 175 słów na minutę (uczniowie liceum, Moździerz) = 343 ms na słowo; pierwsze spojrzenie 250 ms
export const CZYTANIE = 343, slowa = (t) => t.trim().split(/\s+/).filter((s) => /[\p{L}\d]/u.test(s)).length, czytaj = (t) => 250 + slowa(t) * CZYTANIE;
