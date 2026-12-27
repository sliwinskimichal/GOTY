---
name: dzwiek-bas-na-telefonie
description: Niskie uderzenia i pomruki słyszalne na małym głośniku dzięki wielokrotnościom tonu. Sięgnij, gdy bęben, serce, ryk albo silnik ma ton poniżej 150 Hz i gra działa na telefonie.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda, szlif
  sprawdzony: 2026-12-27
---

# Bas, który słychać na telefonie

## Problem

Głośnik telefonu prawie nic nie gra poniżej 200 Hz. Serce olbrzyma na 52 Hz traci tam 33 dB, czyli po prostu znika.

## Przepis

1. Odetnij z nagrania dół: filtr dolnoprzepustowy na 2,2 × ton.
2. Podziel go przez własną obwiednię, żeby fala miała stałą siłę.
3. Przepuść przez wielomiany Czebyszewa rzędów 3–12. Z tonu powstają dokładnie jego wielokrotności.
4. Pomnóż z powrotem przez obwiednię, przytnij do 190–1500 Hz i dodaj z siłą 0,6.
5. Ucho dopowiada sobie brakujący niski ton, bo słyszy odstęp między wielokrotnościami.

## Kod

`slyszalny(nagranie, ton, siła)` z [kod.mjs](kod.mjs).

## Próba

Czy uderzenie 52 Hz słychać na telefonie, a na słuchawkach zostaje takie samo?

| Miara | sam niski ton | przepis | Warunek |
|---|--:|--:|---|
| strata na telefonie (dB) | 33,1 | 5,2 | < 8 |
| głośność na telefonie względem wersji zwykłej (dB) | 0 | 23,6 | > 10 |
| zmiana głośności na słuchawkach (dB) | 0 | 4,4 | < 5 |
| zmiana wysokości (centy) | 0,93 | 0,99 | < 60 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-bas-na-telefonie`.

## Odrzucone

Mocne przesterowanie dołu (kwadrat i sześcian fali): strata spadła tylko do 23,7 dB, bo energia trafiała w 100–300 Hz, a tam telefon też nie gra.

## Odbiór

- [ ] strata na telefonie poniżej 8 dB
- [ ] wysokość zmierzona na słuchawkach przesunięta o mniej niż 60 centów

## Granice

Na słuchawkach robi się głośniej o ok. 4 dB, więc po użyciu wyrównaj głośność. Przy akordach w basie wielokrotności się zderzają; stosuj do pojedynczych tonów. Model głośnika jest przybliżony, prawdziwy telefon trzeba odsłuchać.

## Źródło

Zjawisko brakującego tonu podstawowego, podręcznikowe **[S]**. Przepis i liczby własne **[Z]**. Przykład z praktyki: basowy ton w Journey niszczył małe głośniki telewizorów (S. Johnson) **[K]**.
