---
name: dzwiek-cisza-przed-uderzeniem
description: "Tło gaśnie na ułamek sekundy przed dużym uderzeniem, które dzięki temu wydaje się większe. Sięgnij, gdy nadchodzi jedno najważniejsze zdarzenie sceny: wynurzenie, upadek kolosa, zamknięcie wrót."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Cisza przed uderzeniem

## Problem

Głośniej się nie da, bo jest ogranicznik. Uderzenie na tle pełnego miksu wystaje o 19 dB, a mogłoby o 49.

## Przepis

1. Chwila uderzenia musi być znana wcześniej, najpóźniej 0,5 s.
2. Tło opada przez 0,16 s do −30 dB.
3. Cisza trwa 0,34 s.
4. Po uderzeniu 0,12 s spokoju i powrót tła przez 0,9 s.
5. Samego uderzenia nie podgłaśniaj.

## Kod

`tlo(teraz, chwila_uderzenia)` zwraca mnożnik dla szyn muzyki, wiatru i otoczenia; z [kod.mjs](kod.mjs).

## Próba

Czy to samo uderzenie wydaje się większe, gdy tuż przed nim robi się cicho?

| Miara | tło gra dalej | przepis | Warunek |
|---|--:|--:|---|
| skok głośności w chwili uderzenia (dB) | 19,4 | 49,4 | > 25 |
| jak długo tło jest ściszone (s) | 0 | 1,2 | < 1,3 |
| szczyt nagrania | 0,87 | 0,79 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-cisza-przed-uderzeniem`.

## Odrzucone

Granie tła bez zmian: skok 19 dB, a szczyt nagrania wyższy (0,87 wobec 0,79).

## Odbiór

- [ ] skok głośności w chwili uderzenia powyżej 25 dB
- [ ] tło ściszone krócej niż 1,3 s

## Granice

Najwyżej raz na akt. Trzeci raz staje się zapowiedzią, którą gracz odczytuje z wyprzedzeniem. Nie dla zdarzeń, które gracz wywołuje sam nagle.

## Źródło

Cisza jako stan muzyki: G. Whitmore (GDC 2009) **[K]**. Pomiar własny **[Z]**.
