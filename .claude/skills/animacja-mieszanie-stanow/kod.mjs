// Przejście bez szarpnięcia: nowy stan gra od razu w całości, a różnica między tym, co było widać, a nowym stanem gaśnie po gładkiej krzywej razem ze swoją prędkością. Liczy się jeden stan, nie dwa, i można przerwać w dowolnej chwili.
const { atan2, sin, cos, hypot } = Math;
export const qmn = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], qodw = (q) => [-q[0], -q[1], -q[2], q[3]];
export const naOs = (q) => { const s = q[3] < 0 ? -1 : 1, l = hypot(q[0], q[1], q[2]), k = l < 1e-6 ? 2 : 2 * atan2(l, q[3] * s) / l; return [q[0] * k * s, q[1] * k * s, q[2] * k * s]; }, zOsi = (v) => { const l = hypot(...v), k = l < 1e-6 ? .5 : sin(l / 2) / l; return [v[0] * k, v[1] * k, v[2] * k, cos(l / 2)]; };
// gaśnięcie: różnica x0 i jej prędkość v0 schodzą do zera dokładnie w chwili T, bez skoku przyspieszenia na obu końcach
const gas = (x0, v0, s, T) => (s >= 1 ? 0 : x0 * (1 - s * s * s * (10 - 15 * s + 6 * s * s)) + v0 * T * s * (1 - s * s * (6 - 8 * s + 3 * s * s)));
// Stan to słownik {nazwa: liczba[] albo {q:[x,y,z,w]}}: punkty, przesunięcia i kąty jako tablice, obroty jako kwaterniony. czas – po ilu sekundach różnica znika zupełnie
export class Przejscie { constructor(czas = .36) { this.T = czas; this.r = {}; this.w = null; this.pw = null; this.dt = 1 / 60; this.t = 1e9; this.nowy = false; }
  // wołaj w klatce, w której zmienia się stan, przed krok()
  zmien(czas) { if (czas) this.T = czas; this.nowy = true; }
  // cel – poza nowego stanu w tej klatce; pop – ta sama poza klatkę wcześniej (gdy nowy stan sam się szybko rusza; można pominąć). Zwraca pozę do pokazania
  krok(cel, dt, pop = null) { const o = {}, roz = (a, b) => (a.q ? naOs(qmn(a.q, qodw(b.q))) : a.map((v, i) => v - b[i])); if (this.nowy && this.w) { this.r = {}; for (const k in cel) if (this.w[k]) { const v = this.pw?.[k] ? roz(this.w[k], this.pw[k]).map((q) => q / this.dt) : null, u = pop?.[k] ? roz(cel[k], pop[k]).map((q) => q / dt) : null, x = roz(this.w[k], cel[k]); this.r[k] = [x, x.map((_, i) => (v ? v[i] : 0) - (u ? u[i] : 0))]; } this.t = 0; } this.nowy = false; this.t += dt; const s = this.t / this.T;
    for (const k in cel) { const r = this.r[k], c = cel[k]; if (!r || s >= 1) { o[k] = c; continue; } const x = r[0].map((v, i) => gas(v, r[1][i], s, this.T)); o[k] = c.q ? { q: qmn(zOsi(x), c.q) } : c.map((v, i) => v + x[i]); }
    this.pw = this.w; this.w = o; this.dt = dt; return o; } }
// Szybciej wolno reagować na uderzenie, wolniej wracać do spokoju
export const CZASY = { uderzenie: .12, polecenie: .26, 'zmiana jazdy': .42, powrot: .70 };
// Czas z drogi: gładkie przejście ma szczyt przyspieszenia 5,77·droga/czas², więc duża zmiana pozy musi trwać dłużej niż mała. droga – o ile metrów przenosi się głowa albo biodra, a – ile ciało znosi (100 m/s² to mocne szarpnięcie)
export const czasDrogi = (droga, a = 100) => Math.max(.12, Math.min(.36, Math.sqrt(5.77 * droga / a)));
