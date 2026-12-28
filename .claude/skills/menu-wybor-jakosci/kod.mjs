// Wybór jakości, który mówi o skutku, a nie o technice: „Płynny” pilnuje 60 klatek, „Ładny” pilnuje równych 30 i daje więcej szczegółów, „Auto” wybiera między nimi. Żaden wybór nie wyłącza automatu, więc nie da się zepsuć gry.
export const WARTOSCI = [['auto', 'Auto'], ['plynny', 'Płynny'], ['ladny', 'Ładny']];
// cel klatki w ms i zakres skali obrazu (bok)
export const TRYB = { plynny: { cel: 1000 / 60, skala: [.45, 1] }, ladny: { cel: 1000 / 30, skala: [.8, 1] } };
export class Jakosc {
  // poziomy: ile jest zestawów efektów (0 = najlżejszy). start: poziom zgadnięty z nazwy układu graficznego
  constructor({ wybor = 'auto', poziomy = 3, start = 1 } = {}) { this.n = poziomy; this.poziom = start; this.ustaw(wybor, start); }
  ustaw(wybor, start = this.poziom) { this.wybor = wybor; this.tryb = wybor === 'ladny' ? 'ladny' : 'plynny'; this.poziom = Math.min(this.n - 1, wybor === 'ladny' ? start + 1 : start); this.skala = wybor === 'ladny' ? 1 : .85; Object.assign(this, { p: [], t: 0, s: 0, cisza: 2, dobrze: 0, zle: 0, czekaj: 6, gora: -99, wejscie: null, zakaz: 0, ileZakaz: 60 }); }
  // ms – prawdziwy odstęp klatek. → true, gdy zmieniła się skala, poziom albo tryb. Decyzja raz na sekundę
  krok(ms) {
    if (ms > 250) return false; const T = TRYB[this.tryb]; this.t += ms / 1000; this.p.push(ms); if (this.t < 1) return false; this.s++;
    const P = this.p.sort((a, b) => a - b), typ = P[Math.floor(P.length * .6)], gorsze = P[Math.floor(P.length * .9)], pozne = P.filter((x) => x > T.cel * 1.3).length / P.length; this.p = []; this.t = 0; if (this.cisza > 0) { this.cisza--; return false; }
    const [dol, szczyt] = T.skala, byl = [this.skala, this.poziom, this.tryb].join();
    if (pozne > .1) { this.dobrze = 0; if (this.s - this.gora < 15) { this.czekaj = Math.min(120, this.czekaj * 2); this.gora = -99; } const k = Math.min(.93, Math.max(.7, Math.sqrt(T.cel / gorsze))), W = this.wejscie;
      // nieudana wspinaczka na wyższy poziom: wróć do tego, co działało, i długo nie próbuj
      if (W && this.skala * k < W.skala * .85) { this.poziom = W.poziom; this.skala = W.skala; this.wejscie = null; this.zakaz = this.s + this.ileZakaz; this.ileZakaz *= 2; this.cisza = 1; }
      else if (this.skala > dol + .01) this.skala = Math.max(dol, this.skala * k); else if (this.poziom > 0) { this.poziom--; this.skala = (dol + szczyt) / 2; this.cisza = 1; } else if (this.wybor === 'auto' && this.tryb === 'plynny' && ++this.zle > 2) { this.tryb = 'ladny'; this.skala = .8; this.cisza = 1; } }
    else { this.zle = 0; if (++this.dobrze >= this.czekaj && typ < T.cel * 1.12) { this.dobrze = 0; if (this.skala < szczyt - .01) { this.skala = Math.min(szczyt, this.skala * 1.07); this.gora = this.s; } else if (this.poziom < this.n - 1 && this.s >= this.zakaz) { this.wejscie = { poziom: this.poziom, skala: this.skala }; this.poziom++; this.skala = .9; this.gora = this.s; this.cisza = 1; } } }
    return byl !== [this.skala, this.poziom, this.tryb].join();
  }
  // dopisek pod „Auto” w ustawieniach
  get opis() { return this.wybor !== 'auto' ? '' : this.tryb === 'ladny' ? 'teraz: ładny' : 'teraz: płynny'; }
}
