// Ciało jest sprężyste wzdłuż: przy ostrodze głowa rusza pierwsza, a fala rozciągnięcia biegnie do ogona. Do tego stałe fale skurczu, zaczepione w ziemi jak u dżdżownicy.
// c – jak szybko biegnie fala (m/s), lepkosc – na ile sekund mięso rozmazuje uderzenie. Stan: u[i] – o ile segment i jest dalej od głowy, niż wynika z długości (m). Równanie struny: a = c²·u″ − 2·b·u′ + bezwładność.
export class Sprezyste {
  constructor({ dl = 132, n = 18, c = 210, tlum = 2.6, lepkosc = .05 } = {}) { this.le = lepkosc; this.dl = dl; this.n = n; this.h = dl / n; this.c = c; this.b = tlum; this.u = new Float64Array(n + 1); this.v = new Float64Array(n + 1); }
  // a – przyspieszenie głowy (m/s²), dt – czas klatki. Uderzenia, które odbiera prędkość w jednej klatce, nie trzeba przycinać: rozciągnięcie nigdy nie przekroczy Δv/c
  krok(a, dt) { const { n, h, c, b, u, v } = this, N = Math.max(1, Math.ceil(dt * 240)), d = dt / N, k = c * c / (h * h), t = k * this.le, dv = this.dv ||= new Float64Array(n + 1); for (let s = 0; s < N; s++) { for (let i = 1; i <= n; i++) { const p = i < n ? i + 1 : n; dv[i] = k * (u[i - 1] - 2 * u[i] + u[p]) + t * (v[i - 1] - 2 * v[i] + v[p]) - 2 * b * v[i] + a; } for (let i = 1; i <= n; i++) { v[i] += dv[i] * d; u[i] += v[i] * d; } } }
  // przesunięcie w dowolnym miejscu ciała (m)
  w(d) { const f = Math.max(0, Math.min(this.n - 1e-6, d / this.h)), i = f | 0; return this.u[i] + (this.u[i + 1] - this.u[i]) * (f - i); }
}
// Stałe fale skurczu: zgrubienie stoi w miejscu względem piasku, a ciało przez nie przepływa. Pod jeźdźcem (15 m) prawie znikają, bo 0,3 m tam i z powrotem półtora raza na sekundę to przeciążenie ponad 2 g. Zwraca przesunięcie wzdłuż ciała (m) i zmianę promienia (×)
export const skurcz = (d, droga, { fala = 44, sila = .045, od = 11, pelne = 32 } = {}) => { const k = 6.2832 / fala, f = (droga - d) * k, g = Math.min(1, Math.max(.12, (d - od) / (pelne - od))); return { u: g * sila / k * Math.sin(f), r: 1 + g * sila * .5 * Math.cos(f) }; };
