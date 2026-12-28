// Teren z kamery gry, liczony bez karty graficznej: w każdej kolumnie obrazu promień idzie od oka po funkcji wysokości h(x, s), więc sylwetka, zasłanianie i cień są dokładne. Do prób wydm, cieni, siatek i horyzontu.
// const P = panorama(h, { oko: [x, y, s], kier: 0 }); const o = barwa(P, AKTY.III); zapisz('plik.ppm', o);
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const RAD = 57.29578, sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const PX = 630; // px CSS na radian w pionie telefonu 412 × 915
// światło aktów z gry: wysokość słońca i azymut w prawo od kierunku jazdy (stopnie), barwy liniowe, gęstość mgły na metr
export const AKTY = {
  I: { el: 36, az: 62, sun: [3.45, 2.95, 2.25], amb: [.36, .50, .76], haze: [.92, .82, .68], den: 1 / 4300, exp: .44, niebo: [.34, .55, .86] },
  II: { el: 31, az: 62, sun: [3.45, 2.80, 2.0], amb: [.36, .47, .70], haze: [.98, .80, .60], den: 1 / 3900, exp: .45, niebo: [.38, .54, .80] },
  III: { el: 21, az: 62, sun: [3.6, 2.55, 1.55], amb: [.35, .41, .60], haze: [.98, .67, .40], den: 1 / 3300, exp: .48, niebo: [.52, .54, .66] },
  IV: { el: 15, az: 62, sun: [3.5, 2.15, 1.12], amb: [.35, .35, .47], haze: [.98, .57, .30], den: 1 / 2300, exp: .52, niebo: [.66, .48, .46] },
  V: { el: 7.5, az: 8, sun: [3.9, 2.0, .82], amb: [.40, .34, .45], haze: [1.18, .55, .22], den: 1 / 2100, exp: .58, niebo: [.86, .45, .34] },
};
export const slonce = (a) => { const e = a.el / RAD, z = a.az / RAD; return [Math.sin(z) * Math.cos(e), Math.sin(e), Math.cos(z) * Math.cos(e)]; }; // [x, w górę, wzdłuż trasy]
// prawdziwe kamery z dwunastu miejsc trasy: położenie, wysokość nad gruntem (liczona na dzisiejszym terenie gry) i kierunek patrzenia
const OPIS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'ekrany', 'opis.json'), 'utf8'));
export const OKA = Array.from({ length: 12 }, (_, i) => { const o = OPIS['niebo-' + i], { oko: e, na: t } = o.kamera; return { s: o.s, oko: e, kier: Math.atan2(t[0] - e[0], t[2] - e[2]) }; });
// funkcja → siatka z odczytem dwuliniowym (poza siatką: funkcja)
export function siatka(h, { x0 = -1600, s0 = -200, nx = 801, ns = 1001, krok = 4 } = {}) {
  const a = new Float32Array(nx * ns); for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) a[j * nx + i] = h(x0 + i * krok, s0 + j * krok);
  const f = (x, s) => { const u = (x - x0) / krok, v = (s - s0) / krok; if (!(u >= 0 && v >= 0 && u < nx - 1 && v < ns - 1)) return h(x, s); const i = u | 0, j = v | 0, p = u - i, q = v - j, k = j * nx + i, b = a[k], c = a[k + nx]; return (b + (a[k + 1] - b) * p) * (1 - q) + (c + (a[k + nx + 1] - c) * p) * q; };
  f.a = a; f.nx = nx; f.ns = ns; f.krok = krok; f.x0 = x0; f.s0 = s0; return f;
}
// ile słońca dociera do punktu: marsz w stronę słońca, półcień ±0,45°. Najciaśniejsze miejsce dopracowane, żeby ostra grań nie wypadała między kroki
export function cienPunktu(h, x, y, s, L, { max = 1400, gora = 200 } = {}) {
  const r = Math.hypot(L[0], L[2]), dx = L[0] / r, ds = L[2] / r, t = L[1] / r, k = (d) => (y + .25 + t * d - h(x + dx * d, s + ds * d)) / d; let m = 9, g = 0;
  for (let d = 2.5; d < max; d *= 1.1) { if (y + t * d > gora) break; const v = k(d); if (v < m) { m = v; g = d; if (m < -.008) return 0; } }
  if (m > .12) return 1; let a = g / 1.1, b = g * 1.1; for (let i = 0; i < 6; i++) { const p = a + (b - a) * .382, q = a + (b - a) * .618, u = k(p), v = k(q); if (Math.min(u, v) < m) { m = Math.min(u, v); if (m < -.008) return 0; } if (u < v) b = q; else a = p; } return sm(-.008, .008, m);
}
// oko: [x, wysokość bezwzględna, s]; kier: radiany w prawo od +s; góra, dol: granice obrazu w stopniach elewacji
export function panorama(h, { oko, kier = 0, w = 412, px = PX, gora = 9, dol = -22, zasieg = 7000, od = 5, akt = AKTY.III, hc = h, cien = true, geste = .004, daleko = 0 }) {
  const hh = Math.round((gora - dol) / RAD * px), n = w * hh, D = new Float32Array(n), X = new Float32Array(n), S = new Float32Array(n), N = new Float32Array(n * 3), C = new Float32Array(n), sky = new Float32Array(w), L = slonce(akt), g = gora / RAD;
  for (let i = 0; i < w; i++) {
    const az = kier + (i + .5 - w / 2) / px, dx = Math.sin(az), ds = Math.cos(az); let r = hh, d0 = od, e0 = Math.atan2(h(oko[0] + dx * od, oko[2] + ds * od) - oko[1], od), naj = e0;
    for (let d = od; r > 0 && d < zasieg;) {
      d += Math.max(.4, d * geste); const e = Math.atan2(h(oko[0] + dx * d, oko[2] + ds * d) - oko[1], d);
      if (e > naj) { const p = Math.max(e0, naj); for (; r > 0; r--) { const el = g - (r - .5) / px; if (el > e) break; const k = e > p ? sat((el - p) / (e - p)) : 0, q = (r - 1) * w + i; D[q] = e0 < naj ? d - (d - d0) * (1 - k) * .5 : d0 + (d - d0) * k; } naj = e; } d0 = d; e0 = e;
    }
    sky[i] = naj * RAD; for (let q = r - 1; q >= 0; q--) D[q * w + i] = 0;
    for (let y = r; y < hh; y++) { const q = y * w + i, d = D[q]; if (!d) continue; const x = X[q] = oko[0] + dx * d, s = S[q] = oko[2] + ds * d, u = Math.max(.5, d / px * 1.2), a = (h(x + u, s) - h(x - u, s)) / (2 * u), b = (h(x, s + u) - h(x, s - u)) / (2 * u), l = 1 / Math.hypot(a, 1, b); N[q * 3] = -a * l; N[q * 3 + 1] = l; N[q * 3 + 2] = -b * l; C[q] = !cien ? 1 : N[q * 3] * L[0] + l * L[1] + N[q * 3 + 2] * L[2] <= 0 ? 0 : cienPunktu(hc, x, hc(x, s), s, L); }
  }
  return { w, h: hh, D, X, S, N, C, sky, L, akt, kier, px, gora, dol, oko };
}
// oświetlenie jak w grze (słońce, niebo, odbicie), jednolity piasek, mgła i krzywa tonalna. ao(x, s) opcjonalnie. Zwraca Uint8 RGBA
export function barwa(P, { akt = P.akt, alb = [.68, .39, .165], ao = null, mgla = 1 } = {}) {
  const { w, h, D, N, C, L } = P, o = new Uint8Array(w * h * 4), k = akt.exp * .98, ton = (v) => { v *= k; const t = sat((v * (2.51 * v + .03)) / (v * (2.43 * v + .59) + .14)); return Math.round(255 * (t <= .0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - .055)); };
  for (let q = 0; q < w * h; q++) {
    const y = q / w | 0, i = q % w, d = D[q]; let c;
    if (!d) { const e = sat((P.gora - y / P.px * RAD) / 14); c = [0, 1, 2].map((m) => akt.haze[m] * .9 * (1 - e) + akt.niebo[m] * e); } else {
      const ny = N[q * 3 + 1], nl = N[q * 3] * L[0] + ny * L[1] + N[q * 3 + 2] * L[2], z = sat((nl + .1) / 1.1) * C[q], a = ao ? ao(P.X[q], P.S[q]) : 1, f = (1 - Math.exp(-d * akt.den)) * mgla, az = P.kier + (i + .5 - w / 2) / P.px, mu = Math.max(0, Math.sin(az) * L[0] + Math.cos(az) * L[2]), gl = mu ** 6 * .5;
      c = [0, 1, 2].map((m) => { const v = alb[m] * (akt.sun[m] * z + akt.amb[m] * (.55 + .45 * ny) * a + akt.sun[m] * .34 * [1, .72, .45][m] * sat(.5 - .5 * ny) * .5 * a); return v * (1 - f) + (akt.haze[m] * .82 + akt.sun[m] * .1 * gl) * f; });
    }
    for (let m = 0; m < 3; m++) o[q * 4 + m] = ton(c[m]); o[q * 4 + 3] = 255;
  }
  o.w = w; o.h = h; return o;
}
export function zapisz(plik, o, w = o.w, h = o.h) { const b = Buffer.alloc(w * h * 3); for (let i = 0; i < w * h; i++) { b[i * 3] = o[i * 4]; b[i * 3 + 1] = o[i * 4 + 1]; b[i * 3 + 2] = o[i * 4 + 2]; } fs.writeFileSync(plik, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), b])); return plik; }
// jasność 0…255 punktów gruntu (bez nieba), opcjonalnie tylko z przedziału odległości
export function jasnosci(P, o, od = 0, dd = 1e9) { const a = []; for (let q = 0; q < P.w * P.h; q++) if (P.D[q] > od && P.D[q] < dd) a.push(.2126 * o[q * 4] + .7152 * o[q * 4 + 1] + .0722 * o[q * 4 + 2]); return Float32Array.from(a).sort(); }
// rozpiętość p95 − p5 i udział ciemnych (cień własny albo rzucony) wśród punktów gruntu
export function liczby(P, o, od = 0, dd = 1e9) { const a = jasnosci(P, o, od, dd), p = (v) => a[Math.min(a.length - 1, Math.floor(v * a.length))] || 0; let c = 0, n = 0; for (let q = 0; q < P.w * P.h; q++) if (P.D[q] > od && P.D[q] < dd) { n++; const nl = P.N[q * 3] * P.L[0] + P.N[q * 3 + 1] * P.L[1] + P.N[q * 3 + 2] * P.L[2]; if (nl < .12 || P.C[q] < .5) c++; } return { rozpietosc: p(.95) - p(.05), cien: 100 * c / Math.max(1, n), n }; }
// ile stopni horyzont wznosi się i opada w kadrze (p95 − p5 linii nieba)
export const horyzont = (P) => { const a = Float32Array.from(P.sky).sort(); return a[Math.floor(.95 * a.length)] - a[Math.floor(.05 * a.length)]; };
// linie w kadrze: cienkie krawędzie jasności (razem z linią horyzontu) i to, ile z nich wskazuje na cel. cel: azymut celu w radianach. Zwraca długości w px: wszystkich i prowadzących (±tol stopni od kierunku do celu na horyzoncie)
export function linie(P, o, cel, { prog = 9, tol = 12, od = 40 } = {}) {
  const { w, h } = P, J = new Float32Array(w * h), g0 = P.gora / RAD * P.px, cx = w / 2 + (cel - P.kier) * P.px; for (let i = 0; i < w * h; i++) J[i] = .2126 * o[i * 4] + .7152 * o[i * 4 + 1] + .0722 * o[i * 4 + 2];
  const B = new Float32Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const q = y * w + x; B[q] = (J[q] * 4 + (J[q - 1] + J[q + 1] + J[q - w] + J[q + w]) * 2 + J[q - w - 1] + J[q - w + 1] + J[q + w - 1] + J[q + w + 1]) / 16; }
  const gx = new Float32Array(w * h), gy = new Float32Array(w * h), m = new Float32Array(w * h); for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const q = y * w + x; gx[q] = (B[q + 1] - B[q - 1]) / 2; gy[q] = (B[q + w] - B[q - w]) / 2; m[q] = Math.hypot(gx[q], gy[q]); }
  let wsz = 0, pro = 0; for (let y = 3; y < h - 3; y++) for (let x = 3; x < w - 3; x++) { const q = y * w + x; if (m[q] < prog) continue; if (P.D[q] && P.D[q] < od) continue; const a = Math.abs(gx[q]) > Math.abs(gy[q]), n = a ? 1 : w; if (m[q] < m[q - n] || m[q] <= m[q + n]) continue; const lx = -gy[q] / m[q], ly = gx[q] / m[q], dl = a ? 1 / Math.max(.4, Math.abs(ly)) : 1 / Math.max(.4, Math.abs(lx)), dx = cx - x, dy = g0 - y, r = Math.hypot(dx, dy); if (r < 14) continue; wsz += dl; if (Math.abs(lx * dx + ly * dy) / r > Math.cos(tol / RAD)) pro += dl; }
  return { wszystkie: wsz, prowadzace: pro };
}
// długość granicy światła i cienia na gruncie, w px obrazu o szerokości 412: im dłuższa, tym lepiej widać bryłę wydm
export function rysunek(P, od = 60) { const { w, h } = P, j = (q) => P.C[q] * (P.N[q * 3] * P.L[0] + P.N[q * 3 + 1] * P.L[1] + P.N[q * 3 + 2] * P.L[2]) > .12; let g = 0; for (let y = 1; y < h; y++) for (let x = 1; x < w; x++) { const q = y * w + x; if (!P.D[q] || P.D[q] < od) continue; const a = j(q); if (P.D[q - 1] && a !== j(q - 1)) g++; if (P.D[q - w] && a !== j(q - w)) g++; } return g * 412 / w; }
// kontrast drobnego rysunku w pasmach odległości, w % jasności: odchylenie wewnątrz okienek około 1,2°. granice = [60, 200, 600, …]
export function pasma(P, o, granice) {
  const { w, h } = P, r = Math.max(3, Math.round(.6 / RAD * P.px)), J = new Float32Array(w * h); for (let i = 0; i < w * h; i++) J[i] = .2126 * o[i * 4] + .7152 * o[i * 4 + 1] + .0722 * o[i * 4 + 2];
  return granice.slice(1).map((g1, b) => { const g0 = granice[b]; let S = 0, n = 0; for (let y = 0; y < h; y += r) for (let x = 0; x < w; x += r) { let a = 0, k = 0, c = 0; for (let j = y; j < Math.min(h, y + 2 * r); j++) for (let i = x; i < Math.min(w, x + 2 * r); i++) { const q = j * w + i; if (P.D[q] < g0 || P.D[q] >= g1) continue; a += J[q]; k += J[q] * J[q]; c++; } if (c < 1.2 * r * r) continue; a /= c; S += Math.sqrt(Math.max(0, k / c - a * a)) / Math.max(20, a) * 100; n++; } return n ? S / n : null; });
}
// ile warstw głębi stoi jedna nad drugą w kolumnie kadru (średnio): skok odległości co najmniej 1,25 raza, dalej niż od metrów, z widoczną różnicą jasności
export function warstwyGlebi(P, o, { od = 500, skok = 1.25, prog = 5 } = {}) { const { w, h } = P, J = (q) => .2126 * o[q * 4] + .7152 * o[q * 4 + 1] + .0722 * o[q * 4 + 2]; let n = 0; for (let x = 0; x < w; x++) for (let y = h - 3; y > 2; y--) { const a = P.D[y * w + x], b = P.D[(y - 1) * w + x]; if (!a || Math.max(b, a) < od) continue; const dalej = b || 60000; if (dalej / a > skok && Math.abs(J((y + 1) * w + x) - J((y - 2) * w + x)) > prog) n++; } return n / w; }
// siodło: o ile stopni horyzont po bokach (dalej niż 5° od celu) stoi wyżej niż w kierunku celu (±2,5°). Dodatnie = cel stoi we wcięciu, więc oko samo do niego zjeżdża
export function siodlo(P, cel) { let a = 0, na = 0, b = 0, nb = 0; for (let i = 0; i < P.w; i++) { const d = Math.abs(P.kier + (i + .5 - P.w / 2) / P.px - cel) * RAD; if (d < 2.5) { a += P.sky[i]; na++; } else if (d > 5) { b += P.sky[i]; nb++; } } return na && nb ? b / nb - a / na : 0; }
// dzisiejszy teren gry (tylko odczyt): h(x, s), środek trasy i połowa szerokości pasa
export async function dzis() { const { gra } = await import('./uczen.mjs'), { T, Course, makeLevel } = await gra(), C = new Course(T.h, makeLevel().flats || []); const bezRynny = (x, s) => { const d = Math.min(1, Math.max(0, Math.abs(x - C.center(s)) - C.at(C.W, s)) / 150); return C.height(x, s) - d * d * (3 - 2 * d) * C.at(C.V, s); }; // bez dzisiejszego podniesienia terenu za pasem jazdy
  return { C, bezRynny, h: (x, s) => C.height(x, s), srodek: (s) => C.center(s), pas: (s) => C.at(C.W, s) }; }

// Teren złożony z przepisów, taki, jaki ma wejść do gry: pas jazdy jak dziś, wielkie grzbiety z tabeli, a na ich łagodnych stokach średnie i małe wydmy z kafla fazy. h(x, s) liczy się tak samo jak w shaderze
let CEL; export async function docelowy() {
  if (CEL) return CEL; const G = await dzis(), { Fale } = await import('../../skills/teren-wielkie-wydmy/kod.mjs'), { grzbietyN, kafelFazy, wydmyZFazy } = await import('../../skills/teren-normalne-z-wysokosci/kod.mjs'), { szum } = await import('../../skills/teren-szum-bez-kratki/kod.mjs'), F = new Fale(G.pas), K = kafelFazy(szum), b = [0, 0, 0];
  const wolno = (u, s) => sm(G.pas(s) + 4, G.pas(s) + 60, Math.abs(u)), h = (x, s) => { const u = x - G.srodek(s), w = wolno(u, s), g = grzbietyN(F, u, s); return G.bezRynny(x, s) + g[0] + (w * g[3] > 0 ? w * g[3] * wydmyZFazy(K, x, s, undefined, undefined, b)[0] : 0); };
  return CEL = { G, F, K, wolno, h, wielkie: (x, s) => F.wysokosc(x - G.srodek(s), s) };
}

// ile procent powierzchni wydm (wszystko powyżej 3°) stoi stromiej niż 34,5°, czyli stromiej, niż suchy piasek może; f(x, s): wysokość, G: dzis()
export function zaStrome(f, G, [od, kon] = [150, 2600]) { let n = 0, z = 0; for (let s = 100; s < 13900; s += 31) for (let q = 0; q < 50; q++) for (const st of [-1, 1]) { const x = G.srodek(s) + st * (od + (kon - od) * ((q + (s * .37) % 1) / 50) ** 1.6), k = Math.hypot((f(x + 1, s) - f(x - 1, s)) / 2, (f(x, s + 1) - f(x, s - 1)) / 2); if (k < .0524) continue; n++; if (k > .687) z++; } return 100 * z / n; }
