// Ustawienia tylko z tym, na co gracze naprawdę się skarżą i czego gra nie ustali sama. Każda opcja ma wartość domyślną z urządzenia, a opcja, która na tym urządzeniu nic nie robi, w ogóle się nie pokazuje.
import { opcja, css as cssOpcji, podlacz } from '../menu-stan-opcji-widoczny/kod.mjs';
const WL = [['0', 'Wył.'], ['1', 'Wł.']];
// domyslna(okno), pokaz(okno); kolejność = jak często ktoś tego szuka
export const OPCJE = [
  { id: 'ruch', nazwa: 'Wstrząsy i błyski', wartosci: WL, domyslna: (o) => (o.matchMedia('(prefers-reduced-motion: reduce)').matches ? '0' : '1') },
  { id: 'ster', nazwa: 'Ster', wartosci: [['0', 'Łagodny'], ['1', 'Zwykły'], ['2', 'Czuły']], domyslna: () => '1' },
  { id: 'dzwiek', nazwa: 'Dźwięk', wartosci: [['0', 'Wył.'], ['1', 'Cicho'], ['2', 'Pełny']], domyslna: () => '2' },
  { id: 'muzyka', nazwa: 'Muzyka', wartosci: WL, domyslna: () => '1' },
  { id: 'wibracje', nazwa: 'Wibracje', wartosci: WL, domyslna: () => '1', pokaz: (o) => 'vibrate' in o.navigator && o.matchMedia('(pointer: coarse)').matches },
];
// co opcje znaczą dla gry: głośność 0…1 (kwadrat, bo ucho słyszy skalę logarytmicznie), mnożnik wychylenia steru, siła wstrząsów i błysków
export const znaczenie = (u) => ({ glos: [0, .3, 1][u.dzwiek], muzyka: +u.muzyka, ster: [.7, 1, 1.4][u.ster], wstrzasy: +u.ruch, wibracje: +(u.wibracje ?? 0) });
// Pamięć odporna na tryb prywatny, stary zapis i śmieci: nieznana wartość wraca do domyślnej, a zapisuje się tylko to, co gracz sam zmienił
export class Ustawienia {
  constructor(klucz, { okno = window, opcje = OPCJE, zmiana = () => {} } = {}) { this.klucz = klucz; this.o = okno; this.opcje = opcje.filter((q) => !q.pokaz || q.pokaz(okno)); this.zmiana = zmiana; let z = {}; try { z = JSON.parse(okno.localStorage.getItem(klucz)) || {}; } catch {} this.reczne = {}; for (const q of this.opcje) if (q.wartosci.some(([w]) => w === z[q.id])) this.reczne[q.id] = z[q.id]; }
  get stan() { return Object.fromEntries(this.opcje.map((q) => [q.id, this.reczne[q.id] ?? q.domyslna(this.o)])); }
  ustaw(id, w) { this.reczne[id] = w; try { this.o.localStorage.setItem(this.klucz, JSON.stringify(this.reczne)); } catch {} this.zmiana(znaczenie(this.stan), id); }
  html() { const s = this.stan; return `<section class="us" role="dialog" aria-modal="true" aria-label="Ustawienia"><div class="us-dol">${this.opcje.map((q) => opcja({ ...q, stan: s[q.id] })).join('')}<button class="us-ok" data-co="gotowe">Gotowe</button></div></section>`; }
  podlacz(el, gotowe) { podlacz(el, (id, w) => this.ustaw(id, w)); el.querySelector('.us-ok').addEventListener('click', gotowe); }
}
export const css = cssOpcji + `.us{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end}.us-dol{display:flex;flex-direction:column;gap:8px;padding:72px max(18px,env(safe-area-inset-right)) max(22px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:linear-gradient(rgba(22,12,7,0),rgba(22,12,7,.88) 22%,rgba(22,12,7,.95))}.us-ok{min-height:62px;margin-top:8px;border:0;border-radius:4px;background:#ffb84d;color:#24140b;font-weight:700;font-size:20px}@media (max-width:380px){.us .op-w button{min-width:52px;padding:0 6px;font-size:15px}.us .op{font-size:16px}}@media (max-height:480px){.us-dol{padding-top:20px;width:min(560px,72vw);margin-left:auto;gap:4px;background:linear-gradient(90deg,rgba(22,12,7,0),rgba(22,12,7,.9) 14%,rgba(22,12,7,.96));padding-left:72px}.us-ok{min-height:52px}}`;
