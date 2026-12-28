// Pierwsze minuty złożone z dziesięciu przepisów: node wiedza/proby/pary/samouczek/proba.mjs [ludzie | zapis | pasek | obraz [plik]] [ziarno]
// Fizyka, trasa i obraz prawdziwe, człowiek to model (jazda.mjs). Bez nazwy części: wszystko, ok. 75 s na czterech rdzeniach; części: ludzie 25 s, zapis 50 s, pasek 10 s, obraz 20 s.
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lab } from '../../../../.claude/warsztat/lab.mjs';
import { jazda, ludzie } from './jazda.mjs';
import { odczytaj, podpisy } from '../../../../.claude/skills/samouczek-pomiar-nauki/kod.mjs';
import { jazdy } from '../../../../.claude/skills/samouczek-pierwsze-trzydziesci-sekund/proba.mjs';
import { audyt } from '../../../../.claude/skills/samouczek-pierwsze-trzydziesci-sekund/kod.mjs';
import { poczatek } from './poczatek.mjs';
import { los } from '../../../../.claude/warsztat/sceny/uczen.mjs';
const NIE = { miejsca: false, praktyka: false, glos: false, ratunek: false, zapis: false }, WERSJE = { 'dziś': 'dziś', 'złożone wprost': NIE, 'z uzgodnieniami': {} };
const UMIE = () => ({ wiedza: { nurkuj: { d: 0, n: 12, t: -90 }, skocz: { d: 0, n: 12, t: -90 } }, lekcja: { nurkuj: { umie: 9, powt: 0, rzad: 0 }, skocz: { umie: 9, powt: 0, rzad: 0 } } });
const USTERKI = ['skocz slowa', 'nurkuj slowa', 'skocz pozno', 'nurkuj pozno', 'skocz reka', 'skocz pamiec', 'nurkuj pamiec'], CECHY = ['slowa', 'pamiec', 'pozno', 'reka'];
const krotko = (q) => { const P = q.proby.filter((p) => p.s < 5600), U = P.filter((p) => p.uczy && p.s < 2400); return { a: q.egz.slab, b: q.egz.ridge, bl: P.filter((p) => !p.ok).length, ch: q.chwyt, zw: q.zwol, sl: q.slowa, gl: q.glosy, pkt: q.pkt, le: U.length, ob: U.filter((p) => p.obok.length).length, ci: P.filter((p, i) => i && p.t - P[i - 1].t < 4 && p.s < 3900).length }; };
async function czesc(c, co, ziarno) {
  const w = { nowa: {}, umie: {}, zapis: { stary: {}, nowy: {} } }, Z = ludzie(120, ziarno);
  if (co !== 'zapis') for (const [n, wersja] of Object.entries(WERSJE)) for (let i = c; i < Z.length; i += 4) { (w.nowa[n] ||= []).push(krotko(await jazda({ kto: Z[i], wersja, ziarno: i + ziarno - 2 }))); if (i < 60) (w.umie[n] ||= []).push(krotko(await jazda({ kto: Z[i], wersja, ziarno: i + ziarno - 2, umie: true, zapis: n === 'dziś' ? {} : UMIE() }))); }
  if (co !== 'ludzie') for (const [n, wersja] of [['stary', { zapis: false }], ['nowy', {}]]) for (const u of [null, ...USTERKI]) for (let g = c; g < (u ? 12 : 48); g += 4) { const K = ludzie(40, 100 + g), P = []; for (let i = 0; i < 8; i++) P.push(odczytaj((await jazda({ kto: K[(i * 5 + g) % 40], wersja, ziarno: 1000 + g * 8 + i, zle: u })).n.z.tekst())); (w.zapis[n][u] ||= []).push({ nurkuj: podpisy(P, 'nurkuj'), skocz: podpisy(P, 'skocz') }); }
  return w;
}
const ja = fileURLToPath(import.meta.url), sr = (l, k) => l.reduce((s, q) => s + q[k], 0) / l.length, f = (v, n = 1) => v.toFixed(n).replace('.', ',');
// Grupy po 16 osób (dwie ósemki razem). Norma: średnia i 2,5 odchylenia z grup, w których nic nie zepsuto. Sprawdzana na grupach spoza normy, w 60 losowych podziałach
export function wskazania(Z, k = 2.5) {
  const para = (l) => { const w = []; for (let i = 0; i + 1 < l.length; i += 2) w.push(Object.fromEntries(['nurkuj', 'skocz'].map((r) => [r, Object.fromEntries(CECHY.map((p) => [p, (l[i][r][p] + l[i + 1][r][p]) / 2]))]))); return w; }, G = Object.fromEntries(Object.entries(Z).map(([u, l]) => [u, para(l)])), C = ['nurkuj', 'skocz'].flatMap((r) => CECHY.map((p) => [r, p]));
  const norma = (L) => C.map(([r, p]) => { const v = L.map((x) => x[r][p]), m = v.reduce((a, b) => a + b, 0) / v.length; return [m, Math.max(.05, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length))]; }), wsk = (x, M) => { let b = null; C.forEach(([r, p], i) => { const s = (x[r][p] - M[i][0]) / M[i][1]; if (s > k && (!b || s > b.s)) b = { s, k: r + ' ' + p }; }); return b?.k || null; };
  let t = 0, n = 0, al = 0, m = 0; for (let j = 0; j < 60; j++) { const r = los(j + 1), q = [...G.null].map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), c = Math.floor(q.length * .75), M = norma(q.slice(0, c)); for (const x of q.slice(c)) { m++; if (wsk(x, M)) al++; } for (const u of USTERKI) for (const x of G[u]) { n++; if (wsk(x, M) === u) t++; } }
  const M = norma(G.null); return { trafne: t / n * 100, alarm: al / m * 100, N: Object.fromEntries(C.map(([r, p], i) => [r + ' ' + p, M[i][0] + k * M[i][1]])), naj: Object.fromEntries(USTERKI.map((u) => [u, [G[u].filter((x) => wsk(x, M) === u).length, G[u].length]])) };
}
export async function przejazdy(co = 'wszystko', ziarno = 3) {
  const cz = await Promise.all([0, 1, 2, 3].map((c) => new Promise((ok, zle) => execFile(process.execPath, [ja, 'czesc', String(c), co, String(ziarno)], { maxBuffer: 1e8 }, (e, o) => (e ? zle(e) : ok(JSON.parse(o))))))), W = { nowa: {}, umie: {}, zapis: { stary: {}, nowy: {} } };
  for (const q of cz) { for (const k of ['nowa', 'umie']) for (const [n, l] of Object.entries(q[k])) (W[k][n] ||= []).push(...l); for (const k of ['stary', 'nowy']) for (const [n, l] of Object.entries(q.zapis[k])) (W.zapis[k][n] ||= []).push(...l); }
  return W;
}
const wiersz = (t, v) => console.log(t.padEnd(66), v.join(' → '));
function oLudziach(W) { const T = (k, n) => Object.values(W[k]).map((l) => n(l)); console.log(''.padEnd(67) + 'dziś → złożone wprost → z uzgodnieniami');
  wiersz('nowa osoba: następna płyta wyjdzie sama (%)', T('nowa', (l) => f(sr(l, 'a') * 100, 0))); wiersz('nowa osoba: następny próg wyjdzie sam (%)', T('nowa', (l) => f(sr(l, 'b') * 100, 0)));
  wiersz('zderzenia w dwóch pierwszych aktach (na osobę)', T('nowa', (l) => f(sr(l, 'bl'), 2))); wiersz('chwyt stracony w dwie minuty', T('nowa', (l) => f(sr(l, 'ch'), 0))); wiersz('zwolniony czas (s)', T('nowa', (l) => f(sr(l, 'zw')))); wiersz('słowa na ekranie (s)', T('nowa', (l) => f(sr(l, 'sl')))); wiersz('dwie rzeczy mówią naraz (s)', T('nowa', (l) => f(sr(l, 'gl')))); wiersz('lekcje w akcie I, przy których dzieje się coś jeszcze (%)', T('nowa', (l) => f(l.reduce((s, q) => s + q.ob, 0) / l.reduce((s, q) => s + q.le, 0) * 100, 0))); wiersz('dwie przeszkody bliżej niż 4 s (na osobę)', T('nowa', (l) => f(sr(l, 'ci'), 2)));
  wiersz('wprawna osoba: słowa na ekranie (s)', T('umie', (l) => f(sr(l, 'sl')))); wiersz('wprawna osoba: zwolniony czas (s)', T('umie', (l) => f(sr(l, 'zw'), 2))); wiersz('wprawna osoba: zderzenia', T('umie', (l) => f(sr(l, 'bl'), 2))); wiersz('wprawna osoba: punkty', T('umie', (l) => f(sr(l, 'pkt'), 0))); }
function oZapisie(W) { const st = wskazania(W.zapis.stary), no = wskazania(W.zapis.nowy); console.log(`zapis nauki przy ratunku, 16 osób: zepsuta lekcja i przyczyna ${f(st.trafne, 0)} → ${f(no.trafne, 0)}%, fałszywe alarmy ${f(st.alarm, 0)} → ${f(no.alarm, 0)}%`); console.log('rozpoznane:', Object.entries(no.naj).map(([k, [a, b]]) => `${k} ${a}/${b}`).join(', ')); console.log('norma:', Object.entries(no.N).map(([k, v]) => k + ' ' + f(v, 2)).join(', ')); }
async function oPoczatku() { const j = await jazdy((L) => poczatek(L, { puste: false })), a = audyt(j.nowicjusz, j.bierna); console.log(`pierwsze 30 s w złożonym układzie: pierwszy skutek ${f(a.skutekBierny)} s bez ruchu, ${f(a.skutek)} s w grze, własny ${f(a.wlasny)} s, najdłuższa przerwa ${f(a.luka)} s, nowych rzeczy ${a.nowe}`); }
async function oPasku() { const { zaslanianie } = await import('./pasek.mjs'); console.log('pasek z lekcją: chwile, w których zasłania mnożnik | miejsce przejazdu (%), na środku pod paskami stanu → według reguły'); for (const [n, q] of Object.entries(await zaslanianie())) console.log('  ' + n.padEnd(16), `mnożnik ${f(q.wprost.mnoznik, 0)} → ${f(q.regula.mnoznik, 0)}, przejazd ${f(q.wprost.przejazd, 0)} → ${f(q.regula.przejazd, 0)}, skala ${f(q.gdzie.k, 2)}`); await lab.koniec(); }
if (process.argv[1] === ja) { const [, , co = 'wszystko', a, ...r] = process.argv, zi = +(co === 'ludzie' ? a || 3 : 3);
  if (co === 'czesc') process.stdout.write(JSON.stringify(await czesc(+a, r[0], +r[1])));
  else if (co === 'obraz') { const o = await import('./obraz.mjs'); console.log(await o.obraz(a)); await lab.koniec(); }
  else if (co === 'pasek') await oPasku();
  else { const W = await przejazdy(co, zi); if (co !== 'zapis') { oLudziach(W); await oPoczatku(); } if (co !== 'ludzie') oZapisie(W); if (co === 'wszystko') await oPasku(); } }
