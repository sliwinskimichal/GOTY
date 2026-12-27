// Powrót z pauzy: obraz jest od razu odsłonięty, ale gra stoi, dopóki palec nie wróci na ster (najwyżej 3 s), a potem rozpędza się przez pół sekundy.
// Wciśnięcia zrobione podczas pauzy nie przechodzą do gry, a przycisk trzymany w chwili zatrzymania jest podświetlony, żeby wiadomo było, co wcisnąć z powrotem.
export const POWROT = { najdluzej: 3, najkrocej: .35, rozped: .55, dno: .2 };
export class Powrot {
  // trzymane – co gracz trzymał w chwili pauzy, np. ['nurkuj']
  constructor(trzymane = [], o = {}) { Object.assign(this, POWROT, o); this.trzymane = trzymane; this.t = 0; this.r = -1; }
  // dt – prawdziwy czas; naSterze – palec leży na sterze albo klawisz jest wciśnięty PO zamknięciu menu. → { tempo 0…1, zostalo 0…1 (pierścień), pokaz: co podświetlić, gotowe }
  krok(dt, naSterze) { this.t += dt; if (this.r < 0 && ((naSterze && this.t >= this.najkrocej) || this.t >= this.najdluzej)) this.r = 0; else if (this.r >= 0) this.r += dt; const k = this.r < 0 ? 0 : Math.min(1, this.r / this.rozped); return { tempo: this.r < 0 ? 0 : this.dno + (1 - this.dno) * k * k * (3 - 2 * k), zostalo: this.r < 0 ? 1 - this.t / this.najdluzej : 0, pokaz: k < 1 ? this.trzymane : [], gotowe: k >= 1 }; }
}
// Wejście gracza przez bramkę. To, co było wciśnięte przy zamykaniu menu, nie liczy się aż do puszczenia. To, co gracz trzymał PRZED pauzą, gra trzyma za niego, dopóki sam nie dotknie steru albo nie minie chwila
export class Bramka {
  constructor({ dalej = .8 } = {}) { this.dalej = dalej; this.stare = null; this.zly = new Set(); this.t = 0; }
  // stan = { ster: −1…1, przyciski: ['nurkuj', …] }
  pauza(stan) { this.stare = { ster: stan.ster, przyciski: [...stan.przyciski] }; } zamknij(stan) { this.zly = new Set(stan.przyciski); this.t = 0; }
  // dt – czas gry; dotyk – gracz właśnie steruje palcem albo klawiszem
  przepusc(dt, stan, dotyk) { for (const k of [...this.zly]) if (!stan.przyciski.includes(k)) this.zly.delete(k); const p = stan.przyciski.filter((k) => !this.zly.has(k)); this.t += dt; if (this.stare && (dotyk || p.length || this.t > this.dalej)) this.stare = null; return this.stare ? { ster: this.stare.ster * Math.max(0, 1 - this.t / this.dalej), przyciski: this.stare.przyciski } : { ster: stan.ster, przyciski: p }; }
}
