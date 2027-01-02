// Płaskowyż, ostaniec i iglica to ta sama skała w różnym wieku: twarda ława leży na miękkiej, woda tnie brzegi, a ściana cofa się pionowo i zostawia osypisko.
import { kroki } from '../teren-erozja/kod.mjs';
import { oktawy } from '../teren-szum-bez-kratki/kod.mjs';
import { uprosc, normalne } from '../obiekty-uproszczenie-siatki/kod.mjs';
// H: wysokość, R: promień młodej skały, wydl: wydłużenie w bok, sciana: od jakiej części wysokości zaczyna się pionowa ściana, zostaje: jaka część wierzchołka przetrwała (0,8 płaskowyż, 0,4 ostaniec, 0,08 iglica)
export function ostaniec({ H = 150, R = 80, wydl = 1.3, sciana = .4, zostaje = .4, ziarno = 1, krok = 4, K = .06 } = {}) {
  const osyp = sciana * H / Math.tan(35 * Math.PI / 180), n = 2 * Math.ceil((R * wydl * 1.35 + osyp + 3 * krok) / krok), N = n * n, h = new Float32Array(N), dno = new Uint8Array(N), z = ziarno * 7.3, tw = new Float32Array(N); let gora = 0;
  for (let i = 0; i < N; i++) { const x = (i % n - n / 2) * krok, y = (((i / n) | 0) - n / 2) * krok, d = Math.hypot(x / wydl, y), r = d - R * (1 + .32 * oktawy(x / (R * 1.1) + z, y / (R * 1.1) - z, 3)); tw[i] = 2 ** (1.6 * oktawy(x / 44 + z * 3, y / 44, 3)); // r: odległość od krawędzi wierzchołka
    h[i] = r < 0 ? H + 3 * oktawy(x / 30, y / 30 + z, 3) : sciana * H - r * Math.tan(35 * Math.PI / 180) * (1 + .12 * oktawy(x / 40 - z, y / 40, 2)); if (r < 0) gora++; if (h[i] <= 0 || i % n < 1 || i % n > n - 2 || i < n || i >= N - n) { h[i] = 0; dno[i] = 1; } }
  let wiek = 0, c = 0; for (const _ of kroki(h, n, krok, dno, { ile: 400, K, unos: 0, ziarno, twardosc: (y, i) => tw[i] * (y > sciana * H ? .3 : .35), kat: (y) => y > sciana * H ? 82 : 35 })) { wiek++; c = 0; for (let i = 0; i < N; i++) if (h[i] > .9 * H) c++; if (c <= zostaje * gora) break; }
  return { h, n, krok, H, R, wiek, czapa: Math.sqrt(c / Math.PI) * krok, stopa: R * wydl * 1.32 + osyp }; // czapa: promień tego, co zostało z wierzchołka
}
// wysokość w metrach od środka skały; poza siatką 0
export const wysokosc = ({ h, n, krok }) => (x, y) => { const u = x / krok + n / 2, v = y / krok + n / 2; if (!(u >= 0 && v >= 0 && u < n - 1 && v < n - 1)) return 0; const i = u | 0, j = v | 0, p = u - i, q = v - j, a = j * n + i; return (h[a] * (1 - p) + h[a + 1] * p) * (1 - q) + (h[a + n] * (1 - p) + h[a + n + 1] * p) * q; };
// siatka do rysowania: P (x, y w górę, z), N, T. Spód ciut pod piaskiem, żeby brzeg nie świecił
export function siatka(o, ile = 1500, spod = -6) {
  const { h, n, krok } = o, id = new Int32Array(n * n).fill(-1), P = [], T = [], w = (i) => { if (id[i] < 0) { id[i] = P.length / 3; P.push((i % n - n / 2) * krok, h[i] > 0 ? h[i] : spod, (((i / n) | 0) - n / 2) * krok); } return id[i]; };
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; if (h[a] + h[b] + h[c] + h[d] <= 0) continue; if (Math.abs(h[a] - h[d]) < Math.abs(h[b] - h[c])) T.push(w(a), w(c), w(d), w(a), w(d), w(b)); else T.push(w(a), w(c), w(b), w(b), w(c), w(d)); } // przekątna wzdłuż krawędzi, nie w poprzek
  return normalne(uprosc({ P: Float32Array.from(P), T: Uint32Array.from(T) }, ile));
}
// Wszystkie miejsca, z których można wybierać: po obu stronach drogi, w kilku odległościach i wysokościach. srodek(s), pas(s): droga; grunt(x, s): wysokość terenu bez wydm; skaly: wyniki ostaniec(); zajete: [{x, s, r}], gdzie stoi już coś innego
export function kandydaci({ srodek, pas, grunt, skaly, od = 500, do: kon = 13900, co = 100, dale = [0, 80, 180, 320], H = [110, 150, 195], luz = 12, zajete = [] }) {
  const o = []; for (let s = od; s < kon; s += co) for (const z of [1, -1]) skaly.forEach((b, skala) => { for (const dal of dale) for (const w of H) { const k = w / b.H, stopa = b.stopa * k, u = z * (pas(s) + luz + stopa + dal), x = srodek(s) + u; if (!zajete.some((q) => Math.hypot(q.x - x, q.s - s) < q.r + stopa)) o.push({ s, u, x, y: grunt(x, s) - 4, H: w, R: b.czapa * k, stopa, skala }); } });
  return o;
}
// Które wybrać. kadry: [{x, y, s, kier, linia}], linia: wysokość horyzontu w stopniach dla kolumn od lewej do prawej, na szerokości 2·pol; cel: {x, s}
// Bierze po kolei miejsce, które daje skałę największej liczbie kadrów jeszcze pustych. Odpada każde, które choć raz stanęłoby przed celem. Bliżej niż inne metrów nie stoją dwie skały tego samego kształtu
export function dobierz(kadry, miejsca, cel, { pol = 17, ponad = 2.1, szer = 1, wolne = 2, odstep = 600, inne = 2000, ile = 24 } = {}) {
  const st = 180 / Math.PI, W = miejsca.map((k) => { const w = []; for (let i = 0; i < kadry.length; i++) { const o = kadry[i], luz = typeof wolne === 'number' ? wolne : wolne(o), widac = o.widac ?? 1e9, dx = k.x - o.x, ds = k.s - o.s, d = Math.hypot(dx, ds); if (ds < 150) continue; const az = (Math.atan2(dx, ds) - o.kier) * st, r = k.R / d * st, n = o.linia.length, ko = 2 * pol / n, gora = Math.atan((k.y + k.H - o.y) / d) * st, c = (Math.atan2(cel.x - o.x, cel.s - o.s) - o.kier) * st; let m = 0;
    for (let j = Math.max(0, Math.floor((az - 1.6 * r + pol) / ko)); j < n; j++) { const a = (j + .5) * ko - pol, v = gora - o.linia[j]; if (a > az + 1.6 * r) break; if (v > .8 && Math.abs(a - c) < luz) return null; if (v > ponad && Math.abs(a - az) < r && d < widac) m += ko; } if (m >= szer) w.push(i); } return w; });
  const maja = new Uint8Array(kadry.length), o = []; while (o.length < ile) { let naj = 0, b = -1; W.forEach((w, i) => { if (!w || w.length <= naj - 1 || o.some((k) => { const d = Math.hypot(k.x - miejsca[i].x, k.s - miejsca[i].s); return d < odstep || (d < inne && k.skala === miejsca[i].skala); })) return; let c = miejsca[i].H * 1e-4; for (const j of w) c += maja[j] ? .02 : 1; if (c > naj) { naj = c; b = i; } }); if (b < 0 || !W[b].some((j) => !maja[j])) break; o.push(miejsca[b]); for (const j of W[b]) maja[j] = 1; }
  return { miejsca: o, puste: kadry.filter((_, i) => !maja[i]).map((k) => k.s) };
}
