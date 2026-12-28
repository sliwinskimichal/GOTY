// Model oka na dziesięciu kadrach: ile czasu zostało serii (dużo, połowa, zaraz koniec) i czy widać, że właśnie przepadła. Odległość od środka wzroku policzona osobno dla każdego miejsca.
import fs from 'node:fs';
import path from 'node:path';
import { wytnij, tla, katem, zamknij } from '../../warsztat/sceny/katem.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA, spojrzenie, stopnie } from '../../warsztat/sceny/hud.mjs';
import { css, html, mnoznik, SERIA } from './kod.mjs';
const los = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647, CIEN = 'text-shadow:0 0 2px rgba(28,12,3,.75),0 1px 14px rgba(28,12,3,.62)', Z = [[.72, 1], [.36, .62], [.05, .24]];
const napis = (px, t, y = 6) => `<div style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font:700 ${px}px/1.1 'National Park';color:#f8ecd6;${CIEN}">${t}</div>`;
const pier = (z, r = 22) => `<svg width=70 height=70 style="position:absolute;left:50%;top:4px;margin-left:-35px"><circle cx=35 cy=35 r=${r} fill="none" stroke="rgba(28,12,3,.6)" stroke-width=6 /><circle cx=35 cy=35 r=${r} fill="none" stroke="#ffc266" stroke-width=6 stroke-dasharray="${2 * Math.PI * r * z} 999" transform="rotate(-90 35 35)"/></svg>`;
const mój = (z, n, pek) => `<style>${css}</style>` + html.replace(' hidden', '').replace('class="se"', `class="se${pek ? ' pekla' : z < SERIA.ostatnie ? ' konczy' : ''}" style="position:absolute;left:44px;top:12px"`).replace('<i>', `<i style="${pek ? '' : `transform:scaleX(${z})`}">`).replace('<b></b>', pek ? '<b></b>' : `<b style="color:#f8ecd6;font-weight:700;${CIEN}">${mnoznik(n)}</b>`);
// [miejsce środka, wysokość wycinka, rysunek(część czasu, ogniwa, przepadła)]
export const WAR = {
  'zwykła wersja': [[340, 100], 40, (z, n, pek) => (pek ? '' : napis(24, 'Seria ' + mnoznik(n)))],
  'dziś w grze (dopisek na 0,85 s)': [[340, 100], 40, (z, n, pek) => (!pek && z > .8 ? napis(16, `+220 Kolumna ${mnoznik(n)}`) : '')],
  'pierścień w rogu': [[340, 100], 78, (z, n, pek) => (pek ? '' : pier(z) + napis(15, mnoznik(n), 30))],
  przepis: [[206, 120], 52, mój],
};
async function zmierz([[x, y], h, f]) { const w = 220, R = los(3); let E = 0; for (const n of TRASA) E += stopnie(await spojrzenie(n), { x, y }) / TRASA.length; const T = await tla(TRASA, [Math.max(0, Math.min(412 - w, x - w / 2)) | 0, y - 60, w, 120]), K = []; for (const [a, b] of Z) { const O = []; for (let i = 0; i < 6; i++) O.push(await wytnij(f(a + (b - a) * (i + R()) / 6, 3 + (R() * 9 | 0), false), w, h)); K.push(O); } const r = katem(K, T, E, { n: 60 }), C = [[], []]; for (let i = 0; i < 6; i++) { C[0].push(await wytnij(f(.03 + .2 * R(), 3 + (R() * 9 | 0), false), w, h)); C[1].push(await wytnij(f(0, 5, true), w, h)); } return [r.p, katem(C, T, E, { n: 60 }).p, E]; }
export default {
  pytanie: 'Czy gracz wie, ile czasu zostało serii, i czy czuje, że ją stracił?',
  miary: [{ n: 'dobrze odczytany zapas czasu (dużo, połowa, zaraz koniec)', j: '%', cel: '>', prog: 95 }, { n: 'zauważona utrata serii (50 = zgadywanie)', j: '%', cel: '>', prog: 95 }, { n: 'odległość od środka wzroku', j: '°' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, async () => { const r = await zmierz(v); await zamknij(); return r; }])),
  async obraz(lab) { const L = []; for (const [k, [[x, y], h, f]] of Object.entries(WAR)) for (const [z, pek, t] of [[.9, false, 'świeża'], [.2, false, 'kończy się'], [0, true, 'przepadła']]) { const p = await ekran({ obraz: 'trasa-5', html: `<div style="position:absolute;left:${Math.min(412 - 220, x - 110)}px;top:${y - h / 2}px;width:220px;height:${h}px">${f(z, 6, pek)}</div>` }), q = path.join(lab.tmp, `se-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 30, width: 412, height: 260 } })); await p.context().close(); L.push({ plik: q, podpis: `${k.split(' (')[0]}: ${t}` }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 250, kol: 6 }); },
};
