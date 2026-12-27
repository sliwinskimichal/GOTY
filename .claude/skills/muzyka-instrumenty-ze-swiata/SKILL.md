---
name: muzyka-instrumenty-ze-swiata
description: Orkiestra z rzeczy widocznych w grze, w której każda rola ma własny przedział wysokości. Sięgnij, gdy muzyka brzmi jak doklejona do gry albo instrumenty zlewają się w jedną masę.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Orkiestra ze świata gry

## Problem

Jeden syntezator na sześciu wysokościach: barwy zachodzą na siebie w 61%, a najgorsza para jest nie do odróżnienia.

## Przepis

1. Role: serce czerwia 40–70 Hz, bęben 100–160, lina 220–440, kamienny flet 440–900, dzwon 580–1180, łuski 2,5–7 kHz.
2. Każdy ton przenoś o oktawy, aż wpadnie w przedział swojej roli.
3. Nowy instrument dodawaj tylko z pytaniem „co to jest w tym świecie?”.
4. Najwyżej cztery role naraz; dzwon i flet na przemian.

## Kod

`ORKIESTRA` i `rola(nazwa, Hz)` z [kod.mjs](kod.mjs).

## Próba

Czy sześć ról słychać osobno i czy każda ma swoje źródło w świecie gry?

| Miara | ten sam syntezator na sześciu wysokościach | przepis | Warunek |
|---|--:|--:|---|
| średnie zachodzenie barw dwóch ról (%) | 60,8 | 43,8 | < 55 |
| najgorsza para (%) | 99,7 | 89,9 | < 92 |
| role ze źródłem widocznym w grze | 0 | 6 | > 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-instrumenty-ze-swiata`.

## Odrzucone

Lina od 146 Hz: zachodziła na serce w 93%, bo oba grały przez wielokrotności w 300–900 Hz.

## Odbiór

- [ ] średnie zachodzenie barw poniżej 55%
- [ ] każda rola ma przedmiot, który gracz widzi

## Granice

Dzwon i flet nadal są podobne (90%). Chór celowo jest poza listą: pojawia się tylko w finale.

## Źródło

Otoczenie jako orkiestra: M. S. Andersen (Limbo) **[K]**, kamienie nastrojone do muzyki: S. Johnson (Journey) **[K]**. Pomiar własny **[Z]**.
