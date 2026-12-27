---
name: dzwiek-glosnosc-docelowa
description: Doprowadzenie nagrania lub całego miksu do ustalonej głośności bez przesteru. Sięgnij, gdy kończysz brzmienie, muzykę albo miks i trzeba je zrównać z resztą.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: stabilnosc
  sprawdzony: 2026-12-27
---

# Głośność docelowa

## Problem

Wyrównanie do szczytu niczego nie wyrównuje: cztery miejsca gry różnią się wtedy o 9,5 LU.

## Przepis

1. Zmierz głośność programem (`dzwiek-pomiar-telefonu`), nie szczyt.
2. Cel: −17 LUFS na telefon, −24 na telewizor.
3. Wzmocnij, przepuść przez ogranicznik z sufitem −1,5 dB, zmierz jeszcze raz.
4. Powtórz najwyżej trzy razy. Zwykle wystarcza druga poprawka.

## Kod

`wyrownaj(L, R, cel, szczyt)` z [kod.mjs](kod.mjs), zwraca nagranie i użyte wzmocnienie.

## Próba

Czy cztery bardzo różne miejsca gry wychodzą z tą samą głośnością?

| Miara | wyrównanie do szczytu | przepis | Warunek |
|---|--:|--:|---|
| największe odejście od −17 LUFS (LU) | 6,4 | 0,17 | < 0,7 |
| szczyt (dBFS) | −1,5 | −1,5 | < −1 |
| różnica między najgłośniejszym a najcichszym (LU) | 9,5 | 0,28 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-glosnosc-docelowa`.

## Odrzucone

Wyrównanie do szczytu −1,5 dB: odejście od celu do 6,4 LU.

## Odbiór

- [ ] odejście od celu poniżej 0,7 LU
- [ ] szczyt poniżej −1 dBFS

## Granice

Stosuj do całych scen i gotowych plików. Pojedyncze efekty mają różnić się głośnością i ich proporcje ustala miks.

## Źródło

−18 ±2 LUFS na telefon, −24 na telewizor: awesome-gamedev-agent-skills (Apache-2.0) **[K]**; norma EBU R128 **[S]**. Pomiar własny **[Z]**.
