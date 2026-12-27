// Próba: cztery ekrany (telefon pionowo i poziomo, tablet, komputer). Czy na każdym widać pozę i zapowiedź skrętu?
import { POZY6, postac, klasyOka, tlaOka, PXO, MATJ, zGry } from '../../warsztat/sceny/jezdziec.mjs';
import { trafne } from '../../warsztat/sceny/oko.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { kamera, wysokosc } from './kod.mjs';
const EKR = { 'telefon pionowo': [412, 915], 'telefon poziomo': [915, 412], tablet: [820, 1180], komputer: [1440, 900] }, mat = MATJ(PALETA3), pole = (W, H) => .98 + .22 * Math.max(0, Math.min(1, (H / W - .6) / 1.2));
let kl = null; const klasy = async (lab) => (kl ||= [await klasyOka(lab, Object.values(POZY6).map((s) => postac(s)), { mat }), await klasyOka(lab, [-1, -.5, 0, .5, 1].map((y) => postac({ ...POZY6.jazda, skret: y }, { glowa: [0, y] })), { mat })]);
const zmierz = async (lab, px) => { const K = await klasy(lab), T = await tlaOka(lab), w = []; for (const [W, H] of Object.values(EKR)) { const p = Math.min(150, px(W, H)); w.push(Math.min(...K.map((k) => trafne(k, T, PXO, p, { n: 30 }).p))); } const v = Object.values(EKR).map(([W, H]) => px(W, H)); return [Math.min(...w), Math.min(...v), Math.max(...Object.values(EKR).map(([W, H], i) => v[i] / H * 100))]; };
export default {
  pytanie: 'Czy na każdym ekranie, pionowo i poziomo, z samej postaci widać pozę i zapowiedź skrętu?',
  miary: [{ n: 'trafne odczytania gorszego z dwóch sygnałów na najgorszym z czterech ekranów', j: '%', cel: '>', prog: 80 }, { n: 'najmniejsza postać', j: 'px CSS' }, { n: 'największa część wysokości ekranu', j: '%' }],
  warianty: { 'zwykła wersja': async (lab) => zmierz(lab, (W, H) => wysokosc(20, H, pole(W, H))), 'stałe 12% wysokości ekranu': async (lab) => zmierz(lab, (W, H) => H * .12), przepis: async (lab) => zmierz(lab, (W, H) => kamera(W, H).px) },
  async obraz(lab) { const M = postac({ ...POZY6.jazda, skret: .5 }), o = []; for (const [n, [W, H]] of Object.entries(EKR).slice(0, 2)) for (const [p, px] of [['20 m', wysokosc(20, H, pole(W, H))], ['12%', H * .12], ['przepis', kamera(W, H).px]]) { const u = px / 915, ok = 1.8 / px * 150; o.push({ plik: (await zGry(lab, M, { udzial: u, okno: ok, ss: 3, mat, licz: false })).plik, podpis: n + ', ' + p + ': ' + Math.round(px) + ' px' }); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 260, kol: 3 }); },
};
