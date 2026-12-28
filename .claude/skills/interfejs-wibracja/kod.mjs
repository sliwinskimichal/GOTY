// Wibracja jako cztery słowa, a nie echo każdego zdarzenia. Nowe wywołanie navigator.vibrate PRZERYWA poprzednie, więc słabsze słowo nigdy nie może wejść w środek mocniejszego.
export const SLOWA = { trafienie: [24], sukces: [24, 70, 24], cios: [80], koniec: [60, 60, 160] }; // ms: drganie, przerwa, drganie…
const WAGA = { trafienie: 1, sukces: 2, cios: 3, koniec: 4 };
export class Wibracja {
  // wlaczone() – opcja gracza; nav – navigator; przerwa – cisza po słowie, żeby dwa nie zlały się w jedno; budzet – sekund drgania na minutę dla słów poniżej ciosu
  constructor({ wlaczone = () => true, nav = navigator, przerwa = .16, budzet = 1.6 } = {}) { Object.assign(this, { wl: wlaczone, nav, przerwa, budzet }); this.doK = -1; this.w = 0; this.H = []; }
  // teraz – czas gry w sekundach. Zwraca true, gdy telefon dostał słowo. Żadna informacja nie może istnieć TYLKO tutaj: iPhone nie ma tego w przeglądarce
  daj(slowo, teraz) { const p = SLOWA[slowo], w = WAGA[slowo]; if (!p || !this.nav.vibrate || !this.wl()) return false; if (teraz < this.doK && w <= this.w) return false; const drga = p.reduce((a, x, i) => a + (i % 2 ? 0 : x), 0) / 1000; this.H = this.H.filter((h) => teraz - h[0] < 60); if (w < WAGA.cios && this.H.reduce((a, h) => a + h[1], 0) + drga > this.budzet) return false; this.H.push([teraz, drga]); this.doK = teraz + p.reduce((a, x) => a + x, 0) / 1000 + this.przerwa; this.w = w; try { return this.nav.vibrate(p); } catch { return false; } }
}
