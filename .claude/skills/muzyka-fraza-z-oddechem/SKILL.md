---
name: muzyka-fraza-z-oddechem
description: Melodia złożona z krótkich fraz, przerw i ozdobników, kończąca się na spokojnych stopniach. Sięgnij, gdy melodia brzmi jak ćwiczenie albo ma ją zaśpiewać flet, głos lub smyczek.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Fraza z oddechem

## Problem

Ciąg nut bez przerw nie ma początku ani końca, więc nie da się go zapamiętać.

## Przepis

1. Fraza to motyw, odpowiedź albo motyw wyżej. Najwyżej 4 s.
2. Po niej cisza równa 35–65% jej długości, do najbliższej połowy taktu.
3. Co czwarta fraza z ozdobnikami, co trzecia skrócona do czterech nut.
4. Ostatnia nuta na stopniu o napięciu do 0,2. Jeśli wypada inaczej, przesuń ją o jeden lub dwa stopnie.
5. Długie nuty dostają wibrato i czasem szybki dźwięk wyżej na początku.

## Kod

`melodia(ćwierćnuty, los, skala)` z [kod.mjs](kod.mjs).

## Próba

Czy melodia oddycha i czy frazy kończą się spokojnie?

| Miara | ciąg ósemek i ćwierćnut | przepis | Warunek |
|---|--:|--:|---|
| cisza w melodii (%) | 4 | 44,3 | > 22 |
| najdłuższa fraza (s) | 55,4 | 3,3 | < 4,6 |
| frazy zakończone na spokojnym stopniu (%) | 0 | 100 | > 90 |
| liczba fraz | 1 | 11 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-fraza-z-oddechem`.

## Odrzucone

Strumień nut o losowych stopniach: fraza trwała 55 s.

## Odbiór

- [ ] ponad 22% ciszy w melodii
- [ ] 90% fraz kończy się spokojnie

## Granice

To materiał na tło i przejścia. Najważniejsze chwile (tytuł, finał) ułóż ręcznie.

## Źródło

Pomiar własny **[Z]**.
