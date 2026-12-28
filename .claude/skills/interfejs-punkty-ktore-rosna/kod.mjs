// Punkty widać w dwóch miejscach: „+220” wyskakuje tam, gdzie gracz właśnie patrzy (przy rozbitej rzeczy), a licznik w rogu reaguje w tej samej klatce i kończy dodawać w ćwierć sekundy.
export const LICZNIK = { odrazu: .34, dogania: .08, koniec: .4 }; // ułamek w pierwszej klatce, stała czasu pogoni i najdłuższe dodawanie w sekundach
export class Licznik {
  constructor(start = 0, o = {}) { this.o = { ...LICZNIK, ...o }; this.cel = this.p = start; this.t = 9; }
  dodaj(ile) { this.cel += ile; this.p += (this.cel - this.p) * this.o.odrazu; this.t = 0; }
  krok(dt) { const o = this.o; this.t += dt; this.p = this.t >= o.koniec ? this.cel : this.p + (this.cel - this.p) * (1 - Math.exp(-dt / o.dogania)); return Math.round(this.p); }
}
export const liczba = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');
export const DOPISEK = { px: 32, nad: 78, bok: 22, zyje: .85, znika: .22, laczy: .55 }; // wysokość pisma, przesunięcie od zdarzenia w px CSS (nad drogą, nie na niej), czasy w sekundach
export class Dopisek {
  constructor(o = {}) { this.o = { ...DOPISEK, ...o }; this.ile = 0; this.t = 9; this.x = this.y = 0; }
  // zdarzenie na ekranie w (x, y); w, h – rozmiar ekranu. Następne punkty w ciągu pół sekundy dopisują się do tej samej liczby, zamiast tworzyć stos
  dodaj(ile, x, y, w, h) { const o = this.o; if (this.t > o.laczy) { this.ile = 0; const s = x > w / 2 ? -1 : 1; this.x = Math.max(56, Math.min(w - 56, x + s * o.bok)); this.y = Math.max(h * .2, Math.min(h * .6, y - o.nad)); } this.ile += ile; this.t = 0; }
  krok(dt) { const o = this.o, t = (this.t += dt); if (t > o.zyje) return null; const k = Math.min(1, t / .07); return { tekst: '+' + liczba(this.ile), x: this.x, y: this.y - t * 26, skala: 1 + (1 - k) * .35 + (k === 1 ? 0 : .1), krycie: Math.min(1, (o.zyje - t) / o.znika) }; }
}
