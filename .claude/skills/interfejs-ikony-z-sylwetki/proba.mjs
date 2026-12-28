// Dziewięć znaków w trzech stylach na kadrach z jazdy: jak małe mogą być, żeby kątem oka odróżnić je od siebie. Znaczenia znaku nie da się zmierzyć bez ludzi; tu sprawdzana jest tylko rozróżnialność kształtów.
import fs from 'node:fs';
import path from 'node:path';
import { wytnij, tla, skalaOka, zamknij } from '../../warsztat/sceny/katem.mjs';
import { trafne } from '../../warsztat/sceny/oko.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { TRASA } from '../../warsztat/sceny/hud.mjs';
import { ikona, IKONY } from './kod.mjs';
// te same pojęcia w cienkim konturze, jak w popularnych zestawach; siatka 24 × 24
const KONTUR = { nurkuj: 'M12 3v12M6.500 10 12 15.500 17.500 10M3 20.500c2-1.600 4-1.600 6 0s4 1.600 6 0 4-1.600 6 0', skocz: 'M12 21V9M6.500 14 12 8.500 17.500 14M4 3.500h16', omin: 'M3 12h17M14 6l6 6-6 6', ostroga: 'M13.500 2.500 5 13.500h6l-1 8 9-11.500h-6.200z', bursztyn: 'M12 2 20 12 12 22 4 12ZM4 12h16', spojrz: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 9.400a2.600 2.600 0 1 0 0 5.200 2.600 2.600 0 0 0 0-5.200Z', dzwon: 'M6 16V10.500a6 6 0 0 1 12 0V16l2 2.500H4ZM10 21.500h4', pauza: 'M8 5v14M16 5v14', odnowa: 'M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 3v4.500H15' };
const N = Object.keys(IKONY), kontur = (gr, plyta) => (n, px) => `<div style="width:${px}px;height:${px}px;${plyta ? 'border-radius:50%;background:rgba(36,18,8,.42)' : ''}"><svg width="${px}" height="${px}" viewBox="-2 -2 28 28"><path d="${KONTUR[n]}" fill="none" stroke="#f8ecd6" stroke-width="${gr}" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
export const WAR = { 'zwykła wersja (kontur 1,5)': kontur(1.5, false), 'dziś w grze (kontur 2 na ciemnym kole)': kontur(2, true), przepis: (n, px) => ikona(n, px) };
const E = 9, DUZY = 48;
async function zmierz(f) { const T = await tla(TRASA, [0, 20, 400, 160]), K = []; for (const n of N) K.push([await wytnij(`<div style="position:absolute;left:4px;top:4px">${f(n, DUZY)}</div>`, DUZY + 8, DUZY + 8)]);
  // tło zmniejszane razem ze znakiem zostaje podobne: niebo i piasek mają plamy każdej wielkości
  const p = (px, n = 24) => trafne(K, T, DUZY, px / skalaOka(E), { n }), przy = p(24, 40); let m = 0, para = ''; przy.M.forEach((w, i) => w.forEach((v, j) => { if (i !== j && v / 40 > m) { m = v / 40; para = N[i] + ' jako ' + N[j]; } })); let a = 10, b = 96; if (p(b).p < 80) a = b; else for (let i = 0; i < 6; i++) { const s = Math.sqrt(a * b); if (p(s, 30).p >= 80) b = s; else a = s; } return { w: [przy.p, Math.sqrt(a * b), m * 100], para }; }
export { zmierz };
export default {
  pytanie: 'Czy znak o wielkości 24 px da się kątem oka odróżnić od pozostałych?',
  miary: [{ n: 'dobrze rozpoznane znaki 24 px, 9° od środka wzroku (11 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'najmniejszy znak rozpoznany w 80% spojrzeń', j: 'px', cel: '<', prog: 24 }, { n: 'najczęstsza pomyłka dwóch znaków', j: '%', cel: '<', prog: 15 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, async () => { const r = await zmierz(f); await zamknij(); return r.w; }])),
  async obraz(lab) { const L = []; for (const [k, f] of Object.entries(WAR)) { const html = [48, 24, 16].map((px, j) => N.map((n, i) => `<div style="position:absolute;left:${14 + i * 43}px;top:${[16, 80, 122][j]}px">${f(n, [38, 24, 16][j])}</div>`).join('')).join(''), p = await ekran({ obraz: 'trasa-3', html }), q = path.join(lab.tmp, `ik-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 0, y: 0, width: 412, height: 160 } })); await p.context().close(); L.push({ plik: q, podpis: k }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 412, kol: 1 }); },
};
