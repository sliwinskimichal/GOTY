---
name: piasek-bruzda-z-walami
description: Rów w piasku po czymś ciężkim, z wałami wyciśniętego piasku po bokach i ścianami nie stromszymi niż 34°. Sięgnij, gdy potwór, pojazd, koło albo wleczony ładunek ma zostawić ślad.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: rozgrywka, uroda
  sprawdzony: 2026-12-27
---

# Bruzda z wałami

## Problem

Samo wgniecenie wygląda jak wycięta foremka. Piasek nie znika, tylko wychodzi na boki i tam rzuca cień.

## Przepis

1. Rów ma przekrój kosinusa, głębokość najwyżej .38 połowy szerokości. Głębszy zawaliłby się pod kątem zsypu.
2. Po bokach wały: strome od środka, łagodne na zewnątrz, sięgają 2,5 połowy szerokości.
3. Wysokość wału .443 głębokości. Wtedy w wałach leży 70% wyjętego piasku, a reszta to ubicie.
4. Wzdłuż wału dodaj grudki (`grudki()`), na dnie rowu nie: tam piasek jest wygnieciony gładko.
5. Zmarszczki wygaś w całym pasie śladu.

## Kod

`bruzda(odległość, połowaSzerokości, głębokość)` z [kod.mjs](kod.mjs) zwraca wysokość i nachylenie. `grudki(wzdłuż, odległość, r)` to mnożnik.

## Próba

Czy piasek wyciśnięty z rowu gdzieś leży, a ściany są tak strome, jak pozwala piasek?

| Miara | samo wgniecenie | przepis | Warunek |
|---|--:|--:|---|
| piasek w wałach względem piasku wyjętego z rowu (%) | 0 | 70 | > 55 |
| najstromsza ściana (°) | 41,2 | 33,5 | < 35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-bruzda-z-walami`. Po prawej widać ciężar: poszarpane wały łapią światło, a rów tonie w cieniu. Po lewej ten sam rów wygląda jak droga.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wały bez grudek: równe jak krawężnik. Głębokość bez ograniczenia: ściana 41°, jakiej suchy piasek nie utrzyma.

## Odbiór

- [ ] w wałach co najmniej 55% wyjętego piasku
- [ ] najstromsza ściana poniżej 35°
- [ ] brak uskoku na brzegu śladu

## Granice

Na mokrym piasku ściany mogą być strome, a wały mniejsze. Szybki ślad (powyżej 20 m/s) potrzebuje jeszcze bryzgu: dziedzina `efekty`.

## Źródło

Wały śladu w snowflow (MIT) i 2.5D trail z rozdziału 04 **[K]**. Bilans piasku i liczby własne **[Z]**.
