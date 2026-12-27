#!/usr/bin/env node
// Warsztat skilli. Uruchom bez argumentów, żeby zobaczyć polecenia.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import * as W from './wspolne.mjs';
import { zbuduj } from './mapy.mjs';

const [pol, ...arg] = process.argv.slice(2), pisz = (...a) => console.log(...a), dzis = () => new Date().toISOString().slice(0, 10);
const zapisz = (p, t) => { if (W.czytaj(p) === t) return false; fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); return true; };
const wejscie = () => fs.readFileSync(0, 'utf8');
const pasuje = (wz) => { const F = W.foldery().filter((n) => !W.PROWADZACE.includes(n)); if (!wz.length) return F; return F.filter((n) => wz.some((w) => w.endsWith('*') ? n.startsWith(w.slice(0, -1)) : n === w)); };

// Podmienia tabelę w karcie na tę z wynik.json
function wstawTabele(n) { const k = W.karta(n); if (!k || k.zle || !k.wynik) return false; const t = k.tekst.replace(/\n\| Miara \|[\s\S]*?\n(?!\|)/, '\n' + W.tabela(k.wynik) + '\n').replace(/^Sprawdzone \d{4}-\d\d-\d\d/m, 'Sprawdzone ' + k.wynik.data); return zapisz(path.join(k.dir, 'SKILL.md'), t); }

async function proba(nazwy, o = {}) {
  const { lab } = await import('./lab.mjs'); let zle = 0;
  for (const n of nazwy) {
    const dir = o.dir || path.join(W.SKILLE, n), p = path.join(dir, 'proba.mjs'); if (!W.jest(p)) { pisz(`· ${n}: brak proba.mjs`); zle++; continue; }
    const t0 = Date.now(), m = (await import(pathToFileURL(p) + '?' + t0 + n)).default, war = {}; lab.dir = dir; lab.obrazy = [];
    try { for (const [v, f] of Object.entries(m.warianty)) war[v] = (await f(lab)).map((x) => typeof x === 'number' ? +x.toPrecision(4) : x); if (m.obraz) await m.obraz(lab, war); } catch (e) { pisz(`✘ ${n}: ${e.stack.split('\n').slice(0, 3).join(' ')}`); zle++; continue; }
    const w = { data: dzis(), pytanie: m.pytanie, miary: m.miary, warianty: war, ...(m.wybrany ? { wybrany: m.wybrany } : {}), skrot: o.dir ? '' : W.skrot(n) }, b = W.werdykt(w); w.ok = !b.length;
    if (!o.cicho) { fs.writeFileSync(path.join(dir, 'wynik.json'), JSON.stringify(w, null, 1) + '\n'); wstawTabele(n); }
    pisz(`${w.ok ? '✔' : '✘'} ${n} (${Date.now() - t0} ms) ${m.miary.map((q, i) => `${q.n}: ${Object.values(war).map((v) => W.liczba(v[i])).join(' → ')}`).join('; ')}${b.length ? '\n    ' + b.join('\n    ') : ''}`); if (!w.ok) zle++; o.w = w;
  }
  if (!o.trzymaj) await lab.koniec(); return zle;
}

// Karty z krótkiego zapisu na wejściu: bloki „@@ nazwa”, potem pola opis, tytul, problem, przepis, kod, oko, odrzucone, odbior, granice, zrodlo, pochodzenie
function karty(txt) {
  const K = W.katalog().flatMap((d) => d.elementy); let zle = 0;
  for (const b of txt.split(/^@@ /m).slice(1)) {
    const l = b.split('\n'), n = l[0].trim(), el = K.find((e) => e.nazwa === n), P = {}; let k = null;
    for (const x of l.slice(1)) { const q = x.match(/^(opis|tytul|problem|przepis|kod|oko|odrzucone|odbior|granice|zrodlo|pochodzenie):\s?(.*)$/); if (q) { k = q[1]; P[k] = q[2]; } else if (k) P[k] += '\n' + x; }
    for (const q in P) P[q] = P[q].trim(); const dir = path.join(W.SKILLE, n), w = JSON.parse(W.czytaj(path.join(dir, 'wynik.json')) || 'null');
    const brak = ['opis', 'tytul', 'problem', 'przepis', 'odrzucone', 'odbior', 'granice', 'zrodlo'].filter((q) => !P[q]); if (!el) brak.push('wpis w katalogu'); if (!w) brak.push('wynik próby'); if (brak.length) { pisz(`✘ ${n}: brakuje: ${brak.join(', ')}`); zle++; continue; }
    const ob = fs.readdirSync(dir).filter((f) => /^wynik\.(webp|png)$/.test(f))[0];
    const t = `---\nname: ${n}\ndescription: ${W.yaml(P.opis.replace(/\n/g, ' '))}\ndisable-model-invocation: true\nmetadata:\n  dziedzina: ${el.dziedzina}\n  pokoje: ${el.pokoje.map((i) => W.POKOJE[i]).join(', ')}\n  sprawdzony: ${w.data}\n${P.pochodzenie ? `  pochodzenie: ${W.yaml(P.pochodzenie.replace(/\n/g, ' '))}\n` : ''}---\n\n# ${P.tytul}\n\n## Problem\n\n${P.problem}\n\n## Przepis\n\n${P.przepis}\n\n${P.kod ? `## Kod\n\n${P.kod}\n\n` : ''}## Próba\n\n${w.pytanie}\n\n${W.tabela(w)}\n\nSprawdzone ${w.data}, powtórka: \`node .claude/warsztat/skille.mjs proba ${n}\`.${P.oko ? ' ' + P.oko : ''}\n${ob ? `\n![Porównanie wariantów](${ob})\n` : ''}\n## Odrzucone\n\n${P.odrzucone}\n\n## Odbiór\n\n${P.odbior}\n\n## Granice\n\n${P.granice}\n\n## Źródło\n\n${P.zrodlo}\n`;
    zapisz(path.join(dir, 'SKILL.md'), t); const e = W.bledy(n); pisz(`${e.length ? '✘' : '✔'} ${n}${e.length ? ': ' + e.join('; ') : ''}`); if (e.length) zle++;
  }
  return zle;
}

const godziny = () => { try { const t = +execFileSync('git', ['log', '-1', '--format=%ct', '--diff-filter=A', '--', '.claude/skills/*/SKILL.md'], { cwd: W.KORZEN, encoding: 'utf8' }).trim(); return t ? (Date.now() / 1e3 - t) / 3600 : null; } catch { return null; } };
export function meldunek(S = W.stan()) {
  const N = W.nastepny(S), h = godziny(), L = []; const proc = Math.floor(100 * (S.umiane + S.odrzucone) / S.razem);
  L.push(`Nauka ${S.nauka.otwarta ? 'TRWA' : 'zamknięta'}: umiane ${S.umiane}, odrzucone po próbie ${S.odrzucone}, w próbie ${S.wprobie}, zostało ${S.zostalo} z ${S.razem} (${proc}%). W parze sprawdzone: ${S.wparze}.`);
  if (N) L.push(`Następny etap: ${N.d.tytul}, ${N.elementy.length} elementów: ${N.elementy.map((e) => e.krotko).join(', ')}.${N.d.czytaj ? ` Lektury: ${N.d.czytaj}.` : ''} Potem jeszcze co najmniej ${Math.max(0, Math.ceil(S.zostalo / W.ETAP) - 1)} etapów.`);
  if (S.nauka.otwarta) L.push('Kod „Przed burzą” jest zamknięty. Otwierają go dopiero słowa osoby prowadzącej projekt, że nauka się kończy.');
  if (S.nauka.otwarta && h !== null && h > 2 && N) L.push(`UWAGA: od ${h.toFixed(1)} h nie przybył żaden skill. Zamknij bieżący element (zapisz albo odrzuć) i przejdź do następnego.`);
  return L.join('\n');
}

const POLECENIA = {
  async nowy() { for (const n of arg) { fs.mkdirSync(path.join(W.SKILLE, n), { recursive: true }); pisz(path.join(W.SKILLE, n)); } },
  async proba() { return proba(pasuje(arg)); },
  // stara wersja z gita kontra nowa z dysku, ta sama próba
  async porownaj() { const n = arg[0], tmp = path.join(W.SKILLE, '_stara-' + n); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp); try { for (const f of execFileSync('git', ['ls-tree', '--name-only', 'HEAD', `.claude/skills/${n}/`], { cwd: W.KORZEN, encoding: 'utf8' }).trim().split('\n').filter(Boolean)) fs.writeFileSync(path.join(tmp, path.basename(f)), execFileSync('git', ['show', 'HEAD:' + f], { cwd: W.KORZEN, maxBuffer: 1e8 })); fs.copyFileSync(path.join(W.SKILLE, n, 'proba.mjs'), path.join(tmp, 'proba.mjs')); const A = { dir: tmp, cicho: true, trzymaj: true }, B = {}; pisz('stara wersja:'); await proba([n], A); pisz('nowa wersja:'); await proba([n], B); const g = B.w?.miary[0], x = Object.values(A.w?.warianty || {}).pop()?.[0], y = Object.values(B.w?.warianty || {}).pop()?.[0]; pisz(!B.w?.ok ? 'WYNIK: nowa nie przechodzi próby, cofnij zmianę.' : (g.cel === '<' ? y < x : y > x) ? `WYNIK: nowa wygrywa (${W.liczba(x)} → ${W.liczba(y)}).` : `WYNIK: nowa nie wygrywa (${W.liczba(x)} → ${W.liczba(y)}), zostaw starą, chyba że poprawia inną miarę.`); } finally { fs.rmSync(tmp, { recursive: true, force: true }); } },
  async karta() { return karty(wejscie()); },
  async tabele() { for (const n of pasuje(arg)) if (wstawTabele(n)) pisz('odświeżona tabela: ' + n); },
  async sprawdz() { let z = 0; const K = W.katalog(); for (const n of arg.length ? pasuje(arg) : W.foldery()) { const e = W.bledy(n, K); if (e.length) { z++; pisz(`✘ ${n}: ${e.join('; ')}`); } } if (!arg.length) for (const b of W.zbiory()) if (b.bledy.length) { z++; pisz(`✘ biblioteka/${b.nazwa}: ${b.bledy.join('; ')}`); } const st = zbuduj(true); if (st.length) { z++; pisz('✘ mapy nieaktualne: ' + st.join(', ') + ' (uruchom: skille.mjs mapa)'); } pisz(z ? `Do poprawy: ${z}` : 'Wszystko w porządku.'); return z; },
  async mapa() { const z = zbuduj(false); pisz(z.length ? 'odświeżone: ' + z.join(', ') : 'mapy były aktualne'); },
  async nauka() { pisz(meldunek()); },
  // jedyny klucz do kodu gry: dosłowny cytat osoby prowadzącej projekt
  async 'zamknij-nauke'() { const c = arg.join(' ').trim(); if (c.length < 8) { pisz('Podaj dosłowne słowa osoby prowadzącej projekt, że nauka się kończy.'); return 1; } const p = path.join(W.WARSZTAT, 'nauka.json'), j = JSON.parse(W.czytaj(p)), S = W.stan(); fs.writeFileSync(p, JSON.stringify({ ...j, otwarta: false, zamknieta: dzis(), slowa: c, zostalo: S.zostalo }, null, 1) + '\n'); pisz(`Nauka zamknięta. Bez skilla zostaje ${S.zostalo} elementów.`); },
  async przejrzany() { const [n, ...r] = arg, t = r.join(' ').trim(); if (!W.jest(path.join(W.SKILLE, n || '-', 'SKILL.md')) || t.length < 12) { pisz('Użycie: przejrzany <skill> "<wniosek jednym zdaniem albo: bez zmian, bo…>"'); return 1; } const p = path.join(W.SKILLE, n, 'nauka.md'), s = W.czytaj(p) || `# Dziennik: ${n}\n\nCo pokazało użycie. Do karty trafia tylko to, co wygrało próbę.\n\n`; fs.writeFileSync(p, s + `- ${dzis()}: ${t}\n`); const D = W.DZIENNIK; if (W.jest(D)) for (const f of fs.readdirSync(D).filter((x) => x.endsWith('.json'))) { const j = JSON.parse(W.czytaj(path.join(D, f))); if (j.uzyte?.[n]) { j.uzyte[n].przejrzany = true; fs.writeFileSync(path.join(D, f), JSON.stringify(j)); } } pisz('zapisane w ' + path.relative(W.KORZEN, p)); },
  async polka() { const [p, dz] = arg, i = W.POKOJE.indexOf(p) > 0 ? W.POKOJE.indexOf(p) : +p, S = W.stan(); if (!(i >= 1 && i <= 12)) { pisz('Pokoje: ' + W.POKOJE.slice(1).join(', ')); return 1; } for (const d of S.K) { if (dz && d.slug !== dz) continue; const E = d.elementy.filter((e) => e.pokoje.includes(i) && e.stan === 'umiany'); if (E.length) pisz(`${d.tytul}\n` + E.map((e) => `  ${e.nazwa}: ${e.po}`).join('\n')); } const R = W.kandydaci('roblox').filter((k) => k.pokoje.includes(i) && (!dz || k.regal.split(', ').includes(dz))); if (R.length) pisz('Tylko przy grze na Robloksa, do porównania z naszym regałem (biblioteka/porownania.md)\n' + R.map((k) => `  ${k.nazwa} (${k.regal})`).join('\n')); },
};
const start = process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
if (start) {
  if (!POLECENIA[pol]) { pisz(`Warsztat skilli. Polecenia:
  nauka                      ile zostało i co jest następnym etapem
  mapa                       odświeża pokoje, regały, mapę wiedzy i plan nauki
  sprawdz [wzór…]            pilnuje kart, prób i aktualności map
  proba <wzór…>              uruchamia próbę A/B i zapisuje wynik.json (wzór może kończyć się *)
  karta < plik               składa karty SKILL.md z krótkiego zapisu
  porownaj <skill>           wersja z gita kontra wersja z dysku na tej samej próbie
  przejrzany <skill> "…"     zapisuje wniosek z użycia w dzienniku skilla
  polka <pokój> [dziedzina]  co leży na półkach pokoju
  tabele [wzór…]             wpisuje do kart tabele z wynik.json
  zamknij-nauke "…"          otwiera kod gry; wymaga cytatu osoby prowadzącej projekt`); process.exit(pol ? 1 : 0); }
  process.exitCode = await POLECENIA[pol]() ? 1 : 0;
}
