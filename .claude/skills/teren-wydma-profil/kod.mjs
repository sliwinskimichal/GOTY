// Przekrój wydmy: łagodny stok od wiatru, ostra grań i prosty zsyp 33° w metrach, a nie w ułamku fali. Kąt zsypu zostaje taki sam przy każdej wysokości i przy każdym wygięciu grani.
import { szumD } from '../teren-szum-bez-kratki/kod.mjs';
export const ZSYP = .649; // tangens 33°
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// f: faza z wiatrem (całość = następna wydma), H: wysokość w metrach, lam: miejscowa odległość grani w metrach, r: promień zaokrąglenia grani (daj 1,5 oczka siatki, inaczej grań dostaje ząbki)
export function profil(f, H, lam, r = 0) {
  f -= Math.floor(f); const z = Math.min(.42, H / (ZSYP * lam)), a = 1 - z, od = (f - a) * lam, w = (t) => t * t * (3 - 2 * t) + .1 * t * (1 - t) * (1 - t) - .5 * t * t * (1 - t);
  const nawietrzny = f < a ? H * w(f / a) : H * (1 + .5 * od / (a * lam)), zsyp = H - od * H / (z * lam), k = .08 * H; let y = f < a && r <= 0 ? nawietrzny : Math.min(nawietrzny, zsyp);
  if (r > 0) { const d = nawietrzny - zsyp, q = r * .35, e = Math.max(0, 1 - Math.abs(d) / q); y -= e * e * q * .25; }
  if (f >= a && y < k) y = y > -k ? (y + k) * (y + k) / (4 * k) : 0; return y; // miękka stopa zsypu
}
// pole wydm poprzecznych: wiatr [x, s] jednostkowy, lam: średnia odległość grani, H: [od, do] metrów, wij: jak mocno wije się grań (w ułamkach odległości)
const A = [0, 0, 0], B = [0, 0, 0], C = [0, 0, 0];
export function pole(x, s, { wiatr = [1, 0], lam = 150, H = [6, 20], wij = .4, ziarno = 0, r = 0 } = {}) {
  const q = (x * wiatr[0] + s * wiatr[1]) / lam, t = (-x * wiatr[1] + s * wiatr[0]) / lam; szumD(t * .42 + ziarno, q * .2 + 3.7, A); szumD(t * .8 - 4.4, q * .3 + ziarno * 1.3, B);
  const u = q + wij * (A[0] + .25 * B[0]), gq = 1 + wij * (.2 * A[2] + .25 * .3 * B[2]), gt = wij * (.42 * A[1] + .25 * .8 * B[1]), blisko = lam / Math.max(.45, Math.hypot(gq, gt)); // tu grań bywa gęściej, więc zsyp zajmuje większą część fali
  szumD(Math.floor(u) * 5.7 + ziarno, t * .33, C); const h = H[0] + (H[1] - H[0]) * sat(.5 + .75 * C[0]); return profil(u, Math.min(h, .4 * ZSYP * blisko), blisko, r);
}
export const GLSL = `
float profil(float f,float H,float lam){const float T=.649;f-=floor(f);float z=min(.42,H/(T*lam)),a=1.-z,t=f/a,k=.08*H;if(f<a)return H*(t*t*(3.-2.*t)+.1*t*(1.-t)*(1.-t)-.5*t*t*(1.-t));
 float y=H-(f-a)*H/z;return y<k?(y>-k?(y+k)*(y+k)/(4.*k):0.):y;}
`;
