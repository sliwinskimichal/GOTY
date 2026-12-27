---
name: dzwiek-poglos-skaly
description: Pogłos kanionu, hali lub świątyni o zadanym czasie zaniku, gęsty i szeroki, z echem od ścian. Sięgnij, gdy scena ma brzmieć wielko albo zmienia się przestrzeń wokół gracza.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Pogłos skały i hali

## Problem

Echo ze sprzężeniem to rząd powtórek, a nie przestrzeń.

## Przepis

1. Cztery rozpraszacze (142, 379, 907, 1559 próbek) przed pogłosem. Bez nich pierwsza sekunda składa się z pojedynczych odbić.
2. Osiem linii opóźniających o długościach względnie pierwszych, 46–97 ms, sprzężonych macierzą Householdera.
3. Wzmocnienie każdej linii z zadanego czasu: 10^(−3 · długość / czas).
4. Filtr w pętli zabiera wysokie. `jas` 0,34 to sucha skała.
5. Dwa echa od ścian po 0,43 i 0,77 s, lewe i prawe inne.

## Kod

`poglos(L, R, czas_zaniku, jas)` z [kod.mjs](kod.mjs). Na żywo: policz odpowiedź na jeden impuls i włóż ją do `ConvolverNode`.

## Próba

Czy pogłos jest gęsty jak w hali, a nie złożony z pojedynczych odbić?

| Miara | echo ze sprzężeniem | przepis | Warunek |
|---|--:|--:|---|
| nierówność ogona (gęsty = 3) | 4959 | 3,6 | < 6 |
| błąd zadanego czasu zaniku (%) | 143 | 7,9 | < 12 |
| podobieństwo lewej i prawej strony | 1 | 0,021 | < 0,3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-poglos-skaly`.

## Odrzucone

Osiem linii bez rozpraszaczy: nierówność ogona 12,7 zamiast 3,6 (gęsty pogłos ma 3).

## Odbiór

- [ ] nierówność ogona poniżej 6
- [ ] zmierzony czas zaniku w granicach 12% od zadanego

## Granice

Splot z odpowiedzią dłuższą niż 3 s kosztuje na słabym telefonie. Jeden wspólny pogłos na całą grę, a nie osobny dla każdego dźwięku. Mały pokój wymaga krótszych linii.

## Źródło

Pogłos z macierzą sprzężeń: J.-M. Jot, rozpraszacze: M. Schroeder **[S]**. Pomiar własny **[Z]**.
