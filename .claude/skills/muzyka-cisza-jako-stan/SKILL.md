---
name: muzyka-cisza-jako-stan
description: Plan, w których miejscach gry muzyki nie ma, i dlaczego właśnie tam. Sięgnij, gdy muzyka gra bez przerwy, męczy albo przestaje robić wrażenie.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: plan, szlif
  sprawdzony: 2026-12-27
---

# Cisza w planie muzyki

## Problem

Muzyka grająca cały czas ma jedno wejście w całej grze: to pierwsze.

## Przepis

1. Wypisz odcinki trasy: długość i napięcie 0–1.
2. Najspokojniejsze odcinki milkną, aż uzbiera się 30% czasu. Miejsca kluczowe są wyłączone z tej zasady.
3. Jeśli muzyka miałaby grać dłużej niż 85 s, wstaw 9 s oddechu.
4. W ciszy zostają wiatr, piasek i stworzenie.

## Kod

`plan(odcinki)` i `ocena(plan)` z [kod.mjs](kod.mjs).

## Próba

Czy muzyka ma gdzie wejść, czy gra bez przerwy od początku do końca?

| Miara | muzyka cały czas | przepis | Warunek |
|---|--:|--:|---|
| cisza muzyki (% czasu) | 0 | 30,6 | > 25 |
| najdłużej bez przerwy (s) | 248 | 48 | < 90 |
| wejścia muzyki | 1 | 5 | > 3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-cisza-jako-stan`.

## Odrzucone

Muzyka ciągła: 248 s bez przerwy.

## Odbiór

- [ ] ponad 25% czasu bez muzyki
- [ ] co najmniej trzy wyraźne wejścia muzyki

## Granice

Przy grach krótszych niż dwie minuty wystarczy jedna cisza przed finałem.

## Źródło

Długie odcinki bez muzyki: R. Bridgett **[K]**, cisza jako stan: G. Whitmore **[K]**. Plan na naszej trasie, pomiar własny **[Z]**.
