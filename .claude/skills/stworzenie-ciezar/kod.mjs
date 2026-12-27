// Ciężar widać po czasie: duże ciało rusza późno, długo dochodzi do celu i jeszcze dłużej się uspokaja. Sterowanie zostaje szybkie, bo szybka jest mała część ruchu.
// Froude: czas ruchu rośnie z pierwiastkiem wielkości. Cykl kroku człowieka (1,8 m) trwa 1,1 s
export const okres = (metry, g = 9.81) => 1.1 * Math.sqrt(metry / 1.8 * 9.81 / g);
export const wielkosc = (sekundy) => 1.8 * (sekundy / 1.1) ** 2;
// Wartość widoczna = szybka część (od razu, dla palca) + masa na sprężynie (późno i z lekkim przeciągnięciem)
export class Masa {
  constructor({ T = 3.2, szybko = .20, ts = .08, tlum = .62 } = {}) { Object.assign(this, { w: 6.2832 / T, k: szybko, ts, z: tlum, a: 0, x: 0, v: 0 }); }
  krok(cel, dt) { const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) { this.a += (cel - this.a) * (1 - Math.exp(-h / this.ts)); this.v += (this.w * this.w * (cel - this.x) - 2 * this.z * this.w * this.v) * h; this.x += this.v * h; } return this.k * this.a + (1 - this.k) * this.x; }
}
// Drżenie po uderzeniu olbrzyma: niskie i długie. Zamiast szumu 12 Hz dwa mody 1,9 i 3,1 Hz, gasną przez sekundę
export const wstrzas = (t, sila = 1) => (t <= 0 ? [0, 0] : [Math.sin(t * 11.9), Math.sin(t * 19.5 + .7)].map((q, i) => sila * q * Math.exp(-t / (i ? .38 : .62)) * (i ? .4 : 1) * Math.min(1, t / .03)));
