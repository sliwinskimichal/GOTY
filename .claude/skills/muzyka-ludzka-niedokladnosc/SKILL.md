---
name: muzyka-ludzka-niedokladnosc
description: Drobne przesunięcia i różnice siły, które zachowują się jak ręka muzyka. Sięgnij, gdy muzyka z kodu brzmi jak automat, zwłaszcza bębny i struny.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Ręka zamiast metronomu

## Problem

Równa siatka jest martwa. Losowanie każdej nuty osobno brzmi jak pijany bębniarz, bo sąsiednie nuty nie mają ze sobą nic wspólnego.

## Przepis

1. Zsumuj pięć losowań odświeżanych co 1, 2, 4, 8 i 16 nut. Powstaje szum 1/f.
2. Odejmij powolną średnią, żeby całość nie odpływała od rytmu.
3. Przeskaluj do ok. 8 ms rozrzutu, najwyżej 22 ms.
4. Nuty spóźnione graj odrobinę ciszej.

## Kod

`new Reka(los).nuta()` zwraca `{ms, sila}`; z [kod.mjs](kod.mjs). Osobny obiekt dla każdego muzyka.

## Próba

Czy odchyłki rytmu przypominają rękę muzyka, a nie losowanie?

| Miara | równo z siatką | każda nuta losowana osobno | przepis | Warunek |
|---|--:|--:|--:|---|
| podobieństwo sąsiednich odchyłek | 0 | 0,0027 | 0,58 | > 0,3 |
| rozrzut (ms) | 0 | 9 | 8,4 | > 5 |
| odpłynięcie od rytmu (średnia z 64 nut) (ms) | 0 | 2,5 | 4,3 | < 8 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-ludzka-niedokladnosc`.

## Odrzucone

Niezależne losowanie: podobieństwo sąsiednich odchyłek 0,003.

## Odbiór

- [ ] podobieństwo sąsiednich odchyłek powyżej 0,3
- [ ] średnia z 64 nut odpływa o mniej niż 8 ms

## Granice

Pierwsze uderzenie po ciszy i akcenty zostaw równo z siatką.

## Źródło

Odchyłki muzyków mają długą pamięć, badania z lat 2011–2014 **[S]**. Pomiar własny **[Z]**.
