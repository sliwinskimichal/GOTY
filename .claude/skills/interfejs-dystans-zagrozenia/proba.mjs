// Model oka: cztery zakresy odległości burzy na dziesięciu kadrach z trasy, wskaźnik 9,5° od miejsca, na które patrzy gracz. Zasłony na cały ekran sięgają do obu stron wzroku, więc liczone są przy 7°.
import fs from 'node:fs';
import path from 'node:path';
import { wytnij, tla, katem, zamknij } from '../../warsztat/sceny/katem.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA } from '../../warsztat/sceny/hud.mjs';
import { css, miejsce, POGON } from './kod.mjs';
const los = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647, ZAK = [[480, 950], [230, 420], [110, 200], [40, 90]], w = 412, h = 915;
const liczba = (m, kol) => `<div style="position:absolute;left:8px;top:6px;font:400 46px/1 'Arsenal SC';color:${kol ? (m < 90 ? '#ff5a36' : m < 220 ? '#ff7a45' : '#f8ecd6') : '#fff'};text-shadow:0 0 2px rgba(28,12,3,.75),0 1px 14px rgba(28,12,3,.62)">${Math.round(m)}</div>`;
const zaslona = (m) => { const k = 1 - miejsce(m); return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse ${92 - 30 * k}% ${80 - 22 * k}% at 50% 40%,rgba(120,60,20,0) 55%,rgba(110,54,18,${.95 * k}) 100%)"></div>`; };
const pas = (m, liniowo) => { const v = liniowo ? 1 - Math.min(1, m / 1000) : 1 - miejsce(m); return `<style>${css}</style><div class="pg${m < POGON.groznie && !liniowo ? ' groznie' : ''}" style="position:absolute;left:10px;top:10px"><i style="transform:scaleX(${v})"></i><b></b></div>`; };
export const WAR = { 'zwykła wersja': [140, 60, (m) => liczba(m, 0)], 'dziś w grze (liczba i barwa)': [140, 60, (m) => liczba(m, 1)], 'kurz od krawędzi': [w, h, zaslona], 'pas o skali w metrach': [170, 38, (m) => pas(m, 1)], przepis: [170, 38, (m) => pas(m, 0)] };
async function zmierz([W, H, f]) { const duzy = W === w, R = los(9), T = await tla(TRASA, duzy ? [0, 0, w, h] : [0, 20, 400, 160]), E = duzy ? 7 : 9.5, ile = duzy ? 4 : 6, K = []; for (const [a, b] of ZAK) { const O = []; for (let i = 0; i < ile; i++) O.push(await wytnij(f(a + (b - a) * (i + R()) / ile), W, H)); K.push(O); } const r = katem(K, T, E, { n: duzy ? 12 : 60, luz: duzy ? 0 : 1 });
  // najmniejsze zbliżenie, które widać: z 150 m do x m, przy wartościach zmienionych o ±4%. Dla liczb bez wyniku: model nie zna stłoczenia cyfr, a kątem oka i tak ich nie widać (Bouma)
  let prog = 60; const czyta = !duzy && !f(150).includes('46px'); if (czyta) for (const d of [6, 10, 15, 20, 27, 35, 45]) { const C = []; for (const m of [150, 150 * (1 - d / 100)]) { const O = []; for (let i = 0; i < 4; i++) O.push(await wytnij(f(m * (.96 + .08 * R())), W, H)); C.push(O); } if (katem(C, T, E, { n: 60 }).p >= 80) { prog = d; break; } } return [r.p, r.blad, czyta ? prog : null]; }
export default {
  pytanie: 'Czy gracz wie, jak blisko jest burza, chociaż nie odrywa wzroku od trasy?',
  miary: [{ n: 'dobrze odczytany zakres odległości (jeden z czterech)', j: '%', cel: '>', prog: 95 }, { n: 'średnia pomyłka', j: 'zakresu', cel: '<', prog: .1 }, { n: 'najmniejsze zauważone zbliżenie ze 150 m', j: '%', cel: '<', prog: 28 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, async () => { const r = await zmierz(v); await zamknij(); return r; }])),
  async obraz(lab) { const L = []; for (const m of [600, 150]) for (const [k, [W, H, f]] of Object.entries(WAR)) { const p = await ekran({ obraz: 'trasa-7', html: `<div style="position:absolute;left:${W === w ? 0 : 14}px;top:${W === w ? 0 : 20}px;width:${W}px;height:${H}px">${f(m)}</div>` }), q = path.join(lab.tmp, `pg-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 0, width: 412, height: 430 } })); await p.context().close(); L.push({ plik: q, podpis: `${k.split(' (')[0]}: ${m} m` }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 270, kol: 5 }); },
};
