---
name: piasek-polysk-pod-slonce
description: Lśniąca tafla na piasku widoczna tylko pod niskie słońce i pod płaskim kątem. Sięgnij, gdy kadr pod światło jest matowy albo piasek błyszczy się także z góry i wygląda na mokry.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Połysk pod słońce

## Problem

Zwykły połysk daje na piasku jasny placek jak na lodzie. Bez połysku kadr pod słońce traci najładniejszy efekt pustyni.

## Przepis

1. Siłę mnoż przez piątą potęgę kąta patrzenia: z góry zostaje zero, przy horyzoncie pełnia.
2. Mnoż przez to, jak bardzo kamera patrzy w stronę słońca (iloczyn kierunków w poziomie).
3. Szeroki płat: wykładnik 5 na zoranym, 11 na świeżo nawianym piasku.
4. Tnij cieniem i padaniem słońca. W cieniu wydmy nie ma żadnego połysku.
5. Najjaśniejsze miejsce trzymaj poniżej 2,2 jasności matowego piasku. Powyżej wygląda jak lód.

## Kod

`tafla(normalna, doKamery, doSłońca, cień, gładkość)` z [kod.mjs](kod.mjs). Dodaj do gotowej barwy. Normalna gładka, bez zmarszczek.

## Próba

Czy piasek lśni pod słońce, a z góry i ze słońcem za plecami pozostaje matowy?

| Miara | bez połysku | przepis | Warunek |
|---|--:|--:|---|
| jasność pod słońce względem jasności ze słońcem (×) | 1 | 1,7 | > 1,4 |
| zmiana przy patrzeniu z góry (%) | 0 | 0,0015 | < 4 |
| najjaśniejsze miejsce (powyżej 2,2 to już lód) (×) | 1 | 1,8 | < 2,2 |
| jasność z boku względem jasności ze słońcem (×) | 1 | 1 | < 1,1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-polysk-pod-slonce`. Po prawej grzbiety pod słońcem mają jedwabny blask, który znika, gdy stok się odwraca. Reszta kadru jest identyczna.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wykładnik 26 i pięciokrotnie większa siła: biały placek jak na lodzie, jasność 6,8 raza.

## Odbiór

- [ ] pod słońce 1,35–2,2 raza jaśniej niż ze słońcem za plecami
- [ ] patrząc z góry zmiana poniżej 4%

## Granice

Przy słońcu wyżej niż 25° efekt prawie znika i tak ma być.

## Źródło

„Ocean specular” na piasku w Journey **[S]**, wzór i liczby własne **[Z]**.
