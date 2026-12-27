// Bas słyszalny na małym głośniku: ucho samo dopowiada brakujący niski ton, gdy słyszy jego wielokrotności.
import { filtruj } from '../dzwiek-klocki/kod.mjs';
// siła dodanych wielokrotności: od trzeciej do dwunastej
const WIEL = [.35, .5, .7, .9, 1, .95, .8, .6, .45, .3];
// x – nagranie, f – najniższy ton w Hz, ile – siła dodatku (0,3 delikatnie, 1 wyraźnie)
export function slyszalny(x, f = 52, ile = .6) {
  const d = filtruj(filtruj(x, 'lp', f * 2.2, .7), 'lp', f * 2.2, .7), o = new Float32Array(x.length); let e = 0, m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); const h = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) { e = Math.max(Math.abs(d[i]), e * .9996); const u = Math.max(-1, Math.min(1, d[i] / (e + m * .002))); let a = 1, b = u, s = 0; for (let n = 2; n < 13; n++) { const c = 2 * u * b - a; a = b; b = c; if (n > 2) s += WIEL[n - 3] * c; } h[i] = s * e; } // wielomiany Czebyszewa: z sinusa robią dokładnie n-tą wielokrotność
  const g = filtruj(filtruj(h, 'hp', 190, .7), 'lp', 1500, .6); for (let i = 0; i < x.length; i++) o[i] = x[i] + g[i] * ile; return o;
}
