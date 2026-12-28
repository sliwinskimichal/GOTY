// Ostrzeżenie w czasie, a nie w metrach: gra przewiduje tor gracza przy obecnym sterze i odzywa się tylko wtedy, gdy ten tor trafia w przeszkodę, a na ucieczkę zostaje dość czasu na odruch.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
export const ODRUCH = .55, ZAPAS = .15; // s: zauważenie i ruch kciuka; margines na niepewny tor
// ile sekund przed zderzeniem trzeba NAJPÓŹNIEJ zacząć manewr. Liczby z „Przed burzą”; w innej grze zmierz własne
export const MANEWR = { omin: .35, nurkuj: .6, skocz: 2.05 };
// tor: krok(stan, dt) to własne równanie ruchu gry (sam kierunek i prędkość, bez reszty świata)
export function tor(stan, krok, T = 3, dt = .1) { const q = { ...stan }, W = [{ t: 0, x: q.x, s: q.s }]; for (let t = dt; t <= T + 1e-6; t += dt) { krok(q, dt); W.push({ t, x: q.x, s: q.s }); } return W; }
// miejsce i chwila, w której tor mija odległość s; null – poza zasięgiem
export function mija(W, s) { for (let i = 1; i < W.length; i++) if (W[i].s >= s) { const a = W[i - 1], b = W[i], k = Math.max(0, (s - a.s) / (b.s - a.s || 1)); return { t: a.t + (b.t - a.t) * k, x: a.x + (b.x - a.x) * k }; } return null; }
export class Ostrzezenie {
  // bok – o ile metrów na sekundę poszerza się tor (gracz jeszcze skręci); ile – najwyżej tyle znaków naraz; trwa – najkrótszy czas znaku
  constructor({ manewr = MANEWR, bok = 4, ile = 2, trwa = .4 } = {}) { Object.assign(this, { m: manewr, bok, ile, trwa }); this.Z = new Map(); }
  // rzeczy: [{ s, x, r (pół szerokości z ciałem gracza), co: 'omin' | 'nurkuj' | 'skocz' }] po kolei; robi – manewr, który gracz już wykonuje. → [{ rzecz, za, t, x }] od najbliższej; x – gdzie postawić znak: na długiej płycie tam, gdzie przejdzie tor, a nie na jej środku
  krok(W, rzeczy, robi, dt) { const L = [], k = W[W.length - 1].s; for (const r of rzeczy) { if (r.s < W[0].s) continue; if (r.s > k || L.length === this.ile) break; const p = mija(W, r.s), z = this.Z.get(r), pas = p && Math.abs(p.x - r.x) < r.r + this.bok * p.t + (z ? 2 : 0) && p.t < this.m[r.co] + ODRUCH + ZAPAS && r.co !== robi; if (pas || (z && z.t < this.trwa)) L.push({ rzecz: r, za: p ? p.t : 0, t: z ? z.t + dt : 0, x: p && r.co !== 'omin' ? Math.max(r.x - r.r, Math.min(r.x + r.r, p.x)) : r.x }); } this.Z = new Map(L.map((z) => [z.rzecz, z])); return L; }
}
// znak na samej przeszkodzie: strzałka mówi, co zrobić, a klamry schodzą się do ostatniej chwili. (x, y) – środek przeszkody na ekranie w px CSS, d – jej szerokość, naj – największy promień (w poziomie rzeczy są na ekranie o połowę mniejsze, więc i znak ma być mniejszy)
const promien = (d, naj) => Math.max(30, Math.min(naj, d / 2 + 10)), klamry = (d, za, naj) => promien(d, naj) + naj * .29 * Math.min(1, za / 2);
export const polowa = (d, za, naj = 90) => klamry(d, za, naj) + 5; // pół boku całego znaku: tyle odsuń środek od krawędzi pola
export const znak = (x, y, d, co, za, bok = 1, naj = 90) => { const k = klamry(d, za, naj), S = { nurkuj: 'M-13-7 0 7 13-7M-13 5 0 19 13 5', skocz: 'M-13 7 0-7 13 7M-13-5 0-19 13-5', omin: bok > 0 ? 'M-7-13 7 0-7 13M5-13 19 0 5 13' : 'M7-13-7 0 7 13M-5-13-19 0-5 13' }[co], c = (sx, sy) => `M${sx * k} ${sy * (k - 14)}V${sy * k}H${sx * (k - 14)}`, d1 = c(-1, -1) + c(1, -1) + c(-1, 1) + c(1, 1); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d1}${S}" stroke="#1c0c03" stroke-width="10" opacity=".75"/><path d="${d1}${S}" stroke="${BARWY.uwazaj}" stroke-width="5"/></g>`; };
