---
name: interfejs-pojawianie-i-znikanie
description: Wskaźnik pokazuje się chwilę przed tym, zanim będzie potrzebny, zostaje do przeczytania i znika, a przez resztę jazdy kadr jest czysty. Sięgnij, gdy interfejs stale zasłania obraz albo wskaźniki migają.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc, szlif
  sprawdzony: 2026-12-28
---

# Pojawianie i znikanie

## Problem

Wskaźniki są na ekranie przez 84% czasu, w którym nic nie znaczą. Popularne „pokaż na dwie sekundy po zmianie” miga 25 razy na minutę i gubi co piątą ważną chwilę, bo chwyt i burza zmieniają się bez przerwy.

## Przepis

1. Dla każdego wskaźnika napisz warunek potrzeby, a nie zmiany. Gotowe dla tej gry: `potrzeby()`.
2. Dodaj wyprzedzenie: chwyt pokazuje się 2,5 s przed rzeczą, której uderzenie go zabierze.
3. Progi z zapasem: `prog(55, 65)` włącza poniżej 55, a wyłącza dopiero od 65.
4. `Widocznosc.krok()`: pojawia się w .12 s, znika w .6 s, stoi najkrócej 2,4 s i 1,6 s po ustaniu potrzeby.
5. Stan pełny to zdarzenie, nie stan: zgłoś go raz.
6. Miejsca są stałe. Znika treść, a nie układ, więc wzrok zawsze trafia w to samo miejsce.

## Kod

const f = potrzeby(), w = new Widocznosc(el); const p = f({ gap: m.gap, grip: m.grip, fuel: m.fuel, ostroga: m.spur, chain: m.chain }, sekundyDoUderzenia); w.krok(p.chwyt, dt);

## Próba

Czy wskaźnik jest na ekranie zawsze wtedy, gdy trzeba, i nigdy wtedy, gdy nie trzeba?

| Miara | zwykła wersja (wszystko zawsze) | dziś w grze | dwie sekundy po każdej zmianie | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| chwile bez potrzeby, w których wskaźnik i tak widać (%) | 100 | 83,5 | 56 | 15,5 | < 20 |
| chwile potrzeby, w których wskaźnik widać (%) | 100 | 47,4 | 81,5 | 99,5 | > 97 |
| pojawienia wszystkich wskaźników na minutę | 1 | 0,78 | 25,2 | 9,1 | < 12 |
| część jazdy z zupełnie czystym kadrem (%) | 0 | 0 | 0,82 | 17,4 |  |
| najkrótsze pojawienie (s) | null | null | 2 | 2,6 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-pojawianie-i-znikanie`.

## Odrzucone

Pełny bursztyn pokazywany stale: 21 zamiast 15% zbędnego czasu, bo dobry gracz ma go pełno.

## Odbiór

- [ ] Przed każdym taranowaniem gracz widzi, ile ma chwytu.
- [ ] W spokojnej chwili na ekranie nie ma ani jednego wskaźnika.
- [ ] Nic nie pojawia się na krócej niż dwie sekundy.

## Granice

Potrzebę określa ta sama osoba, która pisze przepis: próba sprawdza zgodność z nią, a nie zdanie graczy. W pierwszym akcie nowemu graczowi zostaw oba paski na stałe.

## Źródło

[Z] dwa przejazdy po 229 s: zbędna obecność 100 → 84 (dziś) → 56 → 16%, chwile potrzeby 100 → 47 (seria nie ma wskaźnika) → 82 → 99,5%, pojawienia na minutę 1 → 1 → 25 → 9, czysty kadr 0 → 0 → 1 → 17% jazdy przy 35% możliwych.
