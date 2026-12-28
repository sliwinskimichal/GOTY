// Sama plama barwy kątem oka, przy zmiennym świetle: czy wiadomo, co zrobić. Barwy i ich użycia spisane z dzisiejszego stylu gry i z gotowych przepisów interfejsu.
import fs from 'node:fs';
import path from 'node:path';
import { wytnij, tla, katem, zamknij } from '../../warsztat/sceny/katem.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA } from '../../warsztat/sceny/hud.mjs';
import { patrz, SWIATLO } from '../interfejs-odroznianie-barw/proba.mjs';
import { BARWY, klotnie } from './kod.mjs';
const u = (znaczenie, ...L) => L.map(([co, barwa]) => ({ co, znaczenie, barwa }));
export const WAR = {
  'zwykła wersja (jedna barwa akcentu)': [...u('wiedz', ['napisy', '#ffffff'], ['wciśnięty przycisk', '#ffb84d'], ['co nacisnąć', '#ffb84d']), ...u('wez', ['bursztyn', '#ffb84d'], ['nagroda', '#ffb84d']), ...u('uwazaj', ['mało chwytu', '#ffb84d'], ['burza blisko', '#ffb84d']), ...u('uciekaj', ['krąg pioruna', '#ffb84d'])],
  'dziś w grze': [...u('wiedz', ['napisy', '#f8ecd6'], ['podpisy', '#dcc7a4'], ['wciśnięty przycisk', '#ffb84d'], ['miejsce na trasie', '#ffb84d'], ['co nacisnąć', '#ffd58c']), ...u('wez', ['bursztyn', '#ffb84d'], ['duża nagroda', '#ffd58c']), ...u('uwazaj', ['mało chwytu', '#ff8a5c'], ['burza blisko', '#ff7a45'], ['burza bardzo blisko', '#ff5a36']), ...u('uciekaj', ['krąg pioruna', '#8fc4ff'])],
  'światła uliczne': [...u('wiedz', ['napisy', '#ffffff'], ['wciśnięty przycisk', '#ffffff']), ...u('wez', ['bursztyn', '#ffb84d'], ['nagroda', '#43b24a']), ...u('uwazaj', ['mało chwytu', '#ffd23f'], ['burza blisko', '#ff8c1a']), ...u('uciekaj', ['krąg pioruna', '#e0342b'])],
  przepis: [...u('wiedz', ['napisy', BARWY.wiedz], ['wciśnięty przycisk', BARWY.wiedz], ['co nacisnąć', BARWY.wiedz]), ...u('wez', ['bursztyn', BARWY.wez], ['duża nagroda', BARWY.wez], ['główny przycisk', BARWY.wez]), ...u('uwazaj', ['mało chwytu', BARWY.uwazaj], ['burza blisko', BARWY.uwazaj]), ...u('uciekaj', ['krąg pioruna', BARWY.uciekaj])],
};
const ZN = ['wiedz', 'wez', 'uwazaj', 'uciekaj'];
async function zmierz(U, pisz) { const T = await tla(TRASA, [0, 20, 400, 160]), K = []; for (const z of ZN) { const O = []; for (const b of U.filter((q) => q.znaczenie === z).map((q) => q.barwa)) { const w = await wytnij(`<div style="position:absolute;left:6px;top:6px;width:44px;height:22px;border-radius:5px;background:${b};box-shadow:0 0 0 3px #1c0c03"></div>`, 56, 34); for (const q of SWIATLO) O.push(patrz('zwykle', w, q)); } K.push(O); } const r = katem(K, T, 9, { n: 180 }); if (pisz) console.log(r.M.map((m, i) => ZN[i].padEnd(8) + m.join(' ')).join('\n')); const S = klotnie(U); return [r.p, S.length, new Set(U.map((q) => q.barwa)).size]; }
export { zmierz };
export default {
  pytanie: 'Czy z samej barwy, widzianej kątem oka, wiadomo, co zrobić?',
  miary: [{ n: 'znaczenie odgadnięte z samej barwy (25 = zgadywanie)', j: '%', cel: '>', prog: 88 }, { n: 'kłótnie: jedna barwa o dwóch znaczeniach albo dwie barwy jednego', cel: '<', prog: 1 }, { n: 'różne barwy w interfejsie' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, async () => { const r = await zmierz(v); await zamknij(); return r; }])),
  async obraz(lab) { const L = []; for (const [k, U] of Object.entries(WAR)) { const html = ZN.map((z, j) => `<div style="position:absolute;left:14px;top:${14 + j * 62}px;font:700 15px 'National Park';color:#f8ecd6;text-shadow:0 0 3px #1c0c03,0 0 3px #1c0c03">${{ wiedz: 'wiedz', wez: 'weź', uwazaj: 'uważaj', uciekaj: 'uciekaj' }[z]}</div>` + U.filter((q) => q.znaczenie === z).map((q, i) => `<div style="position:absolute;left:${86 + i * 62}px;top:${10 + j * 62}px;width:50px;height:24px;border-radius:5px;background:${q.barwa};box-shadow:0 0 0 3px #1c0c03"></div><div style="position:absolute;left:${80 + i * 62}px;top:${38 + j * 62}px;width:62px;text-align:center;font:400 11px/1 'National Park';color:#f8ecd6;text-shadow:0 0 3px #1c0c03,0 0 3px #1c0c03">${q.co}</div>`).join('')).join(''), p = await ekran({ obraz: 'trasa-3', html }), q = path.join(lab.tmp, `zn-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 0, width: 412, height: 262 } })); await p.context().close(); L.push({ plik: q, podpis: k }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 412, kol: 2 }); },
};
