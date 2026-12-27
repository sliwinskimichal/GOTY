// Spojrzenie: jeździec patrzy tam, gdzie będzie za sekundę, a nie tam, gdzie jest. Głowa rusza pierwsza, za nią barki, na końcu tułów.
import { sprezyna } from '../postac-cialo-reaguje/kod.mjs';
const { max, min, atan2, hypot, abs, exp, PI } = Math, kat = (a) => atan2(Math.sin(a), Math.cos(a)), ogr = (x, a) => max(-a, min(a, x));
export class Wzrok { constructor(ziarno = 1) { Object.assign(this, { g: { x: 0, v: 0 }, p: { x: 0, v: 0 }, b: { x: 0, v: 0 }, cel: null, od: 0, nast: 1, zer: [0, 0], s: ziarno }); }
  los() { this.s = (this.s * 16807) % 2147483647; return this.s / 2147483647; }
  // kierunek – obrót ciała w świecie (rad). punkty: [{x, y, z, waga}] względem oczu, w świecie; pierwszy to punkt trasy za sekundę. Zwraca kąty względem ciała.
  // przesada: z kamery za plecami skręt głowy o 15° jest niewidoczny, więc rośnie do 25–30°
  krok(kierunek, punkty, dt, przesada = 1.7) { // najważniejszy punkt wygrywa, ale wzrok nie skacze częściej niż co 0,35 s
    this.od += dt; let m = null; for (const q of punkty) { const u = kat(atan2(q.x, q.z) - kierunek), w = q.waga * (abs(u) < 1.35 ? 1 : .1) + (this.cel !== null && punkty.indexOf(q) === this.cel ? .25 : 0); if (!m || w > m.w) m = { w, u, i: punkty.indexOf(q), v: atan2(q.y, hypot(q.x, q.z)) }; } if (m.i !== this.cel && this.od > .35) { this.cel = m.i; this.od = 0; } const q = punkty[this.cel ?? 0] || punkty[0], u = kat(atan2(q.x, q.z) - kierunek), v = atan2(q.y, hypot(q.x, q.z));
    // drobne zerknięcia, gdy nic się nie dzieje
    this.nast -= dt; if (this.nast < 0) { this.nast = 1.4 + 2.2 * this.los(); const sp = abs(u) < .12 ? 1 : .2; this.zer = [(this.los() - .5) * .30 * sp, (this.los() - .5) * .12 * sp]; }
    sprezyna(this.g, ogr(u * przesada + this.zer[0], 1.15), 0, 2.4, .86, dt); sprezyna(this.p, ogr(v + this.zer[1], .5), 0, 2.4, .86, dt); sprezyna(this.b, ogr(u * .42, .5), 0, 1.25, .80, dt); return { glowa: [this.p.x, this.g.x], barki: this.b.x, przechyl: -this.g.v * .035 }; } }
// punkt trasy oglądany przez jeźdźca: czas wyprzedzenia rośnie na prostej, skraca się w ciasnym zakręcie
export const naTrasie = (trasa, s, v, krzywizna) => trasa(s + v * max(.65, 1.15 - abs(krzywizna) * 22));
