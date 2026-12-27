---
name: dzwiek-kierunek
description: Położenie dźwięku w panoramie, z tyłu i poza kadrem, bezpieczne dla jednego głośnika i słuchawek. Sięgnij, gdy gracz ma usłyszeć, z której strony coś nadchodzi.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Strona i plecy

## Problem

Pełna panorama wyłącza jedno ucho w słuchawkach, a na jednym głośniku telefonu dźwięk cichnie o 3 dB.

## Przepis

1. Panorama najwyżej w połowie szerokości: sin(kąt) · 0,5.
2. Z boku i z tyłu ciemniej: 16 kHz na wprost, 6,4 kHz z boku, 2,6 kHz za plecami.
3. Z tyłu ciszej o 2,4 dB.
4. Bez opóźniania dalszego ucha.

## Kod

`parametry(kąt)` do węzłów WebAudio, `ustaw(nagranie, kąt)` do liczenia; z [kod.mjs](kod.mjs).

## Próba

Czy słychać stronę, ale żadne ucho nie zostaje puste, a tył brzmi inaczej niż przód?

| Miara | pełna panorama | pół szerokości i opóźnione ucho | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica uszu dla dźwięku z boku (dB) | 165 | 7,7 | 7,7 | < 10 |
| różnica uszu przy 20° (dB) | 4,9 | 2,4 | 2,4 | > 1,5 |
| zmiana głośności na jednym głośniku (dB) | −3 | −4,7 | −2,2 | > −2,5 |
| jasność z tyłu do jasności z przodu | 1 | 0,78 | 0,78 | < 0,9 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-kierunek`.

## Odrzucone

Opóźnienie dalszego ucha o 0,35 ms: w słuchawkach realistyczne, ale na jednym głośniku telefonu kopie się znoszą i ginie 4,7 dB.

## Odbiór

- [ ] różnica uszu dla dźwięku z boku poniżej 10 dB
- [ ] na jednym głośniku strata mniejsza niż 2,5 dB

## Granice

Nie rozróżnia góry i dołu. Dźwięki interfejsu i muzyka zostają na środku.

## Źródło

Ograniczona panorama i ciemniejsze dźwięki poza kadrem: The Dark Pictures, Pratt (GDC 2023) **[K]**. Pomiar własny **[Z]**.
