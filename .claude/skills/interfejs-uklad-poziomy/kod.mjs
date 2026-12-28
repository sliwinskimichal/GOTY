// Szkielet całego interfejsu jazdy w pionie i w poziomie. Przyciski trzymają się rogu w milimetrach, więc są te same; przenoszą się wskaźniki: w poziomie róg leży 12 stopni od miejsca, na które patrzy gracz, a środek góry 6.
import { css as krawedzie } from '../interfejs-bezpieczne-krawedzie/kod.mjs';
import { napis } from '../interfejs-czytelnosc-na-jasnym/kod.mjs';
import { rozloz } from '../interfejs-strefa-kciuka/kod.mjs';
import { ikona } from '../interfejs-ikony-z-sylwetki/kod.mjs';
import * as pasek from '../interfejs-pasek-napiecia/kod.mjs';
import * as pogon from '../interfejs-dystans-zagrozenia/kod.mjs';
import * as seria from '../interfejs-seria-i-mnoznik/kod.mjs';
export const PRZYCISKI = [{ id: 'nurkuj', r: 58, opis: 'Nurkuj' }, { id: 'ostroga', r: 44, opis: 'Ostroga' }, { id: 'spojrz', r: 29, opis: 'Spójrz za siebie' }];
// miejsca liczone od prawego dolnego rogu bezpiecznego pola, wspólne dla obu położeń telefonu; ster leży po lewej, cały pas pod kciukiem
const rog = rozloz(1000, 1000, PRZYCISKI, { dol: 0, bok: 0 }).map((b) => ({ ...b, prawo: 1000 - b.x - b.r, dol: 1000 - b.y - b.r }));
export const css = krawedzie + pasek.css + pogon.css + seria.css + `
.uj{position:absolute;inset:0;pointer-events:none;overflow:hidden}.uj>*{position:absolute}
.uj-st{left:var(--lew);top:var(--gor);display:flex;flex-direction:column;gap:12px}
.uj-pk{right:calc(var(--pra) + 62px);top:calc(var(--gor) + 11px);font-weight:700;line-height:1;${napis(24)}}
.uj-pa{right:var(--pra);top:var(--gor);width:48px;height:48px;padding:7px;pointer-events:auto}
.uj-se{left:50%;top:calc(var(--gor) + 84px);transform:translateX(-50%)}
.uj-ko{left:50%;top:27%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 48px);text-align:center;font-weight:700;line-height:1.15;${napis(26)}}
.uj-ak{left:50%;top:40%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 48px);text-align:center;font-family:'Arsenal SC',serif;line-height:1;${napis(52)}}
.uj button{border-radius:50%;pointer-events:auto;display:flex;align-items:center;justify-content:center;background:rgba(28,12,3,.5)}
${rog.map((b) => `.uj-${b.id}{right:calc(var(--pra) + ${Math.round(b.prawo)}px);bottom:calc(var(--dol) + ${Math.round(b.dol)}px);width:${b.r * 2}px;height:${b.r * 2}px}`).join('')}
@media (orientation:landscape){.uj-st{left:50%;transform:translateX(-50%);flex-direction:row;gap:14px}.uj-se{top:calc(var(--gor) + 32px)}.uj-ko{top:calc(var(--gor) + 78px);max-width:46%}.uj-ak{top:calc(var(--gor) + 66px);max-width:60%;font-size:44px}}`;
export const html = `<div class="uj"><div class="uj-st">${pogon.html}${pasek.html}</div><div class="uj-pk"></div><button class="uj-pa" aria-label="Pauza">${ikona('pauza', 34)}</button><div class="uj-se">${seria.html}</div><div class="uj-ko" aria-live="polite"></div><div class="uj-ak"></div>${rog.map((b) => `<button class="uj-${b.id}" aria-label="${b.opis}">${ikona(b.id, Math.round(b.r * .8), { plytka: 0 })}</button>`).join('')}</div>`;
