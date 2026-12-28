// Jeden zasób (chwyt, życie, tlen) czytany kątem oka: krótki, gruby, gładki pasek, a po stracie gruba obwódka i ślad tego, co ubyło.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import { drugi } from '../interfejs-odroznianie-barw/kod.mjs';
export const PASEK = { w: 112, h: 18, niski: 35, wroc: 42, czeka: .35, schodzi: .5 }; // px CSS; progi w procentach (w dół i z powrotem w górę); ślad stoi, potem dogania wartość
export const css = `.pn{position:relative;transform-origin:0 0;width:${PASEK.w}px;height:${PASEK.h}px;border-radius:4px;background:rgba(28,12,3,.72);overflow:hidden}.pn i,.pn s{position:absolute;inset:0;transform-origin:0 50%;background:${BARWY.wiedz}}.pn s{background:${BARWY.uwazaj}}.pn.niski i{background:${BARWY.uwazaj}}.pn.niski s{background:#fff}.pn.trafiony{overflow:visible;box-shadow:0 0 0 8px ${BARWY.uwazaj};transform:scale(1.12)}${drugi(['.pn.niski'])}`;
export const html = '<div class="pn" role="img" aria-label="Chwyt"><s></s><i></i></div>';
export class Pasek {
  constructor(el, o = {}) { this.o = { ...PASEK, ...o }; this.el = el; this.i = el.querySelector('i'); this.s = el.querySelector('s'); this.v = this.slad = 100; this.t = 9; this.niski = this.traf = false; this.w = {}; }
  pisz(e, k, v) { if (this.w[k] !== v) { this.w[k] = v; e.style.transform = `scaleX(${v})`; } }
  // v – wartość 0…100, dt – sekundy. Strata od 2 punktów zostawia ślad; zysk ślad kasuje
  krok(v, dt) { const o = this.o; if (v < this.v - 2) { this.slad = Math.max(this.slad, this.v); this.t = 0; } this.v = v; this.t += dt; if (this.t > o.czeka) this.slad = Math.max(v, this.slad - (100 / o.schodzi) * .4 * dt); if (this.slad < v) this.slad = v; const f = this.t < o.czeka; if (f !== this.traf) { this.traf = f; this.el.classList.toggle('trafiony', f); } const n = this.niski ? v < o.wroc : v < o.niski; if (n !== this.niski) { this.niski = n; this.el.classList.toggle('niski', n); } this.pisz(this.i, 'i', Math.round(v) / 100); this.pisz(this.s, 's', Math.round(this.slad) / 100); return this.slad - v; }
}
