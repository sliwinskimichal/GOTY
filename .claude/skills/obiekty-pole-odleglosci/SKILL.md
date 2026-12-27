---
name: obiekty-pole-odleglosci
description: "Pole odległości, które nie kłamie: bryły, miękkie łączenie, szum, komórki i rzeźba powierzchni w czystym JavaScripcie. Sięgnij, gdy rzeźbisz kodem skałę, posąg albo budowlę i potrzebujesz pola do siatki lub do marszu po promieniu."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Pole odległości, które nie przeskakuje ścian

## Problem

Spłaszczona kula liczona „na oko” i szum dodany wprost do odległości podają za duże wartości. Promień przelatuje wtedy przez cienką ścianę, a siatka dostaje dziury.

## Przepis

1. Trzymaj jedną umowę: pole może podać za mało, nigdy za dużo.
2. Elipsoidę licz jako `a·(a−1)/b`, gdzie `a` to długość punktu podzielonego przez promienie, a `b` – przez ich kwadraty. Nie mnóż `(a−1)` przez największy promień.
3. Wypukłości dodawaj przez `relief(d, a, L, wys)`: dzieli wynik przez `1 + 0,7·L` i liczy szum tylko blisko powierzchni.
4. `L` to amplituda × gęstość × nachylenie klocka: 2,2 dla szumu, 2,4 dla czterech oktaw, 4,7 dla grzbietów, 1 dla komórek.
5. Bryły łącz przez `smin`/`smax`. Te nie psują nachylenia.
6. Losowość bierz z liczb całkowitych (`hash`), nie z `sin`: daleko od zera sinus zaczyna się powtarzać.

## Kod

`kod.mjs`: `sph ell box cap cyl tor pol`, `smin smax relief`, `noise fbm ridge komorki hash`, `rx ry rz prof`.

## Próba

Czy pole odległości nie kłamie, czyli nie przeskakuje powierzchni i nie zostawia dziur?

| Miara | zwykłe składanie brył | przepis | Warunek |
|---|--:|--:|---|
| promienie, które przeszły na wylot przez ścianę (%) | 6,7 | 0 | < 0,1 |
| miejsca, gdzie pole rośnie za szybko (%) | 70,6 | 1,3 | < 3 |
| kroki na promień | 7 | 14,8 | < 40 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-pole-odleglosci`.

## Odrzucone

Dzielenie przez `√(1+L²)` z nachyleniem 1,35: zostawiało 1,7% złych promieni i 23% miejsc, gdzie pole rosło za szybko.

## Odbiór

- [ ] W 700 losowych punktach blisko powierzchni nachylenie pola przekracza 1,08 najwyżej w 3% miejsc.
- [ ] Żaden promień nie przechodzi na wylot przez ścianę, którą widzi drobny, stały krok.

## Granice

Podwaja liczbę kroków marszu (7 → 15 na promień). Do samej siatki, bez marszu, można brać `L` o połowę mniejsze.

## Źródło

Pomiar własny 6,7% → 0% promieni na wylot [Z]. Nachylenia klocków z 20 000 punktów [Z]. Wzór na elipsoidę: Inigo Quilez, iquilezles.org [K].
