---
name: piasek-miekki-terminator
description: Miękka, ciepła granica światła i cienia na piasku, skórze lub wosku, bez zmiany całkowitej jasności. Sięgnij, gdy obłe kształty wyglądają jak plastik, bo cień zaczyna się ostrą linią.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Miękka granica cienia

## Problem

`max(dot(N, L), 0)` załamuje się ostro na krawędzi. Drobny piasek przepuszcza i rozprasza światło, więc granica powinna być szeroka i cieplejsza.

## Przepis

1. Zawiń światło za krawędź osobno dla barw: czerwień o .24, zieleń o .18, błękit o .13.
2. Zmiękcz początek krzywą `x² / (x + .12)`. Usuwa załamanie, a w pełnym świetle prawie nic nie zmienia.
3. Podziel przez 1,105, żeby suma światła na kuli została taka jak wcześniej.
4. Miękkość 0,4–0,6 dla terenu, 1 dla pyłu i tkaniny pod światło, 0 dla kamienia i metalu.

## Kod

`zawin(dot(N, L), miękkość)` z [kod.mjs](kod.mjs). Nie obcinaj wcześniej iloczynu do zera.

## Próba

Czy światło przechodzi w cień miękko i ciepło, jak na piasku, a nie ostrą linią jak na plastiku?

| Miara | zwykłe dot(N, L) | przepis | Warunek |
|---|--:|--:|---|
| ostrość załamania na granicy (×1000) | 19,6 | 4 | < 9 |
| zmiana całkowitej jasności (%) | 0,002 | 1,4 | < 6 |
| czerwień względem błękitu na granicy (×) | 1 | 2,1 | > 1,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-miekki-terminator`. Kula po prawej ma ciepły rąbek przed cieniem i łagodne przejście. Po lewej granica jest jak nożem uciął.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zawinięcie .42 / .27 / .17 bez wyrównania energii: kula jaśniejsza o 36%, a na granicy ceglasta czerwień.

## Odbiór

- [ ] całkowita jasność zmienia się o mniej niż 6%
- [ ] na granicy czerwieni jest co najmniej półtora raza więcej niż błękitu

## Granice

Zawinięte światło wchodzi za krawędź, więc mapę cieni przesuń o tyle samo albo zmiękcz, inaczej utnie pas.

## Źródło

Zawijanie światła to znana technika **[S]**; krzywa i liczby własne **[Z]**.
