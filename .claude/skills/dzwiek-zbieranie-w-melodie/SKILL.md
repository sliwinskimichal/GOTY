---
name: dzwiek-zbieranie-w-melodie
description: Znajdźki zbierane w serii grają wznoszącą się melodię, a przerwa zaczyna ją od nowa. Sięgnij, gdy gracz zbiera wiele drobnych rzeczy albo buduje serię trafień.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda, szlif
  sprawdzony: 2026-12-27
---

# Zbieranie układa melodię

## Problem

Ten sam dźwięk dziesięć razy pod rząd przestaje być nagrodą.

## Przepis

1. Kolejna znajdźka w ciągu 1,3 s to następny stopień pentatoniki od 293,66 Hz.
2. Najwyżej dwanaście stopni w górę, potem kółko z czterech ostatnich, żeby nie piszczało.
3. Piąta w serii dostaje małą ozdobę, co dziesiąta dużą.
4. Przerwa zeruje serię. Gracz słyszy, że ją stracił.

## Kod

`new Zbieranie().wez(czas)` zwraca `{f, seria, figura}`; z [kod.mjs](kod.mjs).

## Próba

Czy szybkie zbieranie brzmi jak rosnąca nagroda, a nie jak ten sam sygnał w kółko?

| Miara | ten sam dźwięk | przepis | Warunek |
|---|--:|--:|---|
| nuty wyższe od poprzedniej w serii (%) | 0 | 93,8 | > 80 |
| ta sama nuta pod rząd (%) | 100 | 0 | < 5 |
| zgrzyt z muzyką (×100) | 2,3 | 3,6 | < 9 |
| najwyższa nuta (Hz) | 660 | 1397 | < 1800 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-zbieranie-w-melodie`.

## Odrzucone

Stały dźwięk 660 Hz.

## Odbiór

- [ ] co najmniej 80% nut wyższych od poprzedniej
- [ ] najwyższa nuta poniżej 1800 Hz

## Granice

Przy znajdźkach rzadszych niż co 2 s seria się nie buduje; wydłuż przerwę albo użyj akcentu z `muzyka-akcent-na-wydarzenie`.

## Źródło

Pojedyncza nuta, średnia i duża ozdoba przy 1, 5 i 10 zebranych: Journey (S. Johnson) **[K]**. Liczby własne **[Z]**.
