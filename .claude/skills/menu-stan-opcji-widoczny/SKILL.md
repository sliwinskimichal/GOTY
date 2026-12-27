---
name: menu-stan-opcji-widoczny
description: Wiersz ustawień, w którym oba stany są nazwane, a wybrany ma pełne tło, pogrubienie i haczyk, także przy opcji „Auto”. Sięgnij, gdy nie wiadomo, czy przełącznik jest włączony, albo gdy wybór automatu ma być widoczny.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Widoczny stan opcji

## Problem

Przełącznik mówi tylko miejscem gałki i barwą, więc trzeba wiedzieć, która strona znaczy „włączone”. Napis „Wyłącz” na przycisku nazywa czynność, a nie stan. To, co wybrał automat, stoi dziś osobno, małą szarą linią, której nikt nie czyta.

## Przepis

1. Wypisz wszystkie wartości obok siebie, także przy zwykłym „Wył.” i „Wł.”.
2. Wybranej daj cztery znaki naraz: miejsce, pełne tło, pogrubienie i haczyk.
3. Wynik automatu wpisz w ten sam przycisk: „Auto”, a pod spodem „teraz: ładny”.
4. Zarezerwuj miejsce na pogrubiony napis, żeby przy zmianie nic nie skakało. Robi to `::after`.
5. Zmiana działa od razu. Nie dawaj „Zapisz”.
6. Dla czytnika ekranu i klawiatury to grupa wyboru: jedno miejsce w kolejności, a w środku strzałki.

## Kod

el.innerHTML = opcja({ id: 'obraz', nazwa: 'Obraz', wartosci: [['auto', 'Auto'], ['0', 'Płynny'], ['1', 'Ładny']], stan: 'auto', auto: 'teraz: ładny' }); podlacz(el, (id, w) => ustaw(id, w));

## Próba

Czy jednym spojrzeniem widać, która opcja jest włączona, także bez barw?

| Miara | zwykła wersja | napis zmieniający treść | przepis | Warunek |
|---|--:|--:|--:|---|
| niezależne znaki stanu (miejsce, wypełnienie, nazwa stanu, haczyk) | 2 | 0 | 4 | > 2,5 |
| wysokość wiersza, przy której stan widać kątem oka (px CSS) | 8,9 | 31,8 | 4,2 | < 40 |
| to samo bez odróżniania czerwieni od zieleni (px CSS) | 8,9 | 31,8 | 4,2 |  |
| to samo w szarości (px CSS) | 8,9 | 31,8 | 4,2 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-stan-opcji-widoczny`. Muzyka włączona i wyłączona w trzech wersjach: pigułka z gałką, przycisk „Wyłącz” i „Włącz”, dwa nazwane pola z haczykiem. Na dole pole „Auto” z dopiskiem „teraz: ładny”.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jeden przycisk zmieniający napis: stan widać dopiero przy wierszu wysokim na 32 px, bo różni się tylko kilka liter, a do tego nie wiadomo, czy to stan, czy polecenie.

## Odbiór

- [ ] Na zrzucie w szarości widać, która wartość jest wybrana.
- [ ] Przełączenie nie przesuwa żadnego napisu.
- [ ] Przy „Auto” widać, co automat właśnie wybrał.

## Granice

Próba liczy, czy oko odróżni dwa stany, a nie czy ktoś zrozumie słowa. Przy więcej niż czterech wartościach wiersz nie mieści się na wąskim telefonie.

## Źródło

[Z] najmniejsza wysokość wiersza, przy której widać stan: 8,9 → 31,8 → 4,2 px, tak samo bez odróżniania czerwieni od zieleni i w szarości. [S] napis przełącznika mylony ze stanem albo z czynnością: Nielsen Norman Group, „Toggle-Switch Guidelines”.
