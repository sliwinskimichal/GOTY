// Znajdźki zbierane jedna po drugiej grają wznoszącą się melodię w skali gry; przerwa zaczyna ją od nowa.
import { SKALE } from '../dzwiek-wspolny-stroj/kod.mjs';
export class Zbieranie { constructor(o = {}) { this.o = { tonika: 293.66, przerwa: 1.3, skala: SKALE.pentatonika, najwyzej: 11, ...o }; this.t = -9; this.n = 0; }
  // zwraca {f, seria, figura}: figura 0 zwykła nuta, 1 mała ozdoba przy piątej, 2 duża przy dziesiątej i co dziesięć
  wez(t) { this.n = t - this.t <= this.o.przerwa ? this.n + 1 : 1; this.t = t; const S = this.o.skala, m = this.o.najwyzej; let k = this.n - 1; if (k > m) k = m - 3 + (k - m) % 4; const c = Math.floor(k / S.length) * 1200 + S[k % S.length]; return { f: this.o.tonika * Math.pow(2, c / 1200), seria: this.n, figura: this.n % 10 === 0 ? 2 : this.n === 5 ? 1 : 0 }; } }
