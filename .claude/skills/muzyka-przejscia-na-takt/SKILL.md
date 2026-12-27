---
name: muzyka-przejscia-na-takt
description: Zegar, który każdą zmianę muzyki ustawia na siatce rytmu, a pilne zmiany na drobniejszej. Sięgnij, gdy przejścia brzmią jak przeskok płyty albo muzyka spóźnia się na akcję.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Przejścia w rytmie

## Problem

Zmiana w chwili zdarzenia mija uderzenie średnio o 144 ms i słychać potknięcie.

## Przepis

1. Jeden zegar: tempo, metrum, chwila startu. Wszystko pyta o czas właśnie jego.
2. Pilność do 0,25: następny takt. Do 0,5: pół taktu. Do 0,8: ćwierćnuta. Powyżej: ósemka.
3. Planuj z zapasem 30 ms, bo dźwięk trzeba zamówić przed czasem.
4. Na zmianę spokojną można czekać do 2,3 s. Gracz tego nie zauważy, potknięcie tak.

## Kod

`new Zegar(bpm, metrum, start).zmiana(teraz, pilność)` z [kod.mjs](kod.mjs).

## Próba

Czy zmiana muzyki trafia w rytm i nie każe zbyt długo czekać, gdy jest pilna?

| Miara | zmiana natychmiast | przepis | Warunek |
|---|--:|--:|---|
| odejście od uderzenia (ms) | 144 | 24,5 | < 80 |
| czekanie przy pilnej zmianie (ms) | 0 | 187 | < 250 |
| najdłuższe czekanie (s) | 0 | 2,3 | < 2,4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-przejscia-na-takt`.

## Odrzucone

Natychmiast, bez siatki.

## Odbiór

- [ ] pilne zmiany w ciągu 250 ms
- [ ] nigdy dłużej niż takt

## Granice

Zmiana tempa wymaga nowego zegara od granicy taktu. Czas bierz z `AudioContext.currentTime`, nigdy z klatek.

## Źródło

Odcinki 1–4 taktów i przejścia na granicach: G. Whitmore (GDC 2009) **[K]**. Pomiar własny **[Z]**.
