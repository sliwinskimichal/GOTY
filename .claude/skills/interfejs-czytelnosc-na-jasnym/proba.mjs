// Próba w przeglądarce: te same pięć napisów w tych samych miejscach na dziesięciu kadrach z trasy. Kontrast liter wobec 2 px dookoła nich i część kadru, którą zmienia samo tło napisu.
import fs from 'node:fs';
import path from 'node:path';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA, kadr, napisy } from '../../warsztat/sceny/hud.mjs';
import { napis } from './kod.mjs';
const T = [['a', '640 m', 46, 'left:18px;top:66px'], ['b', 'Chwyt', 16, 'left:18px;top:122px;font-weight:700'], ['c', '12 480', 20, 'right:18px;top:80px;font-weight:700'], ['d', 'Zanurkuj przed progiem', 20, 'left:50%;top:36%;transform:translateX(-50%);white-space:nowrap;font-weight:700'], ['e', 'Ostroga', 16, 'right:126px;bottom:150px;font-weight:700']];
const DZ = 'color:#f8ecd6;text-shadow:0 0 2px rgba(28,12,3,.75),0 1px 14px rgba(28,12,3,.62)';
export const WAR = { 'zwykła wersja': (px) => `font-size:${px}px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)`, 'dziś w grze': (px) => `font-size:${px}px;${DZ}`, 'ciemna płytka 55%': (px) => `font-size:${px}px;color:#f8ecd6;background:rgba(18,9,4,.55);padding:3px 9px;border-radius:4px`, 'sam mocny cień': (px) => `font-size:${px}px;color:#f8ecd6;text-shadow:0 0 3px rgba(28,12,3,.95),0 0 10px rgba(28,12,3,.95),0 1px 20px rgba(28,12,3,.9)`, przepis: (px) => napis(px) };
const strona = (s) => ekran({ obraz: 'trasa-0', html: T.map(([i, t, px, m]) => `<div id=${i} class=t style="position:absolute;line-height:1.15;${m};${s(px)}">${t}</div>`).join('') });
async function zmierz(s) { const p = await strona(s), K = []; let ob = 0; for (const n of TRASA) { await kadr(p, n); const q = await napisy(p, '.t'); K.push(...q.lista); ob += q.zmiana; } await p.context().close(); return [K.filter((e) => e.p5 < e.cel).length / K.length * 100, Math.min(...K.map((e) => e.p5 / e.cel)) * 100, K.map((e) => e.p5).sort((a, b) => a - b)[K.length >> 1], ob / TRASA.length]; }
export default {
  pytanie: 'Czy każdy napis w czasie jazdy da się przeczytać na jasnym piasku, na niebie i w burzy, bez stawiania ramek?',
  miary: [{ n: 'napisy poniżej progu kontrastu (4,5, a od 24 px 3), 5 napisów × 10 kadrów', j: '%', cel: '<', prog: 5 }, { n: 'najgorszy napis: kontrast wobec wymaganego', j: '% progu', cel: '>', prog: 95 }, { n: 'kontrast typowego napisu', j: ':1' }, { n: 'część kadru zmieniona przez napisy razem z tłem', j: '%', cel: '<', prog: 3 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, s]) => [k, () => zmierz(s)])),
  async obraz(lab) { const L = []; for (const [k, s] of Object.entries(WAR)) { const p = await strona(s); for (const n of ['trasa-5', 'trasa-0']) { await kadr(p, n); const q = path.join(lab.tmp, `cz-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 50, width: 412, height: 330 } })); L.push({ plik: q, podpis: k }); } await p.context().close(); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), [0, 2, 4, 6, 8, 1, 3, 5, 7, 9].map((i) => L[i]), { szer: 300, kol: 5 }); },
};
