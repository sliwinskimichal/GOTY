---
name: muzyka-motyw-przewodni
description: Pięć nut, które poznaje się po dwóch sekundach, i przepis na ich odmiany. Sięgnij, gdy gra ma mieć rozpoznawalny temat albo każda scena brzmi jak z innej gry.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: wycinek
  sprawdzony: 2026-12-27
---

# Motyw przewodni

## Problem

Długa melodia krocząca po skali ginie wśród innych: w próbie myliła się z 36 obcymi melodiami na 400.

## Przepis

1. Pięć nut: krótko tonika, długo stopień niżej, wielki skok w górę o kwintę z sekundą, westchnienie w górę i z powrotem. Stopnie 0, −1, 4, 5, 4.
2. Zakończenie na kwincie to pytanie. Odpowiedź kończy się na tonice.
3. Dokładnie jeden duży skok i nietypowy rytm: 0,5 + 1,5 + 1 + 1 + 2.
4. Odmiany: dwa razy wolniej, dwa razy szybciej, wyżej, z ozdobnikami, tylko początek.
5. Pełny motyw najwyżej pięć razy w całej grze. W pozostałych miejscach sam początek.

## Kod

`MOTYW` i `PRZEKSZTALCENIA` z [kod.mjs](kod.mjs). `podobienstwo(A, B)` mówi, czy nowy pomysł nie jest zbyt bliski staremu.

## Próba

Czy po dwóch sekundach wiadomo, że to ten motyw, a nie jedna z 400 obcych melodii?

| Miara | szesnaście nut wspinania się po skali | przepis: pięć nut z jednym skokiem | Warunek |
|---|--:|--:|---|
| obce melodie mylone z motywem po 2 s (z 400) | 36 | 1 | < 8 |
| zapas rozpoznania po zmianie tempa, wysokości i ozdobach | 0,77 | 0,86 | > 0,25 |
| liczba nut | 16 | 5 | < 7 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-motyw-przewodni`.

## Odrzucone

Pierwsza wersja (0, 4, 3, 1, 0): mylona z 11 melodiami. Lepszą znalazło przeszukanie kilku tysięcy układów pięciu nut.

## Odbiór

- [ ] po dwóch sekundach mniej niż 8 podobnych melodii na 400
- [ ] po zmianie tempa i ozdobach nadal najbliżej siebie

## Granice

Miara mówi o rozpoznawalności, a nie o urodzie. Urodę ocenia człowiek.

## Źródło

Pomiar własny **[Z]**. Kilka nut zamiast tematu: M. S. Andersen (Limbo) i G. Whitmore **[K]**.
