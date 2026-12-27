// Próba: minuta po krętej trasie. Głowa przybita do ciała, głowa ciągnięta sprężyną za skrętem, przepis (patrzy na trasę sekundę dalej).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { gra } from '../postac-siatka-z-pola-postaci/proba.mjs';
import { jezdziec } from '../postac-siatka-z-pola-postaci/kod.mjs';
import { wagi, zegnij, kosci, obrot, zloz2 } from '../postac-szkielet-kosci/kod.mjs';
import { MG } from '../postac-szkielet-kosci/proba.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { sprezyna } from '../postac-cialo-reaguje/kod.mjs';
import { Wzrok, naTrasie } from './kod.mjs';
const { sin, cos, atan2, abs, max } = Math, dt = 1 / 60, V = 32;
// trasa: kierunek h(s) całkowany raz na siatkę co metr
const H = (s) => .55 * sin(s / 61) + .38 * sin(s / 37 + 1) + .22 * sin(s / 23 + 2), T = [[0, 0]]; for (let i = 0; i < 2300; i++) T.push([T[i][0] + sin(H(i)), T[i][1] + cos(H(i))]);
const trasa = (s) => { const i = Math.min(2299, Math.floor(s)), f = s - i; return [T[i][0] + (T[i + 1][0] - T[i][0]) * f, T[i][1] + (T[i + 1][1] - T[i][1]) * f]; };
// o ile milisekund kierunek głowy w świecie wyprzedza kierunek ciała; największe przyspieszenie kątowe głowy
function jazda(f) { const a = [], b = []; let p = 0, q = 0, m = 0; for (let i = 0; i < 3600; i++) { const s = i * dt * V, g = f(s, H(s)); a.push(H(s) + g); b.push(H(s)); if (i > 60) m = max(m, abs(g - 2 * p + q) / dt / dt); q = p; p = g; } const sr = (P) => { const m = P.reduce((q, v) => q + v, 0) / P.length; return P.map((v) => v - m); }, A = sr(a), B = sr(b); let best = -1, l = 0; for (let k = -40; k <= 90; k++) { let e = 0, x = 0, y = 0; for (let i = 200; i < 3400; i++) { e += A[i] * B[i + k]; x += A[i] ** 2; y += B[i + k] ** 2; } e /= Math.sqrt(x * y); if (e > best) { best = e; l = k; } } return [l * dt * 1000, m * 180 / Math.PI]; }
const przepis = () => { const w = new Wzrok(); let o = null; const f = (s, h) => { const [x, z] = trasa(s), k = (H(s + 2) - H(s - 2)) / 4, [X, Z] = naTrasie(trasa, s, V, k); o = w.krok(h, [{ x: X - x, y: -1.2, z: Z - z, waga: 1 }], dt); return o.glowa[1]; }; f.stan = () => o; return f; };
export default {
  pytanie: 'Czy po samej głowie jeźdźca widać, dokąd za chwilę skręci?',
  miary: [{ n: 'o ile głowa wyprzedza skręt ciała', j: 'ms', cel: '>', prog: 350 }, { n: 'największe przyspieszenie kątowe głowy', j: '°/s²' }],
  warianty: {
    'zwykła wersja': async () => jazda(() => 0),
    'sprężyna za skrętem': async () => { const s = { x: 0, v: 0 }; return jazda((d, h) => { sprezyna(s, h, 0, 1.5, .8, dt); return s.x - h; }); },
    przepis: async () => jazda(przepis()),
  },
  async obraz(lab) { const J = jezdziec(), G = gra(), W = wagi(J, G.M), o = [], w0 = dosiad(J, { sila: 120, kuc: .3 }), kadr = async (g, b, podpis) => { const N = { ...w0.N, piers: { R: zloz2(obrot(0, b, 0), w0.N.piers.R) }, glowa: { R: zloz2(obrot(0, g[1], 0), obrot(g[0] + .1, 0, 0)) } }; o.push({ plik: (await bryly(lab, { czesci: [{ M: zegnij(G.M, W, kosci(J, N)), miejsca: [kopia(0, 0, 0)] }], ziemia: grunt((x) => -.03 * x * x, { r: 12, n: 60 }), mat: MG, tek: { tM: G.tek }, z: [.5, 1.9, -3.6], na: [0, 1.05, .2], pole: 22, az: 215, el: 34, w: 300, h: 300, ss: 3, mgla: .002 })).plik, podpis }); };
    await kadr([0, 0], 0, 'głowa przybita do ciała'); const f = przepis(); let m = 0, z = null; for (let i = 0; i < 1500; i++) { const s = i * dt * V; f(s, H(s)); const q = f.stan(); if (i > 120 && q.glowa[1] > m) { m = q.glowa[1]; z = q; } } await kadr(z.glowa, z.barki, 'przepis: przed zakrętem w lewo'); await kadr([z.glowa[0], -z.glowa[1]], -z.barki, 'przepis: przed zakrętem w prawo'); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 300, kol: 3 }); },
};
