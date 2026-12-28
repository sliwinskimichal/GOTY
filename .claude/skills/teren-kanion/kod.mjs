// Kanion wzdłuż drogi: wąwóz wycięty w płaskowyżu. Wysokość ściany zależy tylko od tego, jak głęboko w skale leży punkt, więc żleby i półki wcinają się w skałę, a droga nigdy się nie zwęża.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { lawice } from '../obiekty-skala-warstwy/kod.mjs';
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// jedna lista ław dla wszystkich wielkich skał świata; miękkie są trzy razy grubsze niż w bliskiej skale, żeby półki było widać z 200 m
export function wielkieLawy(ziarno = 5, { do: gora = 200, gr = 2.6, polki = 3.2 } = {}) { const L = lawice(ziarno, { od: 0, do: gora, gr }), n = L.length; let y = 0; for (const w of L) { const g = w.g * (w.tw > .5 ? 1 : polki); w.y0 = y; w.y1 = y += g; w.g = g; } L.szukaj = (h) => { let a = 0, b = n - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m].y0 <= h) a = m; else b = m - 1; } return a; }; return L; }
export const WARSTWY = wielkieLawy();
export class Kanion {
  // pas(s): połowa szerokości drogi; od, do: początek i koniec w metrach trasy; H: wysokość ściany prawej i lewej (od strony słońca niższa, żeby wpuszczała światło); lej: na ilu metrach wejście zwęża się i rośnie; kulisa: co ile metrów ostroga, raz z jednej, raz z drugiej strony; zatoka: o ile ściana cofa się między ostrogami; zleby: [odstęp, głębokość]; szeroki: gdzie płaskowyż się kończy
  constructor(pas, { od, do: kon, H = [70, 150], lej = 300, luz = 6, kulisa = 180, zatoka = 24, zleby = [[46, 11], [19, 5]], osyp = 13, szeroki = 420, ziarno = 1, warstwy = WARSTWY } = {}) {
    Object.assign(this, { pas, od, kon, H, lej, luz, kulisa, zatoka, zleby, szeroki, z: ziarno * 3.7, L: warstwy, G: 1.6 * zleby.reduce((a, b) => a + b[1], 0) });
    const Y = [0, osyp], D = [0, osyp / .7]; for (const w of warstwy) { if (w.y1 <= Y[1] + .1) continue; const a = Math.max(Y[Y.length - 1], w.y0), t = sat(w.tw * 1.7 - .25); D.push(D[D.length - 1] + (w.y1 - a) * (.75 - .7 * t)); Y.push(w.y1); } // osypisko 35°, potem twarde ławy prawie pionowo, miękkie skosem
    this.Y = Y; this.D = D; this.T = Float32Array.from({ length: Math.ceil(D[D.length - 1] * 4) }, (_, i) => this.zGlebi(i / 4));
  }
  zGlebi(d) { const { D, Y } = this; let i = 1; while (i < D.length - 1 && D[i] < d) i++; return Y[i - 1] + (Y[i] - Y[i - 1]) * sat((d - D[i - 1]) / (D[i] - D[i - 1])); }
  glebia(y) { const { D, Y } = this; let i = 1; while (i < Y.length - 1 && Y[i] < y) i++; return D[i - 1] + (D[i] - D[i - 1]) * sat((y - Y[i - 1]) / (Y[i] - Y[i - 1])); }
  // gdzie zaczyna się skała, licząc od osi drogi; strona: 1 prawa, -1 lewa
  brzeg(s, strona) { const f = .5 + .5 * Math.sin(Math.PI * s / this.kulisa + (strona > 0 ? 0 : Math.PI) + 1.2 * szum(s / 260, this.z)); return this.pas(s) + this.luz + this.zatoka * f * f + 150 * (1 - sat((s - this.od) / this.lej)) ** 2; }
  koniec(u) { return this.kon + 14 * szum(u / 60, this.z + 9); }
  // wąskie cięcia tam, gdzie szum przechodzi przez zero; t: położenie wzdłuż ściany
  zleb(t, strona) { let g = 0; for (const [per, gl] of this.zleby) { const v = 1 - sat(Math.abs(szum(t / per, this.z + strona * 7 + per)) * 3.2); g += gl * v * v * (3 - 2 * v); } return g; }
  // górna krawędź: rośnie półkami na wejściu, najwyższa jest przy wyjściu, z tyłu płaskowyżu łagodnie opada
  gora(s, a, strona) { const y = this.H[strona > 0 ? 0 : 1] * (1 + .1 * szum(s / 140, this.z + strona * 2)) * sm(0, 1, (s - this.od) / this.lej) * (.75 + .3 * sat((s - this.od - this.lej) / (this.kon - this.od - this.lej))) * sm(0, 140, this.szeroki + 60 * szum(s / 180, this.z + strona * 4) - a), i = this.L.szukaj(y), w = this.L[i]; return w.tw > .5 ? y : w.y0 + (w.y1 - w.y0) * sm(.5, 1, (y - w.y0) / (w.y1 - w.y0)); }
  // wysokość skały nad gruntem w punkcie u metrów od osi drogi
  wysokosc(u, s) {
    if (s <= this.od || s > this.kon + 14) return 0; const strona = u < 0 ? -1 : 1, a = Math.abs(u), bok = a - this.brzeg(s, strona), kon = this.koniec(u) - s, d = Math.min(bok, kon); if (d <= 0 || a > this.szeroki + 60) return 0;
    const g = this.zleb(bok < kon ? s : 1000 + u, strona), e = d - g * sat(d / this.G); return Math.min(this.T[Math.min(this.T.length - 1, Math.round(e * 4))], this.gora(s, a, strona));
  }
  // co ma rysować zwykły teren: grunt aż po ścianę i płaskowyż dopiero za jej krawędzią; stopień między nimi chowa się za wstęgą
  podklad(u, s) { if (s <= this.od || s > this.kon) return 0; const strona = u < 0 ? -1 : 1, a = Math.abs(u), G = this.gora(s, a, strona), d = Math.min(a - this.brzeg(s, strona), this.koniec(u) - s) - this.glebia(G) - this.zleb(s, strona); return d < 8 ? 0 : (G - 1) * sm(8, 34, d); }
  // kolumny tylko tam, gdzie ściana się załamuje: dziel odcinek w najgorszym miejscu, aż błąd spadnie poniżej tol metrów
  kolumny(f, a, b, tol) { const v = [], n = Math.max(2, Math.round(b - a)), k = (b - a) / n; for (let i = 0; i <= n; i++) v.push(f(a + i * k)); const o = [0], dziel = (i, j) => { let m = tol, q = -1; for (let t = i + 1; t < j; t++) { const e = Math.abs(v[t] - v[i] - (v[j] - v[i]) * (t - i) / (j - i)); if (e > m) { m = e; q = t; } } if (q < 0 && j - i > 40) q = (i + j) >> 1; if (q < 0) o.push(j); else { dziel(i, q); dziel(q, j); } }; dziel(0, n); return o.map((i) => a + i * k); }
  // Ściana jako wstęga: kolumny wzdłuż drogi, rzędy na granicach ław. Zwraca P (u, wysokość nad gruntem, s) i T; przesuń u o oś drogi, a y o grunt. Teren pod wstęgą obniż o kilka metrów
  wstega({ tol = 3, cienka = 3, tyl = 40 } = {}) {
    const P = [], T = [], rzedy = [];
    for (const strona of [-1, 1]) { const y = [-4, 0]; for (let i = 1; i < this.Y.length && y[y.length - 1] < this.H[strona > 0 ? 0 : 1] * 1.1; i++) if (this.Y[i] - y[y.length - 1] > cienka) y.push(this.Y[i]); rzedy.push(y); const r = y.length + 2, b = this.brzeg(this.kon, strona), K = [...this.kolumny((s) => this.brzeg(s, strona) + this.zleb(s, strona), this.od + 20, this.kon, tol).map((s) => [s, 0]), ...this.kolumny((a) => this.zleb(1000 + strona * a, strona), b + 1, b + 160, 5 * tol).map((a) => [this.kon, a])]; const p0 = P.length / 3;
      for (const [sk, ak] of K) { let rant = 0; for (let j = 0; j < r; j++) { const t = ak ? 1000 + strona * ak : sk, g = this.zleb(t, strona); let s = sk, a = 0, h = 0, d = 0; for (let q = 0; q < 3; q++) { const G = this.gora(s, a || this.brzeg(s, strona), strona); h = j < y.length ? Math.min(y[j], G) : G; const e = h <= 0 ? h * .5 : this.glebia(h), w = e / Math.max(.05, 1 - g / this.G); d = e <= 0 ? e : w < this.G ? w : e + g; if (j < y.length) rant = d; else d = rant + (j - y.length ? tyl : 6); const k = this.koniec(strona * Math.max(ak, 60)); s = Math.min(sk, k - d); a = Math.max(ak, this.brzeg(s, strona) + d); } P.push(strona * a, h, s); } }
      for (let i = 0; i < K.length - 1; i++) for (let j = 0; j < r - 1; j++) { const a = p0 + i * r + j, b2 = a + r, plaskie = (q, w, e) => Math.hypot(P[q * 3] - P[w * 3], P[q * 3 + 1] - P[w * 3 + 1], P[q * 3 + 2] - P[w * 3 + 2]) < .01 || Math.hypot(P[e * 3] - P[w * 3], P[e * 3 + 1] - P[w * 3 + 1], P[e * 3 + 2] - P[w * 3 + 2]) < .01 || Math.hypot(P[q * 3] - P[e * 3], P[q * 3 + 1] - P[e * 3 + 1], P[q * 3 + 2] - P[e * 3 + 2]) < .01; for (const t of strona > 0 ? [[a, b2, a + 1], [a + 1, b2, b2 + 1]] : [[a, a + 1, b2], [a + 1, b2 + 1, b2]]) if (!plaskie(...t)) T.push(...t); } }
    return { P: Float32Array.from(P), T: Uint32Array.from(T), rzedy };
  }
}
// Czy łuk drogi zasłoni wyjście: strzałka łuku (największe odejście osi od prostej między końcami) w stosunku do połowy szerokości wąwozu. Poniżej 1 wyjście widać od wejścia, od 1,3 ściana zamyka widok
export function luk(srodek, od, kon, szer) { let m = 0; const a = srodek(od), b = srodek(kon); for (let i = 1; i < 40; i++) m = Math.max(m, Math.abs(srodek(od + (kon - od) * i / 40) - a - (b - a) * i / 40)); return m / szer; }
