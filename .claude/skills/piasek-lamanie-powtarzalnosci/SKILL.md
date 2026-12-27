---
name: piasek-lamanie-powtarzalnosci
description: Tekstura kafelkowana na dużej powierzchni bez widocznego powtarzania, trzema odczytami i z zachowanym kontrastem. Sięgnij, gdy z góry lub w oddali widać siatkę powtarzających się plam.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Łamanie powtarzalności

## Problem

Jedna wyraźna plama w kaflu zamienia pustynię w tapetę. Dokładanie drugiej tekstury tylko przesuwa problem.

## Przepis

1. Podziel płaszczyznę na trójkąty. Każdy wierzchołek losuje własne przesunięcie wycinka tekstury.
2. Zmieszaj trzy wycinki wagami podniesionymi do trzeciej potęgi.
3. Odejmij średnią barwę kafla (najmniejsza mipmapa), a po zmieszaniu podziel przez pierwiastek z sumy kwadratów wag. To przywraca kontrast.
4. Pochodne podaj jawnie (`textureGrad`), inaczej na granicach trójkątów pojawią się kreski.

## Kod

`bezWzoru(tekstura, uv)` z [kod.mjs](kod.mjs). Tekstura musi mieć mipmapy.

## Próba

Czy na dużej powierzchni widać powtarzający się kafel?

| Miara | zwykły kafel | przepis | Warunek |
|---|--:|--:|---|
| zgodność z sąsiednim kaflem (%) | 100 | 2,5 | < 25 |
| zachowany kontrast (%) | 100 | 96,2 | > 85 |
| zmiana średniej jasności (%) | 0 | 0,16 | < 2 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-lamanie-powtarzalnosci`. Po lewej rzędy ciemnych plam aż po horyzont. Po prawej ani jednego powtórzenia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Mieszanie bez przywracania kontrastu: obraz robi się mdły tam, gdzie spotykają się trzy wycinki.

## Odbiór

- [ ] zgodność z sąsiednim kaflem poniżej 25%
- [ ] kontrast co najmniej 85%
- [ ] średnia jasność bez zmian

## Granice

Nie nadaje się do wzorów z kierunkiem i strukturą: cegieł, napisów, zmarszczek. Dla map normalnych licz na nachyleniach, nie na kolorach. Koszt: trzy odczyty zamiast jednego.

## Źródło

Heitz i Neyret 2018, Mikkelsen 2022 **[S]**. Uproszczenie i liczby własne **[Z]**.
