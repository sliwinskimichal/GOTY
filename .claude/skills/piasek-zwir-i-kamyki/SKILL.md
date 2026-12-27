---
name: piasek-zwir-i-kamyki
description: Kamienie i żwir w czterech wielkościach, w skupiskach, graniaste i częściowo zakopane, po jednym zapytaniu na wielkość. Sięgnij, gdy piasek jest pusty z bliska, brakuje skali albo trzeba pokazać podłoże kamieniste.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Żwir i kamyki

## Problem

Jednakowe kamyki w równych odstępach wyglądają jak groszek na obrusie i nie dają skali.

## Przepis

1. Cztery obrócone siatki, każda o 54% drobniejsza. W komórce najwyżej jeden kamień, zmieszczony cały, więc wystarczy jedno sprawdzenie.
2. Szansa na kamień z jednego wspólnego szumu: żwir zbiera się wokół głazów, a obok jest czysto.
3. Promień z kwadratu losowej liczby: dużo małych, mało dużych.
4. Obrys pofalowany trzema i pięcioma kątami, wierzch ścięty i pochylony, 16% promienia pod ziemią.
5. Ciemny styk wokół kamienia do 1,6 promienia.

## Kod

`kamyki(p, ile)` z [kod.mjs](kod.mjs) zwraca wysokość, cień styku i odcień.

## Próba

Czy kamienie mają różne wielkości i leżą w skupiskach, a nie równo jak kropki?

| Miara | równa siatka półkul | przepis | Warunek |
|---|--:|--:|---|
| największe względem typowych (×) | 1 | 5,5 | > 3 |
| zróżnicowanie zagęszczenia | 0,27 | 0,86 | > 0,6 |
| kamieni na metr kwadratowy | 4,8 | 26,7 |  |
| największy promień (cm) | 8,2 | 37,1 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-zwir-i-kamyki`. Po prawej kamieniste pole z kilkoma głazami i drobnicą w ich cieniu, jak na zdjęciu z Sahary. Po lewej jajka na tacy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Równe prawdopodobieństwo w każdej komórce: zróżnicowanie zagęszczenia tylko 0,27.

## Odbiór

- [ ] największe co najmniej trzy razy większe od typowych
- [ ] zróżnicowanie zagęszczenia powyżej 0,6
- [ ] są miejsca zupełnie puste

## Granice

To rzeźba w shaderze lub upieczonej mapie wysokości. Głazy powyżej 40 cm rób jako siatki. Na torze jazdy zostaw tylko drobne, żeby nie udawały przeszkód.

## Źródło

Duże, średnie i małe kształty oraz skupiska: rozdziały 02 i 04 **[K]**. Wzór i liczby własne **[Z]**.
