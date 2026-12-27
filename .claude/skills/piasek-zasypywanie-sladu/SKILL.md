---
name: piasek-zasypywanie-sladu
description: Ślady w piasku znikają od strony wiatru i w tym samym tempie przy 30 i 120 klatkach. Sięgnij, gdy masz mapę śladów, śniegu lub błota aktualizowaną co klatkę.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Zasypywanie śladów

## Problem

`mapa *= .985` co klatkę zasypuje na szybkim telefonie cztery razy szybciej niż na wolnym, a w teksturze ośmiobitowej nigdy nie dochodzi do zera.

## Przepis

1. Aktualizuj mapę stałym krokiem 0,1 s. `Kroki()` mówi, ile kroków należy się w tej klatce.
2. Mapa ma format zmiennoprzecinkowy (R16F lub RGBA16F).
3. Rów wypełnia się szybciej pod ścianą zawietrzną: czynnik 1 + 2,6 × nachylenie w dół z wiatrem.
4. Wał znika szybciej od strony wiatru, bo wiatr go ścina.
5. Gdzie ściana przekracza 31°, dodaj osuwanie do sąsiadów.
6. Tempo dobierz do sceny: w ciszy minuty, w burzy sekundy.

## Kod

`zasyp(mapa, teksel, wiatr, metryNaTeksel, krok, T)` oraz `Kroki()` z [kod.mjs](kod.mjs).

## Próba

Czy ślad znika tak samo przy 30 i 120 klatkach i od właściwej strony?

| Miara | mnożenie przez 0,985 w każdej klatce | przepis | Warunek |
|---|--:|--:|---|
| różnica między 30, 60 a 120 klatkami (%) | 31,1 | 0 | < 2 |
| przybyło piasku pod zawietrzną ścianą względem przeciwnej (×) | 1 | 1,7 | > 1,4 |
| najstromsza ściana (°) | 3,9 | 25,8 | < 35 |
| zostało ze śladu po 2,5 s (%) | 10,4 | 48,4 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-zasypywanie-sladu`.

## Odrzucone

`pow(.985, dt·60)` naprawia tempo, ale dalej zasypuje równo z obu stron i niczego nie osuwa.

## Odbiór

- [ ] różnica między 30, 60 i 120 klatkami poniżej 2%
- [ ] pod zawietrzną ścianą przybywa co najmniej 1,4 raza więcej piasku
- [ ] ściany poniżej 35°

## Granice

Przewijanie mapy razem z kamerą rób o całe teksele, inaczej ślad się rozmywa. Zapas kroków ogranicz do czterech, żeby po powrocie z tła nie było zacięcia.

## Źródło

Jednostronne zasypywanie: rozdział 04 **[K]**. Równania i liczby własne **[Z]**.
