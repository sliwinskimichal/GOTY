// Od upadku do steru poniżej sekundy: gra co sekundę zapamiętuje bezpieczną chwilę i po upadku wraca do niej sama, pod krótką zasłoną. Panelu z przyciskiem nie ma.
export const CZAS = { gluchy: .45, film: 1.55, zaslona: .16, ster: .10, odslona: .30, napis: 3.4 };
// Pamięć ostatnich chwil. dobra – da się w niej zacząć: jazda po ziemi, bez nurkowania, przeszkoda co najmniej dwie sekundy dalej. zapis() zwraca kopię stanu
export class Chwile {
  constructor({ co = 1, ile = 16 } = {}) { this.co = co; this.ile = ile; this.l = []; this.t = 0; this.ost = -1e9; this.zapas = 0; }
  krok(dt, dobra, zapis) { this.t += dt; if (!dobra || (this.l.length && this.t - this.l.at(-1).t < this.co)) return false; this.l.push({ t: this.t, stan: zapis() }); if (this.l.length > this.ile) this.l.shift(); return true; }
  // chwila sprzed co najmniej `min` sekund. Drugi upadek w tym samym miejscu cofa o półtorej sekundy dalej, żeby nie zamknąć gracza w pętli
  wez(min = 2.2) { this.zapas = this.t - this.ost < 6 ? Math.min(8, this.zapas + 1.5) : 0; const o = this.l.filter((c) => this.t - c.t >= min + this.zapas).at(-1) ?? this.l[0]; this.ost = this.t; this.l = this.l.filter((c) => c.t < o.t); const s = o.stan; this.l.push({ t: o.t, stan: s }); this.t = this.ost = o.t; return structuredClone(s); }
}
// Przebieg po upadku. krok(dt, stuk) → { stan, zaslona 0…1, wroc: true dokładnie raz, ster: gracz może jechać, napis: 0…1 }. stuk – NOWE wciśnięcie w tej klatce
export class JeszczeRaz {
  constructor(o = {}) { this.C = { ...CZAS, ...o }; this.stan = 'jazda'; this.t = 0; this.od = 1e9; }
  upadek() { this.stan = 'film'; this.t = 0; this.od = 0; }
  krok(dt, stuk = false) { const C = this.C; this.t += dt; this.od += dt; let wroc = false; if (this.stan === 'film' && (this.t >= C.film || (stuk && this.t > C.gluchy))) { this.stan = 'zaslona'; this.t = 0; } else if (this.stan === 'zaslona' && this.t >= C.zaslona) { this.stan = 'powrot'; this.t = 0; wroc = true; } else if (this.stan === 'powrot' && this.t >= C.odslona) this.stan = 'jazda'; const n = this.od / C.napis; return { stan: this.stan, wroc, zaslona: this.stan === 'zaslona' ? Math.min(1, this.t / C.zaslona) : this.stan === 'powrot' ? Math.max(0, 1 - this.t / C.odslona) : 0, ster: this.stan === 'jazda' || (this.stan === 'powrot' && this.t >= C.ster), napis: n >= 1 ? 0 : Math.min(1, this.od / .12, (1 - n) * 8) }; }
}
