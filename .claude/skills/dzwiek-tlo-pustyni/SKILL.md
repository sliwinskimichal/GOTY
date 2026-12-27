---
name: dzwiek-tlo-pustyni
description: Długie, żywe tło cichego miejsca bez słyszalnej pętli. Sięgnij, gdy gra ma spokojny odcinek, menu albo otoczenie, które nie może być zupełną ciszą.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Cisza, która żyje

## Problem

Zapętlony szum zdradza się po dwóch powtórzeniach, a zupełna cisza brzmi jak awaria.

## Przepis

1. Daleki wiatr, którego siła idzie za kwadratem powolnej fali (0,11 i 0,29 Hz).
2. Szept piasku pojawia się z opóźnieniem 0,8 s po podmuchu, tylko w silniejszych.
3. Pomruk wydmy co kilkadziesiąt sekund, poniżej połowy czasu cisza.
4. Pęknięcie kamienia co 7–20 s, bardzo ciche.
5. Całość ok. −40 LUFS, czyli ok. 23 dB poniżej szczytu gry.

## Kod

`tlo(sekundy, ziarno, {glos, ton})` z [kod.mjs](kod.mjs). Policz 60 s albo steruj tymi samymi falami na żywo.

## Próba

Czy minuta ciszy na pustyni żyje i nie zdradza pętli?

| Miara | zapętlony szum 4 s | przepis | Warunek |
|---|--:|--:|---|
| powtarzalność (1 = pętla) | 1 | 0,45 | < 0,6 |
| wahania głośności (dB) | 4,9 | 3,4 | > 2,5 |
| głośność (LUFS) | −48 | −40,1 | < −34 |
| zmienność barwy (%) | 7,1 | 76,2 | > 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-tlo-pustyni`.

## Odrzucone

Pętla 4 s: powtarzalność 1,0; przepis 0,45. Jedna powolna fala zamiast dwóch: 0,61.

## Odbiór

- [ ] powtarzalność poniżej 0,6 w minucie
- [ ] głośność waha się o ponad 2,5 dB

## Granice

Minuta stereo to ok. 10 MB w pamięci po rozpakowaniu. Na telefonie lepiej liczyć na żywo z bufora szumu.

## Źródło

Mało tożsamości i otoczenie jako orkiestra: M. S. Andersen (Limbo) **[K]**. Liczby własne **[Z]**.
