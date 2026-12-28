// Dalekie cienie wydm policzone raz, przy starcie. Mapa nie trzyma cienia, tylko tangens kąta, pod jakim z danego miejsca widać najwyższą przeszkodę w stronę słońca. Dzięki temu słońce może się obniżać bez liczenia od nowa, a brzeg cienia jest gładki mimo dużego oczka.
// W: Float32Array nx × ns wysokości samych wielkich form, kx i ks: oczko w poprzek trasy i wzdłuż niej, w metrach (wydmy biegną wzdłuż, więc gęsto trzeba tylko w poprzek), az: kierunek DO słońca, radiany w prawo od osi s.
// Jeden przejazd od strony słońca: z tego, co już minięte, wystarczy pamiętać otoczkę wypukłą, więc koszt nie rośnie z długością cienia.
export function horyzont(W, nx, ns, kx, ks, az) {
  const o = new Float32Array(nx * ns), dx = Math.sin(az) / kx, ds = Math.cos(az) / ks, wX = Math.abs(dx) >= Math.abs(ds), n1 = wX ? nx : ns, n2 = wX ? ns : nx, k = wX ? ds / dx : dx / ds, wstecz = (wX ? dx : ds) > 0, dl = 1 / Math.abs(wX ? dx : ds);
  const od = Math.floor(Math.min(0, -(n1 - 1) * k)), lin = n2 + Math.ceil(Math.abs(k) * (n1 - 1)) + 2, H = new Float32Array(lin * n1), T = new Int32Array(n1), Y = new Float32Array(n1), ix = wX ? (a, b) => b * nx + a : (a, b) => a * nx + b;
  for (let l = 0; l < lin; l++) { let n = 0; for (let q = 0; q < n1; q++) { const a = wstecz ? n1 - 1 - q : q, v = Math.max(0, Math.min(n2 - 1.001, od + l + a * k)), b = v | 0, y = W[ix(a, b)] + (W[ix(a, b + 1)] - W[ix(a, b)]) * (v - b); let m = 0; // promień l, q oczek od brzegu po stronie słońca
    if (n) { m = (Y[n - 1] - y) / (q - T[n - 1]); while (n > 1) { const w = (Y[n - 2] - y) / (q - T[n - 2]); if (w < m) break; m = w; n--; } } H[l * n1 + a] = n ? m / dl : -1; T[n] = q; Y[n++] = y; } }
  for (let a = 0; a < n1; a++) for (let b = 0; b < n2; b++) { const v = b - a * k - od, l = Math.max(0, Math.min(lin - 2, Math.floor(v))), p = v - l; o[ix(a, b)] = H[l * n1 + a] * (1 - p) + H[(l + 1) * n1 + a] * p; } // z promieni z powrotem na siatkę
  return o;
}
// Dwa kierunki słońca w jednej teksturze RG8 (LINEAR, CLAMP_TO_EDGE). gora: największy zapisany tangens; 0,8 to słońce na 39°
export function doTekstury(A, B = A, gora = .8) { const o = new Uint8Array(A.length * 2), z = (v) => Math.round(Math.max(0, Math.min(1, v / gora)) * 255); for (let i = 0; i < A.length; i++) { o[i * 2] = z(A[i]); o[i * 2 + 1] = z(B[i]); } return o; }
export const GLSL = `
// p: (x, s) w metrach, pole: (x0 − kx/2, s0 − ks/2, 1/(nx·kx), 1/(ns·ks)), mix2: waga drugiego kierunku słońca, tanS: tangens wysokości słońca, mieko: pół szerokości przejścia (0,005 to prawdziwe słońce, 0,02 pył w powietrzu)
float cienWydm(sampler2D tHor,vec2 p,vec4 pole,float mix2,float tanS,float mieko){vec2 a=texture(tHor,(p-pole.xy)*pole.zw).rg*.8;return smoothstep(-mieko,mieko,tanS-mix(a.x,a.y,mix2));}
`;
