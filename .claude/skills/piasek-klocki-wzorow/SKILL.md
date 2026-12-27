---
name: piasek-klocki-wzorow
description: Losowość i szum dla shaderów, które działają tak samo na każdym telefonie i 14 km od początku świata, razem z dokładną pochodną szumu. Sięgnij, gdy shader potrzebuje szumu, losowania w siatce, nachylenia terenu albo gdy wzór rozpada się daleko od startu.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: wycinek, uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Klocki wzorów w shaderze

## Problem

Popularne `fract(sin(dot(p)))` daleko od początku świata zwraca w kółko te same liczby, a na kartach mobilnych daje inny wzór niż na komputerze.

## Przepis

1. Losowanie z numeru komórki na liczbach całkowitych: `los1`, `los2`, `los3`. Argumentem jest zawsze numer komórki, nigdy ułamek.
2. `szumD(p)` zwraca wartość −1…1 i obie pochodne. Nachylenie bierz z pochodnej, bez trzech dodatkowych odczytów.
3. `fbmD(p, n)` sumuje oktawy i obraca każdą, żeby siatka nie wychodziła na wierzch. Pochodna jest dokładna dla całej sumy.
4. Kwadrat pisz `kw(x)`. Funkcja `pow` z ujemną podstawą daje na telefonie NaN i czarną plamę. Stanowisko próbne odrzuca taki zapis samo.

## Kod

`WZORY` z [kod.mjs](kod.mjs) wklej raz na początku shadera. Importują go wszystkie skille `piasek-*`.

## Próba

Czy losowość nie psuje się 14 km od początku świata i czy pochodna jest dokładna?

| Miara | fract(sin(dot(p))) | przepis | Warunek |
|---|--:|--:|---|
| powtórzone liczby daleko od początku (%) | 100 | 0,77 | < 1 |
| nierówność rozkładu (%) | 103 | 3,9 | < 15 |
| błąd pochodnej (%) | 70,7 | 0,0088 | < 2 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-klocki-wzorow`.

## Odrzucone

`fract(sin(…))`: 100% powtórzeń w obszarze 128 × 128 komórek przy x = 280 000. Pochodna z `dFdx`: błąd 71%, bo liczy się na blokach 2 × 2 punktów.

## Odbiór

- [ ] poniżej 1% powtórzonych liczb 14 km od początku
- [ ] błąd pochodnej poniżej 2%

## Granice

Bardzo duże współrzędne (powyżej ok. 100 km) zawiń na procesorze przed wysłaniem do shadera. Szum wartościowy jest miększy od gradientowego: do ostrych skał składaj go przez wartość bezwzględną.

## Źródło

Losowanie całkowite PCG: Jarzynski i Olano, JCGT 2020 **[S]**; pochodna szumu: I. Quilez **[S]**. Liczby własne **[Z]**.
