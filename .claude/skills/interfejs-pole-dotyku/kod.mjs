// Pole dotyku większe niż obrazek: o tym, który przycisk wciśnięto, decyduje najbliższa KRAWĘDŹ, a nie trafienie w kółko. Pole samo przesuwa się tam, gdzie naprawdę ląduje kciuk.
export const DOTYK = { mm: .1646, najmniej: 58, odstep: 20, zapas: 64 }; // px CSS: najmniejsza średnica celu (9,6 mm), przerwa między obrazkami, zasięg pola poza obrazek
export class Pola {
  // przyciski: [{ id, x, y, r }] środki i promienie obrazków w px CSS. nauka – jaka część pomyłki przesuwa pole po każdym dotknięciu, naj – największe przesunięcie
  constructor(przyciski, { zapas = DOTYK.zapas, nauka = .14, naj = 44 } = {}) { this.p = przyciski; this.zapas = zapas; this.nauka = nauka; this.naj = naj; this.dx = this.dy = 0; }
  // który przycisk obejmuje punkt (null – żaden, dotyk należy do steru)
  gdzie(x, y, teraz = null) { let b = null, m = this.zapas; for (const q of this.p) { const d = Math.hypot(x - q.x - this.dx, y - q.y - this.dy) - q.r - (q.id === teraz ? 12 : 0); if (d < m) { m = d; b = q; } } return b; }
  // przyłożenie palca: zwraca id i uczy się stałego przesunięcia tego kciuka (wspólnego dla wszystkich przycisków)
  wcisnij(x, y) { const b = this.gdzie(x, y); if (!b) return null; const c = (v) => Math.max(-this.naj, Math.min(this.naj, v)); this.dx = c(this.dx + (x - b.x - this.dx) * this.nauka); this.dy = c(this.dy + (y - b.y - this.dy) * this.nauka); return b.id; }
  // palec przesunięty bez odrywania przechodzi na sąsiedni przycisk; 12 px zapasu, żeby nie migotało na granicy
  przesun(x, y, teraz) { const b = this.gdzie(x, y, teraz); return b ? b.id : teraz; }
}
