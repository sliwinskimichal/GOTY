---
name: stworzenie-falowanie-lusek
description: Łuski pancerza unoszą się falą, która biegnie po ciele od głowy do ogona przy wysiłku, ciosie i ryku. Sięgnij, gdy pancerz lub łuski stwora wyglądają jak przyklejona skorupa albo gdy wszystkie jeżą się jednocześnie.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Falowanie łusek

## Problem

Pancerz z setek osobnych płytek jest dziś martwy: przy ostrodze, skoku i uderzeniu żadna łuska nie drgnie, więc siły stwora nie widać na tym, co zajmuje pół ekranu.

## Przepis

1. Trzymaj krótką listę zdarzeń, najwyżej cztery naraz: rodzaj, początek, miejsce, siła.
2. Dla każdej łuski policz, ile czasu minęło, odkąd fala do niej doszła: czas od zdarzenia minus odległość podzielona przez prędkość fali.
3. Unieś łuskę według `impuls`: wstaje w 90 ms, opada wolniej, przez pół sekundy. Równe wstawanie i opadanie wygląda jak mechanizm.
4. Rodzaj zdarzenia zmienia tylko trzy liczby w `ZRODLA`: prędkość, zasięg i kąt. Ostroga: 95 m/s, do ogona, 0,40 rad.
5. Na telefonie licz to w programie wierzchołków (`FALA_LUSEK`), z ośmiu wektorów z `doShadera`. Żadnych nowych rysowań ani wysyłania łusek.

## Kod

zdarzenia = [{ typ: 'wysilek', t0: teraz, d: 0, sila: 1 }]; const kat = uniesienie(d, a, teraz, zdarzenia);

## Próba

Czy wysiłek widać jako falę biegnącą po pancerzu od głowy do kamery?

| Miara | nic (dziś) | wszystkie łuski naraz | przepis | Warunek |
|---|--:|--:|--:|---|
| środek zmiany wędruje przez kadr (% wysokości) | 0 | 1,3 | 30,7 | > 25 |
| pancerz zmieniony w najsilniejszej klatce (%) | 0 | 71,6 | 71,8 | > 8 |
| łuski przebite w czasie fali (%) | 0 | 0,017 | 2,2 | < 5 |
| zmiana, która zostaje po 0,6 s (%) | 0 | 39,2 | 55,7 |  |
| różnica między JS a shaderem (rad) | 0 | 0 | 0,000051 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-falowanie-lusek`. Sześć ujęć grzbietu z kamery jeźdźca, po trzy w rzędzie: 100, 200 i 320 ms po ostrodze. Górny rząd: wszystkie łuski stoją naraz, grzbiet jest nastroszony od początku. Dolny rząd: najpierw jeżą się rzędy daleko przy głowie, potem najbliższe kamery, a dalsze już opadają.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wszystkie łuski naraz: zmienia się tyle samo pancerza (72%), ale nic nie biegnie, środek zmiany stoi w kadrze (1% wysokości). Wygląda jak przełącznik, nie jak wysiłek.

## Odbiór

- [ ] Po ostrodze widać, z której strony przyszła fala.
- [ ] Uniesiona łuska nie przebija sąsiedniej.
- [ ] Po półtorej sekundy pancerz leży płasko.

## Granice

Suma zdarzeń jest ucięta na 0,62 rad. Powyżej łuski przebijają się i widać skórę pod spodem. Przy jeździe bez zdarzeń pancerz leży, więc do spokojnego życia potrzebny jest osobno oddech.

## Źródło

[Z] środek zmiany wędruje przez 0 → 1,3 → 31% wysokości kadru; łuski przebite w czasie fali na zgięciu ciała: najwyżej 2,2%; wersja w JS i w shaderze zgodne do 0,00005 rad.
