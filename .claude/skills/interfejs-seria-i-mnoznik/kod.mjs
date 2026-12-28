// Seria jako jeden gruby pasek, który z obu stron schodzi się do środka: widać, ile zostało, bez patrzenia na liczbę. Koniec serii to osobne zdarzenie, a nie zniknięcie.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import { drugi } from '../interfejs-odroznianie-barw/kod.mjs';
export const SERIA = { w: 132, h: 14, ostatnie: .3, od: 2 }; // px CSS; ostatnia część czasu w barwie ostrzeżenia; od ilu ogniw seria jest widoczna
export const css = `.se{position:relative;width:${SERIA.w}px;height:${SERIA.h}px;border-radius:7px;background:rgba(28,12,3,.72)}.se i{position:absolute;inset:0;border-radius:7px;background:${BARWY.wez}}.se.konczy i{background:${BARWY.uwazaj}}.se b{position:absolute;left:0;right:0;top:${SERIA.h + 5}px;text-align:center;font-size:20px;line-height:1}.se[hidden]{display:none}.se.pekla{background:none}.se.pekla i{background:none;inset:-7px 0}.se.pekla i::before,.se.pekla i::after{content:'';position:absolute;top:0;width:50%;height:28px;background:${BARWY.wiedz}}.se.pekla i::before{left:-34px;transform:rotate(-14deg)}.se.pekla i::after{right:-34px;transform:rotate(14deg)}${drugi(['.se.konczy'])}`;
export const html = '<div class="se" hidden><i></i><b></b></div>';
export const mnoznik = (n) => '×' + (1 + Math.min(20, n - 1) * .1).toFixed(1).replace('.', ',');
export class Seria {
  constructor(el, o = {}) { this.o = { ...SERIA, ...o }; this.el = el; this.i = el.querySelector('i'); this.b = el.querySelector('b'); this.k = 9; this.byla = 0; this.w = {}; }
  ustaw(k, v, f) { if (this.w[k] !== v) { this.w[k] = v; f(v); } }
  // ile – ogniwa, zostalo – część czasu 0…1. Zwraca 'pekla' w klatce, w której seria przepadła: wtedy dźwięk i jedno drgnięcie
  krok(ile, zostalo, dt) { const o = this.o, jest = ile >= o.od, zd = !jest && this.byla >= o.od ? 'pekla' : null; this.k = zd ? 0 : this.k + dt; this.byla = ile; const pek = !jest && this.k < .45, s = this.i.style;
    this.ustaw('h', !jest && !pek, (v) => { this.el.hidden = v; }); this.ustaw('p', pek, (v) => this.el.classList.toggle('pekla', v)); this.ustaw('k', jest && zostalo < o.ostatnie, (v) => this.el.classList.toggle('konczy', v));
    this.ustaw('t', jest ? Math.round(zostalo * 100) / 100 : 1, (v) => { s.transform = `scaleX(${v})`; }); this.ustaw('o', pek ? Math.round(Math.min(1, (.45 - this.k) / .25) * 20) / 20 : 1, (v) => { s.opacity = v; }); this.ustaw('m', jest ? mnoznik(ile) : '', (v) => { this.b.textContent = v; }); return zd; }
}
