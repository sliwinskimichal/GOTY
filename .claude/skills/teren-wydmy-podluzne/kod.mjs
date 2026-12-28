// Długie grzbiety po bokach drogi: każdy to cztery liczby co 8 m trasy (gdzie grań, jak wysoka, jak stromy lewy i prawy stok). Grań wije się, a zsyp przeskakuje na wklęsłą stronę zakrętu, więc światło i cień się przeplatają.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
export const ZSYP = .649;
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// U: odległość grani od osi trasy (− w lewo), H: średnia wysokość, wij: wychylenie grani, lam: długość jednego zakola, z: ziarno
export const LISTA = [{ U: 215, H: 60, wij: 26, lam: 640, z: 1.3 }, { U: -235, H: 66, wij: 30, lam: 700, z: 4.1 }, { U: 600, H: 110, wij: 50, lam: 1100, z: 7.7 }, { U: -660, H: 120, wij: 55, lam: 1200, z: 2.9 }, { U: 1250, H: 160, wij: 90, lam: 1800, z: 5.2 }, { U: -1350, H: 170, wij: 90, lam: 1900, z: .4 }];
// Szereg liczb wzdłuż trasy, który nie zmienia się szybciej niż `stok` na metr: szpice ścięte, potem wygładzone na `r` metrach w każdą stronę
export function lagodnie(H, krok, stok, r) {
  const n = H.length, st = typeof stok === 'number' ? () => stok : stok; for (let i = 1; i < n; i++) H[i] = Math.min(H[i], H[i - 1] + st(i) * krok); for (let i = n - 2; i >= 0; i--) H[i] = Math.min(H[i], H[i + 1] + st(i) * krok);
  const m = Math.round(r / krok), S = new Float64Array(n + 1); for (let j = 0; j < 2 && m; j++) { for (let i = 0; i < n; i++) S[i + 1] = S[i] + H[i]; for (let i = 0; i < n; i++) { const a = Math.max(0, i - m), b = Math.min(n - 1, i + m); H[i] = (S[b + 1] - S[a]) / (b - a + 1); } } return H;
}
export class Grzbiety {
  // lagodny: tangens stoku od wiatru; slonce: +1 z prawej, −1 z lewej. Grzbiety po stronie słońca zwracają ku drodze stromy bok (ciemna ściana), te naprzeciw łagodny (jasna ściana)
  constructor(lista = LISTA, { od = -1024, do: kon = 15872, krok = 8, lagodny = .21, slonce = 1, osun = true } = {}) {
    this.n = lista.length; this.od = od; this.krok = krok; this.ile = Math.round((kon - od) / krok); this.t = new Float32Array(this.n * this.ile * 4);
    lista.forEach(({ U, H, wij, lam, z }, g) => { const c = (q) => U + wij * (Math.sin(q / lam * 6.28319 + z + 1.2 * szum(q / 900, z + 3.3)) + .8 * szum(q / 640, z)), kw = lam * lam / wij / 79, strona = U * slonce > 0 ? Math.sign(U) * .3 : 0;
      for (let i = 0; i < this.ile; i++) { const s = od + i * krok, a = c(s), k = (c(s + 30) - 2 * a + c(s - 30)) / 900, p = sm(.2, .8, .5 + kw * k - strona), o = (g * this.ile + i) * 4; // p = 1: stromy prawy bok, p = 0: stromy lewy
        this.t[o] = a; this.t[o + 1] = H * (.8 + .4 * szum(s / 720, z + 9.1) + .14 * szum(s / 200, z + 5)); this.t[o + 2] = ZSYP + (lagodny - ZSYP) * p; this.t[o + 3] = lagodny + (ZSYP - lagodny) * p; } if (osun) this.osun(g); });
  }
  // Piasek się zsuwa. Tangens w tabeli to spadek w poprzek trasy, a piasek czuje spadek całkowity: dochodzi grań biegnąca skosem, grań, która się wznosi, i stok, który zmienia kąt. Bez tego kroku ćwierć powierzchni wydm stoi stromiej, niż piasek może.
  // stopa: { strona, f(i) } dla grzbietu ustawionego za stopę; grań wychodzi wtedy z wysokości i kąta
  osun(g, stopa, { stok = .28, zmiana = .15, zsyp = ZSYP, razy = 8 } = {}) {
    const n = this.ile, T = this.t, o = g * n * 4, k = this.krok, kol = (c) => Float32Array.from({ length: n }, (_, i) => T[o + i * 4 + c]), a = kol(0), H = kol(1), M = [kol(2), kol(3)].map((m) => m.map((v) => Math.min(v, zsyp))), q = (A, i) => { const p = Math.min(n - 1, i + 1), l = Math.max(0, i - 1); return (A[p] - A[l]) / (p - l) / k; };
    const r = Math.max(24, Math.min(240, .4 * H.reduce((x, y) => x + y, 0) / n)); lagodnie(H, k, stok, r); const L = (A) => lagodnie(A, k, (i) => zmiana * A[i] / H[i], r / 3), t = M.map((m) => L(m.slice()));
    for (let j = 0; ; j++) {
      if (stopa) { const c = stopa.strona > 0 ? 0 : 1; for (let i = 0; i < n; i++) a[i] = stopa.strona * (stopa.f(i) + 1.2 * H[i] / t[c][i]); }
      if (j === razy) break;
      for (const c of [0, 1]) { const w = new Float32Array(n); for (let i = 0; i < n; i++) { const B = (c ? 1 : -1) * q(a, i), hs = q(H, i), tk = q(t[c], i), m = M[c][i]; w[i] = m; for (const f of [0, .4, .8]) { const A = hs - f * H[i] / t[c][i] * tk, d = A * A * B * B - (1 + B * B) * (A * A - m * m); w[i] = Math.min(w[i], d > 0 ? Math.max(.15, (Math.sqrt(d) - A * B) / (1 + B * B)) : .15); } } t[c] = L(w); }
    }
    for (let i = 0; i < n; i++) { T[o + i * 4] = a[i]; T[o + i * 4 + 1] = H[i]; T[o + i * 4 + 2] = t[0][i]; T[o + i * 4 + 3] = t[1][i]; }
  }
  // u: metry w poprzek od osi trasy, s: wzdłuż. Najwyższy z grzbietów. Trzy rzędy tabeli naraz (krzywa B stopnia 2): przy dwóch nachylenie skacze co rząd i na stoku widać pasy światła
  wysokosc(u, s) {
    const f = Math.max(1, Math.min(this.ile - 2, (s - this.od) / this.krok)), i = Math.round(f), q = f - i + .5, b0 = .5 * (1 - q) * (1 - q), b2 = .5 * q * q, b1 = 1 - b0 - b2, T = this.t; let naj = 0;
    for (let g = 0; g < this.n; g++) { const a = (g * this.ile + i) * 4, L = (k) => T[a - 4 + k] * b0 + T[a + k] * b1 + T[a + 4 + k] * b2, d = u - L(0), H = L(1), v = 1 - Math.abs(d) * (d < 0 ? L(2) : L(3)) / H; if (v < -.2) continue; const h = H * (v > .2 ? v : (v + .2) * (v + .2) / .8); if (h > naj) naj = h; } return naj;
  }
}
// tGrz: RGBA32F, szerokość = ile, wysokość = liczba grzbietów. Zwraca (wysokość, nachylenie w poprzek)
export const GLSL = `
vec2 grzbiety(sampler2D tGrz,float u,float s,float od,float krok){ivec2 R=textureSize(tGrz,0);float f=clamp((s-od)/krok,1.,float(R.x)-2.);int i=int(f+.5);float q=f-float(i)+.5;vec3 b=vec3(.5*(1.-q)*(1.-q),.5+q-q*q,.5*q*q);vec2 w=vec2(0.);
 for(int g=0;g<R.y;g++){vec4 a=b.x*texelFetch(tGrz,ivec2(i-1,g),0)+b.y*texelFetch(tGrz,ivec2(i,g),0)+b.z*texelFetch(tGrz,ivec2(i+1,g),0);float d=u-a.x,t=d<0.?a.z:a.w,v=1.-abs(d)*t/a.y;if(v<-.2)continue;float h=a.y*(v>.2?v:(v+.2)*(v+.2)/.8);if(h>w.x)w=vec2(h,-sign(d)*t*(v>.2?1.:(v+.2)/.4));}return w;}
`;
