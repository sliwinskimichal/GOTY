// Czy przekrój wydmy trzyma prawdziwy kąt zsypu i daje jasną i ciemną stronę, także gdy grań się wije?
import path from 'node:path';
import { profil, pole, ZSYP } from './kod.mjs';
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { WZORY, WYDMA } from '../piasek-ostra-gran/kod.mjs';
import { gra } from '../../warsztat/sceny/uczen.mjs';
import { panorama, barwa, zapisz, liczby, siatka, AKTY } from '../../warsztat/sceny/teren.mjs';
const W = [-.88, -.47], O = { wiatr: W, lam: 150, H: [6, 20], wij: .42, ziarno: 2 }, sat = (v) => Math.max(0, Math.min(1, v));
const uklad = (x, s) => { const q = (x * W[0] + s * W[1]) / 150, t = (-x * W[1] + s * W[0]) / 150, u = q + .42 * (szum(t * .42 + 2, q * .2 + 3.7) + .25 * szum(t * .8 - 4.4, q * .3 + 2.6)); return [u, 6 + 14 * sat(.5 + .75 * szum(Math.floor(u) * 5.7 + 2, t * .33)), q, t]; };
// dzisiejsza pustynia z gry: ten sam kafel, który widać na trasie, z typowym mnożnikiem wysokości .75
const { T } = await gra(), hT = (i, j) => T.h[(j & 1023) * 1024 + (i & 1023)], dzis = (x, s) => { const a = x / 2, b = s / 2, i = Math.floor(a), j = Math.floor(b), p = a - i, q = b - j; return .75 * ((hT(i, j) * (1 - p) + hT(i + 1, j) * p) * (1 - q) + (hT(i, j + 1) * (1 - p) + hT(i + 1, j + 1) * p) * q); };
export const PROFILE = {
  'zwykła wersja': (x, s) => { const [u, H] = uklad(x, s); return H * (.5 - .5 * Math.cos(6.28319 * u)); },
  'dzisiejsza pustynia': dzis,
  'zsyp ze średniej odległości': (x, s) => { const [u, H] = uklad(x, s); return profil(u, H, 150); },
  przepis: (x, s) => pole(x, s, O),
};
// kąty stoków opadających z wiatrem i wznoszących się pod wiatr, próbka co 3 m na polu 1200 × 1200 m, bez dna i samej grani
const Wg = [2 / Math.hypot(2, 7), 7 / Math.hypot(2, 7)]; // kierunek, w którym biegną fale dzisiejszego kafla
export function katy(f, w = f === dzis ? Wg : W) { const z = [], n = []; for (let x = -600; x < 600; x += 3.1) for (let s = 0; s < 1200; s += 3.1) { const e = .3, a = (f(x + e, s) - f(x - e, s)) / (2 * e), b = (f(x, s + e) - f(x, s - e)) / (2 * e), g = Math.atan(Math.hypot(a, b)) * 57.29578, h = f(x, s); if (h < 2) continue; (a * w[0] + b * w[1] < 0 ? z : n).push(g); } n.sort((a, b) => a - b); return { zsyp: 100 * z.filter((v) => v >= 30 && v <= 35).length / z.length, mediana: z.sort((a, b) => a - b)[z.length >> 1], nawietrzny: n[n.length >> 1] }; }
// oko 16 m nad najwyższym miejscem w okolicy, czyli nad granią, patrzy wzdłuż trasy
const SZER = 300, miejsce = (f, k) => { let n = [0, -1e9, 0]; for (let x = -160; x <= 160; x += 8) for (let s = -160; s <= 160; s += 8) { const h = f(k * 310 + x, k * 420 + s); if (h > n[1]) n = [k * 310 + x, h, k * 420 + s]; } n[1] += 16; return n; };
export const widok = (f, a = 'I', k = 0, w = SZER) => { const oko = miejsce(f, k), hc = siatka(f, { x0: oko[0] - 700, s0: oko[2] - 100, nx: 701, ns: 1001, krok: 2 }); return panorama(f, { oko, kier: 0, w, akt: AKTY[a], hc, zasieg: 1800, gora: 6, dol: -16, geste: .005 }); };
const srednio = (f, a) => { const r = [0, 0]; for (let k = 0; k < 4; k++) { const P = widok(f, a, k), l = liczby(P, barwa(P), 30); r[0] += l.cien / 4; r[1] += l.rozpietosc / 4; } return r; };
const ns = (f) => { const t = process.hrtime.bigint(); let s = 0; for (let i = 0; i < 2e5; i++) s += f(i * 7.3 % 900, i * 3.1 % 1100); return s === 1e99 ? 0 : Number(process.hrtime.bigint() - t) / 2e5; };
// ta sama miara dla wzoru z działu piasku, który istnieje tylko w shaderze
const zPiasku = async (lab) => { const n = 384, d = await lab.licz(WZORY + WYDMA + 'void main(){vec2 p=gl_FragCoord.xy*3.1,w=vec2(-.88,-.47);float e=.3;o=vec4(wydma(p,w).x,(wydma(p+vec2(e,0),w).x-wydma(p-vec2(e,0),w).x)/(2.*e),(wydma(p+vec2(0,e),w).x-wydma(p-vec2(0,e),w).x)/(2.*e),1);}', { w: n, h: n }), z = [], q = []; for (let i = 0; i < n * n; i++) { if (d[i * 4] < 2) continue; const a = d[i * 4 + 1], b = d[i * 4 + 2]; (a * W[0] + b * W[1] < 0 ? z : q).push(Math.atan(Math.hypot(a, b)) * 57.29578); } q.sort((a, b) => a - b); return [100 * z.filter((v) => v >= 30 && v <= 35).length / z.length, q[q.length >> 1], null, null, null]; };
export default {
  pytanie: 'Czy przekrój wydmy trzyma prawdziwy kąt zsypu i daje jasną i ciemną stronę, także gdy grań się wije?',
  miary: [{ n: 'zsyp pod kątem 30–35°, udział stoków zawietrznych', j: '%', cel: '>', prog: 80 }, { n: 'mediana stoku od wiatru (w naturze ok. 10°)', j: '°', cel: '<', prog: 14 }, { n: 'ziemia w cieniu w kadrze, wysokie słońce 36°', j: '%', cel: '>', prog: 10 }, { n: 'rozpiętość jasności ziemi w kadrze (0–255)' }, { n: 'czas jednego punktu', j: 'ns' }],
  wybrany: 'przepis',
  warianty: Object.fromEntries([...Object.entries(PROFILE), ['wzór z działu piasku (tylko shader)', null]].map(([k, f]) => [k, !f ? zPiasku : async () => { const q = katy(f), l = srednio(f, 'I'); return [q.zsyp, q.nawietrzny, l[0], l[1], ns(f)]; }])),
  async obraz(lab) { const o = Object.entries(PROFILE).filter(([k]) => !/średniej/.test(k)).map(([k, f], i) => ({ plik: zapisz(path.join(lab.tmp, `wp${i}.ppm`), barwa(widok(f, 'III', 1, 400))), podpis: k })); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 400, limit: 80000 }); },
};
