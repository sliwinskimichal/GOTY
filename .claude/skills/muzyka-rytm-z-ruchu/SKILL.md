---
name: muzyka-rytm-z-ruchu
description: Tempo muzyki dobrane do ruchu postaci, a animacja niezauważalnie dociągana do uderzeń. Sięgnij, gdy bieg, falowanie ciała albo wiosłowanie ma iść w rytm bębna.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Ruch i bęben razem

## Problem

Tempo i ruch liczone osobno spotykają się przypadkiem: tylko 23% szczytów ruchu trafia w uderzenie.

## Przepis

1. Zmierz naturalny okres ruchu i podwajaj lub dziel tempo, aż wpadnie w 88–118.
2. Animację przyspieszaj albo zwalniaj najwyżej o 7%, proporcjonalnie do rozjazdu.
3. Dociągaj szczyt ruchu do co drugiego uderzenia, a nie do każdego.
4. Nigdy nie zmieniaj muzyki w pogoni za ruchem.

## Kod

`tempo(okres)` i `new Zgranie(bpm).krok(t, dt, okres)` z [kod.mjs](kod.mjs), zwraca fazę animacji.

## Próba

Czy szczyt ruchu trafia w uderzenie bębna, gdy prędkość ciągle się zmienia?

| Miara | tempo i ruch osobno | przepis | Warunek |
|---|--:|--:|---|
| szczyty ruchu trafiające w uderzenie (±60 ms) (%) | 22,9 | 92,9 | > 85 |
| najgorszy rozjazd po 20 s (ms) | 300 | 68,7 | < 130 |
| tempo (uderzeń/min) | 100 | 104 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-rytm-z-ruchu`.

## Odrzucone

Osobne zegary: po trzech minutach rozjazd 300 ms.

## Odbiór

- [ ] ponad 85% szczytów w granicach 60 ms od uderzenia
- [ ] dociąganie nie przekracza 7%

## Granice

Przy nagłych zmianach prędkości (skok, zderzenie) odłącz dociąganie na sekundę.

## Źródło

Pomiar własny **[Z]**. Czerw naszej gry faluje z okresem ok. 1,15 s.
