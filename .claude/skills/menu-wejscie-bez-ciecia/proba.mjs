// Próba liczbowa: kamera od tytułu do jazdy na telefonie pionowo. Wzory dzisiejszego wejścia przepisane z gry, kamera jazdy stoi 17 m za postacią, 10,6 m nad nią i patrzy 34 m przed nią.
import { Wejscie, rowno } from './kod.mjs';
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, L = (a, b, t) => a + (b - a) * t, l3 = (a, b, t) => a.map((v, i) => L(v, b[i], t)), DT = 1 / 120;
const A = { oko: [Math.sin(.42) * 10.6, 1.35, Math.cos(.42) * 10.6], na: [0, 3.1, 0], pole: 1.02 }, B = { oko: [3.2, 10.6, -17], na: [-1.3, 2.6, 34], pole: 1.2 };
// → funkcja czasu dająca { oko, na, pole, ster }
const dzis = () => (T) => { const an = L(.42, 2.72, ss(.7, 3.7, T)), k = ss(.8, 3.4, T), d = L(10.6, 19, k), h = L(1.15, 5.4, k), q = ss(.6, 2.6, T), oko = l3(A.oko, [Math.sin(an) * d, h, Math.cos(an) * d], q), na = l3(A.na, [0, 1.4 + k, k * 16], q), z = ss(0, 1, 1 - Math.min(1, Math.max(0, (T - 2.7) / 1.6))); trzymaj(oko, na, L(A.pole, 1.02, k)); return { oko: l3(B.oko, oko, z), na: l3(B.na, na, z), pole: L(B.pole, L(A.pole, 1.02, k), z), ster: T > 2.6 }; };
// zabezpieczenie z gry: w wąskim kadrze kamera obraca się tak, żeby postać nie uciekła za boczną krawędź
function trzymaj(e, n, pole) { const lm = Math.atan(Math.tan(pole / 2) * 412 / 915) * .6, ya = Math.atan2(n[0] - e[0], n[2] - e[2]); let d = Math.atan2(-e[0], -e[2]) - ya; d = Math.atan2(Math.sin(d), Math.cos(d)); const w = Math.abs(d) - lm; if (w > 0) { const y = ya + Math.sign(d) * w, l = Math.hypot(n[0] - e[0], n[2] - e[2]); n[0] = e[0] + Math.sin(y) * l; n[2] = e[2] + Math.cos(y) * l; } }
const ciecie = () => (T) => (T < .33 ? { ...A, ster: false } : { ...B, ster: T > .72 });
const nowe = () => { const w = new Wejscie(A, B); let t = 0, o = w.krok(0, B); return (T) => { while (t + 1e-9 < T) { o = w.krok(DT, B); t += DT; } return o; }; };
const wer = (c) => { const v = c.na.map((q, i) => q - c.oko[i]), d = Math.hypot(...v); return v.map((q) => q / d); }, katy = (a, b) => Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])) * 180 / Math.PI;
// gdzie na ekranie jest postać (punkt 1 m nad stopami): −1…1
const naEkran = (c, p = [0, 1, 0]) => { const f = wer(c), r = [-f[2], 0, f[0]], d = Math.hypot(...r), R = r.map((v) => v / d), U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], v = p.map((q, i) => q - c.oko[i]), z = v[0] * f[0] + v[1] * f[1] + v[2] * f[2], t = Math.tan(c.pole / 2); return [(v[0] * R[0] + v[2] * R[2]) / z / t * 915 / 412, (v[0] * U[0] + v[1] * U[1] + v[2] * U[2]) / z / t, z]; };
export const tor = (f, ile = 5) => { const o = []; for (let t = 0; t <= ile; t += DT) o.push(f(t)); return o; };
function ocen(f) { const K = tor(f), n = K.length; let ster = 0; while (ster < n && !K[ster].ster) ster++; let v = 0, skok = 0, poza = 0, ob = 0; const w = K.map((c) => katy(wer(c), wer(K[Math.min(n - 1, K.indexOf(c) + 1)]))); for (let i = 0; i < n - 1; i++) { v = Math.max(v, w[i] / DT); skok = Math.max(skok, w[i]); const e = naEkran(K[i]); if (e[2] < .5 || Math.abs(e[0]) > .85 || Math.abs(e[1]) > .9) poza++; } let kon = n - 1; while (kon > 0 && katy(wer(K[kon - 1]), wer(K[n - 1])) < 1) kon--; return [ster * DT, skok, v > 5000 ? null : v, poza / n * 100 * (n * DT) / Math.max(DT, kon * DT), kon * DT]; }
export const WAR = { 'zwykła wersja': dzis, 'ściemnienie i cięcie': ciecie, przepis: nowe };
export default {
  pytanie: 'Jak przejść z tytułu do jazdy bez cięcia i oddać ster wcześniej, nie kręcąc kamerą za szybko?',
  miary: [{ n: 'czas od dotknięcia do działającego steru', j: 's', cel: '<', prog: 2 }, { n: 'największy skok kierunku patrzenia między klatkami', j: '°', cel: '<', prog: 3 }, { n: 'najszybszy obrót kamery', j: '°/s', cel: '<', prog: 130 }, { n: 'czas z postacią poza kadrem', j: '% wejścia' }, { n: 'kamera dojechała na miejsce', j: 's' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, async () => ocen(f())])),
};
