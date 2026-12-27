---
name: muzyka-ostinato
description: Powtarzana figura, w której co dwa takty zmienia się jedna rzecz. Sięgnij, gdy podkład ma trzymać tempo przez kilka minut i nie może znudzić.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Figura, która się powtarza i nie nudzi

## Problem

Jedna pętla stoi w miejscu, losowe nuty nie są figurą.

## Przepis

1. Osiem ósemek: 0, 4, 7, 4, 3, 4, 0, 1. Pierwsza najmocniejsza, nieparzyste o połowę słabsze.
2. Co dwa takty jedna zmiana: opuść nutę, podnieś ostatnią, przenieś co czwartą o oktawę, zamień dwie, zostaw pół figury.
3. Po szesnastu taktach wróć do początku.

## Kod

`takt(FIGURA, numer)` z [kod.mjs](kod.mjs).

## Próba

Czy figura jest rozpoznawalna, ale nigdy nie stoi w miejscu?

| Miara | jedna pętla | losowe nuty | przepis | Warunek |
|---|--:|--:|--:|---|
| najdłuższy ciąg identycznych taktów | 48 | 1 | 2 | < 3 |
| podobieństwo sąsiednich taktów (%) | 100 | 15,4 | 88,7 | > 65 |
| największa pojedyncza zmiana (podobieństwo) (%) | 100 | 0 | 62,5 | > 25 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-ostinato`.

## Odrzucone

Przesunięcie całej figury o jedną nutę: podobieństwo spadało do zera i brzmiała jak inny utwór.

## Odbiór

- [ ] najwyżej dwa identyczne takty pod rząd
- [ ] żadna zmiana nie obniża podobieństwa poniżej 25%

## Granice

Powyżej dwóch minut dołóż zmianę instrumentu.

## Źródło

Pomiar własny **[Z]**.
