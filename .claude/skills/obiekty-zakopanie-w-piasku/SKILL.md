---
name: obiekty-zakopanie-w-piasku
description: "Osadza dowolny obiekt w pustyni: rów wymyty od wiatru, zaspa z tyłu, przechył i piasek wchodzący na ściany. Sięgnij, gdy budowla lub posąg stoi na piasku jak figura na stole albo gdy linia styku jest prosta."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: uklad, tresc
  sprawdzony: 2026-12-27
---

# Zakopanie w piasku

## Problem

Prosta linia styku krzyczy, że obiekt położono wczoraj. Samo wkopanie głębiej nic nie zmienia, linia dalej jest prosta.

## Przepis

1. Policz ziemię wokół obiektu tą samą funkcją dla siatki, fizyki i cienia: rów od strony wiatru, wał po bokach, długa zaspa z tyłu.
2. Zakop obiekt na 0,6–1,0 połowy jego szerokości. Cokół ma częściowo zniknąć.
3. Przechyl o 4–7° pod wiatr: tam ziemia została wymyta.
4. Na ścianach połóż piasek według wysokości nad gruntem: nieregularny pas do 0,75 m, wyżej tylko półki i rowki.
5. Przyciemnij dolne 1,5 m obiektu.
6. Zaspa ma iść w kierunku wiatru całego świata i być dłuższa niż obiekt jest wysoki, gdy stoi tu od wieków.
7. Sprawdź kadr w bocznym słońcu. Na wprost zaspa jest niewidoczna.

## Kod

`kod.mjs`: `zaspa(x,z,w,r,H)` (bliźniak wersji GLSL), `osadz({r,H,wiatr,sila})` → `{ziemia, glebia, px, pz}`, `styk`, GLSL `PRZYPIASEK`.

## Próba

Czy obiekt wyrasta z pustyni, a nie stoi na niej jak figura na stole?

| Miara | postawiony na piasku | wkopany pionowo | przepis | Warunek |
|---|--:|--:|--:|---|
| rozpiętość linii styku (m) | 0 | 0 | 2,1 | > 0,9 |
| skok jasności na styku z piaskiem (%) | 68,3 | 69,8 | 56,2 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-zakopanie-w-piasku`. Dwa pierwsze obeliski ktoś postawił. Trzeci był tu przed wydmą, a ona już dochodzi mu do pierwszego pasa.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wkopanie pionowe na 1,3 m: rozpiętość linii styku dalej 0.

## Odbiór

- [ ] Linia styku ma rozpiętość ponad 0,9 m.
- [ ] Zaspa leży po stronie zgodnej z wiatrem w całej scenie.
- [ ] Z drogi nie widać całego obrysu podstawy.

## Granice

Obiekt, z którym gracz się zderza, może mieć przechył i zaspę tylko wtedy, gdy fizyka czyta tę samą funkcję `ziemia`.

## Źródło

Pomiar własny: rozpiętość styku 0 → 0 → 2,1 m, skok jasności 68 → 56% [Z]. Kształt rowu i zaspy: `piasek-zaspa-za-obiektem`.
