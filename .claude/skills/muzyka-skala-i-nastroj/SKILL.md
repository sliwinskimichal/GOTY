---
name: muzyka-skala-i-nastroj
description: Wybór skali pasującej do świata gry, z ćwierćtonami zamiast filmowego „orientu”. Sięgnij, gdy zaczynasz muzykę, brzmi ona jak pocztówka albo potrzebujesz wiedzieć, na której nucie skończyć frazę.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: wycinek
  sprawdzony: 2026-12-27
---

# Skala i nastrój

## Problem

Hidżaz z krokiem trzech półtonów to dźwiękowy kostium: od pierwszej sekundy mówi „pustynia z filmu”, a nie „to miejsce”.

## Przepis

1. Świat pustynny: bayati od D. Drugi stopień leży 150 centów nad toniką, między klawiszami pianina.
2. Zagrożenie: frygijska. Praca i droga: dorycka. Znajdźki: pentatonika.
3. Hidżaz tylko na chwilę, jako obcy, wrogi kolor.
4. Każdy stopień ma liczbę napięcia. Frazę kończ na stopniu z napięciem do 0,2 (tonika, kwarta, kwinta).

## Kod

`nuta(skala, stopień, tonika)` i `rozwiazanie(skala, stopień)` z [kod.mjs](kod.mjs).

## Próba

Czy skala brzmi własnym głosem, a nie jak pocztówka z pustyni, i czy nie zgrzyta z długim dźwiękiem w tle?

| Miara | hidżaz, jak w filmach | przepis: bayati | Warunek |
|---|--:|--:|---|
| odległość od stroju zachodniego (centy) | 0 | 50 | > 40 |
| zgrzyt melodii z dronem (×100) | 21,7 | 22,7 | < 25 |
| największy krok (300 to znak rozpoznawczy „orientu” z filmów) (centy) | 300 | 200 | < 250 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-skala-i-nastroj`.

## Odrzucone

Hidżaz jako podstawa: krok 300 centów, odległość od stroju zachodniego 0.

## Odbiór

- [ ] co najmniej jeden stopień oddalony o 40 centów od klawiszy
- [ ] żaden krok większy niż 250 centów

## Granice

Zgrzyt z dronem jest praktycznie taki sam jak w hidżazie (22,7 wobec 21,7), więc zysk jest w charakterze, a nie w czystości. Akordy z drugim stopniem bayati brzmią fałszywie: prowadź jedną melodię nad dronem.

## Źródło

Skale bliskowschodnie, podręcznikowe **[S]**. Pomiar własny **[Z]**.
