// Postać, która nic nie robi: oddycha, przenosi ciężar z nogi na nogę, rozgląda się i mniej więcej raz na minutę coś poprawia. Każda czynność losuje następny odstęp, więc całość nigdy nie wraca do początku.
import { nastaw, krok } from '../animacja-sprezyna-tlumiona/kod.mjs';
const { sin, cos, PI, max, min, exp } = Math;
const los = (z) => { let s = z | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// gesty: [nazwa, ile sekund trwa]; wysilek 0…1 (po jeździe 1) gaśnie sam i przyspiesza oddech
export const GESTY = [['poprawia gogle', 1.6], ['strzepuje piach z rękawa', 1.9], ['sprawdza linę', 1.4], ['osłania oczy i patrzy w dal', 2.8]];
export class Bezczynnosc {
  // px – ile pikseli CSS ma na ekranie metr postaci: oddech ma mieć co najmniej 4 px, a kołysanie 1,9 px, inaczej nikt ich nie zobaczy
  constructor(ziarno = 1, { wysilek = 0, gesty = GESTY, px = 115 } = {}) { const R = los(ziarno * 7919); Object.assign(this, { R, odd: max(.012, min(.05, 4 / px)), kol: max(.004, min(.03, 1.9 / px)), wysilek, gesty, f: 0, dl: 4.4, ile: 1, t: 0, cX: 0, cZ: 0, nastepnyKrok: 2 + 4 * R(), oczy: [0, 0], nastepneOczy: 1 + 2 * R(), nastepnyGest: 14 + 12 * R(), gest: null, ost: -1, x: { x: 0, v: 0 }, z: { x: 0, v: 0 }, y: { x: 0, v: 0 }, p: { x: 0, v: 0 }, tul: { x: 0, v: 0 } }); }
  // zostaw() – gracz czegoś chce: gest się urywa, a oddech zostaje. krok zwraca { klatka 0…1, barki m, biodra [x, z] m, tulow rad, glowa [w bok, w dół] rad, gest: null | { nazwa, k 0…1, sila 0…1 } }
  zostaw() { this.gest = null; this.nastepnyGest = 20 + 20 * this.R(); }
  krok(dt) { const { R } = this; this.t += dt; this.wysilek *= exp(-dt / 25); this.f += dt / this.dl; if (this.f >= 1) { this.f -= 1; this.dl = (4.4 - 2.6 * this.wysilek) * (.86 + .28 * R()); this.ile = .8 + .4 * R(); }
    // wdech to 40% oddechu, wydech 50%, reszta to przerwa
    const f = this.f, klatka = this.ile * (f < .4 ? .5 - .5 * cos(PI * f / .4) : f < .9 ? .5 + .5 * cos(PI * (f - .4) / .5) : 0);
    if (this.t > this.nastepnyKrok) { this.cX = (this.cX > 0 ? -1 : 1) * (.012 + .030 * R()); this.cZ = .024 * (R() - .5); this.nastepnyKrok = this.t + 6 + 10 * R(); }
    if (this.t > this.nastepneOczy) { this.oczy = R() < .35 ? [0, 0] : [(R() - .5) * 1.5, (R() - .6) * .35]; this.nastepneOczy = this.t + 1.6 + 5 * R() * R() + (this.oczy[0] ? .6 : 1.5); }
    if (!this.gest && this.t > this.nastepnyGest) { let i = Math.floor(R() * this.gesty.length); if (i === this.ost) i = (i + 1) % this.gesty.length; this.ost = i; this.gest = { nazwa: this.gesty[i][0], t: 0, T: this.gesty[i][1] * (.9 + .2 * R()) }; this.nastepnyGest = this.t + 38 + 26 * R(); }
    let g = null; if (this.gest) { this.gest.t += dt; const k = this.gest.t / this.gest.T; if (k >= 1) this.gest = null; else g = { nazwa: this.gest.nazwa, k, sila: min(1, k / .22, (1 - k) / .3) ** 2 * (3 - 2 * min(1, k / .22, (1 - k) / .3)) }; }
    const n = nastaw(.9), m = nastaw(.32), x = krok(this.x, this.cX, n, dt), z = krok(this.z, this.cZ, n, dt), w = krok(this.y, this.oczy[0], m, dt), d = krok(this.p, this.oczy[1], m, dt), tw = krok(this.tul, this.oczy[0] * .28, nastaw(.7), dt), a = this.t;
    // drobne kołysanie z niewspółmiernych okresów, żeby stopa nigdy nie stała jak przyklejona
    return { klatka, barki: this.odd * klatka, biodra: [x + this.kol * (.65 * sin(a * 1.27) + .35 * sin(a * 2.03 + 1)), z + this.kol * (.8 * sin(a * .91 + 2) + .4 * sin(a * 1.71))], tulow: tw - x * 1.6, glowa: [w + .008 * sin(a * 1.13), d - .02 * klatka], gest: g }; } }
