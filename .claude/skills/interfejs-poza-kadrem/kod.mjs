// Znacznik rzeczy, której nie widać: strzałka na brzegu wolnego pola, po stronie krótszego obrotu, także gdy cel jest za kamerą. Bez przeskoków i bez migotania na krawędzi.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
export const POZA = { zwloka: .15, zapas: 26, blisko: 60, daleko: 400 }; // s zanim się pojawi, px w głąb kadru zanim zniknie, metry dla rozmiaru
// wolne pole w px CSS dla środka znacznika: bez wycięć, wskaźników u góry i kciuków u dołu
export const pole = (w, h, { gor = 120, dol = h > w ? 230 : 40, bok = 34 } = {}) => ({ x: bok, y: gor, w: w - 2 * bok, h: h - gor - dol });
export class PozaKadrem {
  constructor(o = {}) { this.o = { ...POZA, ...o }; this.t = 0; this.jest = false; }
  // cel w układzie kamery w metrach: X w prawo, Y w górę, Z przed kamerą; f – ogniskowa w px CSS (h / 2 / tan(pole widzenia / 2)); cx, cy – środek obrazu; r – wolne pole
  krok(X, Y, Z, f, cx, cy, r, dt) { const o = this.o, ex = cx + X / Z * f, ey = cy - Y / Z * f, m = this.jest ? o.zapas : 0, w = Z > .1 && ex > r.x + m && ex < r.x + r.w - m && ey > r.y + m && ey < r.y + r.h - m;
    this.t = w ? 0 : this.t + dt; if (w) this.jest = false; else if (this.t >= o.zwloka) this.jest = true; if (!this.jest) return null;
    // kierunek (X, −Y) BEZ dzielenia przez Z jest ciągły, gdy cel mija kamerę, i dokładnie pokrywa się z rzutem, gdy cel jest przed nią
    let dx = X, dy = -Y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const tx = dx > 0 ? (r.x + r.w - cx) / dx : dx < 0 ? (r.x - cx) / dx : 1e9, ty = dy > 0 ? (r.y + r.h - cy) / dy : dy < 0 ? (r.y - cy) / dy : 1e9, t = Math.min(tx, ty), d = Math.hypot(X, Y, Z), k = Math.max(0, Math.min(1, (o.daleko - d) / (o.daleko - o.blisko)));
    return { x: cx + dx * t, y: cy + dy * t, kat: Math.atan2(dy, dx), skala: .62 + .38 * k, krycie: .55 + .45 * k }; }
}
// kółko z ikoną i grot na zewnątrz; ikona to ścieżka SVG w kwadracie 24 × 24 o środku w zerze
export const znacznik = (z, ikona, barwa = BARWY.wez) => `<g transform="translate(${z.x.toFixed(1)} ${z.y.toFixed(1)}) scale(${z.skala.toFixed(2)})" opacity="${z.krycie.toFixed(2)}"><path d="M20-11 34 0 20 11Z" transform="rotate(${(z.kat * 57.29578).toFixed(1)})" fill="${barwa}" stroke="#1c0c03" stroke-width="3" stroke-linejoin="round"/><circle r="19" fill="#1c0c03" fill-opacity=".72" stroke="${barwa}" stroke-width="3"/><path d="${ikona}" fill="${barwa}"/></g>`;
