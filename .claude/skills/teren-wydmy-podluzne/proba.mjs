// Czy wydmy po bokach prowadzą wzrok do celu i mają widoczną bryłę?
import path from 'node:path';
import { Grzbiety, LISTA } from './kod.mjs';
import { pole } from '../teren-wydma-profil/kod.mjs';
import { panorama, barwa, zapisz, siatka, liczby, siodlo, rysunek, dzis, zaStrome, OKA, AKTY } from '../../warsztat/sceny/teren.mjs';
const G = await dzis(), R = new Grzbiety(), S = new Grzbiety(LISTA, { osun: false }), sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const pas = (x, s, f) => { const u = x - G.srodek(s), m = sm(G.pas(s) - 10, G.pas(s) + 35, Math.abs(u)); return G.h(x, s) + (m > 0 ? m * f(u, s, x) : 0); };
const PROSTE = [[215, 60], [-235, 66], [600, 110], [-660, 120], [1250, 160], [-1350, 170]];
export const TERENY = {
  'zwykła wersja': G.h,
  'proste wały': (x, s) => pas(x, s, (u) => PROSTE.reduce((n, [U, H]) => Math.max(n, H * Math.max(0, 1 - Math.abs(u - U) * .35 / H)), 0)),
  'wydmy w poprzek': (x, s) => pas(x, s, (u, z, X) => pole(X, z, { wiatr: [-.35, -.94], lam: 420, H: [30, 75], wij: .4, ziarno: 3 })),
  'przepis bez zsuwania': (x, s) => pas(x, s, (u) => S.wysokosc(u, s)),
  przepis: (x, s) => pas(x, s, (u) => R.wysokosc(u, s)),
};
const akt = (s) => AKTY[s < 2400 ? 'I' : s < 5600 ? 'II' : s < 8000 ? 'III' : s < 11800 ? 'IV' : 'V'], cel = (o) => Math.atan2(-o.oko[0], 14000 - o.oko[2]);
export function kadr(f, i, w = 412, ostro = 0) { const o = OKA[i], q = 412 / w; return panorama(f, { ...o, w, px: 630 / (ostro ? 1 : q), akt: akt(o.s), hc: ostro ? f : siatka(f, { x0: o.oko[0] - 1500, s0: o.oko[2] - 700, nx: 376, ns: 526, krok: 8 }), geste: .006, gora: 11, dol: -16 }); }
const MIEJSCA = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
export const zmierz = (f) => { const r = [0, 0, 0, 0, 0], n = MIEJSCA.length; for (const i of MIEJSCA) { const P = kadr(f, i, 206), o = barwa(P), q = liczby(P, o, 60), a = siodlo(P, cel(OKA[i])); r[0] += a / n; r[1] += (a > 1) / n * 100; r[2] += rysunek(P) / n; r[3] += q.cien / n; r[4] += q.rozpietosc / n; } return r; };
const ns = (f) => { const t = process.hrtime.bigint(); let s = 0; for (let i = 0; i < 1e5; i++) s += f(i * 7.3 % 1900 - 950, 2500 + i * 3.1 % 5000); return s === 1e99 ? 0 : Number(process.hrtime.bigint() - t) / 1e5; };
export default {
  pytanie: 'Czy wydmy po bokach prowadzą wzrok do celu i mają widoczną bryłę?',
  miary: [{ n: 'cel stoi we wcięciu horyzontu głębokim na', j: '°', cel: '>', prog: 2.5 }, { n: 'miejsca trasy, w których boki stoją wyżej niż cel o ponad 1°', j: '%', cel: '>', prog: 80 }, { n: 'granica światła i cienia na wydmach', j: 'px', cel: '>', prog: 450 }, { n: 'ziemia w cieniu', j: '%', cel: '>', prog: 25 }, { n: 'rozpiętość jasności ziemi (0–255)', cel: '>', prog: 50 }, { n: 'wydmy stromsze, niż piasek może', j: '%', cel: '<', prog: 3 }, { n: 'czas jednego punktu', j: 'ns' }],
  warianty: Object.fromEntries(Object.entries(TERENY).map(([k, f]) => [k, async () => [...zmierz(f), zaStrome(f, G, [170, 1700]), ns(f)]])),
  async obraz(lab) { const o = []; for (const [i, p] of [[2, 'akt II'], [7, 'akt III']]) for (const k of ['zwykła wersja', 'przepis']) o.push({ plik: zapisz(path.join(lab.tmp, `gr${o.length}.ppm`), barwa(kadr(TERENY[k], i, 412, 1))), podpis: `${k}, ${p}` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 380, kol: 2, limit: 86000 }); },
};
