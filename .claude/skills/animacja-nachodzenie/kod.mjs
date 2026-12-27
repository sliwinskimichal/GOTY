// Części ciała ruszają i stają jedna po drugiej. Kolejność zależy od tego, kto zaczął ruch: wola (najpierw oczy i głowa), siła z nóg (biodra, tułów, ręka) albo podłoże (biodra, tułów, głowa na końcu).
import { nastaw, krok } from '../animacja-sprezyna-tlumiona/kod.mjs';
export const KOLEJ = { wola: ['oczy', 'glowa', 'piers', 'biodra'], sila: ['biodra', 'piers', 'bark', 'dlon'], podloze: ['biodra', 'piers', 'glowa'] };
// czas, sprezyste – jak szybko rusza pierwsza część i o ile przestrzela; odstep – o ile sekund później każda następna; odbicie rośnie z każdą częścią, bo końce są lżejsze; ile – o ile mocniej rusza się każda następna
export class Fala { constructor(czesci, { czas = .24, sprezyste = 0, odstep = .07, odbicie = .03, ile = 1 } = {}) { this.c = czesci.map((nazwa, i) => ({ nazwa, s: { x: 0, v: 0 }, n: i ? nastaw(odstep / .514, Math.min(.3, odbicie * i)) : nastaw(czas, sprezyste), k: ile ** i })); this.w = {}; }
  // cel: liczba (kąt, przechył, przysiad); jedzie: cel zmienia się co klatkę. Zwraca {nazwa części: wartość}
  krok(cel, dt, jedzie = false) { let g = cel; this.c.forEach((q, i) => { g = krok(q.s, g, q.n, dt, { jedzie: i > 0 || jedzie }); this.w[q.nazwa] = g * q.k; }); return this.w; } }
// Ustawienia dla ciała, którym szarpie grzbiet: napiecie 0 – stoi luźno, 1 – trzyma liny. Dobrane do biernego ciała z trzech odcinków; napięte rusza się prawie jako jedna bryła
export const PODLOZE = (napiecie = 0) => { const m = (a, b) => a + (b - a) * napiecie; return { czas: m(.45, .36), sprezyste: m(.3, .4), odstep: m(.08, .01), odbicie: .03 }; };
