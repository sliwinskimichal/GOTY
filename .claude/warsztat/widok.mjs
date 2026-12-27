// Rysuje mapę dla człowieka: plan budynku z pokojami i drogą prośby. Użycie: node .claude/warsztat/widok.mjs <plik.html>
import fs from 'node:fs';
import path from 'node:path';
import { stan, kandydaci, NAZWY, KORZEN, SKILLE, WIEDZA, DYR, nn } from './wspolne.mjs';
const S = stan(), EL = S.K.flatMap((d) => d.elementy), um = (e) => e.stan === 'umiany', czyt = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const pokoje = NAZWY.slice(1).map((n, i) => { const m = EL.filter((e) => e.pokoje.map(Number).includes(i + 1)), f = fs.readdirSync(path.join(DYR, 'pokoje')).find((x) => x.startsWith(nn(i + 1))); return { n, a: m.filter(um).length, b: m.length, z: (czyt(DYR, 'pokoje', f).match(/\*\*W jednym zdaniu:\*\* (.+)/) || [])[1], f }; });
const regaly = S.K.map((d) => ({ s: d.slug, n: d.tytul, a: d.elementy.filter(um).length, b: d.elementy.length }));
const rozdzialy = fs.readdirSync(WIEDZA).filter((f) => /^\d\d-.*\.md$/.test(f)).sort().map((f) => ({ nr: +f.slice(0, 2), t: czyt(WIEDZA, f).match(/^# (.+)/)[1] }));
const rob = fs.readdirSync(path.join(KORZEN, 'biblioteka/roblox'), { recursive: true }).filter((f) => /SKILL\.md$/.test(f)).length;
const kan = kandydaci('roblox').filter((k) => k.pokoje.includes(1)).map((k) => k.nazwa), por = (czyt(KORZEN, 'biblioteka/porownania.md').match(/^\| \d{4}-\d\d-\d\d \|/gm) || []).length;
if (!kan.includes('roblox-game-ideas')) throw new Error('droga gry na Robloksa pokazuje roblox-game-ideas w pokoju 1, a spis w biblioteka/roblox/README.md go tam nie ma');
const D = { pokoje, regaly, rozdzialy, rob, kan, por, um: EL.filter(um).length, wsz: EL.length, dzien: new Date().toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }) };
const obraz = (n) => { const f = path.join(process.env.OBRAZY || '', n + '.webp'); return process.env.OBRAZY && fs.existsSync(f) ? 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64') : ''; };
D.ob = { skaly: obraz('skaly'), piasek: obraz('piasek') };
// przepisy pokazane w przykładach muszą istnieć i leżeć w podanym pokoju
for (const [n, p] of [['obiekty-skala-do-gry', 7], ['obiekty-skala-pekniecia', 7], ['piasek-przejscie-w-skale', 7], ['piasek-zmarszczki-wiatrowe', 8], ['piasek-barwa-dwutonowa', 8], ['piasek-polysk-ziaren', 8]]) { const e = EL.find((x) => x.nazwa === n); if (!e || !um(e) || !e.pokoje.map(Number).includes(p) || !fs.existsSync(path.join(SKILLE, n, 'SKILL.md'))) throw new Error('mapa pokazuje coś, czego nie ma: ' + n + ' w pokoju ' + p + ', jest ' + (e && e.pokoje)); }
fs.writeFileSync(process.argv[2], czyt(path.dirname(new URL(import.meta.url).pathname), 'widok.html').replace('/*DANE*/null', () => JSON.stringify(D).replace(/</g, '\\u003c')));
console.log(process.argv[2], fs.statSync(process.argv[2]).size, 'B |', D.um, 'z', D.wsz, '| puste regały', regaly.filter((r) => !r.a).length, 'z', regaly.length, '| rozdziały', rozdzialy.length, '| roblox', rob);
