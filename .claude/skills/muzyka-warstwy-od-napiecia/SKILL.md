---
name: muzyka-warstwy-od-napiecia
description: Instrumenty wchodzą i wychodzą razem z napięciem gry, bez migania. Sięgnij, gdy muzyka ma reagować na akcję albo reaguje zbyt nerwowo.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Warstwy za napięciem

## Problem

Proste progi włączają i wyłączają instrumenty 45 razy na minutę, prawie zawsze w środku taktu.

## Przepis

1. Wygładź napięcie: w górę szybko (0,9 s), w dół wolno (2,5 s).
2. Próg wyjścia o 0,12 niższy od progu wejścia.
3. Zmiana tylko na granicy taktu, o jedną warstwę, najwyżej raz na dwa takty.
4. Progi dla czterech warstw: 0,15; 0,35; 0,55; 0,75.

## Kod

`new Warstwy(progi).krok(napięcie, dt, takt)` z [kod.mjs](kod.mjs). Numer taktu z `muzyka-przejscia-na-takt`.

## Próba

Czy muzyka idzie za napięciem, ale instrumenty nie migają?

| Miara | proste progi | przepis | Warunek |
|---|--:|--:|---|
| zmiany warstw na minutę | 45 | 5 | < 10 |
| zgodność z napięciem sceny | 0,98 | 0,82 | > 0,75 |
| zmiany w środku taktu (%) | 95 | 0 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-warstwy-od-napiecia`.

## Odrzucone

Progi bez zapasu: zgodność z napięciem 0,98, ale nie da się tego słuchać.

## Odbiór

- [ ] mniej niż 10 zmian na minutę
- [ ] zgodność z napięciem powyżej 0,75

## Granice

Nagły zwrot (śmierć, finał) omija tę ścieżkę i dostaje własne przejście.

## Źródło

Osiem ścieżek i nastroje w GTA V **[K]**, zmiany na granicy taktu: G. Whitmore (GDC 2009) **[K]**. Liczby własne **[Z]**.
