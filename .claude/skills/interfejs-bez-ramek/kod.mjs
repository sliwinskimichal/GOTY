// Interfejs jazdy bez pudełek. Najpierw pytanie, gdzie dana informacja ma mieszkać, potem układ z dwóch grubych pasków w jednym rogu, punktów w drugim i niczego więcej na stałe.
import { napis } from '../interfejs-czytelnosc-na-jasnym/kod.mjs';
import * as pasek from '../interfejs-pasek-napiecia/kod.mjs';
import * as pogon from '../interfejs-dystans-zagrozenia/kod.mjs';
// decyduje – czy zmienia następny ruch gracza; przy – rzecz na ekranie, przy której gracz jej szuka; stale – czy potrzebna w każdej sekundzie
export const gdzie = ({ decyduje = true, przy = null, stale = false }) => (!decyduje ? 'po jeździe' : przy ? `przy rzeczy: ${przy}` : stale ? 'stały wskaźnik' : 'na chwilę');
export const STALE = 4; // więcej stałych wskaźników gracz i tak pomija
export const css = pasek.css + pogon.css + `.bz{position:absolute;left:var(--lew,16px);top:var(--gor,16px);display:flex;flex-direction:column;gap:12px;align-items:flex-start}.bz-p{position:absolute;right:calc(var(--pra,16px) + 60px);top:calc(var(--gor,16px) + 10px);font-weight:700;line-height:1;${napis(24)}}`;
export const html = `<div class="bz">${pogon.html}${pasek.html}</div><div class="bz-p"></div>`;
