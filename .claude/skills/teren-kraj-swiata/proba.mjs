// Czy widać miejsce, w którym kończy się teren?
import path from 'node:path';
import { zapad, domknij } from './kod.mjs';
import { Fale } from '../teren-wielkie-wydmy/kod.mjs';
import { panorama, barwa, zapisz, dzis, pasma, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
const G = await dzis(), F = new Fale(G.pas), Z = 7168, akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'];
const swiat = (x, s) => G.bezRynny(x, s) + F.wysokosc(x - G.srodek(s), s);
// jedna klatka dla końca siatki w odległości z: teren, własna mgła piksel po pikselu
function klatka(i, z, { gesta = 1, przepis = false } = {}, w = 206) {
  const o = OKA[i], a = { ...akt(o.s), den: akt(o.s).den * gesta }, h = przepis ? (x, s) => { const d = Math.hypot(x - o.oko[0], s - o.oko[2]); return G.bezRynny(x, s) + (d > .8 * z ? zapad(d, z) : 1) * F.wysokosc(x - G.srodek(s), s); } : swiat;
  const P = panorama(h, { ...o, w, px: 630 * w / 412, akt: a, geste: .006, gora: 14, dol: -8, zasieg: z, cien: false }); if (!przepis) return { P, o: barwa(P) };
  const b = barwa(P), tlo = barwa({ ...P, D: P.D.map(() => 0) }); for (let q = 0; q < P.w * P.h; q++) if (P.D[q] > .86 * z) { const k = domknij(0, P.D[q], z), y = q / P.w | 0, n = Math.min(P.h - 1, y) * P.w + q % P.w; for (let c = 0; c < 3; c++) b[q * 4 + c] = Math.round(b[q * 4 + c] * (1 - k) + tlo[n * 4 + c] * k); } b.w = P.w; b.h = P.h; return { P, o: b };
}
// najostrzejszy uskok linii nieba tam, gdzie teren się kończy (stopnie w pionie na stopień w poziomie; 1 = zbocze 45°), i kontrast rysunku na 2,4–5 km oraz dalej
const mierz = (z, k) => { let m = 0; const c = [0, 0], n = [0, 0]; for (const i of [0, 1, 2, 3, 4, 5, 6]) { const { P, o } = klatka(i, z, k, 412), dal = P.sky.map((_, x) => { for (let y = 0; y < P.h; y++) if (P.D[y * P.w + x]) return P.D[y * P.w + x]; return 0; }); for (let x = 2; x < P.w - 2; x++) if (Math.max(dal[x - 2], dal[x + 2]) > .9 * z) m = Math.max(m, Math.abs(P.sky[x + 2] - P.sky[x - 2]) / (4 / P.px * 57.29578)); pasma(P, o, [2400, 5000, 20000]).forEach((v, j) => { if (v) { c[j] += v; n[j]++; } }); } return [m, c[0] / Math.max(1, n[0]), c[1] / Math.max(1, n[1]), z / 1000]; };
export default {
  pytanie: 'Czy widać miejsce, w którym kończy się teren?',
  miary: [{ n: 'najostrzejszy uskok linii nieba na końcu terenu (1 = zbocze 45°)', cel: '<', prog: .6 }, { n: 'kontrast rysunku między 2,4 a 5 km', j: '%', cel: '>', prog: 3 }, { n: 'kontrast dalej niż 5 km', j: '%' }, { n: 'zasięg siatki', j: 'km', cel: '<', prog: 8 }],
  warianty: { 'zwykła wersja': async () => mierz(Z, {}), 'mgła dwa razy gęstsza': async () => mierz(Z, { gesta: 2 }), 'siatka dwa razy dalej': async () => mierz(2 * Z, {}), przepis: async () => mierz(Z, { przepis: true }) },
  async obraz(lab) { const o = []; for (const [k, p] of [[{}, 'ucięte na 7,2 km'], [{ gesta: 2 }, 'mgła dwa razy gęstsza'], [{ przepis: true }, 'przepis, 7,2 km']]) o.push({ plik: zapisz(path.join(lab.tmp, `kr${o.length}.ppm`), klatka(2, Z, k, 412).o), podpis: p }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 70000 }); },
};
