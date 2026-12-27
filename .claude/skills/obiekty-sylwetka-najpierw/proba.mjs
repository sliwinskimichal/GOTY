import { maska, obroty, pary, ksztalt } from './kod.mjs';
import { zloz } from '../obiekty-zestaw-klockow/kod.mjs';
import { brama, portyk, wieza } from '../obiekty-zestaw-klockow/plany.mjs';
import { Zbior, obrot } from '../obiekty-zestaw-klockow/kod.mjs';
import { kopula, minaret } from '../obiekty-kopula-i-minaret/kod.mjs';
import { kolumna } from '../obiekty-kolumna-zlamana/kod.mjs';
import { mur } from '../obiekty-mur-z-blokow/kod.mjs';
import { luk } from '../obiekty-luk-skalny/kod.mjs';
import { siatka } from '../obiekty-siatka-z-pola/kod.mjs';
const zlacz = (plan) => { const { M, W } = zloz(plan), z = new Zbior(1); for (const n in W) for (const [x, y, zz, q] of W[n]) z.dodaj(M[n], [x, y, zz], obrot(q * Math.PI / 2)); return z; }, G = (z) => z.gotowe();
let CO = null; export const zbior = () => { if (CO) return CO; const k = new Zbior(2); k.blok([0, 1.7, 0], [6.6, 1.7, 6.6]); kopula(k, [0, 3.4, 0], 6.4); const m = new Zbior(3); minaret(m, [0, 0, 0], 36); const f = luk({ ziarno: 3 }), L = siatka(f, [-22, -1, -7], [22, 20, 7], .55); return CO = [['brama', G(zlacz(brama()))], ['portyk', G(zlacz(portyk()))], ['wieża', G(zlacz(wieza()))], ['kopuła', G(k)], ['minaret', G(m)], ['kolumna', G(kolumna({ ziarno: 5, kier: 1.05 }).z)], ['mur', G(mur({ ziarno: 6 }).z)], ['łuk', L]]; };
const pudla = () => zbior().map(([n, M]) => { let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < M.P.length; i++) { a[i % 3] = Math.min(a[i % 3], M.P[i]); b[i % 3] = Math.max(b[i % 3], M.P[i]); } const z = new Zbior(1); z.blok([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [(b[0] - a[0]) / 2, (b[1] - a[1]) / 2, (b[2] - a[2]) / 2], { f: 0 }); return [n, G(z)]; });
const wynik = (Z, w) => { const p = pary(w.maski); return [p.najmniej, w.maski.reduce((s, m) => s + ksztalt(m), 0) / w.maski.length, 0]; };
const bokiem = (Z) => ({ az: Z.map(() => Math.PI / 2), maski: Z.map(([, M]) => maska(M, Math.PI / 2)) });
export default { pytanie: 'Czy każdy obiekt da się poznać po samej czarnej plamie i nie pomylić z sąsiadem?', miary: [{ n: 'różnica najbardziej podobnej pary obrysów', j: '%', cel: '>', prog: 25 }, { n: 'bogactwo obrysu (pudło = 1)', j: '×', cel: '>', prog: 1.3 }], warianty: {
  'same bryły (pudła)': async () => { const Z = pudla(); return wynik(Z, { maski: Z.map(([, M]) => maska(M, 0)) }).slice(0, 2); },
  'gotowe modele bokiem': async () => { const Z = zbior(); return wynik(Z, bokiem(Z)).slice(0, 2); },
  'przepis': async () => { const Z = zbior(); return wynik(Z, obroty(Z.map((q) => q[1]))).slice(0, 2); } },
  async obraz(lab) { const { rgb } = await import('./rys.mjs'); const Z = zbior(), P = pudla(), w = obroty(Z.map((q) => q[1])); rgb(lab, [['same bryły', P.map(([, M]) => maska(M, 0))], ['modele bokiem', bokiem(Z).maski], ['przepis: obrót wybrany testem', w.maski]], Z.map((q) => q[0])); } };
