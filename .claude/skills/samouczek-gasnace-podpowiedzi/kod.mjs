// Gasną słowa, a nie znaki. Słowa (2) do drugiego udanego razu i znowu po każdym błędzie, aż wyjdzie. Znak na samej rzeczy (1) zostaje na zawsze, bo nie odrywa wzroku od drogi.
export const UDANE = 2;
export class Wiedza {
  // stan z zapisu gry albo pusty: { ruch: { d: ile jeszcze razy ze słowami, n: ile razy wyszło (po błędzie połowa), t: kiedy ostatnio } }
  constructor(stan = {}) { this.k = stan; }
  poziom(ruch) { const q = this.k[ruch]; return !q || q.d > 0 ? 2 : 1; }
  // po każdej okazji. t – sekundy
  zapisz(ruch, udane, t = 0) { const q = this.k[ruch] ||= { d: UDANE, n: 0, t }; if (udane) { q.d = Math.max(0, q.d - 1); q.n++; q.t = t; } else { q.d = Math.max(q.d, 1); q.n >>= 1; } return q; }
}
