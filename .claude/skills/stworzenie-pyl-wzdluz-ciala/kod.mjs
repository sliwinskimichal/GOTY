// Pył wzdłuż ciała: sypie się tylko tam, gdzie ciało naciska na piasek. Najwięcej przy głowie i po zewnętrznej stronie zakrętu, pulsuje w miejscach zgrubień, a suma kłębów nigdy nie zasłania jeźdźca ani nie zjada budżetu.
const og = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { const t = og((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// d – metry od głowy, bok −1 lewo / 1 prawo, st: {v (m/s), krzyw(d) (1/m, dodatnia: tor skręca w prawo), nad(d) (oś nad piaskiem, m), droga (m), R}
// → {ile: kłębów na sekundę i metr, wyrzut: m/s w bok, gora: m/s, rozmiar: m, krycie}
export function zrodlo(d, bok, st) {
  const R = st.R || 4.6, h = st.nad(d), styk = ss(R * 1.08, R * .55, h); if (styk <= 0) return null;
  const nac = og(-bok * st.krzyw(d) * 90, -.75, 2.4), glowa = Math.exp(-d / 6), v = og(st.v / 46, 0, 1.6), puls = .6 + .4 * Math.cos((st.droga - d) * 6.2832 / 44);
  const sila = styk * v * v * (glowa * 2.4 + Math.exp(-d / 62) * puls * (.55 + Math.max(-.45, nac * .9)));
  return { ile: 1.55 * sila, wyrzut: (2.2 + 5.5 * Math.max(0, nac) + 6 * glowa) * v, gora: (1.2 + 1.5 * Math.max(0, nac) + 3.2 * glowa) * v, rozmiar: 2.0 + 1.1 * Math.max(0, nac) + 1.2 * glowa, krycie: .30 + .16 * Math.max(0, nac) }; }
// Budżet: suma pól wszystkich kłębów na ekranie w „ekranach”. Gdy rośnie ponad limit, najbliższe kłęby bledną i maleją pierwsze, bo to one kosztują
export class Budzet { constructor(limit = 1) { this.l = limit; this.k = 1; } krok(suma, dt) { const c = og(this.k * this.l / Math.max(suma, 1e-3), .08, 1); this.k += (c - this.k) * (1 - Math.exp(-dt * (c < this.k ? 9 : 1.5))); return this.k; } }
// krycie kłębu w pikselach ekranu: q – środek kłębu, r – jego promień, j – jeździec na ekranie; strefa 90 px CSS wokół jeźdźca zostaje czysta. blisko: metry od kamery
export const przejrzyj = (q, r, j, blisko, strefa = 90) => ss(strefa * .35, strefa + r * .75, Math.hypot(q[0] - j[0], q[1] - j[1])) * ss(11, 21, blisko);
// czy w ogóle warto sypać w miejscu d: tuż przy kamerze kłąb zajmuje pół ekranu i kosztuje najwięcej, a nic nie pokazuje. kam – metry kamery za głową, wstecz 0…1 (gracz patrzy za siebie)
export const warto = (d, kam, wstecz = 0) => Math.max(1 - ss(kam - 17, kam - 7, d), wstecz * ss(kam + 6, kam + 16, d));
