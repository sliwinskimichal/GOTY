// Ekrany wynikają z siebie: scena w tle się nie przerywa, główny przycisk stoi zawsze w tym samym miejscu, cień pod treścią jest jeden i tylko zmienia wysokość, a zmienia się to, co nad przyciskiem.
// Stary ekran oddaje dotyk od razu, nowy od razu go przyjmuje. Wyjątek: drugie stuknięcie tego samego palca w to samo miejsce przepada, bo było przeznaczone dla starego ekranu.
export const CZAS = { wejscie: 220, wyjscie: 130, droga: 14, drugie: 320, blisko: 44 };
const SPOKOJ = '(prefers-reduced-motion: reduce)', TAK = 'cubic-bezier(.219,.835,.396,1.037)', PA = 'cubic-bezier(.333,0,.667,.333)'; // „odpowiada” i „spada” z krzywych ruchu
export class Ekrany {
  constructor(korzen, { czas = CZAS, spokoj = matchMedia(SPOKOJ).matches } = {}) {
    Object.assign(this, { k: korzen, c: czas, spokoj, teraz: null, od: -1e9, x: 0, y: 0, ox: 0, oy: 0, wys: 1 }); korzen.classList.add('ek'); this.tlo = document.createElement('div'); this.tlo.className = 'ek-tlo'; korzen.append(this.tlo); this.tlo.style.transform = 'translateY(100%)';
    // pointerdown też, bo ekran tytułowy rusza przy puszczeniu palca, a nie przy kliknięciu
    const drugie = (e) => performance.now() - this.od < czas.drugie && Math.hypot(e.clientX - this.ox, e.clientY - this.oy) < czas.blisko; let zle = false;
    korzen.addEventListener('pointerdown', (e) => { zle = drugie(e); if (zle) e.stopImmediatePropagation(); }, true);
    korzen.addEventListener('pointerup', (e) => { this.x = e.clientX; this.y = e.clientY; if (zle) e.stopImmediatePropagation(); }, true);
    korzen.addEventListener('click', (e) => { if (e.detail && (zle || drugie(e))) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  }
  // html ekranu albo null (sama gra). glowny – selektor głównego przycisku, cien – czy pod treścią ma być przyciemnienie, glebiej – false przy powrocie. → element ekranu
  pokaz(html, { glowny, cien = true, glebiej = true, fokus = glowny } = {}) {
    const { c } = this, s = this.teraz, sp = this.spokoj, d = glebiej ? c.droga : -c.droga; this.od = performance.now(); this.ox = this.x; this.oy = this.y; let n = null;
    if (html !== null) { n = document.createElement('div'); n.className = 'ek-e'; n.innerHTML = html; const g = n.querySelector(glowny); g.dataset.glowny = ''; n.append(g); this.k.append(n); n.firstElementChild.animate([{ opacity: 0, transform: sp ? 'none' : `translateY(${d}px)` }, { opacity: 1, transform: 'none' }], { duration: c.wejscie, easing: TAK }); if (fokus) n.querySelector(fokus)?.focus({ preventScroll: true }); }
    if (s) { s.inert = true; const g = s.querySelector('[data-glowny]'); if (n) g.remove(); const a = s.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: sp || !n ? 'none' : `translateY(${-d * .6}px)` }], { duration: c.wyjscie, easing: PA, fill: 'forwards' }); a.finished.then(() => s.remove(), () => s.remove()); }
    // cień: górna krawędź idzie do góry treści nowego ekranu
    const H = this.k.clientHeight, T = n && cien ? (Math.min(...[...n.firstElementChild.lastElementChild.children].filter((x) => x.getClientRects().length).map((x) => x.offsetTop + x.offsetParent.offsetTop)) - 96) / H : 1, t0 = getComputedStyle(this.tlo).transform; this.tlo.getAnimations().forEach((a) => a.cancel()); this.tlo.style.transform = `translateY(${(T * 100).toFixed(2)}%)`; this.tlo.animate([{ transform: t0 === 'none' ? 'translateY(0)' : t0 }, { transform: this.tlo.style.transform }], { duration: c.wejscie, easing: TAK });
    return (this.teraz = n);
  }
}
// Jedna linia głównego przycisku dla wszystkich ekranów. Treść każdego ekranu kończy się nad nią
export const css = `.ek{--dol:max(24px,env(safe-area-inset-bottom));--bok:max(18px,env(safe-area-inset-right));--wys:72px;position:absolute;inset:0;overflow:hidden;pointer-events:none}.ek-tlo{position:absolute;inset:0;background:linear-gradient(rgba(22,12,7,0),rgba(22,12,7,.84) 104px,rgba(22,12,7,.95) 60%);box-shadow:0 100px 0 100px rgba(22,12,7,.95);clip-path:inset(0 0 -100px 0)}.ek-e{position:absolute;inset:0;pointer-events:auto}.ek-e>section>:last-child{background:none!important;padding-bottom:calc(var(--dol) + var(--wys) + 12px)!important}.ek [data-glowny]{position:absolute;left:var(--bok);right:var(--bok);bottom:var(--dol);width:auto;height:var(--wys);min-height:0;margin:0;border:0;border-radius:4px;background:#ffb84d;color:#24140b;font:700 20px/1.1 'National Park',system-ui,sans-serif}@media (max-height:480px){.ek{--dol:max(16px,env(safe-area-inset-bottom));--wys:60px}.ek [data-glowny]{left:auto;width:min(420px,46vw)}}`;
