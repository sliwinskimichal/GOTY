// Masyw skalny wyrzeźbiony przez wodę. Woda z każdego miejsca spływa do najniższego sąsiada, a dolina wcina się tym mocniej, im więcej wody zebrała. Liczone od ujść w górę, więc wystarcza kilkadziesiąt kroków
const SX = [1, -1, 0, 0, 1, 1, -1, -1], SY = [0, 0, 1, -1, 1, -1, 1, -1];
// zasypuje zamknięte dołki do poziomu odpływu (kolejka od najniższego brzegu); dno: 1 tam, gdzie woda opuszcza masyw
export function bezDolkow(h, n, dno) {
  const N = n * n, z = new Uint8Array(N), K = new Float64Array(N + 1), V = new Int32Array(N + 1); let c = 0;
  const wloz = (v, i) => { let p = ++c; while (p > 1 && K[p >> 1] > v) { K[p] = K[p >> 1]; V[p] = V[p >> 1]; p >>= 1; } K[p] = v; V[p] = i; };
  const wyjmij = () => { const o = V[1], v = K[c], i = V[c--]; let p = 1; for (;;) { let q = p * 2; if (q > c) break; if (q < c && K[q + 1] < K[q]) q++; if (K[q] >= v) break; K[p] = K[q]; V[p] = V[q]; p = q; } K[p] = v; V[p] = i; return o; };
  for (let i = 0; i < N; i++) if (dno[i]) { z[i] = 1; wloz(h[i], i); }
  while (c) { const i = wyjmij(), x = i % n, y = (i / n) | 0; for (let q = 0; q < 8; q++) { const a = x + SX[q], b = y + SY[q]; if (a < 0 || b < 0 || a >= n || b >= n) continue; const j = b * n + a; if (z[j]) continue; z[j] = 1; if (h[j] <= h[i]) h[j] = h[i] + 1e-3; wloz(h[j], j); } }
  return h;
}
// h: wysokości początkowe (Float32Array n × n, oczko krok metrów), zmieniane w miejscu. dno: Uint8Array, 1 = poziom piasku, który się nie rusza
// ile: kroki (wiek), K: siła wody, m: jak bardzo liczy się ilość wody, kat: najstromszy stok w stopniach, liczba albo (h, i) => stopnie, unos: podnoszenie gruntu w metrach na krok, twardosc(h, i): 1 zwykła skała, 0,2 twarda, luz: o ile węzły siatki są rozsunięte
// Generator: jeden krok na klatkę, żeby nie wstrzymywać ekranu. rzezba() robi wszystkie naraz. Wynik: h, A (metry kwadratowe zlewni, dobre na barwę dolin), odb (dokąd spływa), x i y węzłów w oczkach
export function* kroki(h, n, krok, dno, { ile = 45, K = .12, m = .45, kat = 42, unos = 2.5, twardosc = null, ziarno = 1, luz = .8 } = {}) {
  const N = n * n, odb = new Int32Array(N), dl = new Float32Array(N), A = new Float32Array(N), ID = new Uint8Array(N), kol = new Int32Array(N), tg = typeof kat === 'function' ? (v, i) => Math.tan(kat(v, i) * Math.PI / 180) : ((t) => () => t)(Math.tan(kat * Math.PI / 180)), P = [new Float32Array(N), new Float32Array(N)]; let s = ziarno * 7919 + 1 | 0;
  const los = () => { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0; return ((s ^ s >>> 13) >>> 0) / 4294967296; };
  for (let i = 0; i < N; i++) { P[0][i] = i % n + luz * (los() - .5); P[1][i] = ((i / n) | 0) + luz * (los() - .5); } // bez rozsunięcia doliny biegną po kratce
  bezDolkow(h, n, dno);
  for (let t = 0; t < ile; t++) {
    ID.fill(0);
    for (let i = 0; i < N; i++) { odb[i] = -1; A[i] = krok * krok; if (dno[i]) continue; const x = i % n, y = (i / n) | 0; let b = 0; for (let q = 0; q < 8; q++) { const a = x + SX[q], c = y + SY[q]; if (a < 0 || c < 0 || a >= n || c >= n) continue; const j = c * n + a, d = Math.hypot(P[0][i] - P[0][j], P[1][i] - P[1][j]), v = (h[i] - h[j]) / d; if (v > b) { b = v; odb[i] = j; dl[i] = d * krok; } } if (odb[i] >= 0) ID[odb[i]]++; }
    let c = 0; for (let i = 0; i < N; i++) if (!ID[i]) kol[c++] = i; // od źródeł: każde miejsce oddaje całą zebraną wodę dalej
    for (let k = 0; k < c; k++) { const i = kol[k], j = odb[i]; if (j < 0) continue; A[j] += A[i]; if (!--ID[j]) kol[c++] = j; }
    for (let k = c - 1; k >= 0; k--) { const i = kol[k], j = odb[i]; if (!dno[i]) h[i] += unos; if (j < 0) continue; const f = K * (twardosc ? twardosc(h[i], i) : 1) * A[i] ** m / dl[i]; h[i] = Math.min((h[i] + f * h[j]) / (1 + f), h[j] + tg(h[i], i) * dl[i]); } // od ujść: wcięcie, a za strome stoki osuwają się
    yield { h, A, odb, x: P[0], y: P[1] };
  }
}
export function rzezba(h, n, krok, dno, o = {}) { let r = null; for (r of kroki(h, n, krok, dno, o)); return r; }
