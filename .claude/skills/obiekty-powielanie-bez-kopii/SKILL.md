---
name: obiekty-powielanie-bez-kopii
description: "Wiele posągów, głazów albo słupów z jednego modelu tak, żeby nikt nie zauważył powtórki: uszkodzone odmiany, różne wkopanie i cokoły, a obsada wybierana według różnicy obrysów w kadrze. Sięgnij, gdy ustawiasz aleję, szpaler, pole głazów albo kilka takich samych budowli obok siebie."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Powielanie bez kopii

## Problem

Czternaście kopii tej samej rzeźby wygląda jak czternaście kopii. Losowy obrót i skala prawie nic nie zmieniają: najbardziej podobna para obrysów różni się wtedy o 3%, bo oko rozpoznaje sylwetkę, a nie kąt.

## Przepis

1. Z jednego modelu zrób 2–3 odmiany uszkodzone przez `ulam(M, wysokosc, {poch, bok, ziarno})`: bez głowy, przecięty w pasie, same nogi. Mapa pozostaje wspólna, dochodzi kilka tysięcy trójkątów.
2. Ustaw sztuki funkcją `obsada(wersje, miejsca, {okno:5, prob:90})`. Dla każdego miejsca losuje ona 90 ustawień i bierze to, którego obrys najbardziej różni się od sąsiadów widocznych w tym samym kadrze.
3. Najwięcej daje wysokość: część sztuk stoi na cokole, część jest wkopana po kolana (`zakop:[-2.6, 2.2]`). Obrót do ±0,42 rad i przechył do ±0,11 rad dopełniają resztę.
4. Pilnuj kompozycji zasadą `aleja(n)`: pierwsza i ostatnia para całe, najwyżej co trzecia sztuka złamana, nigdy dwie złamane obok siebie.
5. Odłamana część leży przy swoim posągu (`upadek`), na wpół zasypana. Ubytek bez leżącego kawałka wygląda na błąd, a nie na ruinę.
6. Każda sztuka dostaje dwie liczby losowe do materiału: jasność ±13% i lekki odcień ciepły albo chłodny. Dół zawsze przypiaszczony.

## Kod

const w=[M,ulam(M,8.35,{ziarno:2}),ulam(M,6.2,{poch:-.3,bok:.5}),ulam(M,3.4,{bok:-.4})];
const {sztuki}=obsada(w,miejsca,{los,wagi:[1,.8,.9,.3],prob:90,odch:.42,pochyl:.11,zakop:[-2.6,2.2],zasada:aleja(miejsca.length)});

## Próba

Czy czternastu strażników z jednej rzeźby może wyglądać na czternaście rzeźb?

| Miara | ta sama kopia | losowy obrót i skala | przepis | Warunek |
|---|--:|--:|--:|---|
| najbardziej podobna para obrysów w jednym kadrze (% różnicy) | 0 | 3,3 | 37,5 | > 20 |
| siatek do narysowania | 1 | 1 | 3 |  |
| map | 1 | 1 | 1 |  |
| dodatkowe trójkąty w pliku | 0 | 0 | 2914 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-powielanie-bez-kopii`. Trzy aleje. W pierwszych dwóch stoi szereg klonów, w trzeciej widać ruiny: cokoły, brakujące głowy, górne połowy leżące w piasku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam obrót i skala (3,3% różnicy). Wybór bez zasady kompozycji: algorytm wybierał same kikuty, bo najbardziej się różnią, i aleja traciła sens. Lustrzane odbicie rzeźby z ubraniem na jedno ramię: zauważalne z bliska.

## Odbiór

- [ ] Najbardziej podobna para obrysów w jednym kadrze różni się o co najmniej 20% (`najblizsza(maski)`).
- [ ] Na zrzucie z drogi gracza ktoś, kto nie zna przepisu, nie wskaże dwóch takich samych sztuk w 5 sekund.
- [ ] Pierwszy i ostatni obiekt szpaleru są całe.

## Granice

Obsada liczy obrysy z przodu (az = 0). Gdy droga skręca, podaj kierunek patrzenia z drogi. Dla głazów wystarczy 6–8 kształtów i pełna swoboda obrotu.

## Źródło

[Z] próba na 14 strażnikach. [K] 8 kształtów, a odmiana sztuki ze skali, spłaszczenia, obrotu, koloru i chropowatości: 100K Procedural Rocks, forum three.js, wątek 89578. [K] uszkodzone odmiany modułów w zestawie pustynnym: Sims, 80.lv.
