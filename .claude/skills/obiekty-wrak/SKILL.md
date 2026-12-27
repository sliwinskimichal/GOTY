---
name: obiekty-wrak
description: "Wrak statku na pustyni: zdarte klepki, wręgi na tle nieba, złamany maszt, przechył i wydma po jednej burcie. Sięgnij, gdy świat ma opowiadać, że kiedyś było tu morze, albo gdy wrak wygląda jak nowa łódka postawiona na piasku."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Wrak

## Problem

Cały kadłub z równą burtą to łódka. Wrak zaczyna się tam, gdzie widać, jak był zbudowany.

## Przepis

1. Zacznij od poprawnego kadłuba: stępka wygięta ku górze, dziób wyższy od rufy, najszerzej za połową.
2. Zdejmij klepki w trzech miejscach, najwięcej przy burcie po stronie kamery. Dziury mają brzegi z szumu, nie z koła.
3. Wręgi wypuść ponad burtę o 0–2 m, każdy inaczej, co trzeci ułam nisko. To one robią obrys.
4. Zostaw jeden mocny pion: złamany maszt z resztką rei.
5. Przechyl kadłub o 15–20° na burtę i opuść rufę. Wydma leży po stronie zawietrznej i wchodzi do środka.
6. Drewno: ciemne i chłodne na dole, wypłowiałe i szare od góry. Ma być 2–3 razy ciemniejsze od piasku, inaczej znika.
7. Przy burcie postaw człowieka albo zwisającą linę.

## Kod

`kod.mjs`: `wrak()` → pole odległości (ok. 21 × 7 × 10, skaluj ×2). Materiał `DREWNO` w `proba.mjs`.

## Próba

Czy wrak pokazuje swoją konstrukcję i powód, dla którego tu leży?

| Miara | kadłub z maszyny do skorupek | przepis | Warunek |
|---|--:|--:|---|
| elementy konstrukcji widoczne na tle nieba | 1 | 12 | > 5 |
| bogactwo obrysu z boku (×) | 1 | 1,7 | > 1,3 |
| trójkątów | 22 790 | 63 410 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-wrak`. Po prawej grzebień wręgów na niebie i ciemne wnętrze: od razu widać, że to było duże, drewniane i że już nie popłynie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Drewno w kolorze piasku: wrak był zrobiony poprawnie, a w kadrze go nie było.

## Odbiór

- [ ] Na tle nieba widać osobno ponad 5 elementów konstrukcji.
- [ ] Bogactwo obrysu z boku przekracza 1,3.
- [ ] Wiadomo, gdzie dziób i w którą stronę płynął.

## Granice

63 tysiące trójkątów to surowa siatka z pola. Przed grą uprość ją do 8–12 tysięcy (`obiekty-uproszczenie-siatki`).

## Źródło

Pomiar własny: elementy na tle nieba 1 → 12, obrys 1,0 → 1,7 [Z]. Każda część ma pokazywać, po co jest: three.js-skills [K].
