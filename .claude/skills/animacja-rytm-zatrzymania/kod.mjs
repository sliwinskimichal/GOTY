// Uderzenie zatrzymuje świat w dwóch krokach: kilka klatek prawie stoi, potem czas rozpędza się z powrotem. Seria uderzeń zatrzymuje coraz krócej, a słabe nie zatrzymuje wcale.
const { max, min, exp } = Math, g = (x) => x * x * x * (x * (x * 6 - 15) + 10);
export class Zatrzymanie { constructor({ stop = .065, rozped = .24, dno = .05, prog = .3, przerwa = .45 } = {}) { Object.assign(this, { stop, rozped, dno, prog, przerwa, a: 0, b: 0, t: 9, zm: 0, tempo: 1, s: 0 }); }
  // sila 0…1 (kolumna .3, wieża .6, kolos 1). Zwraca, czy zatrzymało
  uderz(sila) { const s = sila / (1 + 1.6 * this.zm); this.zm = min(1.5, this.zm + .45 * sila); if (s < this.prog || (this.t < this.przerwa && s <= this.s)) return false; const k = min(1, (s - this.prog) / (1 - this.prog)); this.a = this.stop * (.5 + .5 * k); this.b = this.rozped * (.55 + .45 * k); this.t = 0; this.s = s; return true; }
  // dt – prawdziwy czas klatki. Zwraca tempo świata 0,05…1; dźwięk, wstrząs kamery i interfejs jadą na prawdziwym dt
  krok(dt) { const t0 = this.t, t1 = t0 + dt; this.t = t1; this.zm *= exp(-dt / 2.2); const f = (t) => (t < this.a ? this.dno : t < this.a + this.b ? this.dno + (1 - this.dno) * g((t - this.a) / this.b) : 1); if (t0 > this.a + this.b) return (this.tempo = 1); let s = 0; for (let i = 0; i < 6; i++) s += f(t0 + (i + .5) / 6 * dt); return (this.tempo = s / 6); } }
