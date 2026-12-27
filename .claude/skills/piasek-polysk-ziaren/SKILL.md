---
name: piasek-polysk-ziaren
description: Pojedyncze iskrzące ziarna piasku, których na ekranie jest tyle samo z bliska i z daleka i które nie migoczą. Sięgnij, gdy piasek, śnieg, szron albo sól ma mienić się w słońcu bez białego szumu.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Iskry ziaren

## Problem

Lusterka w stałej siatce z bliska są za rzadkie, z daleka mniejsze od piksela, więc raz ich nie ma, a raz ekran szumi.

## Przepis

1. Bok komórki to sześć pikseli zmierzonych na ziemi, zaokrąglony do potęgi dwójki. Dwa sąsiednie poziomy naraz.
2. Przy zmianie poziomu każde ziarno gaśnie we własnym momencie. Wspólne przygasanie wszystkich widać jako pulsowanie.
3. Ziarno rysuj w pikselach ekranu (promień ok. 1,2), nie w centymetrach.
4. Lusterka mają szeroki rozrzut z długim ogonem. Świeci to, które odbija słońce do oka z dokładnością ok. 13°, dzięki temu iskra żyje, gdy kamera się przesuwa.
5. Zero w cieniu i przy świetle ślizgowym poniżej 5°.

## Kod

`iskry(p, śladPiksela, N, doKamery, doSłońca, cień)` z [kod.mjs](kod.mjs). Ślad z `piasek-zanikanie-zmarszczek`. Barwę (6, 4.6, 3) mnóż przez 0,4–0,6.

## Próba

Czy iskier jest tyle samo z bliska i z daleka, czy nie migoczą i czy znikają w cieniu?

| Miara | stała siatka 5 cm | przepis | Warunek |
|---|--:|--:|---|
| gęstość iskier: najgęściej względem najrzadziej (×) | 3,9 | 2,6 | < 3 |
| wahanie jasności między klatkami (%) | 94,2 | 6,1 | < 30 |
| iskry na 1000 punktów ekranu | 0,039 | 1,2 | > 0,8 |
| iskry w cieniu | 37 | 0 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-polysk-ziaren`. Po prawej równomierna garść iskier, gęstsza w stronę słońca, a prostokąt cienia jest pusty. Po lewej iskry świecą także w cieniu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wąski rozrzut lusterek: iskry tylko w jednej plamie. Przygasanie całych poziomów: gęstość skakała pięciokrotnie.

## Odbiór

- [ ] gęstość w trzech odległościach różni się mniej niż trzykrotnie
- [ ] jasność między klatkami waha się o mniej niż 30%
- [ ] zero iskier w cieniu

## Granice

Bez rozbłysku w obrazie końcowym iskra to jasny punkt, z rozbłyskiem gwiazdka. Przy skali obrazu poniżej 0,75 zmniejsz siłę o połowę.

## Źródło

Iskry w Journey (losowe normalne ziaren) **[S]**, reguła komórek zależnych od piksela: rozdział 04. Liczby własne **[Z]**.
