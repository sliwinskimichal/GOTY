// Czy przez łączenia gęstej siatki z rzadszą nie prześwituje niebo i czy grunt nie przeskakuje w trakcie jazdy?
import path from 'node:path';
import { UKLAD } from '../teren-siatka-wachlarz/proba.mjs';
import { wachlarz, drzewo, kawalkiDrzewa, dziury } from '../../warsztat/sceny/siatki.mjs';
import { dzis, OKA } from '../../warsztat/sceny/teren.mjs';
import { najwczesniej } from './kod.mjs';
const G = await dzis(), F = UKLAD.G, h = (x, s) => G.bezRynny(x, s) + F.wysokosc(x - G.srodek(s), s), W = (o) => (oko, k) => wachlarz(h, oko, k, { uklad: UKLAD, ...o }), D = (o) => [(oko, k) => ({ B: kawalkiDrzewa(h, oko, k, { n: 24, ...o }) }), (oko, k) => drzewo(h, oko, k, { n: 24, ...o })];
const V = { 'zwykła wersja': [W({ skok: true })], 'fartuchy': [W({ skok: true }), , 1.5], 'zszyty tylko brzeg': [W({ skok: 'brzeg' })], 'dzisiejsza: przejście w kwadratach': D({}), 'kwadraty z poprawioną granicą': D({ RG: 4, start: najwczesniej(4) }), przepis: [W({})] };
// największa zmiana wysokości w stałym miejscu świata, gdy kamera przejeżdża metr, w pikselach
function skoki(S, ile = 40) { let max = 0; for (const i of [2, 7]) { const o = OKA[i], pkt = []; for (let k = 0; k < 40; k++) for (let j = -7; j <= 7; j++) { const d = 60 * 1.115 ** k, f = o.kier + j * .045; pkt.push([o.oko[0] + Math.sin(f) * d, o.oko[2] + ile + Math.cos(f) * d]); } let st = null; for (let m = 0; m <= ile; m++) { const oko = [o.oko[0], o.oko[1], o.oko[2] + m], f = S(oko, o.kier).f, H = pkt.map(([x, s]) => f(x, s)); if (st) H.forEach((v, q) => { max = Math.max(max, Math.abs(v - st[q]) / Math.hypot(pkt[q][0] - oko[0], pkt[q][1] - oko[2]) * 630); }); st = H; } } return max; }
const kadry = (S) => OKA.flatMap((o) => [0, 3].map((d) => { const oko = [o.oko[0], o.oko[1], o.oko[2] + d]; return { ...S(oko, o.kier), oko, kier: o.kier }; }));
let podstawa = 0;
export default {
  pytanie: 'Czy przez łączenia gęstej siatki z rzadszą nie prześwituje niebo i czy grunt nie przeskakuje w trakcie jazdy?',
  miary: [{ n: 'obce piksele w kadrze (dziura albo fartuch)', cel: '<', prog: .05 }, { n: 'kadry z choć jednym obcym pikselem', j: '%', cel: '<', prog: 1 }, { n: 'największy przeskok gruntu na metr jazdy', j: 'px', cel: '<', prog: .1 }, { n: 'trójkąty', j: 'tys.' }],
  warianty: Object.fromEntries(Object.entries(V).map(([k, [S, f = S, fartuch = 0]]) => [k, async (lab) => { const r = await dziury(lab, kadry(S), { fartuch }), z = r.map((q) => q.tlo + q.far); return [z.reduce((a, b) => a + b, 0) / z.length, 100 * z.filter(Boolean).length / z.length, skoki(f), r.reduce((a, q) => a + q.troj, 0) / r.length / 1000]; }])),
  // ten sam wycinek 90 na 60 pikseli w powiększeniu: tło fioletowe, fartuch niebieski
  async obraz(lab) { const o = [], q = OKA[7], oko = [q.oko[0], q.oko[1], q.oko[2] + 9]; for (const k of ['zwykła wersja', 'fartuchy', 'przepis']) { const [S, , fartuch = 0] = V[k], plik = path.join(lab.tmp, `sz${o.length}.png`); await dziury(lab, [{ ...S(oko, q.kier), oko, kier: q.kier }], { fartuch, plik, lupa: [300, 336, 90, 60] }); o.push({ plik, podpis: k }); } await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 380, kol: 3, limit: 86000 }); },
};
