// Model oka: wskaźnik leży 9,5° od miejsca, na które patrzy gracz, na dziesięciu kadrach z trasy. Pytamy o jeden z czterech poziomów i o to, czy przed chwilą coś ubyło.
import fs from 'node:fs';
import path from 'node:path';
import { wytnij, tla, katem, zamknij } from '../../warsztat/sceny/katem.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA, kadr } from '../../warsztat/sceny/hud.mjs';
import { css, PASEK } from './kod.mjs';
const los = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647, POZ = [[85, 100], [50, 75], [22, 40], [3, 14]], P1 = 'repeating-linear-gradient(-58deg,#f4e5c8 0 4px,#b89a6b 4px 6px)', P2 = 'repeating-linear-gradient(-58deg,#ff8a5c 0 4px,#8f2b12 4px 6px)';
const ram = (w, h, r, t, s) => `<div style="position:absolute;left:9px;top:10px;width:${w}px;height:${h}px;border-radius:${r}px;overflow:hidden;background:${t}">${s}</div>`;
// [szerokość wycinka, wysokość, rysunek (poziom, strata przed chwilą), zajęte px²]
export const WAR = {
  'zwykła wersja': [180, 28, (v) => ram(160, 5, 2, 'rgba(255,255,255,.25)', `<div style="height:100%;width:${v}%;background:#fff"></div>`), 800],
  'liczba 46 px': [130, 66, (v) => `<div style="position:absolute;left:6px;top:6px;font:400 46px/1 'Arsenal SC';color:#f8ecd6;text-shadow:0 0 2px rgba(28,12,3,.75),0 1px 14px rgba(28,12,3,.62)">${Math.round(v)}%</div>`, 3300],
  'cztery klocki': [190, 32, (v) => `<div style="position:absolute;left:10px;top:10px;display:flex;gap:4px;padding:2px;background:rgba(28,12,3,.72);border-radius:4px">${[0, 1, 2, 3].map((i) => `<i style="width:39px;height:10px;border-radius:2px;background:${v > i * 25 + (i ? 12 : 0) ? (v < 35 ? '#ff5a2c' : '#f8ecd6') : 'transparent'}"></i>`).join('')}</div>`, 2380],
  'dziś w grze (paski 112 × 9)': [130, 30, (v) => ram(112, 9, 5, 'rgba(28,12,3,.5);box-shadow:0 0 0 1px rgba(248,236,214,.34)', `<div style="height:100%;width:${v}%;border-radius:5px;background:${v < 35 ? P2 : P1}"></div>`), 1008],
  przepis: [146, 46, (v, s) => `<style>${css}</style><div class="pn${v < PASEK.niski ? ' niski' : ''}${s ? ' trafiony' : ''}" style="position:absolute;left:10px;top:12px"><s style="transform:scaleX(${(v + s) / 100})"></s><i style="transform:scaleX(${v / 100})"></i></div>`, 2016],
};
async function zmierz([w, h, f, pole]) { const R = los(5), T = await tla(TRASA, [0, 20, 400, 160]), E = 9.5, K = []; for (const [a, b] of POZ) { const O = []; for (let i = 0; i < 6; i++) O.push(await wytnij(f(a + (b - a) * R(), 0), w, h)); K.push(O); } const r = katem(K, T, E, { n: 60 }), C = [[], []]; for (let i = 0; i < 8; i++) { const v = 25 + 60 * R(); C[0].push(await wytnij(f(v, 0), w, h)); C[1].push(await wytnij(f(v, 12), w, h)); } const s = katem(C, T, E, { n: 80 }); return [r.p, r.blad * 25, s.p, pole]; }
export default {
  pytanie: 'Czy gracz, który patrzy na trasę, wie, ile zostało chwytu i że właśnie go stracił?',
  miary: [{ n: 'dobrze odczytany poziom (jeden z czterech) kątem oka', j: '%', cel: '>', prog: 97 }, { n: 'średnia pomyłka', j: 'punktów', cel: '<', prog: 2 }, { n: 'zauważona strata 12 punktów (50 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'zajęte miejsce', j: 'px²' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, w]) => [k, async () => { const r = await zmierz(w); await zamknij(); return r; }])),
  async obraz(lab) { const L = []; for (const [k, [w, h, f]] of Object.entries(WAR)) { const p = await ekran({ obraz: 'trasa-5', html: [[92, 0], [62, 0], [48, 12], [30, 0], [10, 0]].map(([v, s], i) => `<div style="position:absolute;left:14px;top:${14 + i * 66}px;width:${w}px;height:${h}px">${f(v, s)}</div>`).join('') }); await kadr(p, 'trasa-5'); const q = path.join(lab.tmp, `pn-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 0, width: 210, height: 340 } })); await p.context().close(); L.push({ plik: q, podpis: k }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 260, kol: 5 }); },
};
