// Wspólne części warsztatu: ścieżki, katalog elementów, nagłówki skilli, ocena gotowości.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const WARSZTAT = path.dirname(fileURLToPath(import.meta.url));
export const CLAUDE = path.dirname(WARSZTAT), KORZEN = path.dirname(CLAUDE);
export const SKILLE = path.join(CLAUDE, 'skills'), DYR = path.join(SKILLE, 'dyrygent');
export const WIEDZA = path.join(KORZEN, 'wiedza'), DZIENNIK = path.join(CLAUDE, 'dziennik');
export const POKOJE = [null, 'pomysl', 'prototyp', 'wycinek', 'plan', 'uklad', 'rozgrywka', 'tresc', 'uroda', 'szlif', 'stabilnosc', 'wydanie', 'po-wydaniu'];
export const NAZWY = [null, 'Pomysł', 'Prototyp', 'Wycinek', 'Plan', 'Układ', 'Rozgrywka', 'Treść', 'Uroda', 'Szlif', 'Stabilność', 'Wydanie', 'Po wydaniu'];
// Skille prowadzące: widoczne dla agenta, nie są elementami gry
export const PROWADZACE = ['dyrygent', 'przeglad-skilla', 'plan-nauki'];

export const czytaj = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };
export const jest = (p) => fs.existsSync(p);
export const nn = (i) => String(i).padStart(2, '0');

// Katalog: dziedziny z listą elementów
export function katalog() {
  const D = []; let d = null;
  for (const l of czytaj(path.join(WARSZTAT, 'katalog.md')).split('\n')) {
    if (l.startsWith('## ')) { const [slug, tytul, roz, kol] = l.slice(3).split('|').map((x) => x.trim()); D.push(d = { slug, tytul, rozdzialy: roz.split(',').map((x) => x.trim()), kolejnosc: +kol, elementy: [], czytaj: '' }); }
    else if (d && l.startsWith('- ')) { const p = l.slice(2).split('|').map((x) => x.trim()); const o = (p[3] || '').match(/^odrzucone:\s*(.+)/); d.elementy.push({ nazwa: d.slug + '-' + p[0], krotko: p[0], pokoje: p[1].split(',').map(Number), po: p[2], odrzucone: o ? o[1] : null, dziedzina: d.slug }); }
    else if (d && l.startsWith('> czytaj:')) d.czytaj = l.slice(9).trim();
  }
  return D.sort((a, b) => a.kolejnosc - b.kolejnosc);
}

// Karta skilla: prosty podzbiór YAML (klucz: wartość, jeden poziom pod metadata)
// Wartości nagłówka w poprawnym YAML: dwukropek ze spacją, krzyżyk albo znak specjalny na początku wymagają cudzysłowu. Bez tego czytnik odrzuca cały nagłówek i skill traci opis
const WYMAGA = /^[\s@`%&*!|>'"[\]{}#,?-]|:(\s|$)|\s#/;
export const yaml = (v) => (WYMAGA.test(v) ? JSON.stringify(v) : v), zYaml = (v) => { if (!v.startsWith('"')) return v; try { return JSON.parse(v); } catch { return v; } };
export function karta(nazwa) {
  const dir = path.join(SKILLE, nazwa), t = czytaj(path.join(dir, 'SKILL.md')); if (t === null) return null;
  const m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) return { nazwa, dir, zle: 'brak nagłówka' };
  const pola = {}, meta = {}, zlyYaml = []; let w = false;
  for (const l of m[1].split('\n')) { const q = l.match(/^(\s*)([\w-]+):\s*(.*)$/); if (!q) continue; if (q[1]) { const v = q[3].trim(); if (WYMAGA.test(v) && !(v.startsWith('"') && zYaml(v) !== v)) zlyYaml.push(q[2]); if (w) meta[q[2]] = zYaml(v); } else { w = q[2] === 'metadata'; const v = q[3].trim(); if (WYMAGA.test(v) && !(v.startsWith('"') && zYaml(v) !== v)) zlyYaml.push(q[2]); if (!w) pola[q[2]] = zYaml(v); } }
  return { nazwa, dir, pola, meta, zlyYaml, cialo: m[2], tekst: t, wynik: JSON.parse(czytaj(path.join(dir, 'wynik.json')) || 'null') };
}
export const foldery = () => fs.readdirSync(SKILLE, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('_')).map((e) => e.name).sort();

// Skrót kodu i próby razem z tym, co importują: zmiana liczby w przepisie unieważnia starą próbę
export function skrot(nazwa) {
  const dir = path.join(SKILLE, nazwa), widziane = new Set(), h = crypto.createHash('sha1');
  const dodaj = (p) => { p = path.resolve(p); if (widziane.has(p) || !jest(p)) return; widziane.add(p); const t = fs.readFileSync(p); h.update(path.basename(p)).update(t); if (/\.m?js$/.test(p)) for (const m of String(t).matchAll(/from\s+'(\.\.?\/[^']+)'/g)) { const q = path.resolve(path.dirname(p), m[1]); if (q.startsWith(SKILLE)) dodaj(q); } };
  for (const f of fs.readdirSync(dir).sort()) if (!/^(SKILL\.md|nauka\.md|wynik\..*)$/.test(f) && fs.statSync(path.join(dir, f)).isFile()) dodaj(path.join(dir, f));
  return h.digest('hex').slice(0, 10);
}

// Tabela próby jest zawsze składana z wynik.json, nigdy ręcznie
export const liczba = (v) => typeof v !== 'number' ? String(v) : Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('pl-PL').replace(/\u00a0/g, ' ') : String(+v.toPrecision(Math.abs(v) < 10 ? 2 : 3)).replace('.', ',').replace('-', '−');
export function tabela(w) {
  const N = Object.keys(w.warianty), g = (m) => m.cel ? `${m.cel} ${liczba(m.prog)}` : '';
  return `| Miara | ${N.join(' | ')} | Warunek |\n|---|${N.map(() => '--:|').join('')}---|\n` + w.miary.map((m, i) => `| ${m.n}${m.j ? ` (${m.j})` : ''} | ${N.map((n) => liczba(w.warianty[n][i])).join(' | ')} | ${g(m)} |`).join('\n');
}
export function werdykt(w) {
  const N = Object.keys(w.warianty), b = w.wybrany || N[N.length - 1], a = N[0], V = w.warianty[b], zle = [];
  w.miary.forEach((m, i) => { if (m.cel === '<' && !(V[i] < m.prog) || m.cel === '>' && !(V[i] > m.prog)) zle.push(`${m.n}: ${liczba(V[i])}, a ma być ${m.cel} ${liczba(m.prog)}`); });
  const g = w.miary[0]; if (b !== a && g.cel && !(g.cel === '<' ? V[0] < w.warianty[a][0] : V[0] > w.warianty[a][0])) zle.push(`${g.n}: „${b}” nie jest lepszy niż „${a}”`);
  return zle;
}

const MODELE = /claude-(opus|sonnet|haiku|fable)|\b(opus|sonnet|haiku|fable)\s?\d/i, POCZTA = /[\w.+-]+@[\w-]+\.[a-z]{2,}/i;
const LICENCJE = /\b(MIT|Apache-2\.0|BSD|ISC|CC0|CC BY 4\.0|zlib|Unlicense)\b/;
export const DZIALY = ['Problem', 'Przepis', 'Próba', 'Odrzucone', 'Odbiór', 'Granice', 'Źródło'];
// Lista zastrzeżeń do skilla; pusta oznacza „umiany”
export function bledy(nazwa, K) {
  const k = karta(nazwa); if (!k) return ['brak SKILL.md']; if (k.zle) return [k.zle];
  const E = []; const opis = k.pola.description || ''; if (k.zlyYaml.length) E.push(`nagłówek nie jest poprawnym YAML (${k.zlyYaml.join(', ')}): wartość z dwukropkiem ujmij w cudzysłów`);
  if (k.pola.name !== nazwa || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nazwa) || nazwa.length > 64) E.push('nazwa w nagłówku różna od folderu albo zły zapis');
  if (opis.length < 40 || opis.length > 500) E.push(`opis ma ${opis.length} znaków, a powinien 40–500`);
  if (MODELE.test(k.tekst)) E.push('nazwa modelu w treści'); if (POCZTA.test(k.tekst)) E.push('adres e-mail w treści');
  if (PROWADZACE.includes(nazwa)) { if (k.tekst.split('\n').length > 200) E.push('ponad 200 linii'); return E; }
  const el = (K || katalog()).flatMap((d) => d.elementy).find((e) => e.nazwa === nazwa); if (!el) E.push('nie ma go w katalogu: dopisz element do .claude/warsztat/katalog.md');
  if (k.pola['disable-model-invocation'] !== 'true') E.push('brak disable-model-invocation: true, zaśmieci listę skilli');
  if (!/(Sięgnij|Użyj),? gdy|(Sięgnij|Użyj) (po|przy|zanim|zawsze)/.test(opis)) E.push('opis nie mówi, kiedy po niego sięgnąć');
  for (const s of DZIALY) if (!new RegExp(`^## ${s}$`, 'm').test(k.cialo)) E.push(`brak działu „${s}”`);
  if (k.tekst.split('\n').length > 130) E.push('karta dłuższa niż 130 linii');
  const w = k.wynik; if (!w) E.push('brak próby: skille.mjs proba ' + nazwa);
  else { E.push(...werdykt(w).map((x) => 'próba niezaliczona: ' + x)); if (w.skrot !== skrot(nazwa)) E.push('kod albo próba zmienione po ostatnim pomiarze: powtórz próbę'); if (!k.cialo.includes(tabela(w))) E.push('tabela w karcie nie zgadza się z wynik.json: uruchom skille.mjs tabele'); }
  const poch = k.meta.pochodzenie; if (poch && !LICENCJE.test(poch)) E.push('cudzy skill bez licencji pozwalającej na użycie');
  for (const f of fs.readdirSync(k.dir)) { const s = fs.statSync(path.join(k.dir, f)).size; if (/\.(webp|png|jpg)$/.test(f) && s > 90e3) E.push(`${f} waży ${Math.round(s / 1e3)} KB, limit 90`); if (/\.(wav|mp3|ogg|mp4)$/.test(f)) E.push(`${f}: nagrań nie trzymamy w skillu`); }
  return E;
}

// Próby w parze: wiedza/proby/pary/<nazwa>/para.json {skille:[…], ok:true, wniosek}
export function pary() { const P = path.join(WIEDZA, 'proby', 'pary'), S = new Set(); if (jest(P)) for (const f of fs.readdirSync(P)) { const j = JSON.parse(czytaj(path.join(P, f, 'para.json')) || 'null'); if (j && j.ok) j.skille.forEach((s) => S.add(s)); } return S; }

// Biblioteka: cudze zbiory poza .claude/skills, więc nic nie ładuje się samo
export const BIBLIOTEKA = path.join(KORZEN, 'biblioteka');
// Kandydaci do porównania z naszymi przepisami: wiersze spisu z README zbioru, kolumny „Pokoje” i „Nasz regał”. Numer w nawiasie: pokój nie wymienia tego skilla
export const kandydaci = (zbior) => [...(czytaj(path.join(BIBLIOTEKA, zbior, 'README.md')) || '').matchAll(/^\| `([\w-]+)` \|.*\| (\(\d+\)|\d[\d, ]*) \| ([\w, -]+) \|$/gm)].map(([, nazwa, p, regal]) => ({ nazwa, pokoje: p[0] === '(' ? [] : p.split(',').map(Number), regal }));
const ileSkilli = (p) => fs.readdirSync(p, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? ileSkilli(path.join(p, e.name)) : e.name === 'SKILL.md' ? 1 : 0), 0);
export function zbiory() {
  if (!jest(BIBLIOTEKA)) return [];
  return fs.readdirSync(BIBLIOTEKA, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => {
    const dir = path.join(BIBLIOTEKA, e.name), t = czytaj(path.join(dir, 'README.md')) || '', pole = (n) => (t.match(new RegExp(`\\*\\*${n}:\\*\\* (.+)`)) || [, ''])[1], pod = fs.readdirSync(dir, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => path.join(dir, x.name));
    const E = ['W jednym zdaniu', 'Kiedy używać', 'Źródło', 'Wersja'].filter((n) => !pole(n)).map((n) => `README bez linii „${n}”`);
    if (!jest(path.join(dir, 'LICENSE')) && !(pod.length && pod.every((p) => jest(path.join(p, 'LICENSE'))))) E.push('brak pliku LICENSE');
    const T = kandydaci(e.name), F = T.length ? fs.readdirSync(path.join(dir, 'skills')) : [], S = ['brak', ...katalog().map((d) => d.slug)];
    for (const f of new Set([...F, ...T.map((k) => k.nazwa)])) { const k = T.find((x) => x.nazwa === f); if (!F.includes(f) || !k || k.pokoje.some((i) => !POKOJE[i]) || k.regal.split(', ').some((r) => !S.includes(r))) E.push(`spis w README, ${f}: brak pliku, pokoju 1–12 albo regału z katalogu`); }
    return { nazwa: e.name, tytul: (t.match(/^# (.+)/m) || [, e.name])[1], opis: pole('W jednym zdaniu'), kiedy: pole('Kiedy używać'), skilli: ileSkilli(dir), bledy: E };
  });
}

// Stan całej nauki liczony z plików
export function stan() {
  const K = katalog(), F = new Set(foldery()), P = pary();
  for (const d of K) for (const e of d.elementy) { e.zastrzezenia = F.has(e.nazwa) ? bledy(e.nazwa, K) : null; e.stan = e.odrzucone ? 'odrzucony' : e.zastrzezenia && !e.zastrzezenia.length ? 'umiany' : F.has(e.nazwa) ? 'w próbie' : 'do nauki'; e.para = P.has(e.nazwa); }
  const E = K.flatMap((d) => d.elementy), ile = (s) => E.filter((e) => e.stan === s).length;
  const N = JSON.parse(czytaj(path.join(WARSZTAT, 'nauka.json')) || '{"otwarta":true}');
  return { K, E, razem: E.length, umiane: ile('umiany'), odrzucone: ile('odrzucony'), wprobie: ile('w próbie'), zostalo: E.length - ile('umiany') - ile('odrzucony'), wparze: E.filter((e) => e.para).length, nauka: N, obce: [...F].filter((n) => !PROWADZACE.includes(n) && !E.some((e) => e.nazwa === n)) };
}
// Następny etap: jedna dziedzina, najwyżej dwanaście elementów
export const ETAP = 12;
export function nastepny(S) { const d = S.K.find((q) => q.elementy.some((e) => e.stan === 'w próbie' || e.stan === 'do nauki')); return d ? { d, elementy: d.elementy.filter((e) => e.stan === 'w próbie').concat(d.elementy.filter((e) => e.stan === 'do nauki')).slice(0, ETAP) } : null; }
