---
name: dzwiek-spiewajaca-wydma
description: "Niski, falujący pomruk wydmy słyszalny także na telefonie. Sięgnij, gdy potrzebny jest długi niski ton w tle: pustynia, jaskinia, statek, obecność czegoś ogromnego."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Śpiewająca wydma

## Problem

Jeden niski sinus na telefonie znika całkiem, a na słuchawkach jest martwy.

## Przepis

1. Jedenaście wielokrotności tonu, siła h^−0,62, parzyste o 20% słabsze.
2. Każda podwójna, rozstrojona o ±0,3%. Pary dudnią.
3. Każda ma własne powolne falowanie głośności 0,5–2,1 Hz.
4. Ton w tonacji muzyki: 73,42 Hz to D.

## Kod

`wydma(Hz, sekundy, moc(t), ziarno)` z [kod.mjs](kod.mjs).

## Próba

Czy niski pomruk wydmy słychać na telefonie i czy żyje?

| Miara | jeden niski sinus | przepis | Warunek |
|---|--:|--:|---|
| strata na telefonie (dB) | 45,7 | 6 | < 8 |
| dudnienie (zmienność głośności) (%) | 0,72 | 13,1 | > 10 |
| błąd wysokości (centy) | 0,000014 | 0,38 | < 25 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-spiewajaca-wydma`.

## Odrzucone

Sinus 73 Hz: strata na telefonie 46 dB i brak ruchu.

## Odbiór

- [ ] strata na telefonie poniżej 8 dB
- [ ] zmienność głośności powyżej 10%

## Granice

Długo grany męczy i zjada zapas głośności. Musi milknąć; pilnuje tego `muzyka-dron-ktory-oddycha`.

## Źródło

Prawdziwe wydmy śpiewają w okolicach 70–105 Hz z harmonicznymi **[S]**; twórcy dźwięku do filmu Dune nagrywali je w Dolinie Śmierci **[S]**. Liczby własne **[Z]**.
