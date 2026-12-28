---
name: menu-przejscia-ekranow
description: Zmiana ekranów menu, w której scena się nie przerywa, główny przycisk stoi zawsze w tym samym miejscu, a szybkie drugie stuknięcie niczego nie uruchamia. Sięgnij, gdy menu miga, każdy ekran ma przycisk gdzie indziej albo podwójne stuknięcie przeskakuje przez dwa ekrany.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: szlif
  sprawdzony: 2026-12-28
---

# Przejścia ekranów

## Problem

Dziś główny przycisk przeskakuje między ekranami o 402 px, powrót na tytuł idzie przez 0,4 s czerni, a co czwarte szybkie drugie stuknięcie trafia w coś na nowym ekranie.

## Przepis

1. Jedna linia dla głównego przycisku na wszystkich ekranach, także w poziomie. Reszta treści kończy się nad nią.
2. Cień pod treścią jest jeden. Przy zmianie ekranu przesuwa tylko górną krawędź.
3. Główny przycisk nie znika ani na klatkę, zmienia się tylko napis.
4. Stara treść gaśnie w 130 ms, nowa wchodzi w 220 ms, przesunięta o 14 px. W głąb od dołu, z powrotem od góry.
5. Stary ekran od razu przestaje przyjmować dotyk (`inert`), nowy od razu go przyjmuje. Gdy nie ma żadnego ekranu, warstwa menu przepuszcza dotyk do gry.
6. Wyjątek: stuknięcie w to samo miejsce w ciągu 0,32 s po zmianie przepada, bo było dla starego ekranu. Blokada łapie już przyłożenie palca, nie tylko kliknięcie.
7. Przy ograniczonym ruchu zostaje samo przenikanie, bez przesunięcia.

## Kod

const ek = new Ekrany(el); const s = ek.pokaz(html, { glowny: '.pz-dalej', glebiej: true }); podlacz(s, { dalej, akt, opcje, koniec });

## Próba

Czy ekrany menu przechodzą jeden w drugi tak, że palec i oko nie muszą niczego szukać?

| Miara | zwykła wersja | wjazd z boku, 0,3 s | przepis | Warunek |
|---|--:|--:|--:|---|
| skok głównego przycisku między ekranami (pion i poziom telefonu) (px CSS) | 402 | 55,8 | 0 | < 12 |
| drugie szybkie stuknięcie uruchamia coś na nowym ekranie (%) | 27,8 | 0 | 0 | < 1 |
| stuknięcie w główny przycisk pół sekundy po zmianie działa (%) | 100 | 100 | 100 | > 99 |
| najdłużej bez widocznego głównego przycisku (ms) | 390 | 0 | 0 | < 50 |
| największa zmiana obrazu w jednej klatce (% jasności) | 25,1 | 2,7 | 2,6 | < 5 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-przejscia-ekranow`. Cztery ekrany obok siebie: tytuł, ustawienia, pauza, wynik. Żółty przycisk leży we wszystkich na tej samej wysokości i ma tę samą wielkość, a treść rośnie od niego w górę.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wjazd całych ekranów z boku w 0,3 s: przycisk skacze o 56 px, a dotyk jest przez ten czas zablokowany. Przejście przez czerń: 0,4 s bez niczego do dotknięcia.

## Odbiór

- [ ] Od wyniku do tytułu i ustawień kciuk nie zmienia miejsca.
- [ ] Dwa szybkie stuknięcia w „Gotowe” nie zaczynają gry.
- [ ] Na nagraniu klatka po klatce nie ma ani jednej czarnej.

## Granice

Drugie stuknięcia sprawdzono po 70, 160 i 250 ms. Przy zmianie samej sceny (powrót z jazdy na tytuł) świat za menu też musi się zmienić bez cięcia, a tego ta próba nie obejmuje.

## Źródło

[Z] skok przycisku 402 → 56 → 0 px, przypadkowe drugie stuknięcie 28 → 0 → 0%, bez przycisku 390 → 0 → 0 ms, największa zmiana obrazu w klatce 25 → 2,7 → 2,6%.
