// Czy wydma ma kształt półksiężyca z prawdziwym zsypem i czy widać po niej, skąd wieje wiatr?
import path from 'node:path';
import { barchan, stado } from './kod.mjs';
import { panorama, barwa, zapisz, siatka, liczby, AKTY } from '../../warsztat/sceny/teren.mjs';
import { warstwy } from '../../warsztat/sceny/oko.mjs';
import { trafneS } from '../../warsztat/sceny/oko-szybkie.mjs';
const H = 11, kop = (X, Y, a, b, h) => h * Math.max(0, 1 - (X / a) ** 2 - (Y / b) ** 2);
export const BRYLY = {
  'zwykła wersja': (X, Y) => H * Math.exp(-((X / (3 * H)) ** 2 + (Y / (3 * H)) ** 2)),
  'kopuła minus kopuła': (X, Y) => Math.max(0, kop(X, Y, 5.5 * H, 5.2 * H, 1.35 * H) - kop(X - 4.4 * H, Y, 4 * H, 3.6 * H, 1.9 * H)),
  przepis: (X, Y) => barchan(X, Y, H),
};
// rozmiary z siatki 0,5 m: szerokość i długość obrysu (powyżej 0,3 m) i kąty stoku za granią, 22 m w obie strony od osi
export function wymiary(f) { let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9, g = 0, n = 0, z = 0, m = 0; for (let X = -120; X < 160; X += .5) for (let Y = -110; Y < 110; Y += .5) { const h = f(X, Y); m = Math.max(m, h); if (h < .3) continue; y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); x0 = Math.min(x0, X); if (Math.abs(Y) < 4) x1 = Math.max(x1, X); const a = (f(X + .2, Y) - f(X - .2, Y)) / .4, b = (f(X, Y + .2) - f(X, Y - .2)) / .4, k = Math.atan(Math.hypot(a, b)) * 57.29578; if (h > 1.2 && Math.abs(Y) < 22 && X > 1) { n++; if (k >= 30 && k <= 35) z++; } } return { szer: y1 - y0, dl: x1 - x0, zsyp: 100 * z / Math.max(1, n), H: m }; }
const LIN = Float32Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
// wydma 220 m przed okiem, 16 m nad ziemią, wiatr w czterech kierunkach; kto patrzy, wie tylko, jak takie wydmy wyglądają średnio
const kadr = (f, kat, w = 300, akt = 'I', dol = -9) => { const c = Math.cos(kat), s = Math.sin(kat), g = (x, z) => { const q = z - 235; return f(x * s + q * c, -x * c + q * s); }; return panorama(g, { oko: [0, 16, 0], w, akt: AKTY[akt], hc: siatka(g, { x0: -170, s0: 60, nx: 341, ns: 361, krok: 1 }), zasieg: 700, gora: 3, dol }); };
const czyta = (f) => { const kl = [0, 1, 2, 3].map((k) => [-.2, 0, .2].map((d) => { const o = barwa(kadr(f, k * Math.PI / 2 + d)), a = new Float32Array(o.length); for (let i = 0; i < o.length; i++) a[i] = LIN[o[i]]; a.w = o.w; a.h = o.h; return { ...warstwy(a), m: new Float32Array(o.w * o.h).fill(1) }; })), tlo = [{ w: 300, h: 132, L: [0, 1, 2].map(() => new Float32Array(300 * 132).fill(.5)) }]; return trafneS(kl, tlo, 132, 132, { n: 200 }).p; };
export default {
  pytanie: 'Czy wydma ma kształt półksiężyca z prawdziwym zsypem i czy widać po niej, skąd wieje wiatr?',
  miary: [{ n: 'stok za granią pod kątem zsypu 30–35°', j: '%', cel: '>', prog: 85 }, { n: 'odchyłka szerokości od prawdziwych barchanów (10,3 · wysokość + 4 m)', j: '%', cel: '<', prog: 15 }, { n: 'kierunek wiatru odczytany jednym spojrzeniem (25 = zgadywanie)', j: '%', cel: '>', prog: 80 }],
  warianty: Object.fromEntries(Object.entries(BRYLY).map(([k, f]) => [k, async () => { const w = wymiary(f); return [w.zsyp, 100 * Math.abs(w.szer / (10.3 * w.H + 4) - 1), czyta(f)]; }])),
  async obraz(lab) { const f = (x, s) => stado(x, s, { wiatr: [-.8, -.6], ziarno: 5 }), o = []; for (const [k, g] of [['zwykła wersja', BRYLY['zwykła wersja']], ['przepis', BRYLY.przepis]]) o.push({ plik: zapisz(path.join(lab.tmp, `ba${o.length}.ppm`), barwa(kadr(g, -2.2, 412, 'III', -13))), podpis: k }); const P = panorama(f, { oko: [0, 34, 0], kier: 0, akt: AKTY.III, hc: siatka(f, { x0: -900, s0: 0, nx: 901, ns: 1201, krok: 2 }), zasieg: 4000, gora: 3, dol: -13 }); o.push({ plik: zapisz(path.join(lab.tmp, 'ba9.ppm'), barwa(P)), podpis: 'przepis: stado z wysokości 34 m' }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 400, limit: 80000 }); },
};
