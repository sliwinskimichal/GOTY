---
name: piasek-pelzajacy-pyl
description: Węże pyłu sunące tuż nad piaskiem z prędkością wiatru, w trzech cienkich warstwach. Sięgnij, gdy ziemia ma pokazywać wiatr, narastającą burzę albo prędkość jazdy.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Pełzający pył

## Problem

Przesuwany szum daje na ziemi plamy jak cienie chmur. Płyną one nie tam, dokąd wieje.

## Przepis

1. Układ jedzie z wiatrem. Wzór rozciągnij jedenastokrotnie wzdłuż wiatru i wygnij torami o długości ok. 20 m.
2. Porywy: osobny, jeszcze dłuższy szum. Między porywami piasek ma być czysty.
3. Trzy warstwy 6, 18 i 36 cm nad ziemią, przesunięte zgodnie z kątem patrzenia i jadące 0,8, 1 i 1,12 prędkości wiatru.
4. Krycie najwyżej 40%, w cieniu trzy razy mniej. Pod słońce jaśniej.
5. Nie rysuj na stoku zawietrznym: tam wiatr nie dochodzi.

## Kod

`pyl()` i `pylWarstwy(p, doKamery, wiatr, czas, prędkość)` z [kod.mjs](kod.mjs).

## Próba

Czy pył pełznie długimi wężami z prędkością wiatru?

| Miara | przesuwany szum | przepis | Warunek |
|---|--:|--:|---|
| długość smugi względem szerokości (×) | 1 | 8,6 | > 4 |
| błąd prędkości względem wiatru (%) | 106 | 0 | < 10 |
| pokrycie ziemi (%) | 22,5 | 9,9 | < 45 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-pelzajacy-pyl`. Po prawej jasne wstęgi biegną w jednym kierunku i nadają kadrowi pęd. Po lewej białe plamy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Krycie 55% bez osłabienia w cieniu: w próbie „cały piasek” wyglądało jak namalowane pasy na drodze.

## Odbiór

- [ ] smuga co najmniej cztery razy dłuższa niż szersza
- [ ] prędkość zgodna z wiatrem do 10%
- [ ] pokrycie poniżej 45%

## Granice

Trzy warstwy to 18 odczytów szumu na punkt. Na słabym telefonie zostaw jedną. Wokół dużych przeszkód wiatr skręca, a ten przepis tego nie robi.

## Źródło

Węże pyłu nad piaskiem: rozdział 04 i 80.lv **[K]**. Liczby własne **[Z]**.
