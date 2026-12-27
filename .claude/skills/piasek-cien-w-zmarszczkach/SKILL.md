---
name: piasek-cien-w-zmarszczkach
description: Tani cień w bruzdach piasku przy niskim słońcu, liczony z fazy fali zamiast z marszu po powierzchni. Sięgnij, gdy słońce stoi niżej niż ok. 18°, a zmarszczki wyglądają jak namalowane.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Cień w bruzdach

## Problem

Samo nachylenie nie zaciemnia dna bruzdy, które leży w cieniu grzbietu. Marsz po powierzchni kosztuje dziesiątki obliczeń szumu na punkt.

## Przepis

1. Szczyt fali leży zawsze w tej samej fazie (.583). Z bieżącej fazy i jej gradientu od razu wiadomo, jak daleko w stronę słońca jest najbliższy grzbiet.
2. Sprawdź trzy punkty wokół tego grzbietu dla każdej z dwóch rodzin fal. To sześć próbek profilu, bez ani jednego szumu.
3. Różnicę wysokości zamień na miękki brzeg `smoothstep(-.035, .055)`.
4. Pomnóż przez zanikanie: w oddali cień ma słabnąć razem ze zmarszczką.

## Kod

`cienZmarszczek(p, wiatr, doSłońca, siła)` z [kod.mjs](kod.mjs). Ta sama `siła` co w `zmarszczki()`.

## Próba

Czy tani cień w bruzdach zgadza się z cieniem policzonym dokładnie?

| Miara | bez cienia | przepis | Warunek |
|---|--:|--:|---|
| źle oświetlone punkty (%) | 24,1 | 3,6 | < 10 |
| błąd średniej jasności (%) | 24,1 | 2,2 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-cien-w-zmarszczkach`. Po prawej bruzdy mają ciemne dno i ostrzejszy grzbiet. Efekt jest subtelny z daleka i wyraźny pod nogami.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pięć próbek w równych odstępach: źle oświetlone 19% punktów, bo próbki mijały grzbiet. Sześć coraz rzadszych: 8,6%.

## Odbiór

- [ ] poniżej 10% źle oświetlonych punktów względem 64 kroków
- [ ] średnia jasność różni się o mniej niż 5%

## Granice

Działa tylko dla `piasek-zmarszczki-wiatrowe`. Cień wydmy na zmarszczkach policz osobno i pomnóż.

## Źródło

Pomysł i liczby własne **[Z]**. Znaczenie cieni w bruzdach przy niskim słońcu: rozdział 04.
