// Głos stworzenia ma zawsze powód. Zdarzenie wybiera kategorię, a przerwy i pierwszeństwo pilnują, żeby nie gadało bez przerwy.
export const KATEGORIE = { // [pierwszeństwo, przerwa własna w s, ile wariantów]
  bol: [9, 1.5, 4], strach: [8, 9, 3], wysilek: [6, 2.5, 5], triumf: [6, 8, 3], ostrzezenie: [7, 10, 2], ulga: [4, 14, 3], ciekawosc: [3, 16, 3], pomruk: [1, 11, 5], westchnienie: [1, 18, 3], drzemka: [0, 25, 2] };
// zdarzenie gry → kategoria
export const POWOD = { uderzenie_bazalt: 'bol', zrzucenie: 'bol', burza_blisko: 'strach', skok: 'wysilek', wynurzenie: 'wysilek', ruina: 'triumf', bazalt_przed: 'ostrzezenie', ucieczka_burzy: 'ulga', dzwon: 'ciekawosc', spokoj: 'pomruk', dlugi_spokoj: 'westchnienie', postoj: 'drzemka' };
export class Glosy { constructor(los, odstep = 2.2) { this.R = los; this.od = odstep; this.t = -9; this.p = 0; this.kiedy = {}; this.wariant = {}; }
  // zwraca {kategoria, wariant} albo null
  zdarzenie(nazwa, t) { const k = POWOD[nazwa]; if (!k) return null; const [p, przerwa, ile] = KATEGORIE[k]; if (t - (this.kiedy[k] ?? -99) < przerwa || (t - this.t < this.od && p <= this.p + 1)) return null; let w; do w = Math.floor(this.R() * ile); while (ile > 1 && w === this.wariant[k]); this.wariant[k] = w; this.kiedy[k] = t; this.t = t; this.p = p; return { kategoria: k, wariant: w }; } }
