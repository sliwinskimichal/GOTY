// Licznik, w którym rusza się tylko ta cyfra, która się zmieniła. Działa z każdym krojem, także bez cyfr stałej szerokości (`tnum`).
export const css = '.cy{display:inline-flex;justify-content:flex-end;font-variant-numeric:tabular-nums lining-nums}.cy i{font-style:normal;text-align:center;width:var(--cy,.6em)}.cy i.o{width:auto;min-width:.18em}';
// szerokość najszerszej cyfry w em: zmierz raz, PO załadowaniu kroju (document.fonts.ready)
export function szerokosc(el, d = document) { const c = d.createElement('canvas').getContext('2d'), s = getComputedStyle(el); c.font = `${s.fontWeight} 100px ${s.fontFamily}`; let m = 0; for (let i = 0; i < 10; i++) m = Math.max(m, c.measureText(i).width); return Math.ceil(m) / 100; }
export class Cyfry {
  constructor(el) { this.el = el; this.t = []; el.classList.add('cy'); el.setAttribute('role', 'img'); el.style.setProperty('--cy', szerokosc(el) + 'em'); }
  // tekst z cyfr i odstępów; komórki liczone od prawej, więc nowa cyfra z przodu nie przesuwa reszty
  pisz(tekst) { const z = [...String(tekst)], e = this.el; if (z.join('') === this.ost) return 0; this.ost = z.join(''); let zm = 0; while (e.childElementCount < z.length) { e.prepend(document.createElement('i')); this.t.unshift(null); zm++; } while (e.childElementCount > z.length) { e.firstElementChild.remove(); this.t.shift(); zm++; } z.forEach((c, i) => { if (this.t[i] !== c) { this.t[i] = c; const k = e.children[i]; k.textContent = c; k.className = c >= '0' && c <= '9' ? '' : 'o'; zm++; } }); e.setAttribute('aria-label', this.ost); return zm; }
}
