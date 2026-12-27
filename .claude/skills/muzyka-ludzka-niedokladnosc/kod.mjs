// Odchyłki jak u człowieka: sąsiednie nuty odchylają się podobnie (szum 1/f), a całość nie odpływa od rytmu.
export class Reka { constructor(los, o = {}) { this.R = los; this.o = { ms: 9, sila: .12, ...o }; this.p = new Float64Array(5); this.k = 0; for (let i = 0; i < 5; i++) this.p[i] = this.g(); this.q = 0; }
  g() { return this.R() + this.R() + this.R() - 1.5; }
  // zwraca {ms: przesunięcie w milisekundach, sila: mnożnik głośności}
  nuta() { this.k++; for (let i = 0; i < 5; i++) if (this.k % (1 << i) === 0) this.p[i] = this.g(); let s = 0; for (const v of this.p) s += v; s /= Math.sqrt(5) * .5; this.q += (s - this.q) * .02; const x = s - this.q; return { ms: Math.max(-22, Math.min(22, x * this.o.ms)), sila: 1 - x * this.o.sila * .5 + this.g() * this.o.sila * .4 }; } }
