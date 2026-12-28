// Jak blisko jest pogoń, bez liczby: gruby pas, w którym ciemna masa burzy dochodzi do jasnego znaku gracza. Skala logarytmiczna, więc ostatnie 200 m zajmuje prawie połowę pasa.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import { drugi } from '../interfejs-odroznianie-barw/kod.mjs';
export const POGON = { w: 150, h: 18, blisko: 40, daleko: 1000, groznie: 220, spokoj: 260 }; // px CSS i metry
export const miejsce = (m, o = POGON) => Math.max(0, Math.min(1, Math.log(Math.max(1, m) / o.blisko) / Math.log(o.daleko / o.blisko))); // 0 – na plecach, 1 – daleko
export const css = `.pg{position:relative;width:${POGON.w}px;height:${POGON.h}px;border-radius:4px;background:rgba(248,236,214,.9);overflow:hidden}.pg i{position:absolute;inset:0 ${POGON.h}px 0 0;background:#3a1a0c;transform-origin:0 50%}.pg b{position:absolute;top:0;right:0;width:${POGON.h}px;height:100%;background:#1c0c03}.pg b::after{content:'';position:absolute;inset:3px;border-radius:50%;background:${BARWY.wiedz}}.pg.groznie i{background:${BARWY.uwazaj}}${drugi(['.pg.groznie'])}`;
export const html = '<div class="pg" role="img" aria-label="Burza za tobą"><i></i><b></b></div>';
export class Pogon {
  constructor(el, o = {}) { this.o = { ...POGON, ...o }; this.el = el; this.i = el.querySelector('i'); this.g = false; this.w = null; }
  // m – odległość w metrach. Próg z zapasem, żeby barwa nie migotała na granicy
  krok(m) { const o = this.o, g = this.g ? m < o.spokoj : m < o.groznie; if (g !== this.g) { this.g = g; this.el.classList.toggle('groznie', g); } const v = Math.round((1 - miejsce(m, o)) * 100) / 100; if (v !== this.w) { this.w = v; this.i.style.transform = `scaleX(${v})`; } return g; }
}
// Kurz przy krawędziach, przygaszenie i dźwięk mówią tylko „jest źle”, nie „jak daleko”: włączaj je dopiero poniżej progu, płynnie
export const nastroj = (m, o = POGON) => Math.max(0, Math.min(1, (o.groznie - m) / (o.groznie - o.blisko)));
