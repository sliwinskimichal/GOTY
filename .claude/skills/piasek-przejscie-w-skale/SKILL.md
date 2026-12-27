---
name: piasek-przejscie-w-skale
description: Piasek zasypuje skałę od szczelin, a grzbiety wystają do końca. Sięgnij, gdy skała, ruina albo droga styka się z piaskiem i widać półprzezroczystą mgiełkę lub ostrą linię przecięcia.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Przejście w skałę

## Problem

Mieszanie dwóch materiałów według odległości daje strefę „pół piasku, pół skały”, której w naturze nie ma.

## Przepis

1. Traktuj ilość piasku jak poziom wody. Porównaj go z wysokością skały w tym miejscu i zostaw wąskie przejście .09.
2. Powierzchnia to wyższa z dwóch wysokości, z lekkim zaokrągleniem na styku. Normalną licz z tej wspólnej powierzchni.
3. Na poziomych półkach skały dodaj cienki pył, do 45% krycia.
4. Poziom piasku zmieniaj szumem i kierunkiem wiatru, nie samą odległością.

## Kod

`zasypana(poziom, wysokośćSkały, N.y, rzeźbaWMetrach)` z [kod.mjs](kod.mjs) zwraca udział piasku i wysokość.

## Próba

Czy piasek wchodzi najpierw w szczeliny skały, a nie nakłada się na nią jak półprzezroczysta mgła?

| Miara | zwykłe mieszanie | przepis | Warunek |
|---|--:|--:|---|
| zgodność piasku z zagłębieniami (%) | −9,9 | 77,6 | > 60 |
| półprzezroczyste punkty w strefie przejścia (%) | 100 | 10 | < 35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-przejscie-w-skale`. Po prawej skała wynurza się z piasku jak wyspy, a w szczelinach leżą jęzory. Po lewej skała jest jakby posypana mąką.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Szersze przejście (.25): wraca mgiełka.

## Odbiór

- [ ] piasek leży w zagłębieniach, zgodność powyżej 60%
- [ ] półprzezroczystych punktów w strefie przejścia mniej niż 35%

## Granice

Potrzebna mapa wysokości skały. Dla siatek trójwymiarowych weź wypieczone zagłębienia (AO) i odległość od terenu.

## Źródło

Mieszanie według wysokości to znana technika **[S]**, barwa piasku u podstawy obiektów: 80.lv **[K]**. Liczby własne **[Z]**.
