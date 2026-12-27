// Oddech olbrzyma: pracują boki, grzbiet z jeźdźcem prawie stoi, a brzuch nie odrywa się od piasku. Wysiłek skraca oddech i pogłębia go, a dług tlenowy oddaje się długo.
const og = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (x) => x * x * (3 - 2 * x);
export const OKRES = { spoczynek: 9, wysilek: 3.4, wdech: .38 };
// objętość płuc 0…1 w fazie f (0…1): wdech 38% czasu, wydech szybki na początku, potem krótki bezdech
export const objetosc = (f) => (f < OKRES.wdech ? ss(f / OKRES.wdech) : (1 - og((f - OKRES.wdech) / .50)) ** 1.7);
// boki rozchodzą się najmocniej, grzbiet i brzuch prawie wcale
export const bok = (a) => .12 + .88 * Math.sin(a) ** 2;
export class Oddech {
  constructor() { this.f = 0; this.wys = 0; }
  // v – prędkość (m/s), ostroga i strach 0…1
  krok(dt, { v = 0, ostroga = 0, strach = 0 } = {}) { const c = og(v / 140 + ostroga * .75 + strach * .3); this.wys += (c - this.wys) * Math.min(1, dt / (c > this.wys ? 1.6 : 8)); this.okres = OKRES.spoczynek + (OKRES.wysilek - OKRES.spoczynek) * this.wys; this.f = (this.f + dt / this.okres) % 1; return this; }
  // o ile metrów wystaje bok w miejscu d. Fala idzie od karku do ogona jedną piątą cyklu, głowa i ostatnia ćwiartka ciała nie oddychają
  wypchniecie(d, a, { R = 4.6, dl = 132 } = {}) { const g = ss(og((d - 6) / 14)) * (1 - ss(og((d - dl * .62) / (dl * .22)))), q = objetosc((((this.f - .2 * d / dl) % 1) + 1) % 1); return R * (.045 + .035 * this.wys) * g * q * bok(a); }
  // łuski rozchylają się na wdechu (rad)
  luski(d, a) { return this.wypchniecie(d, a) / 4.6 * 2.6; }
  // podmuch z nozdrzy: tylko w pierwszej połowie wydechu, 0…1
  podmuch() { const w = OKRES.wdech, q = (this.f - w) / .28; return q > 0 && q < 1 ? Math.sin(Math.PI * q) ** 2 * (.4 + .6 * this.wys) : 0; }
}
