// Jedna brama dla wszystkiego, co rusza całym obrazem albo błyska. Ekran nie błyśnie częściej niż dwa razy na sekundę, a „mniej ruchu” z telefonu działa od razu, nawet w środku jazdy.
export const TRYBY = { pelny: { wstrzas: 1, blysk: 1, kamera: 1 }, spokojny: { wstrzas: 0, blysk: .3, kamera: .2 } };
export const BLYSK = { naSekunde: 2, zanika: .35 }; // norma WCAG 2.3.1 pozwala na 3; jeden zostaje w zapasie na błyski samej sceny
const fala = (t, a, b) => Math.sin(t * a) * .6 + Math.sin(t * b + 1.7) * .4;
export class Ruch {
  // wybor – null (jak w telefonie), 'pelny' albo 'spokojny'; naj – największe wychylenie obrazu w px CSS
  constructor({ okno = window, wybor = null, naj = 14, zmiana = () => {} } = {}) { this.mq = okno.matchMedia('(prefers-reduced-motion: reduce)'); this.korzen = okno.document.documentElement; this.naj = naj; this.zmiana = zmiana; this.s = this.b = 0; this.B = []; this.wybor = wybor; this.mq.addEventListener('change', () => this.zastosuj()); this.zastosuj(); }
  ustaw(wybor) { this.wybor = wybor; this.zastosuj(); }
  zastosuj() { this.nazwa = this.wybor ?? (this.mq.matches ? 'spokojny' : 'pelny'); this.moc = TRYBY[this.nazwa]; this.korzen.dataset.ruch = this.nazwa; this.zmiana(this.nazwa); }
  // a – 0…1. Kolejne wstrząsy dodają się jak energia, więc trzy na raz nie dają trzy razy większego
  wstrzasnij(a) { this.s = Math.min(1, Math.hypot(this.s, a)); }
  // moc – 0…1, t – czas gry. Ponad limit błysk nie zapala ekranu od nowa, tylko przedłuża trwający; sam piorun na niebie świeci zawsze
  blysnij(moc, t) { this.B = this.B.filter((q) => t - q < 1); if (this.B.length >= BLYSK.naSekunde) return false; this.B.push(t); this.b = Math.max(this.b, moc * this.moc.blysk); return true; }
  // co klatkę: przesunięcie obrazu w px, obrót w radianach, rozjaśnienie 0…1 i mnożnik dla kołysania, przechyłu i zmiany kąta widzenia
  krok(dt, t) { this.s *= Math.exp(-dt / .18); this.b *= Math.exp(-dt / BLYSK.zanika); if (this.s < .02) this.s = 0; const a = this.naj * this.s * this.moc.wstrzas; return { x: a * fala(t, 61, 97), y: a * fala(t, 73, 113), obrot: a * .0011 * fala(t, 47, 83), blysk: this.b, kamera: this.moc.kamera }; }
}
export const css = '[data-ruch=spokojny] *,[data-ruch=spokojny] *::before,[data-ruch=spokojny] *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}';
