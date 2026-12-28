// Interfejs, który nic nie kosztuje, gdy nic się nie zmienia: porównanie z ostatnią pokazaną wartością, zaokrąglenie do tego, co widać, i osobna warstwa.
export class Pole {
  // pisz(wartość) wołane tylko przy zmianie; krok – najmniejsza różnica, którą widać (np. 1/112 dla paska 112 px); co – najkrótsza przerwa między zmianami w sekundach
  constructor(pisz, { krok = 0, co = 0 } = {}) { this.f = pisz; this.k = krok; this.co = co; this.t = 1e9; this.v = undefined; }
  ustaw(v, dt = 0) { this.t += dt; const q = this.k ? Math.round(v / this.k) * this.k : v; if (q === this.v || this.t < this.co) return false; this.v = q; this.t = 0; this.f(q); return true; }
}
// warstwa interfejsu: przeglądarka nie przelicza reszty strony, a paski ruszają się samym przekształceniem
export const css = '.hud{position:absolute;inset:0;pointer-events:none;contain:strict}.hud .pas{transform-origin:0 50%;will-change:transform}';
