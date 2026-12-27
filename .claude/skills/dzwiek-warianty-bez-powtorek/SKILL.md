---
name: dzwiek-warianty-bez-powtorek
description: "Kolejka nagrań tego samego zdarzenia bez powtórek, z drobną zmianą stroju, siły i początku. Sięgnij, gdy zdarzenie powtarza się częściej niż co kilka sekund: kroki, uderzenia, kliknięcia, ziarna."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Nigdy ten sam dźwięk

## Problem

Zmiana stroju jednego nagrania wystarcza średnio, ale nie zawsze: zdarzają się pary podobne w 98%.

## Przepis

1. Pięć nagrań na zdarzenie. To liczba zwyczajowa, sprawdzona tylko w tej próbie; innych nie mierzyliśmy.
2. Losuj tylko spośród tych, które nie grały w ostatnich trzech razach.
3. Strój ±0,7 półtonu, siła ±1,5 dB, początek przesunięty do 4 ms.
4. Dźwięki z wyraźną wysokością: strój bez zmian, zmieniaj tylko nagranie i siłę.

## Kod

`new Warianty(5, los).nastepny()` zwraca `{nr, tempo, glos, start}`; z [kod.mjs](kod.mjs).

## Próba

Czy seria tych samych zdarzeń nie zdradza, że gra to samo nagranie?

| Miara | jedno nagranie | jedno nagranie ze zmianą stroju | przepis | Warunek |
|---|--:|--:|--:|---|
| podobieństwo sąsiednich uderzeń, średnio | 1 | 0,29 | 0,067 | < 0,4 |
| najbardziej podobna para sąsiadów | 1 | 0,98 | 0,11 | < 0,7 |
| najbardziej podobne co drugie | 1 | 0,88 | 0,12 | < 0,85 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-warianty-bez-powtorek`.

## Odrzucone

Jedno nagranie ze zmianą stroju ±4%: średnie podobieństwo sąsiadów 0,29, ale najgorsza para 0,98.

## Odbiór

- [ ] najbardziej podobna para sąsiadów poniżej 0,7
- [ ] w serii 24 uderzeń żadne nagranie nie wraca przed trzema innymi

## Granice

Pamięć: pięć nagrań po 0,5 s to ok. 0,4 MB. Rzadkie zdarzenia (dzwon, finał) tego nie potrzebują.

## Źródło

Drobna losowość stroju ma domyślnie 5% w ZzFX (F. Force, MIT) **[K]**; losowe przełączanie warstw w War Robots **[K]**. Pomiar własny **[Z]**.
