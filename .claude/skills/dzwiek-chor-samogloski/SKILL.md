---
name: dzwiek-chor-samogloski
description: Chór śpiewający „a”, „o” i „u” liczony z formantów, bez nagrań. Sięgnij, gdy potrzebny jest podniosły moment, świątynia, finał albo głosy z oddali.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Chór z samogłosek

## Problem

Przestrojone piły przez filtr dają syntezator, a nie ludzi. Samogłoska to dwa osobne szczyty widma, a filtr dolnoprzepustowy ma tylko zbocze.

## Przepis

1. Siedem głosów, każdy przestrojony do ±0,55% i spóźniony do 0,12 s.
2. Siła każdej wielokrotności z tabeli formantów: „a” 650 i 1080 Hz, „o” 400 i 800, „u” 350 i 600. Szerokości 50–90 Hz.
3. Dodatkowe pasmo 2,6–2,9 kHz, dzięki któremu chór przebija się przez orkiestrę i telefon.
4. Wibrato 4,8–6 Hz, u każdego głosu inne, narastające przez 0,7 s.
5. Przejście z jednej samogłoski w drugą w trakcie nuty: `['o', 'a']`.

## Kod

`chor(Hz, sekundy, ['o','a'], {ile, at, rel})` z [kod.mjs](kod.mjs).

## Próba

Czy głosy śpiewają samogłoskę z dwoma szczytami widma, a „a”, „o” i „u” różnią się od siebie?

| Miara | przestrojone piły przez filtr | przepis | Warunek |
|---|--:|--:|---|
| drugi szczyt samogłoski „a” ponad doliną (dB) | −2,5 | 6,5 | > 4 |
| różnica widm, najbliższa para samogłosek (dB) | 5,6 | 7 | > 4 |
| falowanie głosów (%) | 35,3 | 30,1 | > 8 |
| strata na telefonie (dB) | 6,2 | −0,83 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-chor-samogloski`.

## Odrzucone

Szerokie formanty (130 Hz i więcej): samogłoski zlewały się, najbliższa para różniła się o 0,5 dB we własnych pasmach.

## Odbiór

- [ ] drugi szczyt „a” wystaje co najmniej 4 dB ponad dolinę
- [ ] najbliższe samogłoski różnią się o co najmniej 4 dB

## Granice

Nie zaśpiewa słów. Powyżej 400 Hz wielokrotności są za rzadkie, żeby oddać formanty. Liczenie 3 s nuty zajmuje ok. 0,5 s.

## Źródło

Tabela formantów tenoru z podręcznika Csound **[S]**. Pomiar własny **[Z]**.
