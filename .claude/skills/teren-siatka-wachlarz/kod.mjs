// Siatka terenu tylko tam, gdzie patrzy kamera: siedem pasów jeden za drugim, każdy dwa razy dalej i dwa razy rzadszy, każdy złożony z tylu prostokątów, ile potrzeba na szerokość kadru.
// Wierzchołki mają stałe miejsca (na wielokrotnościach oczka), więc grań nie faluje w jeździe, a wybrane kolumny biegną dokładnie po graniach, więc grań nie ma zębów.
// R: wierszy w prostokącie, C: kolumn (parzysta liczba), c0: najgęstsze oczko w metrach, zasieg: dokąd sięga siatka, tyl: ile metrów za kamerą
export const WIERSZE = 56; // rzędów oczek w jednym prostokącie; ta sama liczba w JS i w shaderze. 56 · 2 m · 64 = 7168 m, więc ostatni pas kończy się dokładnie tam, gdzie zasięg
export class Wachlarz {
  constructor({ R = WIERSZE, C = 24, c0 = 2, zasieg = 7168, tyl = 8 } = {}) {
    Object.assign(this, { R, C, c0, zasieg, tyl, cw: [1, 0] }); const w = R + 5, v = new Float32Array(w * (C + 1) * 2), i = [];
    for (let j = 0; j < w; j++) for (let k = 0; k <= C; k++) { v[(j * (C + 1) + k) * 2] = k; v[(j * (C + 1) + k) * 2 + 1] = j; }
    for (let j = 0; j < w - 1; j++) for (let k = 0; k < C; k++) { const a = j * (C + 1) + k, b = a + C + 1; (j + k) & 1 ? i.push(a, b, b + 1, a, b + 1, a + 1) : i.push(a, b, a + 1, a + 1, b, b + 1); } // przekątne na przemian
    this.wierzcholki = v; this.indeksy = new Uint16Array(i); this.kloc = new Float32Array(256);
  }
  // Prostokąty na tę klatkę. x, s: kamera, kier: kierunek patrzenia w poziomie, radiany w prawo od osi s, pol: ile w bok sięga kadr (z `wBok`), na(x, s): kolumna, która przechodzi przez to miejsce
  // Przy patrzeniu w bok lub w tył wachlarz obraca się o ćwierć obrotu (cw). Gdy kadr jest szerszy niż prostokąt, obok staje drugi, bez szwu
  ustaw(x, s, kier = 0, pol = .385, na = (x) => x) {
    const { R, C, c0, tyl, zasieg } = this, q = Math.round(kier / (Math.PI / 2)), a = Math.round(Math.cos(q * Math.PI / 2)), b = Math.round(Math.sin(q * Math.PI / 2)), obr = (u, s) => [u * a - s * b, u * b + s * a], [u0, s0] = obr(na(x, s), s); this.cw = [a, b]; this.oko = s0;
    const brzegi = [kier - pol, kier + pol].map((f) => Array.from({ length: 20 }, (_, i) => { const d = (i / 19) ** 2 * zasieg * 2, X = x + Math.sin(f) * d, S = s + Math.cos(f) * d; return obr(na(X, S), S); })), przy = (l, z) => { let i = 1; while (i < 19 && l[i][1] < z) i++; const [A, B] = [l[i - 1], l[i]]; return A[0] + (B[0] - A[0]) * Math.max(0, Math.min(1, (z - A[1]) / (B[1] - A[1]))); };
    let n = 0, start = Math.floor((s0 - tyl) / (4 * c0)) * 4 * c0, daleko = R * c0 - tyl;
    for (let c = c0, L = 0, dalej = true; dalej; L++) { // koniec prostokąta leży na linii siatki następnego, dwa razy rzadszego
      dalej = daleko < zasieg; const nast = L ? 2 * c : c, kon = Math.floor((s0 + daleko) / (2 * nast)) * 2 * nast, k = [start, (start + kon) / 2, kon].flatMap((z) => brzegi.map((l) => przy(l, z))), lewy = Math.min(...k), prawy = Math.max(...k), ile = Math.ceil((prawy - lewy + 4 * c) / (C * c)), x0 = Math.round(((lewy + prawy) / 2 - ile * C * c / 2) / (2 * c)) * 2 * c;
      for (let i = 0; i < ile && n < this.kloc.length / 4; i++) this.kloc.set([x0 + i * C * c, start, L && dalej ? c : -c, kon], n++ * 4); // [lewy brzeg, początek, oczko (ujemne: bez przejścia, bo dalej nie ma nic rzadszego), koniec]
      start = kon; daleko = L ? daleko * 2 : R * c0 * 2; c = nast; }
    this.n = n; return n; // drawElementsInstanced(TRIANGLES, indeksy.length, UNSIGNED_SHORT, 0, n)
  }
}
// Ile radianów w bok widać w najszerszym miejscu kadru. Pochylona kamera widzi dolnymi rogami szerzej niż środkiem. fx, fy: połowa kąta widzenia w poziomie i w pionie, pochyl: o ile kamera patrzy w dół
export const wBok = (fx, fy, pochyl) => Math.atan(Math.tan(fx) / (Math.cos(pochyl) - Math.tan(fy) * Math.sin(pochyl))) + .01;
export const glsl = (n, R = WIERSZE) => `
// aP: (kolumna, wiersz), iN: prostokąt, cw i oko: z klasy Wachlarz. Zwraca (u, s) wierzchołka
vec2 wachlarz(vec2 aP,vec4 iN,vec2 cw,float oko){float c=abs(iN.z),s=min(iN.y+aP.y*c,iN.w),k=iN.z<0.?0.:clamp(((s-oko)/c-${(R * 1.25).toFixed(1)})/${(R * .75 - 5).toFixed(1)},0.,1.); // k: co drugi wierzchołek zsuwa się na sąsiada, zanim siatka zrzednie; liczone od kamery, więc bez skoku
 vec2 q=vec2(aP.x,(s-iN.y)/c);q-=fract(q*.5)*2.*k;q=iN.xy+q*c;return vec2(q.x*cw.x+q.y*cw.y,q.y*cw.x-q.x*cw.y);}
// w: (kolumna, prawdziwe położenie grani w tym s), od lewej. Zwraca odległość od środka trasy; wysokość czytasz dopiero w tym miejscu
float wzdluzGrani(float u,vec2 w[${n}]){if(u<=w[0].x)return u+w[0].y-w[0].x;for(int i=1;i<${n};i++)if(u<=w[i].x)return mix(w[i-1].y,w[i].y,(u-w[i-1].x)/(w[i].x-w[i-1].x));return u+w[${n - 1}].y-w[${n - 1}].x;}
`;
// Kolumny dla grani z klasy Grzbiety: wielokrotność 128 m przeżywa każde rozrzedzenie siatki. Zwraca [[kolumna, numer grani albo −1]], z dwiema kolumnami przy drodze, które zostają na miejscu
export function wezly(G, krok = 128) { const w = []; for (let g = 0; g < G.n; g++) { let a = 0; for (let i = 0; i < G.ile; i++) a += G.t[(g * G.ile + i) * 4] / G.ile; w.push([Math.round(a / krok) * krok, g]); } w.push([-krok, -1], [krok, -1]); return w.sort((a, b) => a[0] - b[0]); }
export function polozenia(G, w, s) { const f = Math.max(1, Math.min(G.ile - 2, (s - G.od) / G.krok)), i = Math.round(f), q = f - i + .5, b0 = .5 * (1 - q) * (1 - q), b2 = .5 * q * q; return w.map(([k, g]) => { if (g < 0) return [k, k]; const a = (g * G.ile + i) * 4; return [k, G.t[a - 4] * b0 + G.t[a] * (1 - b0 - b2) + G.t[a + 4] * b2]; }); }
const lamana = (v, w, a, b) => { const n = w.length; if (v <= w[0][a]) return v + w[0][b] - w[0][a]; for (let i = 1; i < n; i++) if (v <= w[i][a]) return w[i - 1][b] + (w[i][b] - w[i - 1][b]) * (v - w[i - 1][a]) / (w[i][a] - w[i - 1][a]); return v + w[n - 1][b] - w[n - 1][a]; };
export const wzdluzGrani = (u, w) => lamana(u, w, 0, 1), kolumna = (d, w) => lamana(d, w, 1, 0); // to samo co w GLSL i droga powrotna
// Funkcja `na` dla Wachlarz.ustaw, gdy kolumny biegną wzdłuż grani. srodek(s): środek trasy
export const kolumnaW = (G, w, srodek) => (x, s) => kolumna(x - srodek(s), polozenia(G, w, s));
// miejsce wierzchołka w JS, przed obrotem (do prób i do kolizji z siatką)
export function miejsce(kol, w, [x0, s0, z, kon], oko, R = WIERSZE) { const c = Math.abs(z), s = Math.min(s0 + w * c, kon), k = z < 0 ? 0 : Math.max(0, Math.min(1, ((s - oko) / c - R * 1.25) / (R * .75 - 5))), r = (s - s0) / c; return [x0 + (kol - (kol % 2) * k) * c, s0 + (r - (r % 2) * k) * c]; }
