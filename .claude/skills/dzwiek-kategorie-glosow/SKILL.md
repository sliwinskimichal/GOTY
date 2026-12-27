---
name: dzwiek-kategorie-glosow
description: Zasady, kiedy i jakim głosem odzywa się stworzenie, żeby wydawało się myśleć. Sięgnij, gdy zwierzę, potwór lub towarzysz ma więcej niż jeden odgłos.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Głos zawsze z powodu

## Problem

Losowe okrzyki brzmią „głupio i mechanicznie”. Tylko co piąty trafia przypadkiem w zdarzenie.

## Przepis

1. Zdarzenie wybiera kategorię: uderzenie → ból, burza blisko → strach, skok → wysiłek, ruina → triumf, skała przed nami → ostrzeżenie, dzwon → ciekawość.
2. Dwa rodzaje ciszy też mają głos: po 3 s pomruk, po 5 s westchnienie.
3. Każda kategoria ma pierwszeństwo, własną przerwę i 2–5 wariantów.
4. Między głosami co najmniej 2,2 s. Przebija się tylko coś o dwa stopnie ważniejszego.
5. Ten sam wariant nigdy dwa razy pod rząd.

## Kod

`new Glosy(los).zdarzenie(nazwa, czas)` z [kod.mjs](kod.mjs). Tabele `KATEGORIE` i `POWOD` dopasuj do gry.

## Próba

Czy stworzenie odzywa się z powodu, czy „głupio i mechanicznie”, jak losowe okrzyki w pierwszej wersji Journey?

| Miara | losowy okrzyk co kilka sekund | przepis | Warunek |
|---|--:|--:|---|
| głosy tuż po zdarzeniu (%) | 22,4 | 100 | > 99 |
| użyte rodzaje głosu | 1 | 8 | > 7 |
| ten sam głos dwa razy pod rząd (%) | 12,2 | 0 | < 1 |
| głosów na minutę | 12,3 | 18,8 | < 24 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-kategorie-glosow`.

## Odrzucone

Okrzyk co 3–7 s: 22% trafień w zdarzenie i 12% powtórek pod rząd.

## Odbiór

- [ ] 100% głosów ma powód z ostatnich 0,4 s
- [ ] w czterech minutach słychać co najmniej osiem kategorii
- [ ] mniej niż 24 głosy na minutę

## Granice

Próba liczy zgodność z logiką, a nie wrażenie. Czy stworzenie wydaje się mądre, powie tylko człowiek.

## Źródło

Szesnaście kategorii głosów latających stworzeń w Journey po nieudanej wersji losowej (S. Johnson) **[K]**. Liczby własne **[Z]**.
