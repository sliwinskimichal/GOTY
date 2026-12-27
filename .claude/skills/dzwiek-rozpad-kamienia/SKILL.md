---
name: dzwiek-rozpad-kamienia
description: "Walący się kamień z setek osobnych uderzeń: rzadkie wielkie bryły, gęste okruchy i kamyki spadające na końcu. Sięgnij, gdy wali się ściana, posąg, skała albo sypie się gruz."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kamień, który się wali

## Problem

Zanikający szum to wodospad. Nie słychać, że spadają rzeczy o różnej wielkości.

## Przepis

1. Losuj 900 brył o masie z rozkładu potęgowego (wykładnik −1,25).
2. Wysokość tonu 1500 / ∛masa, siła masa^0,36, wybrzmienie rośnie z wielkością.
3. Duże spadają na początku, okruchy długo po nich. 12% brył rozrzuć równo po 70% czasu.
4. Każda bryła ma cztery niestrojne drgania i trzask 2,5 ms.
5. Pod spodem ciemny pomruk, na wierzchu cichy pył.

## Kod

`rozpad({sek, ile, z, najwieksza})` z [kod.mjs](kod.mjs). Mur: 600 brył, 2,5 s. Kolos: 1400 brył, 6 s.

## Próba

Czy po głównym huku słychać jeszcze pojedyncze spadające kamienie?

| Miara | zanikający szum | przepis | Warunek |
|---|--:|--:|---|
| pojedyncze kamienie słyszalne w ogonie (na sekundę) | 0,5 | 3,5 | > 3 |
| udział najsłabszego z czterech pasm (%) | 0,048 | 7,4 | > 3 |
| strata na telefonie (dB) | 6,6 | 1,9 | < 6 |
| spadek od huku do końca (dB) | 21,1 | 18,2 | > 10 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-rozpad-kamienia`.

## Odrzucone

Szum przez filtr z zanikiem: w ogonie 0,5 wyraźnego uderzenia na sekundę, przepis 3,5.

## Odbiór

- [ ] po dwóch sekundach nadal słychać pojedyncze kamienie
- [ ] każde z czterech pasm ma ponad 3% energii

## Granice

Liczenie ok. 1 s: przygotuj przy wczytywaniu, po dwa warianty. Pierwszy huk dołóż z `dzwiek-warstwy-uderzenia`.

## Źródło

Podział na rozkład zdarzeń, model uderzenia i krzywe: N. Fournel (GDC 2011) **[K]**. Liczby własne **[Z]**.
