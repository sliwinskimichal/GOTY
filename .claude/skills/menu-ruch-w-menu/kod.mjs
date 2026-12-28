// Ruch na ekranie tytułowym: jedna rzecz rusza się szybko (postać), kamera ledwo płynie, napisy stoją, a przycisk odzywa się dopiero wtedy, gdy gracz się waha.
// Kołysanie kamery z dwóch powolnych fal, których okresy nie mają wspólnej wielokrotności, więc nigdy nie widać pętli. → { obrot (rad), wzlot (m) }. mocno: 1 zwykle, 0 przy ograniczonym ruchu
export const kolysanie = (t, { mocno = 1, kat = .10, wys = .12 } = {}) => ({ obrot: mocno * kat * (.72 * Math.sin(t * .131) + .28 * Math.sin(t * .0793 + 1.3)), wzlot: mocno * wys * Math.sin(t * .0967 + .6) });
// jak szybko płynie przez to dalekie tło, w px CSS na sekundę. Trzymaj poniżej 20, a obszar pod napisami poniżej 8
export const predkoscTla = (t, o = {}, pxNaRad = 868) => Math.abs(kolysanie(t + .05, o).obrot - kolysanie(t - .05, o).obrot) / .1 * pxNaRad;
// Przycisk bierze jeden oddech po `cisza` sekundach bez dotknięcia, a potem co `co` sekund. Żadnego mrugania od początku
export const ODDECH = { cisza: 6, co: 9, czas: .9, skala: 1.045 };
export class Oddech {
  constructor(przycisk, o = {}) { Object.assign(this, ODDECH, o); this.p = przycisk; this.od = 0; this.X = new AbortController(); this.spokoj = o.spokoj ?? matchMedia('(prefers-reduced-motion: reduce)').matches; for (const n of ['pointerdown', 'pointermove', 'keydown']) addEventListener(n, () => (this.od = this.t), { signal: this.X.signal, passive: true }); this.t = 0; }
  // wołaj co klatkę z czasem w sekundach; zwraca skalę przycisku (1 = spokój)
  krok(t) { this.t = t; const c = t - this.od - this.cisza; let s = 1; if (c >= 0 && !this.spokoj) { const f = (c % this.co) / this.czas; if (f < 1) s = 1 + (this.skala - 1) * Math.sin(Math.PI * f) ** 2; } if (s !== this.s) this.p.style.transform = s === 1 ? '' : `scale(${s.toFixed(4)})`; return (this.s = s); }
  zdejmij() { this.X.abort(); this.p.style.transform = ''; }
}
