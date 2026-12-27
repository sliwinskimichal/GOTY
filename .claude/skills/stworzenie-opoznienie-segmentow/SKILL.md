---
name: stworzenie-opoznienie-segmentow
description: Szarpnięcie biegnie od głowy do ogona jak po sprężynie, a przy zwykłej jeździe przez ciało przepływają zgrubienia. Sięgnij, gdy długi stwór jedzie prosto i wygląda jak sztywna rura albo gdy wszystkie jego części ruszają naraz.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Opóźnienie segmentów

## Problem

Kamera jedzie za głową, więc na prostej nic się w ciele nie rusza: granice segmentów stoją w kadrze co do piksela. Uderzenie i ostroga docierają do ogona w tej samej klatce.

## Przepis

1. Trzymaj po jednej liczbie na segment: o ile metrów jest dalej od głowy, niż wynika z długości (`Sprezyste`).
2. Co klatkę podaj przyspieszenie głowy. Fala biegnie 210 m/s, a rozciągnięcie nie przekroczy zmiany prędkości podzielonej przez tę liczbę.
3. Dodaj lepkość 0,05 s. Rozmazuje uderzenie, zanim dojdzie do jeźdźca.
4. Dołóż stałe fale skurczu co 44 m (`skurcz`), z fazą `droga − d`. Zgrubienie stoi względem piasku, a ciało przez nie przepływa, jak u dżdżownicy.
5. Pod jeźdźcem fale skurczu prawie wygaś. 0,3 m tam i z powrotem półtora raza na sekundę to przeciążenie ponad 2 g.
6. Przesunięcie dodaj do odległości, z której segment czyta tor: `d + u`.

## Kod

ciało.krok(przyspieszenie, dt); const u = ciało.w(d) + skurcz(d, droga).u; const p = slad.gladko(d + u);

## Próba

Czy przy jeździe prosto widać, że ciało żyje, a szarpnięcie biegnie od głowy do ogona?

| Miara | sztywne ciało (dziś) | wszystkie segmenty naraz | przepis | Warunek |
|---|--:|--:|--:|---|
| granica segmentu wędruje w kadrze gry przy jeździe (px CSS) | 0 | 13,2 | 32,2 | > 8 |
| największe rozciągnięcie między segmentami (%) | 0 | 0,72 | 6,5 | < 9 |
| ogon odpowiada na ostrogę po (ms) | 0 | 0 | 367 | > 250 |
| najsilniejsze szarpnięcie jeźdźca wzdłuż ciała (m/s²) | 243 | 243 | 91,9 |  |
| drganie, które zostaje po 4 s (%) | 0 | 100 | 0,62 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-opoznienie-segmentow`.

## Odrzucone

Wszystkie segmenty rozciągane naraz: granice też się ruszają (13 px), ale ciało wygląda jak guma ciągnięta za koniec, a ogon odpowiada natychmiast.

## Odbiór

- [ ] Przy jeździe prosto widać, że fałdy między segmentami otwierają się i zamykają.
- [ ] Po ostrodze ogon rusza wyraźnie później niż głowa.
- [ ] Po czterech sekundach od szarpnięcia nic już nie drga.

## Granice

Lepkość powyżej 0,1 s rozsypuje obliczenia przy kroku 1/240 s. Fizyka gry nadal liczy sztywne ciało, przesunięcie jest tylko na obrazie i sięga pod jeźdźcem około metra.

## Źródło

[Z] granica segmentu wędruje w kadrze gry o 0 → 13 → 32 px; ogon odpowiada po 0 → 0 → 367 ms; największe rozciągnięcie 6,5%; najsilniejsze szarpnięcie jeźdźca 243 → 92 m/s². [K] fala ściskania ±4,5%: sandworm MK-X (MIT).
