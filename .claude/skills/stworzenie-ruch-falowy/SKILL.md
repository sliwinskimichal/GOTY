---
name: stworzenie-ruch-falowy
description: Długie ciało płynie po śladzie głowy, gnie się w łuk zamiast łamać, a jego falowanie jest zaczepione w ziemi. Sięgnij, gdy wąż, smok, pociąg lub czerw ślizga się bokiem, ścina zakręty albo łamie się przy lądowaniu.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: wycinek, rozgrywka
  sprawdzony: 2026-12-27
---

# Ruch falowy

## Problem

Fala liczona z czasu przesuwa ciało w bok po piasku, a po skoku tor głowy ma ostry kant, który biegnie potem przez całe 132 m jak złamanie: 11,6° na metr.

## Przepis

1. Głowa zapisuje swój tor co 0,75 m drogi, nie co klatkę (`Slad.zapisz`).
2. Segment czyta miejsce w swojej odległości od głowy (`czytaj`). Krzywa idzie przez cztery sąsiednie próbki, więc na ich złączach nie ma załamań.
3. Ciało bierze średnią z 10 m toru (`gladko`). Kant zamienia się w łuk tej długości. Suma narastająca sprawia, że długość okna nic nie kosztuje.
4. Falowanie na boki licz z miejsca na torze: `droga − d`, nigdy z czasu. Litera S leży wtedy nieruchomo w piasku, a gdy stwór staje, staje i ona.
5. Falowanie zaczynaj za jeźdźcem i kamerą, od 34 m.
6. Na starcie, po odrodzeniu i po każdym przeniesieniu ułóż za głową prosty tor (`rozbieg`). Bez tego przez pierwsze trzy sekundy ogon rozciąga się ponad czterokrotnie.

## Kod

slad.zapisz(x, y, z); const p = slad.gladko(d); p[0] += falowanie(d, slad.droga);

## Próba

Czy długie ciało płynie po swoim śladzie, bez ślizgania i łamania?

| Miara | fala liczona z czasu (dziś w grze) | wagony na dyszlach | przepis | Warunek |
|---|--:|--:|--:|---|
| ruch bokiem wobec prędkości jazdy, średnio na całym ciele (%) | 2,7 | 0,17 | 1,1 | < 3 |
| największe załamanie osi za karkiem (99,9 percentyla) (°/m) | 11,6 | 1,6 | 3,8 | < 4 |
| odejście ogona od śladu głowy (m) | 1,4 | 2,7 | 1,6 | < 3 |
| wygięcie w literę S (m) | 1,3 | 0,84 | 1,5 | > 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-ruch-falowy`.

## Odrzucone

Wagony na dyszlach (każdy segment ciągnie następny): najmniej ślizgu, 0,2%, ale ogon ścina zakręty o 2,7 m i wjeżdża w to, co głowa ominęła. Średnia z pięciu punktów zamiast z całego odcinka: jeden kant zmienia się w pięć mniejszych, wciąż widocznych.

## Odbiór

- [ ] Zatrzymany stwór nie faluje na boki.
- [ ] Po ostrym lądowaniu przez ciało biegnie łuk, a nie złamanie.
- [ ] Ogon mija przeszkodę tą samą drogą co głowa.
- [ ] W pierwszej sekundzie po starcie ciało ma pełną, zwykłą długość.

## Granice

Średnia odsuwa ciało od śladu głowy najwyżej o 1,7 m, i to tylko na kantach. Kolizje licz z dokładnego toru (`czytaj`), a `gladko` zostaw dla obrazu. Bieg wstecz nie jest obsłużony.

## Źródło

[Z] prawdziwy przejazd bota, 50 s: ruch bokiem 2,7 → 1,1% prędkości; załamanie za karkiem 11,6 → 3,8°/m; ogon od śladu głowy 1,6 m; litera S 1,5 m. Próba całego czerwia: długość ciała na starcie +430% bez rozbiegu, od −0,7 do 1,4% z rozbiegiem. [K] zapis toru i falowanie głową: snakey-locomotion, erg-sandboard (MIT).
