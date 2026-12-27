---
name: dzwiek-piasek-suchy
description: Sypanie i ślizg piasku z pojedynczych ziaren zamiast z szumu. Sięgnij, gdy coś jedzie, sypie się, kopie albo osuwa po piasku, żwirze lub śniegu.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Suchy piasek z ziaren

## Problem

Szum przez filtr brzmi jak rozstrojony telewizor, a nie jak piasek.

## Przepis

1. Losuj pojedyncze ziarna: średnio 2600 na sekundę razy siła ślizgu.
2. Siła ziarna z ciężkim ogonem: (los)^−0,55, ucięta na 6. Większość jest cicha, nieliczne trzaskają.
3. Przepuść przez trzy pasma: 1250, 3300 i 6800 Hz.
4. Całość pomnóż przez pierwiastek z siły ślizgu. Ziaren przybywa szybciej niż głośności.

## Kod

`piasek(sekundy, moc(t), ziarno, ile_na_sekundę)` z [kod.mjs](kod.mjs).

## Próba

Czy słychać pojedyncze ziarna, czy szum telewizora?

| Miara | szum przez filtr | przepis | Warunek |
|---|--:|--:|---|
| ziarnistość (spiczastość, szum = 3) | 3 | 23,5 | > 8 |
| środek widma (Hz) | 4626 | 6814 | > 2500 |
| strata na telefonie (dB) | −0,6 | 0,43 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-piasek-suchy`.

## Odrzucone

Szum biały przez to samo pasmo: spiczastość 3, czyli zwykły szum; przepis daje 23.

## Odbiór

- [ ] spiczastość powyżej 8
- [ ] przy słabym ślizgu słychać osobne ziarna

## Granice

Mokry piasek i głębokie osuwisko potrzebują dołu: dołóż `dzwiek-rozpad-kamienia` z małą masą albo pomruk wydmy.

## Źródło

Dwie warstwy wodospadu piasku w Journey: wyblakła daleka i jasna bliska (S. Johnson) **[K]**; model rozkładu zdarzeń i pojedynczego uderzenia: N. Fournel (GDC 2011) **[K]**. Liczby własne **[Z]**.
