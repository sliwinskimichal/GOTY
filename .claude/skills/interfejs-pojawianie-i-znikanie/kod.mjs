// Wskaźnik pojawia się, zanim będzie potrzebny, zostaje dość długo, żeby go odczytać, i znika powoli. Między tymi chwilami kadr jest czysty.
export const CZAS = { wejscie: .12, wyjscie: .6, najmniej: 2.4, dalej: 1.6 }; // s: pojawienie, zniknięcie, najkrócej na ekranie, ile zostaje po ustaniu potrzeby
export class Widocznosc {
  constructor(el, o = {}) { this.el = el; this.o = { ...CZAS, ...o }; this.k = 0; this.od = 99; this.po = 99; this.jest = false; this.w = null; }
  // potrzeba – czy wskaźnik coś teraz znaczy (patrz potrzeby()); zwraca krycie 0…1
  krok(potrzeba, dt) { const o = this.o; this.od += dt; this.po = potrzeba ? 0 : this.po + dt; if (potrzeba && !this.jest) { this.jest = true; this.od = 0; } else if (this.jest && this.po > o.dalej && this.od > o.najmniej) this.jest = false; this.k = this.jest ? Math.min(1, this.k + dt / o.wejscie) : Math.max(0, this.k - dt / o.wyjscie); const v = Math.round(this.k * 20) / 20; if (this.el && v !== this.w) { this.w = v; this.el.style.opacity = v; this.el.style.visibility = v ? '' : 'hidden'; } return this.k; }
}
// próg z zapasem: włącza się poniżej a, wyłącza dopiero powyżej b
export const prog = (a, b) => { let w = false; return (v) => (w = w ? v < b : v < a); };
// Kiedy który wskaźnik coś znaczy (pełny bursztyn zgłasza się raz, w chwili napełnienia). s – stan gry, przed – sekundy do najbliższej rzeczy, która kosztuje chwyt (Infinity, gdy żadnej)
export function potrzeby() { const burza = prog(320, 380), chwyt = prog(55, 65); let g = 100, m = 1e9, byl = true; return (s, przed) => { const spadl = s.grip < g - .5, cofa = s.gap < m - .05; g = s.grip; m = s.gap; const pelny = s.fuel >= 99 && !byl; byl = byl ? s.fuel >= 80 : pelny; return { burza: burza(s.gap) || (cofa && s.gap < 520), chwyt: chwyt(s.grip) || spadl || przed < 2.5, bursztyn: s.ostroga || pelny, seria: s.chain >= 2 }; }; }
