---
name: dzwiek-oddalenie
description: "Odległość słyszalna w barwie, spóźnieniu i pogłosie, a nie tylko w głośności. Sięgnij, gdy źródło dźwięku bywa blisko i daleko: burza, drugie stworzenie, walący się posąg."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Dźwięk z daleka

## Problem

Samo ściszanie daje cichy bliski dźwięk, a nie głośny daleki.

## Przepis

1. Głośność 1 / (1 + (m − 12) / 48).
2. Odcięcie góry: 1000 · (545 / m)^0,526 Hz. Z 60 m zostaje 3,2 kHz, z 600 m niecały 1 kHz.
3. Spóźnienie m / 343 s. Od ok. 60 m słychać je wyraźnie i buduje skalę.
4. Udział pogłosu 1 − 1 / (1 + m / 140).

## Kod

`parametry(metry)` do węzłów WebAudio i `oddal(nagranie, metry)` do liczenia, z [kod.mjs](kod.mjs).

## Próba

Czy po samej barwie słychać, że coś jest daleko?

| Miara | tylko ciszej | przepis | Warunek |
|---|--:|--:|---|
| jasność z 12 m do jasności z 600 m (razy) | 1 | 2,1 | > 2 |
| błąd opóźnienia dźwięku (ms) | 1749 | 0,91 | < 8 |
| kolejność głośności zgodna z odległością | 1 | 1 | > 0,99 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-oddalenie`.

## Odrzucone

Łagodne odcięcie 18000 / (1 + m / 70): z 600 m dźwięk był tylko 1,6 raza ciemniejszy.

## Odbiór

- [ ] z 600 m co najmniej 2 razy ciemniej niż z 12 m
- [ ] spóźnienie zgodne z odległością na ekranie

## Granice

Wzór na odcięcie to przybliżenie suchego powietrza. Dźwięki, od których zależy życie gracza (ostrzeżenie), graj bez spóźnienia.

## Źródło

Osobne nagrania dla bliska i daleka: D. Philipp (GDC 2017), S. Johnson **[K]**. Pochłanianie w powietrzu rośnie prawie z kwadratem częstotliwości **[S]**. Pomiar własny **[Z]**.
