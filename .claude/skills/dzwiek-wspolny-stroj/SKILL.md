---
name: dzwiek-wspolny-stroj
description: Efekty z wyraźną wysokością dostają ton z tonacji muzyki, najlepiej tonikę, kwartę lub kwintę. Sięgnij, gdy uderzenia, liny, kamienie albo znajdźki fałszują z muzyką.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Efekty w tonacji muzyki

## Problem

Losowa wysokość efektu zgrzyta z trwającym akordem. Zaskoczenie z próby: dociągnięcie do całej skali prawie nie pomaga.

## Przepis

1. Ustal jedną tonikę dla całej gry (u nas D, 146,83 Hz).
2. Częste efekty dociągaj do oporów: tonika, kwarta, kwinta, oktawa.
3. Całą skalę zostaw dla melodii i rzadkich znajdziek.
4. Przesunięcie wyniesie średnio 106 centów, czyli półton. Barwa tego nie zauważy.

## Kod

`dostroj(Hz, tonika, OPORY)` z [kod.mjs](kod.mjs). Gotowe skale: bayati, hidżaz, pentatonika.

## Próba

Czy efekty przestają zgrzytać z muzyką, gdy dostaną jej skalę?

| Miara | wysokość losowa | cała skala | przepis: opory skali | Warunek |
|---|--:|--:|--:|---|
| zgrzyt z trwającym akordem, średnio (×100) | 11,3 | 10,4 | 7,4 | < 8,5 |
| zgrzyt najgorszej dziesiątej części (×100) | 22,7 | 23,4 | 23,4 |  |
| przesunięcie od pierwotnej wysokości (centy) | 0 | 44,5 | 106 | < 200 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-wspolny-stroj`.

## Odrzucone

Dociąganie do wszystkich siedmiu stopni: zgrzyt mniejszy tylko o 8%. Opory: o 35%.

## Odbiór

- [ ] średni zgrzyt z trwającym akordem mniejszy co najmniej o jedną trzecią
- [ ] najczęstszy efekt w grze stoi na tonice albo kwincie

## Granice

Najgorszych przypadków nie usuwa (najgorsza dziesiąta część bez zmian). Dźwięków bez wysokości nie ruszać. Przy zmianie akordu na inny niż tonika opory się przesuwają.

## Źródło

Gwiżdżące kamienie w tonacji muzyki: Journey (S. Johnson) **[K]**. Miara zgrzytu: Plomp i Levelt, wzór Setharesa **[S]**. Wynik własny **[Z]**.
