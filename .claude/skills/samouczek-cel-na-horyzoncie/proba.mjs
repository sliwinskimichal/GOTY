// Dwanaście prawdziwych kadrów z całej trasy, od trzeciej sekundy do ostatniego aktu. Cel rysowany za plecami gotowej sceny, więc wydmy, ruiny, pył i burza zasłaniają go tak samo jak w grze.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lab } from '../../warsztat/lab.mjs';
import { MIEJSCA, W, H, kamera, piksele, zNiebem } from '../../warsztat/sceny/niebo.mjs';
import { GLSL, wysokosc } from './kod.mjs';
const KONIEC = 14000, AKTY = [0, 2400, 5600, 8800, 11800, 14000];
const RAMA = GLSL + `
uniform float uH,uAz,uKon,uSw,uPyl;
vec3 niebo(vec3 c,vec3 d){float az=atan(d.x,-d.z)-uAz,el=atan(d.y,length(d.xz));vec3 q=wrota(c,az,el,uH,clamp(uS/14000.,0.,1.),vec3(1.,.74,.42)*uSw,uPyl);return mix(c,q,uKon);}`;
const burza = (s) => +(s > 8800 && s < 11700);
const cel = (i) => { const K = kamera(i); return Math.atan2(K.wrota[0] - K.oko[0], KONIEC + 2600 - K.oko[2]); };
const Hpersp = (s) => 1.05 * 1700 / (KONIEC + 1700 - s);
// wariant: (i) → { h: wysokość celu w radianach, obraz: Float32 RGBA od dołu albo Uint8 od góry }
export const WARIANTY = {
  'zwykła wersja (prawdziwa odległość i mgła)': { h: Hpersp, rys: (i, q) => zNiebem(i, RAMA, { u: { uH: Hpersp(MIEJSCA[i]), uAz: cel(i), uKon: Math.exp(-(KONIEC - MIEJSCA[i]) / 7000), uSw: 0, uPyl: 0 }, ...q }) },
  'dziś w grze': { h: (s) => .2 * 5460 / Math.max(KONIEC - s + 2600, 1700), rys: null },
  'stała wielkość (namalowany na niebie)': { h: () => .22, rys: (i, q) => zNiebem(i, RAMA, { u: { uH: .22, uAz: cel(i), uKon: 1, uSw: 1, uPyl: 0 }, ...q }) },
  przepis: { h: (s) => wysokosc(s / KONIEC), rys: (i, q) => zNiebem(i, RAMA, { u: { uH: wysokosc(MIEJSCA[i] / KONIEC), uAz: cel(i), uKon: 1, uSw: 1, uPyl: burza(MIEJSCA[i]) }, ...q }) },
};
const lin = (v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), ok = (r, g, b) => lab.o.oklab(lin(r), lin(g), lin(b)), rozn = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 100;
const zPliku = (d) => (x, y) => { const j = (y * W + x) * 4; return ok(d.dane[j] / 255, d.dane[j + 1] / 255, d.dane[j + 2] / 255); };
async function kadr(k, i) { if (!WARIANTY[k].rys) return zPliku(await piksele(`niebo-${i}-dzis`)); const d = await WARIANTY[k].rys(i, {}); return (x, y) => { const j = ((H - 1 - y) * W + x) * 4; return ok(d[j], d[j + 1], d[j + 2]); }; }
// Co z celu widać w kadrze: pole i wysokość widocznej części w px CSS, średnia różnica barwy od kadru bez celu (OKLab × 100)
export async function widac(k, i) {
  const A = await kadr(k, i), B = zPliku(await piksele('niebo-' + i)), m = (await piksele(`niebo-${i}-m`)).dane, DO = Math.round(H * .62), D = new Float32Array(W * H), a = new Array(W * DO), b = new Array(W * DO);
  for (let y = 0; y < DO; y++) for (let x = 0; x < W; x++) { const j = y * W + x; a[j] = A(x, y); b[j] = B(x, y); D[j] = rozn(a[j], b[j]); }
  D.w = W; D.h = H; const G = lab.o.rozmyj(D, 2); let pole = 0, y0 = H, y1 = 0, suma = 0; for (let y = 0; y < DO; y++) for (let x = 0; x < W; x++) { const v = G[y * W + x]; if (v > 4) { pole++; suma += v; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  // zarys ruin i wydm na tle nieba: ile kolumn z wyraźną krawędzią straciło ją przez cel
  let kr = 0, zgasly = 0; for (let x = 1; x < W - 1; x++) for (let y = 4; y < DO - 4; y++) if (m[((y - 2) * W + x) * 4] > 230 && m[((y + 2) * W + x) * 4] < 25 && m[(y * W + x) * 4] <= 128 && m[((y - 1) * W + x) * 4] > 128) { const g = (q) => rozn(q[(y - 3) * W + x], q[(y + 3) * W + x]); if (g(b) >= 8) { kr++; if (g(a) < 6) zgasly++; } }
  return { pole, wys: pole ? y1 - y0 : 0, kontrast: pole ? suma / pole : 0, kr, zgasly };
}
export const jasny = (q) => q.pole >= 300 && q.wys >= 19;
export async function zmierz(k) { const w = []; for (let i = 0; i < 12; i++) w.push(await widac(k, i)); const h = AKTY.map(WARIANTY[k].h), r = h.slice(1).map((v, i) => v / h[i] - 1), s = (n) => w.reduce((q, v) => q + v[n], 0); return { w, miejsca: w.filter(jasny).length / 12 * 100, wzrost: Math.min(...r) * 100, pierwszy: MIEJSCA[w.findIndex(jasny)] ?? null, zgasly: s('zgasly') / s('kr') * 100 }; }
export default {
  pytanie: 'Czy z każdego miejsca trasy widać, dokąd się jedzie, i czy widać, że jest bliżej?',
  miary: [{ n: 'miejsca trasy, z których widać cel', j: '%', cel: '>', prog: 90 }, { n: 'najmniejszy przyrost wielkości celu w ciągu aktu', j: '%', cel: '>', prog: 25 }, { n: 'gdzie widać go po raz pierwszy', j: 'm trasy', cel: '<', prog: 500 }, { n: 'zarysy ruin, które cel zgasił', j: '%', cel: '<', prog: 6 }],
  warianty: Object.fromEntries(Object.keys(WARIANTY).map((k) => [k, async () => { const q = await zmierz(k); return [q.miejsca, q.wzrost, q.pierwszy, q.zgasly]; }])),
  // te same trzy miejsca trasy: dzisiaj i z celem z przepisu
  async obraz(lab) { const L = [], ek = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../warsztat/sceny/ekrany'); for (const [k, n] of [['dziś w grze', 'dziś'], ['przepis', 'przepis']]) for (const i of [1, 5, 10]) L.push({ plik: WARIANTY[k].rys ? await WARIANTY[k].rys(i, { rysuj: true }) : path.join(ek, `niebo-${i}-dzis.webp`), podpis: `${n}, ${MIEJSCA[i]} m` }); return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 230, kol: 3, limit: 88000 }); },
};
