---
name: obiekty-kopula-i-minaret
description: Żebrowana kopuła na bębnie z oknami i smukły minaret z balkonami, czytelne jako znak z kilometra. Sięgnij, gdy miasto na horyzoncie jest płaską kreską albo gdy kopuła wygląda jak półkula na puszce.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kopuła i minaret

## Problem

Półkula na walcu i stożek na rurze znikają w tłumie. Z daleka nie mają żadnego własnego znaku.

## Przepis

1. Kopułę narysuj profilem: u nasady lekko węższa, w jednej czwartej najszersza (1,045), dalej ostro w szpic. Wysokość 1,6 promienia.
2. Daj 16–24 żeber z głębokością 7% promienia. Mają łapać światło po jednej stronie.
3. Pod kopułą bęben z ciemnymi oknami, pod nim cokół szerszy o jedną czwartą. Trzy stopnie szerokości, nie jeden.
4. Iglica: kula, mniejsza kula, ostrze. Złoto daj tylko tam.
5. Minaret jest 6–7 razy wyższy niż szerszy. Trzy piętra o wysokościach 36, 20 i 11%, każde węższe.
6. Balkony wysuń na dwukrotność trzonu, na wspornikach. To one robią znak z daleka.
7. Środkowe piętro żłob spiralnie. Szczyt zamknij latarnią i małą kopułą szerszą od szyi.

## Kod

`kod.mjs`: `obrotowa(profil,{zb,gz,skret})`, `KOPULA`, `iglica`, `kopula(z,c,r)`, `minaret(z,c,H)`.

## Próba

Czy kopuła i minaret mają własny znak, gdy na horyzoncie zostaje z nich trzydzieści pikseli?

| Miara | walec, półkula i stożek | przepis | Warunek |
|---|--:|--:|---|
| zmiany szerokości obrysu przy 30 pikselach | 1 | 7 | > 6 |
| smukłość minaretu (×) | 7,5 | 6,3 | > 5 |
| trójkątów | 1072 | 12 310 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-kopula-i-minaret`. Po prawej dwa różne znaki: ciężka cebula i cienka igła z trzema węzłami. Turkus i złoto świecą na beżu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Gładka półkula: zero żeber, zero cienia. Minaret z balkonami 1,7 raza szerszymi od trzonu: przy 30 pikselach balkony znikały.

## Odbiór

- [ ] Przy 30 pikselach wysokości obrys zmienia szerokość co najmniej 7 razy.
- [ ] Minaret jest ponad 5 razy wyższy niż szerszy.
- [ ] Kolor kopuły nie powtarza się na niczym innym w kadrze.

## Granice

12 tysięcy trójkątów to wersja bliska. Z 300 m wystarcza ósma część: te same profile z mniejszą liczbą boków.

## Źródło

Pomiar własny: zmiany obrysu 1 → 7, smukłość 6,3 [Z]. Proporcje budowli to synteza własna, nie kopia konkretnego zabytku.
