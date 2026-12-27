---
name: dzwiek-beben-blona
description: Bęben z prawdziwych drgań okrągłej skóry, w którym środek i obręcz brzmią inaczej. Sięgnij, gdy potrzebny jest bęben ramowy, kocioł, serce olbrzyma albo głuche uderzenie w pusty korpus.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Bęben z drgającej skóry

## Problem

Sinus z opadającą głośnością to jeden dźwięk. Nie da się na nim zagrać rytmu z mocnym środkiem i suchą obręczą.

## Przepis

1. Dwanaście drgań o proporcjach miejsc zerowych funkcji Bessela (1; 1,59; 2,14; 2,30…).
2. Siła każdego drgania to wartość jego kształtu w miejscu uderzenia. `poz` 0,08 to środek, 0,85 to obręcz.
3. Wyższe drgania gasną szybciej: czas / proporcja^1,05.
4. Strój opada po uderzeniu o 10–40% w 45 ms.
5. Krótki szum pałki 14 ms i lekkie nasycenie.

## Kod

`beben(Hz, sekundy, {poz, wyb, op, sz, sk})` z [kod.mjs](kod.mjs). Ramowy: 118 Hz, wyb 0,2. Serce: 52 Hz, wyb 0,42, op 0,3.

## Próba

Czy uderzenie w środek i przy obręczy brzmi inaczej, jak na prawdziwym bębnie?

| Miara | sinus z opadającą głośnością | przepis | Warunek |
|---|--:|--:|---|
| jasność: obręcz do środka (razy) | 1 | 1,7 | > 1,3 |
| liczba wyraźnych drgań skóry | 1 | 10 | > 3,5 |
| strata na telefonie (118 Hz) (dB) | 23,5 | 3,9 | < 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-beben-blona`.

## Odrzucone

Siły drgań wpisane na oko: obręcz była jaśniejsza od środka tylko 1,3 raza. Kształt skóry dał 1,7.

## Odbiór

- [ ] obręcz jaśniejsza od środka co najmniej 1,3 raza
- [ ] poniżej 100 Hz użyty także `dzwiek-bas-na-telefonie`

## Granice

Nie ma pudła i nie ma drugiej skóry. Do wielkiego kotła dołóż `dzwiek-poglos-skaly`.

## Źródło

Drgania błony kołowej, podręcznikowe **[S]**. Pomiar własny **[Z]**.
