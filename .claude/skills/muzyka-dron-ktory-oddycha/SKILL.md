---
name: muzyka-dron-ktory-oddycha
description: Długi niski dźwięk, który narasta, opada i czasem milknie. Sięgnij, gdy w tle ma wisieć ton, a nie może męczyć ani zjadać głośności.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Dron, który oddycha

## Problem

Stały ton gra minutę bez przerwy, ucho przestaje go słyszeć, a zapas głośności i tak zajmuje.

## Przepis

1. Oddechy po 9–19 s, kształt sinusa podniesionego do potęgi 0,8.
2. Siła każdego oddechu inna: 0,62–1.
3. Co czwarty oddech zastąp ciszą.
4. Brzmienie z `dzwiek-spiewajaca-wydma`, ton D (73,42 Hz).

## Kod

`dron(sekundy, Hz, ziarno)` i sam przebieg `oddech(sekundy, ziarno)` z [kod.mjs](kod.mjs).

## Próba

Czy długi dźwięk w tle żyje i czasem milknie, zamiast wisieć bez końca?

| Miara | stały dźwięk | przepis | Warunek |
|---|--:|--:|---|
| zmiana głośności w ciągu minuty (dB) | 3,2 | 11,5 | > 8 |
| cisza (% czasu) | 0 | 15 | > 12 |
| najdłużej bez przerwy (s) | 60 | 12,5 | < 26 |
| strata na telefonie (dB) | 5,6 | 6 | < 8 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-dron-ktory-oddycha`.

## Odrzucone

Stała siła: zmiana 3,2 dB w ciągu minuty, zero ciszy.

## Odbiór

- [ ] zmiana głośności powyżej 8 dB
- [ ] ponad 12% czasu w ciszy

## Granice

Pod melodią w bayati dron tylko na tonice lub kwincie.

## Źródło

Liczby własne **[Z]**. Audyt naszej gry: dron bez przerwy był jedną z przyczyn zakresu 1 LU.
