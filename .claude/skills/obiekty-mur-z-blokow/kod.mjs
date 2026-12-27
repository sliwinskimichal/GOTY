// Mur z osobnych bloków: nierówne rzędy, fugi zawsze mijają się z fugami niżej, korona wyszczerbiona po blokach, a brakujące bloki leżą u podnóża.
import { Zbior } from '../obiekty-zestaw-klockow/kod.mjs';
import { los } from '../obiekty-gruz-rozsypany/kod.mjs';
import { noise } from '../obiekty-pole-odleglosci/kod.mjs';
const x1 = (a, l) => a + l;
// korona(x) – wysokość, do której mur przetrwał; gz – co który blok wystaje jako kotwa
export function mur({ dl = 16, wys = 7, gr = 1.5, ziarno = 1, kurs = [.55, 1.0], blok = [1.0, 2.3], korona = null, lezy = .55, f = .045 } = {}) {
  const R = los(ziarno), z = new Zbior(ziarno), ko = korona || ((x) => wys * (.62 + .55 * noise(x * .16 + ziarno * 3.1, 1.7, 0) + .16 * noise(x * .7, ziarno, 5))); let y = 0, pop = []; const fugi = [], brak = []; let nr = 0, pod = [[-dl, dl]]; // pod – odcinki, na których rząd niżej przetrwał
  while (y < wys) { const h = kurs[0] + (kurs[1] - kurs[0]) * R() * (1 - .35 * y / wys), fg = [], stoi = []; let x = -dl / 2; const b = [];
    while (x < dl / 2 - .01) { let l = blok[0] + (blok[1] - blok[0]) * R(), k = 0; const zle = (q) => pop.some((v) => Math.abs(v - q) < Math.min(.32, h * .4)); while (zle(x + l) && k++ < 30) l = blok[0] + (blok[1] - blok[0]) * R(); if (x + l > dl / 2 - blok[0] * .6) l = dl / 2 - x; b.push([x, l]); x += l; if (x < dl / 2 - .01) fg.push(x); }
    for (const [a, l] of b) { const cx = a + l / 2, top = y + h; nr++; const opar = pod.reduce((s, [u, v]) => s + Math.max(0, Math.min(v, x1(a, l)) - Math.max(u, a)), 0) / l; if (opar < .62 || top > ko(cx) + (R() - .5) * .5 || top > wys + .3) { if (y < wys * .98) brak.push([l, h]); continue; } stoi.push([a, a + l]); const w = (R() - .5) * .07, luz = .012; z.blok([cx, y + h / 2, w], [l / 2 - luz, h / 2 - luz, gr / 2 * (.97 + .05 * R())], { f: f * (.6 + R()), ob: (R() - .5) * .014, pz: (R() - .5) * .008 }); }
    fugi.push(fg); pop = fg; pod = stoi; y += h; }
  // co spadło, leży pod murem: większość z jednej strony, na wpół zasypane
  const leza = []; for (const [l, h] of brak) { if (R() > lezy) continue; for (let t = 0; t < 30; t++) { const s = R() < .75 ? 1 : -1, x = (R() - .5) * dl * 1.05, q = gr / 2 + .5 + Math.pow(R(), 1.6) * wys * .75; if (leza.some((o) => Math.hypot(o[0] - x, o[1] - s * q) < (o[2] + l) * .5)) continue; leza.push([x, s * q, l]); z.blok([x, h * (.12 + .22 * R()), s * q], [l / 2, h / 2, Math.min(gr / 2, .5 + .25 * R())], { f: f * 1.6, ob: R() * 6.28, px: (R() - .5) * .9, pz: (R() - .5) * .7 }); break; } }
  return { z, fugi, ile: nr, brak: brak.length, leza: leza.length }; }
