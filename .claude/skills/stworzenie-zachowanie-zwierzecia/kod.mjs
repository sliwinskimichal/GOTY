// Zwierzę nie odgrywa pętli. Każdy ruch głowy, łusek i głosu ma powód, który gracz może zobaczyć w tym samym kadrze: coś stoi z boku, coś bolało, burza jest blisko.
import { sprezyna } from '../postac-cialo-reaguje/kod.mjs';
const { min, max, abs, atan2, hypot, exp, PI } = Math, kat = (a) => atan2(Math.sin(a), Math.cos(a)), og = (x, a, b) => max(a, min(b, x));
export const WOLA = .12, SKRET = .45; // najwyżej 12% steru i 26° obrotu głowy
export class Zwierze {
  constructor(ziarno = 7) { Object.assign(this, { s: ziarno, ciekawosc: .6, cel: null, do: 0, t: 0, bol: null, strachOd: 0, g: { x: 0, v: 0 }, ster: 0, znane: new Set() }); }
  los() { this.s = (this.s * 16807) % 2147483647; return this.s / 2147483647; }
  // st: {x, s, kurs (rad, 0 = wzdłuż trasy), v, gap (m do burzy), palec (−1…1)}; rzeczy: [{x, s, r, h, k}] rosnąco po s; zdarzenia: [[nazwa, rodzaj przeszkody]…]
  // → {glowa (rad), ster (dodatek do steru), luski (0…1, jednorazowo), glos, powod}
  krok(st, rzeczy, zdarzenia, dt) {
    this.t += dt; this.ciekawosc = min(1, this.ciekawosc + dt / 6); let luski = 0, glos = null;
    for (const [n, k] of zdarzenia) { if (n === 'crash' || n === 'hurt') { this.bol = { k, do: this.t + 60 }; this.cel = null; luski = 1; glos = 'syk'; } else if (n === 'clean') { luski = max(luski, .35); glos = 'pomruk'; } }
    if (this.bol && this.t > this.bol.do) this.bol = null; if (this.cel && (this.t > this.do || (this.cel.k && abs(kat(atan2(this.cel.x - st.x, this.cel.s - st.s) - st.kurs)) > .62))) this.cel = null;
    if (!this.cel) { // burza tuż za ogonem jest ważniejsza niż ciekawość
      if (st.gap < 150 && this.t - this.strachOd > 7) { this.strachOd = this.t; this.cel = { burza: true, bok: this.los() < .5 ? -1 : 1 }; this.do = this.t + 1.0; glos = 'pomruk'; }
      else if (this.ciekawosc > .55) { let naj = null, n = .02; for (const e of rzeczy) { const ds = e.s - st.s, dx = e.x - st.x, od = hypot(ds, dx); if (ds > 150) break; if (ds < 34 || od < 34 || this.znane.has(e)) continue; const u = kat(atan2(dx, ds) - st.kurs), w = e.h * (4 + e.r) / od / 40; if (abs(u) < .16 || abs(u) > .42 || abs(dx) < e.r + 8) continue; if (w > n) { n = w; naj = e; } } if (naj) { this.cel = naj; this.znane.add(naj); this.do = this.t + .9 + .9 * this.los(); this.ciekawosc = .1; } } }
    const c = this.cel, u = !c ? 0 : c.burza ? c.bok * SKRET : og(kat(atan2(c.x - st.x, c.s - st.s) - st.kurs), -SKRET, SKRET); sprezyna(this.g, u, 0, 1.15, .85, dt);
    // pamięć bólu: odsuwa się od rodzaju rzeczy, który ją zranił. Palec zawsze wygrywa
    let w = 0; if (this.bol) for (const e of rzeczy) { const ds = e.s - st.s; if (ds > 90) break; if (ds < 6 || e.k !== this.bol.k) continue; const dx = e.x - st.x; if (abs(dx) < e.r + 16) { w = -Math.sign(dx || 1) * WOLA; break; } }
    w *= max(0, 1 - abs(st.palec || 0) / .3); this.ster += (w - this.ster) * (1 - exp(-dt / .25));
    return { glowa: this.g.x, ster: this.ster, luski, glos, powod: c ? (c.burza ? 'burza' : 'patrzy: ' + c.k) : abs(this.ster) > .01 ? 'omija: ' + this.bol?.k : luski ? glos : null }; } }
// szyja: o ile metrów w bok odchodzi ciało d metrów za czubkiem. Od 14 m do jeźdźca nic się nie rusza
export const szyja = (d, glowa, dl = 14) => (d >= dl ? 0 : glowa * dl / 3 * (1 - d / dl) ** 3);
