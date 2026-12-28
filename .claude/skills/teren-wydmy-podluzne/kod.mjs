// Długie grzbiety po bokach drogi: każdy to cztery liczby co 8 m trasy (gdzie grań, jak wysoka, jak stromy lewy i prawy stok). Grań wije się, a zsyp przeskakuje na wklęsłą stronę zakrętu, więc światło i cień się przeplatają.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
export const ZSYP = .649;
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// U: odległość grani od osi trasy (− w lewo), H: średnia wysokość, wij: wychylenie grani, lam: długość jednego zakola, z: ziarno
export const LISTA = [{ U: 215, H: 60, wij: 26, lam: 640, z: 1.3 }, { U: -235, H: 66, wij: 30, lam: 700, z: 4.1 }, { U: 600, H: 110, wij: 50, lam: 1100, z: 7.7 }, { U: -660, H: 120, wij: 55, lam: 1200, z: 2.9 }, { U: 1250, H: 160, wij: 90, lam: 1800, z: 5.2 }, { U: -1350, H: 170, wij: 90, lam: 1900, z: .4 }];
export class Grzbiety {
  // lagodny: tangens stoku od wiatru; slonce: +1 z prawej, −1 z lewej. Grzbiety po stronie słońca zwracają ku drodze stromy bok (ciemna ściana), te naprzeciw łagodny (jasna ściana)
  constructor(lista = LISTA, { od = -1024, do: kon = 15872, krok = 8, lagodny = .21, slonce = 1 } = {}) {
    this.n = lista.length; this.od = od; this.krok = krok; this.ile = Math.round((kon - od) / krok); this.t = new Float32Array(this.n * this.ile * 4);
    lista.forEach(({ U, H, wij, lam, z }, g) => { const c = (q) => U + wij * (Math.sin(q / lam * 6.28319 + z + 1.2 * szum(q / 900, z + 3.3)) + .8 * szum(q / 640, z)), kw = lam * lam / wij / 79, strona = U * slonce > 0 ? Math.sign(U) * .3 : 0;
      for (let i = 0; i < this.ile; i++) { const s = od + i * krok, a = c(s), k = (c(s + 30) - 2 * a + c(s - 30)) / 900, t = (c(s + 8) - c(s - 8)) / 16, w = 1 / Math.hypot(1, t), p = sm(.2, .8, .5 + kw * k - strona), o = (g * this.ile + i) * 4; // p = 1: stromy prawy bok, p = 0: stromy lewy
        this.t[o] = a; this.t[o + 1] = H * (.8 + .4 * szum(s / 720, z + 9.1) + .14 * szum(s / 200, z + 5)); this.t[o + 2] = w * (ZSYP + (lagodny - ZSYP) * p); this.t[o + 3] = w * (lagodny + (ZSYP - lagodny) * p); } });
  }
  // u: metry w poprzek od osi trasy, s: wzdłuż. Najwyższy z grzbietów
  wysokosc(u, s) {
    const f = Math.max(0, Math.min(this.ile - 1.001, (s - this.od) / this.krok)), i = f | 0, q = f - i, T = this.t; let naj = 0;
    for (let g = 0; g < this.n; g++) { const a = (g * this.ile + i) * 4, L = (k) => T[a + k] + (T[a + 4 + k] - T[a + k]) * q, d = u - L(0), H = L(1), v = 1 - Math.abs(d) * (d < 0 ? L(2) : L(3)) / H; if (v < -.2) continue; const h = H * (v > .2 ? v : (v + .2) * (v + .2) / .8); if (h > naj) naj = h; } return naj;
  }
}
// tGrz: RGBA32F, szerokość = ile, wysokość = liczba grzbietów. Zwraca (wysokość, nachylenie w poprzek)
export const GLSL = `
vec2 grzbiety(sampler2D tGrz,float u,float s,float od,float krok){ivec2 R=textureSize(tGrz,0);float f=clamp((s-od)/krok,0.,float(R.x)-1.01);int i=int(f);float q=f-float(i);vec2 w=vec2(0.);
 for(int g=0;g<R.y;g++){vec4 a=mix(texelFetch(tGrz,ivec2(i,g),0),texelFetch(tGrz,ivec2(i+1,g),0),q);float d=u-a.x,t=d<0.?a.z:a.w,v=1.-abs(d)*t/a.y;if(v<-.2)continue;float h=a.y*(v>.2?v:(v+.2)*(v+.2)/.8);if(h>w.x)w=vec2(h,-sign(d)*t*(v>.2?1.:(v+.2)/.4));}return w;}
`;
