---
name: dzwiek-warstwy-uderzenia
description: Duże uderzenie złożone z dołu, ciała, trzasku i ogona, za każdym razem trochę inne. Sięgnij, gdy coś ciężkiego wali w ziemię, ścianę lub kolumnę.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Uderzenie z czterech warstw

## Problem

Wybuch szumu przez filtr ma samo ciało. Nie czuć ciężaru, nie słychać trzasku i nie wiadomo, co się stało potem.

## Przepis

1. **Dół**: ton opadający z ok. 110 do 46–62 Hz w 35 ms, wybrzmienie 160 ms. Do tego odrobina nasyconej kopii, którą słychać na telefonie.
2. **Ciało**: szum różowy w paśmie 260–500 Hz, 75 ms.
3. **Trzask**: szum 3,1–4,6 kHz, 9 ms, i drugi, słabszy, po 27 ms. Do tego sześć gasnących drgań pękającego kamienia.
4. **Ogon**: ciemny szum narastający w 80 ms i gasnący przez 0,4 s.
5. Każda warstwa losuje własne liczby z ziarna.

## Kod

`uderzenie({moc, z, kamien, sek})` z [kod.mjs](kod.mjs).

## Próba

Czy uderzenie ma jednocześnie ciężar, ciało, trzask i ogon?

| Miara | wybuch szumu przez filtr | przepis | Warunek |
|---|--:|--:|---|
| udział najsłabszego z czterech pasm (%) | 0,018 | 3,6 | > 3 |
| strata na telefonie (dB) | 7,6 | 1,9 | < 6 |
| długość ponad 3% szczytu (s) | 0,56 | 0,91 | > 0,5 |
| podobieństwo dwóch kolejnych uderzeń | 0,21 | 0,3 | < 0,8 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-warstwy-uderzenia`.

## Odrzucone

Krótszy i słabszy trzask (6 ms): górne pasmo miało 0,6% energii i uderzenie było głuche.

## Odbiór

- [ ] każde z czterech pasm ma co najmniej 3% energii w pierwszej ćwierci sekundy
- [ ] strata na telefonie poniżej 6 dB

## Granice

To pojedyncze uderzenie. Walenie się budowli dokłada `dzwiek-rozpad-kamienia`.

## Źródło

Warstwy przełączane losowo w War Robots (dół, uderzenie, trzask, ogon) **[K]**. Liczby własne **[Z]**.
