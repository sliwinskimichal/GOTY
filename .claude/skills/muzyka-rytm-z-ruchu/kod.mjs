// Ruch i muzyka w jednym rytmie: tempo dobrane do ruchu, a animacja dociągana do uderzeń o kilka procent, czego nie widać.
export const tempo = (okres, min = 88, max = 118) => { let b = 60 / okres; while (b < min) b *= 2; while (b > max) b /= 2; return b >= min ? b : Math.max(min, Math.min(max, 60 / okres)); };
export class Zgranie { constructor(bpm, o = {}) { this.b = 60 / bpm; this.o = { najwyzej: .07, sila: .9, uderzen: 2, ...o }; this.f = 0; }
  // okres – naturalny okres ruchu w s; zwraca fazę animacji 0..1 (0 = szczyt ruchu, który ma trafić w uderzenie)
  krok(t, dt, okres) { const P = this.b * this.o.uderzen, cel = t / P, r = this.f - cel, e = r - Math.round(r), m = this.o.najwyzej; this.f += dt / okres * (1 + Math.max(-m, Math.min(m, -e * this.o.sila))); return this.f - Math.floor(this.f); } }
