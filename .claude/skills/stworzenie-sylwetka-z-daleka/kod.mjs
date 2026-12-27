// Sylwetka z daleka: ciało leżące na piasku wygląda jak wydma. Rozpoznaje się je po trzech rzeczach, których pustynia nie ma: prześwicie pod łukiem, uniesionej głowie i chmurach pyłu tam, gdzie ciało wchodzi w piasek.
const og = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { const t = og((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// wysokość osi nad piaskiem w promieniach ciała; q – metry od głowy / promień, t – faza 0…1, z którą łuk wędruje ku ogonowi
export const profil = (q, t = 0) => { const s = q - 9 * t, luk = (c, w, h) => { const u = (s - c) / w; return Math.abs(u) < 1 ? h * Math.cos(u * Math.PI / 2) ** 1.5 : 0; }; return -.75 + 3.4 * ss(5.2, 0, q) + luk(13.2, 6.2, 4.1) * ss(4, 9, q) + luk(4.2 - 9, 6.2, 4.1) + luk(23.4, 3.6, 1.75) - 2.2 * ss(23, 28, q); };
// oś ciała w układzie: x w bok, y nad piaskiem, z ku głowie. Krzywa ma stałą długość, więc ciało się nie rozciąga
export function postawa({ R = 4.6, dl = 132, t = 0, krok = .5 } = {}) { const n = Math.ceil(dl / krok) + 2, Z = new Float64Array(n + 1), Y = new Float64Array(n + 1); for (let i = 0; i <= n; i++) Y[i] = R * profil(i * krok / R, t); for (let i = 1; i <= n; i++) { const dy = Y[i] - Y[i - 1]; Z[i] = Z[i - 1] - Math.sqrt(Math.max(.02, krok * krok - dy * dy)); } return (d) => { const f = og(d / krok, -4, n - 1e-6), i = Math.max(0, Math.floor(f)), u = f - i; return [0, Y[i] + (Y[i + 1] - Y[i]) * u, d < 0 ? -d : Z[i] + (Z[i + 1] - Z[i]) * u]; }; }
// miejsca, w których ciało przebija piasek (tu pyli): [{d, p, dol: true, gdy ciało wchodzi w dół patrząc od głowy}]
export function przebicia(o, { dl = 132, prog = 0 } = {}) { const L = []; let a = o(0)[1] > prog; for (let d = 1; d < dl; d++) { const b = o(d)[1] > prog; if (a !== b) L.push({ d, p: o(d), dol: a }); a = b; } return L; }
// chmury pyłu przy przebiciach: [{x (wzdłuż, m), y, r, k (krycie)}]. Rosną zawsze na zewnątrz łuku, bo pył w prześwicie zabiera jedyny znak, po którym oko poznaje stwora
export function pylDaleki(L, { R = 4.6, n = 7 } = {}) { const o = []; for (const q of L) for (let i = 0; i < n; i++) { const u = (i + .5) / n; o.push({ x: q.p[2] + (q.dol ? -1 : 1) * R * (.5 + 4.2 * u), y: R * (.25 + 1.5 * u), r: R * (.55 + 1.25 * u), k: .62 * (1 - u) ** .8 }); } return o; }
// grzebień z daleka trzeba przesadzić, bo kolec ma wtedy pół piksela: mnożnik długości od odległości w metrach
export const przesada = (odl, { dl = 132 } = {}) => 1 + 1.3 * ss(1.5, 5, odl / dl);
// ile metrów stąd stwór o widocznej długości dl jest jeszcze rozpoznawany; prog – px CSS z próby
export const czytelnyZ = (dl, prog, { H = 915, pole = 68.75 } = {}) => dl * H / 2 / Math.tan(pole * Math.PI / 360) / prog;
// najgęstsza mgła (1/m), przy której z tej odległości zostaje zadana część kontrastu. Dla dalekich sylwetek trzymaj co najmniej 0,3
export const mglaDla = (odl, zostaje = .3) => -Math.log(zostaje) / odl;
