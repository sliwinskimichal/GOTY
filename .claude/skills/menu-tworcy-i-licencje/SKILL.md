---
name: menu-tworcy-i-licencje
description: Jedna tabela cudzych rzeczy, z której powstaje ekran „Twórcy”, treść licencji i kontrola zatrzymująca grę z brakami. Sięgnij, gdy do gry trafia cudzy krój pisma, tekstura, dźwięk, model albo kod.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, wydanie
  sprawdzony: 2026-12-28
---

# Twórcy i licencje

## Problem

Kroje pisma w grze są na licencji, która każe dołączyć prawa autorskie i treść licencji. Dziś leżą one tylko w repozytorium, a gracz ich nie zobaczy. Jedna linia z podziękowaniem spełnia 15% warunków.

## Przepis

1. Każdą cudzą rzecz wpisz do tabeli w dniu, w którym trafia do projektu: nazwa, autor, licencja, źródło, co zmieniono, pliki.
2. Przy składaniu gry wołaj `braki(zasoby)` i `nieopisane(pliki, zasoby, wlasne)`. Niepusta lista zatrzymuje składanie.
3. Licencje z listy `STOP` (zakaz zarobku, zakaz przeróbek, wymóg tej samej licencji, brak licencji) wymagają decyzji osoby prowadzącej projekt.
4. Ekran „Twórcy” otwiera się z tytułu: najpierw ludzie, potem licencje.
5. Treść licencji pokaż raz, nawet gdy dotyczy pięciu rzeczy, zwiniętą pod nagłówkiem.

## Kod

const z = braki(zasoby); if (z.length) throw new Error(z.join('\n')); el.innerHTML = tworcy(zasoby);

## Próba

Czy gracz może w grze przeczytać, czyje są cudze kroje, tekstury i kod, i czy brak podpisu zatrzyma składanie gry?

| Miara | zwykła wersja | jedna linia z podziękowaniem | przepis | Warunek |
|---|--:|--:|--:|---|
| spełnione warunki licencji w tym, co gracz widzi w grze (%) | 0 | 15,4 | 100 | > 99,9 |
| dotknięć od tytułu do listy | null | 2 | 2 |  |
| dodatkowa waga po spakowaniu (KB) | 0 | 0,23 | 2,7 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-tworcy-i-licencje`. Ekran na ciemnym tle: cztery nagłówki (kroje, tekstury, kod, dźwięk), pod nimi nazwy z autorem i licencją, na dole dwie zwinięte treści licencji. Lista jest przykładowa.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna linia z nazwiskami: brakuje adresów, informacji o zmianach i treści licencji.

## Odbiór

- [ ] `braki` i `nieopisane` zwracają puste listy.
- [ ] Od tytułu do listy są dwa dotknięcia.
- [ ] Treść licencji daje się przeczytać bez wychodzenia z gry.

## Granice

To pomoc przy pracy, a nie porada prawna. Tabela `WYMAGA` to skrót, rozstrzyga tekst licencji dołączony do zasobu. W próbie prawdziwe są tylko dwa kroje, pięć pozostałych pozycji to przykład.

## Źródło

[Z] spełnione warunki 0 → 15 → 100% na siedmiu zasobach, waga 2,7 KB po spakowaniu. [S] kroje w programie: FAQ licencji OFL, openfontlicense.org.
