---
name: dzwiek-pauza-bez-trzasku
description: Pauza, wyciszenie i wyjście z karty bez strzału w głośniku. Sięgnij, gdy gra ma pauzę, przycisk wyciszenia albo chowa się do tła.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: stabilnosc
  sprawdzony: 2026-12-27
---

# Pauza bez trzasku

## Problem

Nagłe wyciszenie urywa falę w dowolnym miejscu. Skok jest 75 razy większy niż przy zwykłym graniu i słychać go jako trzask.

## Przepis

1. Zapisz obecną wartość (`setValueAtTime`), zjedź liniowo do zera w 180 ms.
2. Po 210 ms uśpij kontekst (`suspend`).
3. Powrót odwrotnie: najpierw `resume`, potem narastanie 260 ms.
4. Ta sama funkcja obsługuje `visibilitychange`.

## Kod

`pauza(ctx, szyna)` i `wznow(ctx, szyna)` z [kod.mjs](kod.mjs).

## Próba

Czy pauza nie strzela w głośniku?

| Miara | nagłe wyciszenie | przepis | Warunek |
|---|--:|--:|---|
| największy skok fali względem zwykłego grania (razy) | 75 | 1 | < 1,2 |
| czas do ciszy (ms) | 2 | 180 | < 260 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-pauza-bez-trzasku`.

## Odrzucone

Ustawienie głośności na zero w jednej chwili.

## Odbiór

- [ ] największy skok fali nie większy niż 1,2 zwykłego
- [ ] cisza najpóźniej po 260 ms

## Granice

Niektóre telefony usypiają kartę szybciej niż 180 ms. Wtedy trzask może się zdarzyć i nie da się go usunąć z poziomu strony.

## Źródło

Kolejność ściszenia i uśpienia: Versant (MIT) **[K]**. Pomiar własny **[Z]**.
