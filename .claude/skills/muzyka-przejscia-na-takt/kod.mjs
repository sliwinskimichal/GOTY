// Zegar muzyki. Każda zmiana (nowa część, warstwa, akcent) dostaje chwilę na siatce rytmu, a pilne zmiany krótszą podziałkę.
export class Zegar { constructor(bpm = 104, metrum = 4, start = 0) { this.b = 60 / bpm; this.m = metrum; this.s = start; }
  siatka(co) { return { takt: this.b * this.m, pol: this.b * this.m / 2, cwierc: this.b, osemka: this.b / 2 }[co]; }
  nastepna(t, co = 'takt', zapas = .03) { const d = this.siatka(co); return this.s + Math.ceil((t + zapas - this.s) / d) * d; }
  // im pilniejsza zmiana, tym drobniejsza podziałka: 0 spokojna, 1 natychmiastowa
  zmiana(t, pilnosc = 0) { return this.nastepna(t, pilnosc > .8 ? 'osemka' : pilnosc > .5 ? 'cwierc' : pilnosc > .25 ? 'pol' : 'takt'); }
  takt(t) { return Math.floor((t - this.s) / (this.b * this.m)); } }
