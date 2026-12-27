---
name: obiekty-wietrzenie-krawedzi
description: "Zużycie krawędzi kamienia: odpryski w samej bryle oraz jaśniejsze, starte miejsca w materiale. Sięgnij, gdy blok, mur, cokół albo posąg wygląda jak świeżo wydrukowany lub ma krawędzie obrysowane równą jasną kreską."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Zużyta krawędź, nie obrysowana krawędź

## Problem

Dwie typowe skrajności: szum rzucony wszędzie (plamy na środku ściany) albo jasny obrys każdej krawędzi. Pierwsza nie ma przyczyny, druga wygląda jak rysunek techniczny.

## Przepis

1. Zbuduj bryłę dwa razy: ostrą i z zaokrągleniem `r`. Dla bloku 2–3 m weź `r` 0,2–0,3 m.
2. Podziel przestrzeń na komórki ok. 0,7 m. W połowie z nich krawędź przejmuje wersja obła (`odpryski`). Ściany zostają nietknięte.
3. Głębokość odprysku losuj osobno dla każdej komórki, od lekkiego starcia do pełnego zaokrąglenia.
4. Wypukłość policz raz, przy pieczeniu siatki, i zapisz w wierzchołku.
5. Starcie w materiale to wypukłość × szum: ma objąć 40–70% długości krawędzi, na górze trochę więcej.
6. Starte miejsce rozjaśnij i odbarw. Zagłębienia przyciemnij i ociepl. Kurz połóż na tym, co patrzy w górę.

## Kod

`kod.mjs`: `odpryski(ostra, obla, x,y,z, {r,dl,ile})`, GLSL `STARCIE`: `starcie`, `brud`, `kurz`, `zuzyty(alb,p,N,e,sila)`.

## Próba

Czy starcie siedzi na wypukłych krawędziach, ale nie obrysowuje ich w całości?

| Miara | sam szum | cały obrys | przepis | Warunek |
|---|--:|--:|--:|---|
| starte miejsca leżące przy krawędzi (%) | 38,3 | 100 | 99,9 | > 85 |
| odchyłka od startej połowy krawędzi (55%) (pp) | 1,7 | 45 | 4,1 | < 16 |
| starta część całej powierzchni (%) | 34,6 | 16,4 | 5,2 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-wietrzenie-krawedzi`. Po lewej blok z równą jasną ramką. Po prawej krawędź miejscami ostra, miejscami odłupana, z jasnym kamieniem tylko w odpryskach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam szum: tylko 38% startych miejsc leżało przy krawędzi. Pełny obrys wypukłości: starte 100% krawędzi.

## Odbiór

- [ ] Co najmniej 85% startych miejsc leży przy krawędzi.
- [ ] Starte jest 40–70% długości krawędzi, nie całość.
- [ ] Środek ściany nie ma śladów starcia.

## Granice

Rozmiar odprysku trzymaj w metrach, nie w proporcji do bryły: mały blok i kolos mają odpryski podobnej wielkości, a kolos ma ich po prostu więcej.

## Źródło

Pomiar własny: przy krawędzi 38% → 99,9%, odchyłka od startej połowy 45 → 4,1 punktu [Z]. „Zużycie ma mieć przyczynę”: wolffe/three.js-skills (MIT) [K].
