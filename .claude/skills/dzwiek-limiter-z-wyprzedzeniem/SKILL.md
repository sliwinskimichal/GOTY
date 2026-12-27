---
name: dzwiek-limiter-z-wyprzedzeniem
description: Ogranicznik, który ścisza przed szczytem zamiast go obcinać. Sięgnij, gdy przygotowujesz nagranie, muzykę albo próbkę i coś wystaje ponad skalę.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Ogranicznik z wyprzedzeniem

## Problem

Obcinanie szczytów, także miękkie przez tanh, dodaje 18% brudu w głośnych miejscach.

## Przepis

1. Policz, ile trzeba ściszyć w każdej próbce.
2. Weź najmniejszą wartość z okna 220 próbek (5 ms) do przodu.
3. Ściszaj szybko (3% drogi na próbkę), wracaj wolno (0,02%).
4. Opóźnij sygnał o to samo okno, więc ściszenie zdąży przed szczytem.
5. Sufit 0,84–0,88, czyli −1,5 do −1 dB.

## Kod

`ogranicz(L, R, sufit, okno)` z [kod.mjs](kod.mjs), zmienia tablice w miejscu. Na żywo: `DynamicsCompressorNode` z progiem −3, stosunkiem 20 i atakiem 3 ms jako ostatni w torze.

## Próba

Czy głośny moment mieści się w skali bez brudnych dodatków?

| Miara | obcinanie funkcją tanh | przepis | Warunek |
|---|--:|--:|---|
| zniekształcenia w głośnym miejscu (%) | 18,4 | 1,1 | < 2 |
| szczyt | 0,86 | 0,88 | < 0,88 |
| ściszenie 0,2 s po głośnym miejscu (dB) | 1,2 | −0,21 | > −1,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-limiter-z-wyprzedzeniem`.

## Odrzucone

`tanh(1,4 · x)`: 18,4% zniekształceń, przepis 1,1%.

## Odbiór

- [ ] zniekształcenia poniżej 2%
- [ ] szczyt nie przekracza sufitu
- [ ] 0,2 s po głośnym miejscu głośność wróciła

## Granice

Nie naprawia złego miksu. Jeżeli ścisza o więcej niż 6 dB, najpierw zmniejsz liczbę dźwięków naraz.

## Źródło

Znana metoda **[S]**; pomiar własny **[Z]**.
