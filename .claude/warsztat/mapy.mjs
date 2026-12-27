// Mapy tworzone z plików: pokoje, regały, plan nauki, mapa wiedzy. Nic tu nie jest wpisywane ręcznie poza szkieletem.
import fs from 'node:fs';
import path from 'node:path';
import * as W from './wspolne.mjs';

const P0 = '<!-- auto: początek -->', P1 = '<!-- auto: koniec -->';
const wstaw = (t, s) => { const a = t.indexOf(P0), b = t.indexOf(P1); return a < 0 || b < 0 ? null : t.slice(0, a + P0.length) + '\n' + s.trim() + '\n' + t.slice(b); };
const odm = (n, a, b, c) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const pole = (t, n) => (t.match(new RegExp(`\\*\\*${n}:\\*\\* (.+)`)) || [, ''])[1];

export function zbuduj(naSucho) {
  const S = W.stan(), wy = new Map(), pok = {}, BIB = '../../../../biblioteka/', KAN = W.kandydaci('roblox');

  // 1. Regały: jeden plik na dziedzinę, tabela skilli z najważniejszą liczbą z próby
  for (const d of S.K) {
    const u = d.elementy.filter((e) => e.stan === 'umiany'), o = d.elementy.filter((e) => e.odrzucone), r = d.elementy.filter((e) => e.stan === 'w próbie' || e.stan === 'do nauki');
    let t = `# Regał: ${d.tytul}\n\nPlik tworzy \`skille.mjs mapa\`. Rozdziały wiedzy: ${d.rozdzialy.join(', ')}.\n\n`;
    if (u.length) t += `| Skill | Po co | Pokoje | Najważniejsza liczba z próby |\n|---|---|---|---|\n` + u.map((e) => { const w = W.karta(e.nazwa).wynik, m = w.miary[0], N = Object.keys(w.warianty), b = w.wybrany || N[N.length - 1]; return `| [${e.nazwa}](../../${e.nazwa}/SKILL.md) | ${e.po} | ${e.pokoje.map((i) => W.NAZWY[i]).join(', ')} | ${m.n}${m.j ? ` (${m.j})` : ''}: ${W.liczba(w.warianty[N[0]][0])} → ${W.liczba(w.warianty[b][0])} |`; }).join('\n') + '\n\n';
    if (r.length) t += `Jeszcze bez skilla (${r.length}): ${r.map((e) => e.krotko).join(', ')}.\n\n`;
    if (o.length) t += `Sprawdzone i odrzucone:\n\n${o.map((e) => `- ${e.krotko}: ${e.odrzucone}`).join('\n')}\n`;
    wy.set(path.join(W.DYR, 'regaly', d.slug + '.md'), t.trim() + '\n');
  }

  // 2. Pokoje: ręczny opis zostaje, półki są przeliczane. Ostatnia linia to kandydaci ze zbioru, dobrani po numerze pokoju ze spisu w jego README
  for (let i = 1; i <= 12; i++) {
    const p = path.join(W.DYR, 'pokoje', `${W.nn(i)}-${W.POKOJE[i]}.md`), t = W.czytaj(p); if (t === null) throw new Error('brak pokoju ' + p); const L = [], B = [], R = KAN.filter((k) => k.pokoje.includes(i)).map((k) => `[${k.nazwa}](${BIB}roblox/skills/${k.nazwa}/SKILL.md) (${k.regal})`); let g = 0, z = 0;
    for (const d of S.K) { const E = d.elementy.filter((e) => e.pokoje.includes(i) && !e.odrzucone), u = E.filter((e) => e.stan === 'umiany'), r = E.filter((e) => e.stan !== 'umiany'); g += u.length; z += E.length; if (u.length) L.push(`- **[${d.tytul}](../regaly/${d.slug}.md)** (${u.length}): ${u.map((e) => e.krotko).join(', ')}`); if (r.length) B.push(`${d.slug} (${r.map((e) => e.krotko).join(', ')})`); }
    pok[i] = { g, z, zd: pole(t, 'W jednym zdaniu'), drzwi: pole(t, 'Drzwi dalej') };
    wy.set(p, wstaw(t, [`Gotowe: ${g} z ${z}. Pełna nazwa skilla to \`dziedzina-nazwa\`, plik leży w \`.claude/skills/<pełna nazwa>/SKILL.md\`.`, L.join('\n') || 'Na razie żaden skill z tego pokoju nie przeszedł próby.', B.length && `**Puste miejsca** (nie zgaduj; najpierw nauka albo rozdział z \`wiedza/\`): ${B.join('; ')}.`, R.length && `**Dodatkowi kandydaci przy grze na Robloksa:** ${R.join('; ')}. W nawiasie nasz regał do porównania. Zacznij od [zapisu porównań](${BIB}porownania.md).`].filter(Boolean).join('\n\n')));
  }

  // 3. Mapa pokoi dla orkiestratora
  const rz = (i) => `| ${i} | [${W.NAZWY[i]}](pokoje/${W.nn(i)}-${W.POKOJE[i]}.md) | ${pok[i].zd} | ${pok[i].drzwi} | ${pok[i].g}/${pok[i].z} |`;
  wy.set(path.join(W.DYR, 'mapa.md'), `# Mapa pokoi

Plik tworzy \`skille.mjs mapa\`. Opisy pokoi zmieniaj w \`pokoje/\`, a przypisanie skilli do pokoi w \`.claude/warsztat/katalog.md\`.

\`\`\`
 KORYTARZ: mapa, stan projektu, pomiar, zapis, przegląd skilli
    │
 [1 Pomysł] → [2 Prototyp] → [3 Wycinek] → [4 Plan]
                                              ║ brama: „budujemy”
 [8 Uroda] ← [7 Treść] ← [6 Rozgrywka] ← [5 Układ]
    ║ brama: alfa (wszystko jest w środku)
 [9 Szlif] → [10 Stabilność]
                 ║ brama: kandydat (tylko działające i sprawdzone)
              [11 Wydanie] → [12 Po wydaniu]
\`\`\`

| Nr | Pokój | Co się w nim robi | Drzwi dalej otwiera | Skille |
|---|---|---|---|---|
${Array.from({ length: 12 }, (_, i) => rz(i + 1)).join('\n')}

## Jak się po tym poruszać

1. Sprawdź w [gdzie-jestesmy.md](gdzie-jestesmy.md), w którym pokoju stoi projekt.
2. Otwórz jeden plik pokoju. Pozostałych nie czytaj.
3. Z półek weź tylko to, czego wymaga bieżące zadanie: zwykle jeden do pięciu skilli. Regał dziedziny pokazuje, po co jest każdy z nich.
4. Zadanie z innego pokoju zapisz na listę „później”, zamiast robić je teraz. Wyjątek: błąd, który blokuje pracę.
5. Przez drzwi przechodzi się z dowodem, czyli liczbą, zrzutem albo próbą, a nie z przekonaniem.
6. Cofnąć się wolno zawsze. Powód wpisz do \`gdzie-jestesmy.md\`.
7. Puste miejsce na półce oznacza, że nikt tego u nas nie sprawdził. Zajrzyj do rozdziału wiedzy i potraktuj temat jak próbę.
8. Gra na Robloksa idzie tymi samymi pokojami. Ostatnia linia półek podaje dodatkowych kandydatów, a kolejność kroków jest w [SKILL.md](SKILL.md), dział „Gra na Robloksa”.

## Korytarz

Rzeczy potrzebne w każdym pokoju: działy [Praca z agentem](regaly/agent.md), [Testy i jakość](regaly/testy.md) i [Produkcja](regaly/produkcja.md).
`);

  // 4. Plan nauki
  const pn = path.join(W.WIEDZA, 'PLAN-NAUKI.md'), tp = W.czytaj(pn);
  if (tp) {
    const N = W.nastepny(S), wiersz = (d) => { const c = (s) => d.elementy.filter((e) => e.stan === s).length; return `| ${d.tytul} | ${d.elementy.length} | ${c('umiany')} | ${c('odrzucony')} | ${c('w próbie')} | ${c('do nauki')} | ${d.elementy.filter((e) => e.para).length} | ${d.rozdzialy.join(', ')} |`; };
    const kol = S.K.map((d) => [d, d.elementy.filter((e) => e.stan === 'w próbie' || e.stan === 'do nauki').length]).filter((x) => x[1]);
    wy.set(pn, wstaw(tp, `**Umiane ${S.umiane}, odrzucone po próbie ${S.odrzucone}, zostało ${S.zostalo} z ${S.razem}.** Nauka: ${S.nauka.otwarta ? 'otwarta, kod gry zamknięty' : `zamknięta ${S.nauka.zamknieta}`}.

${N ? `### Następny etap: ${N.d.tytul}\n\n${N.elementy.map((e) => `- [ ] **${e.krotko}**: ${e.po}${e.stan === 'w próbie' ? ' (w próbie)' : ''}`).join('\n')}\n${N.d.czytaj ? `\nDo przeczytania: ${N.d.czytaj}\n` : ''}` : 'Wszystkie elementy katalogu mają skill albo zapisane odrzucenie.'}

### Kolejka

${kol.map(([d, n]) => `${d.tytul} (${n}, ${Math.ceil(n / W.ETAP)} ${odm(Math.ceil(n / W.ETAP), 'etap', 'etapy', 'etapów')})`).join(' → ')}

### Stan dziedzin

| Dziedzina | Elementów | Umiane | Odrzucone | W próbie | Do nauki | W parze | Rozdziały |
|---|--:|--:|--:|--:|--:|--:|---|
${S.K.map(wiersz).join('\n')}`));
  }

  // 5. Mapa bazy wiedzy
  const pm = path.join(W.WIEDZA, 'MAPA.md'), tm = W.czytaj(pm);
  if (tm) {
    const rd = W.czytaj(path.join(W.WIEDZA, 'README.md')) || '', opis = (f) => { const l = rd.split('\n').find((x) => x.includes(`](${f})`)); return l ? l.split('|')[2].trim() : ''; };
    const dzialy = (p) => { const L = W.czytaj(p).split('\n'); let kod = false, h = L.map((l, i) => { if (l.startsWith('```')) kod = !kod; return !kod && /^#{2,3} /.test(l) ? [i + 1, l.replace(/^#+ /, '').replace(/\*\*|`/g, '').replace(/\s*\[[KZS]\]/g, '').replace(/\s*\([^()]*(\([^()]*\)[^()]*)*\)\s*$/, ''), l.startsWith('### ')] : null; }).filter(Boolean); const g = h.filter((x) => !x[2]); if (g.length >= 3) h = g; return { n: L.length, h }; };
    const linia = (p) => { const { n, h } = dzialy(p); return `${n} ${odm(n, 'linia', 'linie', 'linii')}. ${h.map(([i, t]) => `**${i}** ${t}`).join(' · ')}`; };
    const F = fs.readdirSync(W.WIEDZA).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();
    const pr = path.join(W.WIEDZA, 'proby'), PR = W.jest(pr) ? fs.readdirSync(pr).filter((f) => W.jest(path.join(pr, f, 'README.md'))) : [], sd = path.join(W.KORZEN, 'sandworm', 'studia'), SD = W.jest(sd) ? fs.readdirSync(sd).filter((f) => f.endsWith('.md')) : [];
    wy.set(pm, wstaw(tm, `## Rozdziały

Liczba przed nazwą działu to numer linii, w której się zaczyna. Do przeczytania jednego działu wystarczy \`sed -n 'od,dop' plik\`.

${F.map((f) => `**[${f.slice(0, 2)} ${(W.czytaj(path.join(W.WIEDZA, f)).match(/^# (.+)/m) || [, f])[1]}](${f})**${opis(f) ? `: ${opis(f)}.` : ''}\\\n${linia(path.join(W.WIEDZA, f))}`).join('\n\n')}

**[Źródła](zrodla.md)**: autorzy, licencje, co wolno wziąć.\\
${linia(path.join(W.WIEDZA, 'zrodla.md'))}

## Skille

Łącznie ${S.umiane} sprawdzonych. Regał to lista skilli z jednej dziedziny, z opisem i liczbą z próby.

${S.K.filter((d) => d.elementy.some((e) => e.stan === 'umiany')).map((d) => `- [${d.tytul}](../.claude/skills/dyrygent/regaly/${d.slug}.md): ${d.elementy.filter((e) => e.stan === 'umiany').length} z ${d.elementy.length}`).join('\n') || '- na razie żaden nie przeszedł próby'}

## Biblioteka: cudze zbiory

Leżą poza \`.claude/skills/\`, więc nic nie ładuje się samo. Zasady: [biblioteka/README.md](../biblioteka/README.md). Zapis, co lepiej rozwiązało zadanie, nasz przepis czy skill ze zbioru: [porownania.md](../biblioteka/porownania.md).

${W.zbiory().map((b) => `- **[${b.tytul}](../biblioteka/${b.nazwa}/README.md)** (${b.skilli} ${odm(b.skilli, 'skill', 'skille', 'skilli')}): ${b.opis} Kiedy używać: ${b.kiedy}`).join('\n') || '- pusta'}

## Próby większe niż jeden skill

${PR.map((f) => `- [${f}](proby/${f}/README.md): ${(W.czytaj(path.join(pr, f, 'README.md')).match(/^# (.+)/m) || [, f])[1]}`).join('\n') || '- brak'}

## Decyzje o samej grze

${SD.map((f) => `**[${f}](../sandworm/studia/${f})**\\\n${linia(path.join(sd, f))}`).join('\n\n') || 'brak'}`));
  }

  const zm = [];
  for (const [p, t] of wy) { if (t === null) { zm.push(path.relative(W.KORZEN, p) + ' (brak znaczników auto)'); continue; } if (W.czytaj(p) !== t) { zm.push(path.relative(W.KORZEN, p)); if (!naSucho) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); } } }
  return zm;
}
