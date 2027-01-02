import path from 'node:path';
import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from '../../warsztat/sceny/efekt-dzis.mjs';
import { uderzenie } from '../../warsztat/sceny/uderzenie.mjs';
import { przeglad } from '../efekty-siedem-cech/kod.mjs';
import * as F from './kod.mjs';
// Głowa czerwia spada w piasek 45 m od kamery z czterema siłami. Warstwy są te same, różni się tylko to, kiedy która wchodzi i jak zależy od siły.
const Q = 2, SC = (o = {}) => ({ w: 412 / Q, h: 420 / Q, ognisko: 618 / Q, na: [0, 7, 0], akt: AKTY.III, ...o }), SILY = [.25, .5, .75, 1];
const naraz = (s) => { const f = F.fazy(s); return { ...f, styk: { ...f.styk, do: 14 / 60 }, bryzg: { ...f.bryzg, od: 0 }, pyl: { ...f.pyl, od: 0 } }; }, kolejno = (s) => { const f = F.fazy(s), k = f.styk.do + .5; return { ...f, styk: { ...f.styk, do: k - .4 }, bryzg: { ...f.bryzg, od: k - .4 }, pyl: { ...f.pyl, od: k + .4 } }; };
const WAR = { 'zwykła wersja': (r, s) => D.warstwy(D.ring(r, { pw: s })).map((l, i) => ({ ...l, rola: i ? 'pyl' : 'ziarna' })), 'wszystko naraz': (r, s) => uderzenie(r, s, { f: naraz(s) }), 'warstwy jedna po drugiej': (r, s) => uderzenie(r, s, { f: kolejno(s) }), przepis: (r, s) => uderzenie(r, s) };
const zmiana = (a, b) => { let E = 0, P = 0; for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); E += d; if (d > .05) P++; } return [E, P]; };
const wariant = (n) => async (lab) => {
  const e = await efekt(lab, SC()), e2 = await efekt(lab, SC({ az: AKTY.III.az + 150 })), pusta = await e.klatka(0, []), pusta2 = await e2.klatka(0, []), j0 = jasnosc(pusta), c = e.rzut([0, 0, 0]); let wej = 0, wady = 0, glowny = 0; const wielkosc = [], nazwy = {};
  for (const s of SILY) { const W = WAR[n](lab.los(5), s), r = await przeglad({ klatka: (T) => e.klatka(T + 1e-4, W), pusta, srodek: c, promien: F.wymiary(s).R * 618 / Q / c[2], drugie: { klatka: (T) => e2.klatka(T + 1e-4, W), pusta: pusta2 } }); wej += r.liczby.wejscie * 1000 / 4; wady += r.wady.length / 4; for (const v of r.wady) nazwy[v.klucz] = (nazwy[v.klucz] || 0) + 1;
    // wielkość: bok kwadratu o polu zmienionego obrazu w największej chwili (bez kurzu, który zostaje)
    wielkosc.push(Math.sqrt(Math.max(...r.pasek.filter((m) => m.T <= 1).map((m) => m.P))));
    // ile zmiany obrazu 0,2 s po styku robi kształt główny, a ile reszta
    const G = W.filter((l) => ['sciana', 'ziarna'].includes(l.rola)), R = W.filter((l) => !['sciana', 'ziarna'].includes(l.rola)); for (const T of [.15, .25]) { const a = zmiana(jasnosc(await e.klatka(T, G)), j0)[0], b = zmiana(jasnosc(await e.klatka(T, R)), j0)[0]; glowny += 100 * a / (a + b) / 8; } }
  await e.zamknij(); await e2.zamknij(); const krok = Math.min(...[1, 2, 3].map((i) => wielkosc[i] / wielkosc[i - 1] - 1)) * 100; if (lab.gadaj) console.log(n, nazwy, wielkosc.map((v) => v.toFixed(3)).join(' '));
  return [glowny, wej, krok, wady]; };
export default {
  pytanie: 'Uderzenie ma cztery warstwy. Kiedy która ma wejść i co ma rosnąć z siłą, żeby cios było czuć od razu, a mocny różnił się od słabego?',
  miary: [{ n: 'ile obrazu 0,2 s po styku robi główny kształt (%)', cel: '>', prog: 75 }, { n: 'od styku do pełnego kontrastu (ms)', cel: '<', prog: 100 }, { n: 'najmniejszy krok wielkości między czterema siłami (%)', cel: '>', prog: 15 }, { n: 'wad w przeglądzie siedmiu cech (średnio)', cel: '<', prog: .5 }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = [], e = await efekt(lab, { ss: 2, h: 300, na: [0, 8, 0], akt: AKTY.III, klocki: [{ s: [22, 11, 16], p: [4, 11, 4] }] }); for (const [n, s, t] of [['zwykła wersja', 1, 'dziś'], ['przepis', 1, 'mocne'], ['przepis', .35, 'słabe']]) for (const k of [1, 5, 15, 40, 150]) o.push({ plik: await e.plik(k / 60 + 1e-4, WAR[n](lab.los(5), s), path.join(lab.tmp, `f${o.length}.png`)), podpis: `${t}, ${String(Math.round(k / 60 * 100) / 100).replace('.', ',')} s` }); await e.zamknij(); lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 250, kol: 5 }); },
};
