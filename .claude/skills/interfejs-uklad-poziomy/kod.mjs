// Szkielet całego interfejsu jazdy w pionie i w poziomie. Przyciski trzymają się rogu w milimetrach, więc są te same; przenoszą się wskaźniki: w poziomie róg leży 12 stopni od miejsca, na które patrzy gracz, a środek góry 6.
import { css as krawedzie } from '../interfejs-bezpieczne-krawedzie/kod.mjs';
import { napis } from '../interfejs-czytelnosc-na-jasnym/kod.mjs';
import { rozloz, luk } from '../interfejs-strefa-kciuka/kod.mjs';
import { ikona } from '../interfejs-ikony-z-sylwetki/kod.mjs';
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import * as pasek from '../interfejs-pasek-napiecia/kod.mjs';
import * as pogon from '../interfejs-dystans-zagrozenia/kod.mjs';
import * as seria from '../interfejs-seria-i-mnoznik/kod.mjs';
export const PRZYCISKI = [{ id: 'nurkuj', r: 58, opis: 'Nurkuj' }, { id: 'ostroga', r: 44, opis: 'Ostroga' }, { id: 'spojrz', r: 29, opis: 'Spójrz za siebie' }];
// miejsca liczone od prawego dolnego rogu bezpiecznego pola, wspólne dla obu położeń telefonu; ster leży po lewej, cały pas pod kciukiem
const rog = rozloz(1000, 1000, PRZYCISKI, { dol: 0, bok: 0 }).map((b) => ({ ...b, prawo: 1000 - b.x - b.r, dol: 1000 - b.y - b.r }));
export const css = krawedzie + pasek.css + pogon.css + seria.css + `
.uj{position:absolute;inset:0;pointer-events:none;overflow:hidden}.uj>*{position:absolute}.uj-lu{inset:0;width:100%;height:100%;fill:none;stroke-linecap:round}.uj-bp{left:var(--lew);top:var(--gor);right:var(--pra);bottom:var(--dol);visibility:hidden}.uj-bp i{display:block;width:1rem;height:1rem}
.uj-st{left:var(--lew);top:var(--gor);display:flex;flex-direction:column;gap:12px}
.uj-pk{right:calc(var(--pra) + 62px);top:calc(var(--gor) + 11px);font-weight:700;line-height:1;${napis(24)}}
.uj-pa{right:var(--pra);top:var(--gor);width:48px;height:48px;padding:7px;pointer-events:auto}
.uj-se{left:50%;top:calc(var(--gor) + 84px);transform:translateX(-50%)}
.uj-ko{left:50%;top:27%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 48px);text-align:center;font-weight:700;line-height:1.15;${napis(26)}}
.uj-ak{left:50%;top:27%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 48px);text-align:center;font-family:'Arsenal SC',serif;line-height:1;${napis(52)}}
.uj button{border-radius:50%;pointer-events:auto;display:flex;align-items:center;justify-content:center;background:rgba(28,12,3,.5)}
${rog.map((b) => `.uj-${b.id}{right:calc(var(--pra) + ${Math.round(b.prawo)}px);bottom:calc(var(--dol) + ${Math.round(b.dol)}px);width:${b.r * 2}px;height:${b.r * 2}px}`).join('')}
@media (orientation:landscape){.uj-st{left:50%;transform:translateX(-50%);flex-direction:row;gap:14px}.uj-se{top:calc(var(--gor) + 32px)}.uj-ko{top:calc(var(--gor) + 78px);max-width:46%}.uj-ak{top:calc(var(--gor) + 78px);max-width:60%;font-size:44px}}`;
export const html = `<div class="uj"><div class="uj-st">${pogon.html}${pasek.html}</div><div class="uj-pk"></div><button class="uj-pa" aria-label="Pauza">${ikona('pauza', 34)}</button><div class="uj-se">${seria.html}</div><div class="uj-ko" aria-live="polite"></div><div class="uj-ak"></div><i class="uj-bp"><i></i></i><svg class="uj-lu" aria-hidden="true"><path stroke="#1c0c03" stroke-opacity=".72" stroke-width="12"/><path stroke="${BARWY.wez}" stroke-width="7" pathLength="100"/></svg>${rog.map((b) => `<button class="uj-${b.id}" aria-label="${b.opis}">${ikona(b.id, Math.round(b.r * .8), { plytka: 0 })}</button>`).join('')}</div>`;
// Czyta prawdziwe rozmiary, więc wołaj na starcie i z pilnuj(), nigdy w klatce jazdy. Kładzie łuk bursztynu przy ostrodze i zwraca prostokąt dla rzeczy ZE ŚWIATA (ostrzeżenia, strzałki, punkty przy rozbitej rzeczy): x0…x1 i y1 nad kciukami, a góra zależy od tego, co właśnie widać: same paski, seria albo napis. teksty, karty – wszystkie komunikaty i nazwy aktów
export function miejsca(u, teksty = [], karty = []) { const R = u.getBoundingClientRect(), q = (s) => u.querySelector(s), B = (e) => { const r = e.getBoundingClientRect(); return { x0: r.left - R.left, x1: r.right - R.left, y0: r.top - R.top, y1: r.bottom - R.top }; }, w = R.width, h = R.height, p = B(q('.uj-bp')), o = B(q('.uj-ostroga')), L = luk({ x: (o.x0 + o.x1) / 2, y: (o.y0 + o.y1) / 2, r: (o.x1 - o.x0) / 2 }, w, h), P = (a) => `${(L.x + Math.cos(a) * L.r).toFixed(1)} ${(L.y + Math.sin(a) * L.r).toFixed(1)}`; for (const e of u.querySelectorAll('.uj-lu path')) e.setAttribute('d', `M${P(L.od)}A${L.r} ${L.r} 0 0 1 ${P(L.do)}`);
  const l = B(q('.uj-lu path')), dno = (s, T) => { const e = q(s), t = e.textContent; let d = 0; for (const x of T) { e.textContent = x; d = Math.max(d, B(e).y1); } e.textContent = t; return d; }, se = q('.se'), ukryta = se.hidden, poziom = w > h; se.hidden = false; const gora = { paski: Math.max(B(q('.uj-st')).y1, B(q('.uj-pa')).y1) + 8, seria: dno('.se b', ['×3,0']) + 8, napis: Math.max(dno('.uj-ko', teksty), dno('.uj-ak', karty)) + 8 }; se.hidden = ukryta; return { w, h, gora, x0: p.x0, x1: poziom ? l.x0 - 14 : p.x1, y1: poziom ? p.y1 : l.y0 - 14 }; }
// zmiana okna, obrót telefonu i zmiana wielkości tekstu w telefonie w czasie gry
export const pilnuj = (u, f) => { const o = new ResizeObserver(f); o.observe(u.querySelector('.uj-bp')); o.observe(u.querySelector('.uj-bp i')); return o; };
