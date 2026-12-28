// Pierwsze dwie minuty na prawdziwej trasie: płyty i progi w chwilach z przejazdu nowicjusza, udany ruch wyznaczony z prawdziwej fizyki (naciśnięcie × trzymanie). Czterdzieści zestawów założeń o ręce, w każdym 60 osób. Pierwsze spotkanie z ruchem gra podaje w zwolnieniu, jak dziś.
import { okna, uda, rece, Reka, los } from '../../warsztat/sceny/uczen.mjs';
import { okazje } from '../samouczek-gasnace-podpowiedzi/proba.mjs';
import { Lekcja, rada } from './kod.mjs';
const K = { nurkuj: 'slab', skocz: 'ridge' };
// polityka po błędzie: (ruch, który to błąd, ucz) → { chwyt: ile zabrać, czas: ile sekund dokłada, ciecie: bool, jeszcze: bool }
export const POLITYKI = {
  'zwykła wersja (błąd cofa na początek aktu)': () => ({ po: (ruch, ok, pomoc, t) => (ok ? {} : { czas: t % 45 + 3, ciecie: 1, jeszcze: true }) }),
  'dziś w grze': () => ({ po: (ruch, ok) => (ok ? {} : { chwyt: 30 }) }),
  'cofnięcie przed przeszkodę aż do skutku': () => ({ po: (ruch, ok) => (ok ? {} : { czas: 6, ciecie: 1, jeszcze: true }) }),
  'przepis bez słowa o przyczynie': () => ({ ...zLekcja(), powod: false }),
  przepis: () => zLekcja(),
};
function zLekcja() { const L = new Lekcja(); return { powod: true, po: (ruch, ok, pomoc) => { const w = L.po(ruch, ok, pomoc); return ok ? {} : { chwyt: w.darmo ? 0 : 30, czas: w.powtorz || 0, jeszcze: !!w.powtorz }; } }; }
export async function zmierz(f, { n = 60, Z = rece(40), DO = 135 } = {}) {
  await okna(); const O = (await okazje()).filter((q) => K[q.co] && q.t < DO), w = Z.map((p, i) => {
    let umie = 0, szansa = 0, bledy = 0, chwyt = 0, czas = 0, ciecia = 0; const r = los(500 + i);
    for (let j = 0; j < n; j++) { const R = new Reka(p, r), P = f(), byl = {}; for (const q of O) { const k = K[q.co]; for (let a = 0; a < 12; a++) { const pomoc = !byl[k]; byl[k] = 1; const ok = R.proba(k, pomoc, P.powod), s = P.po(q.co, ok, pomoc, q.t); if (!ok) bledy++; chwyt += s.chwyt || 0; czas += s.czas || 0; ciecia += s.ciecie || 0; if (!s.jeszcze) break; } } const a = R.umie('slab'), b = R.umie('ridge'); szansa += (a + b) / 2; if (a >= .75 && b >= .75) umie++; }
    return { szansa: szansa / n * 100, umie: umie / n * 100, bledy: bledy / n, chwyt: chwyt / n, czas: czas / n, ciecia: ciecia / n };
  }), sr = (k) => w.reduce((s, q) => s + q[k], 0) / w.length;
  return { szansa: sr('szansa'), umie: sr('umie'), bledy: sr('bledy'), chwyt: sr('chwyt'), czas: sr('czas'), ciecia: sr('ciecia'), w };
}
// Czy rada prowadzi do celu: każda nieudana para (naciśnięcie, trzymanie) poprawiana po 0,2 s według rady. → { zblizenie: % prób, w których pierwsza poprawka zbliża do okna, cel: % prób, które w końcu trafiają }
const KROK = { wcisnij: [.2, 0], trzymaj: [0, .2], pusc: [0, -.2] }, ZLE = { wcisnij: [-.2, 0], trzymaj: [0, -.2], pusc: [0, .2] };
export async function rady(zepsute = false) {
  await okna(); let n = 0, bliz = 0, cel = 0; for (const [ruch, k, naj] of [['nurkuj', 'slab', 2.5], ['skocz', 'ridge', 3]]) { const U = []; for (let i = 0; i <= 35; i++) for (let j = 1; j <= 30; j++) if (uda(k, i * .1, j * .1)) U.push([i * .1, j * .1]); const d = (a, h) => Math.min(...U.map(([x, y]) => Math.hypot(x - a, y - h)));
    for (let i = 0; i <= naj * 10; i++) for (let j = 1; j <= 28; j++) { let a = i * .1, h = j * .1; if (uda(k, a, h)) continue; n++; const d0 = d(a, h); for (let s = 0; s < 16 && !uda(k, a, h); s++) { const q = rada(ruch, a, h); if (!q) break; const [x, y] = (zepsute ? ZLE : KROK)[q]; a = Math.max(0, a + x); h = Math.max(.1, h + y); if (!s && d(a, h) < d0 - .01) bliz++; } if (uda(k, a, h)) cel++; } }
  return { zblizenie: bliz / n * 100, cel: cel / n * 100 };
}
// Koszt jednej osoby w sekundach: 30 chwytu wraca po 1,8 s w tempie 4,2 na sekundę, każde cięcie przerywa jazdę na półtorej sekundy, a dołożony czas liczy się w całości, choć i tak jest jazdą
const koszt = (w) => w.chwyt / 30 * (1.8 + 30 / 4.2) + w.czas + w.ciecia * 1.5;
export default {
  pytanie: 'Co zrobić z pierwszym błędem, żeby z niego coś zostało, a jazda się nie rwała?',
  miary: [{ n: 'koszt nauki w całym przejeździe (stracony chwyt, powtórki, przerwy)', j: 's na osobę', cel: '<', prog: 50 }, { n: 'osoby, które po dwóch minutach umieją oba ruchy bez pomocy', j: '%', cel: '>', prog: 27 }, { n: 'chwyt stracony na błędach w pierwszych dwóch minutach', j: 'na osobę', cel: '<', prog: 40 }, { n: 'przerwania jazdy (cięcia) w pierwszych dwóch minutach', j: 'na osobę', cel: '<', prog: .1 }, { n: 'zestawy założeń, w których przepis uczy więcej osób', j: '% z 40' }],
  warianty: Object.fromEntries(Object.entries(POLITYKI).map(([k, f]) => [k, async () => { const w = await zmierz(f), c = await zmierz(f, { DO: 270 }), b = await zmierz(POLITYKI.przepis); return [koszt(c), w.umie, w.chwyt, w.ciecia, k === 'przepis' ? null : w.w.filter((q, i) => b.w[i].umie > q.umie).length / 40 * 100]; }])),
};
