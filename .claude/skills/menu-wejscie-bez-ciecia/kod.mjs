// Wejście z tytułu do jazdy jednym ruchem kamery: łuk wokół postaci po krótszej stronie, ze stałą prędkością obrotu w środku. Ster działa od chwili, w której prawo na ekranie znaczy prawo w grze.
const { sin, cos, atan2, hypot, PI, max, min } = Math, C = (t) => min(1, max(0, t));
// jazda równym tempem z łagodnym ruszaniem i stawaniem: na brzegach po r czasu. Szczyt prędkości 1/(1 − r), zamiast 1,875 zwykłej krzywej „wolno-szybko-wolno”
export const rowno = (t, r = .3) => { t = C(t); const v = 1 / (1 - r), g = (u) => u - sin(PI * u / r) * r / PI; return t < r ? v / 2 * g(t) : t > 1 - r ? 1 - v / 2 * g(1 - t) : v / 2 * r + v * (t - r); };
export const OBROT = 105; // ° na sekundę: najszybszy obrót kamery, przy którym piasek nie zamienia się w smugę
const kat = (a) => a - 2 * PI * Math.round(a / (2 * PI)), yaw = (o, n) => atan2(n[0] - o[0], n[2] - o[2]);
export class Wejscie {
  // A – kadr tytułu { oko, na, pole } względem postaci w chwili dotknięcia. krotkie: powrót do gry w tej samej sesji, bez wschodzenia czerwia
  constructor(A, B, { krotkie = false, wzrost = 1.75 } = {}) { this.A = A; this.ya = yaw(A.oko, A.na); const d = Math.abs(kat(yaw(B.oko, B.na) - this.ya)) * 180 / PI; this.czas = max(d / OBROT / (1 - .3), krotkie ? .9 : wzrost + .35); this.t = 0; this.koniec = false; }
  // B – bieżąca kamera jazdy względem postaci (rusza się razem z grą). Zwraca kamerę, wschód czerwia 0…1 i to, czy ster już działa
  krok(dt, B) { this.t += dt; const { A } = this, k = rowno(this.t / this.czas), fa = atan2(A.oko[0], A.oko[2]), fb = atan2(B.oko[0], B.oko[2]), df = kat(fb - fa), f = fa + df * k, ra = hypot(A.oko[0], A.oko[2]), rb = hypot(B.oko[0], B.oko[2]), r = ra + (rb - ra) * k, oko = [sin(f) * r, A.oko[1] + (B.oko[1] - A.oko[1]) * k * k * (3 - 2 * k), cos(f) * r];
    // kierunek patrzenia obraca się razem z łukiem, a nie skacze przez postać: punkt patrzenia liczymy z kąta
    const yb = yaw(B.oko, B.na), dy = kat(yb - this.ya), kier = this.ya + (Math.sign(dy) === Math.sign(df) || !df ? dy : dy - Math.sign(dy) * 2 * PI) * k, la = hypot(A.na[0] - A.oko[0], A.na[2] - A.oko[2]), lb = hypot(B.na[0] - B.oko[0], B.na[2] - B.oko[2]), pa = (A.na[1] - A.oko[1]) / la, pb = (B.na[1] - B.oko[1]) / lb, l = la + (lb - la) * k, na = [oko[0] + sin(kier) * l, oko[1] + (pa + (pb - pa) * k) * l, oko[2] + cos(kier) * l];
    this.koniec = this.t >= this.czas; return { oko, na, pole: A.pole + (B.pole - A.pole) * k, ster: Math.abs(kat(yb - kier)) < PI / 3, k }; }
}
