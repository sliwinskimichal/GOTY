// Systemowe „wstecz” idzie zawsze o jeden ekran na zewnątrz: ustawienia → pauza → tytuł → wyjście. W historii przeglądarki leży najwyżej jeden dodatkowy wpis, więc nic się nie zapętla.
export class Wstecz {
  constructor({ okno = window, straznik } = {}) { this.o = okno; this.stos = []; this.wpis = false; this.cw = null; this.moje = 0; this.tryb = straznik || ('CloseWatcher' in okno ? 'system' : 'historia'); okno.addEventListener('popstate', () => { if (this.moje) { this.moje--; return; } if (!this.wpis) return; this.wpis = false; this.cofnij(); }); }
  // wołaj w odpowiedzi na dotknięcie, gdy otwierasz ekran albo zaczynasz przejazd. wstecz() robi krok na zewnątrz i może otworzyć następny ekran
  otworz(wstecz) { this.stos.push(wstecz); this.pilnuj(); }
  // ekran zamknięty przyciskiem w grze, a nie gestem
  zamknij(ile = 1) { this.stos.length = Math.max(0, this.stos.length - ile); this.pilnuj(); }
  cofnij() { const f = this.stos.pop(); if (f) f(); this.pilnuj(); }
  // wyrównanie dopiero na końcu zadania: „zamknij” i zaraz „otworz” nie może ruszyć historii, bo history.back() działa z opóźnieniem
  pilnuj() { if (!this.czeka) { this.czeka = true; queueMicrotask(() => { this.czeka = false; this.wyrownaj(); }); } }
  wyrownaj() { const o = this.o; if (this.tryb === 'system') { if (this.stos.length && !this.cw) { const c = (this.cw = new o.CloseWatcher()); c.onclose = () => { if (this.cw !== c) return; this.cw = null; this.cofnij(); }; } else if (!this.stos.length && this.cw) { const c = this.cw; this.cw = null; c.destroy(); } return; }
    if (this.stos.length && !this.wpis) { o.history.pushState({ gra: 1 }, ''); this.wpis = true; } else if (!this.stos.length && this.wpis) { this.wpis = false; this.moje++; o.history.back(); } }
}
