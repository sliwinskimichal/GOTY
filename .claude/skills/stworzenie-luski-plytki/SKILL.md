---
name: stworzenie-luski-plytki
description: Pancerz stwora z osobnych płytek, z prawdziwą grubością i cieniem pod czubkiem, tysiącami w kilku rysowaniach. Sięgnij, gdy skóra dużego zwierzęcia wygląda jak wzór nadrukowany na rurze albo znika w cieniu.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Łuski jako osobne płytki

## Problem

Czerw wypełnia dolną połowę ekranu przez całą grę, a najbliższe łuski są 9 m od kamery. Tekstura na gładkiej rurze traci w najgorszym świetle ponad połowę krawędzi, a obrys zostaje gładki. Dzisiejsze obręcze w grze gubią 82% krawędzi.

## Przepis

1. Zrób jedną tarczę w czterech odmianach (`luska(0…3)`, po 110 trójkątów): wierzch, brzeg i spód. Wąska kolumna przy brzegu daje ostry kant, a wiersze przy czubku są gęstsze, żeby nie był kanciasty.
2. Rozstaw je w szachownicę (`rozstaw`): 24 na obwodzie, pierścień co 1,48 m, co drugi rząd przesunięty o pół tarczy.
3. Tarcza ma mieć długość co najmniej 2,3 kroku i szerokość 1,08 odstępu. Krótsze i węższe odsłaniają skórę.
4. Wolny czubek kieruj ku ogonowi. Kamera jedzie za głową, więc widzi czubki, szpary i grubość.
5. Kąta nie zgaduj. `naCiele` liczy go z tego, co leży pod czubkiem: z grubości następnego rzędu i różnicy promienia ciała.
6. Na grzbiecie daj tarcze szersze (`grzb .22`), na brzuchu węższe.
7. Róg maluj ciemno. Jasne jest tylko ostatnie 15% i brzegi. Przyrosty biegną równolegle do krawędzi, w nierównych odstępach. Mocne włókna wzdłuż dają drewno.
8. Nasada tarczy leży pod sąsiadem, więc dostaje zasłonięcie nieba 0,10 (`luskaAO`). To ono trzyma obraz w cieniu.

## Kod

const L = rozstaw({ dl: 132 }), Q = L.map((l) => naCiele(l, rama, promien)); // 16 liczb na tarczę, 4 rysowania

## Próba

Czy osobne płytki widać w każdym świetle lepiej niż tę samą szachownicę jako teksturę?

| Miara | wytłoczona tekstura | obręcze jak dziś w grze | przepis | Warunek |
|---|--:|--:|--:|---|
| krawędzie płytek, które widać, najgorsze światło (%) | 47,9 | 17,9 | 62,2 | > 50 |
| kontrast w skali płytki, średnia z 4 świateł (L·100) | 2,7 | 3,8 | 4,1 | > 4 |
| nierówność obrysu ciała (gładka rura: 0,35) (px) | 0,35 | 0,54 | 1 | > 0,7 |
| prześwitująca skóra (%) | 0 | 0 | 0,66 | < 1 |
| tysięcy trójkątów na 60 m ciała | 23 | 14 | 82,9 | < 120 |
| tarcze przebite przez sąsiada, najostrzejszy łuk (%) | 0 | 0 | 1,3 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-luski-plytki`. Trzy pancerze z kamery gry, w słońcu z boku i w cieniu. Tekstura ma gładki obrys i płaską jasną plamę, obręcze wyglądają jak zwinięty dywan, a przy płytkach każda ma własny cień i ząbkuje obrys.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Równe rzędy bez żadnego rytmu przypominają szyszkę: potrzebny jest jeszcze `stworzenie-segmenty`. Osobny rząd wielkich tarcz położony na małych wygląda jak nastroszone pióra.

## Odbiór

- [ ] W najciemniejszym świetle widać ponad połowę krawędzi płytek.
- [ ] Skóra prześwituje na mniej niż 1% ciała.
- [ ] Na łuku o promieniu 45 m przez sąsiada przebija najwyżej 2% tarcz.
- [ ] Obrys ciała jest ząbkowany, nie gładki.

## Granice

544 tarcze na 60 m ciała to 60 tysięcy trójkątów, a ze skórą 83 tysiące. Dalej trzeba rzadszej siatki (`stworzenie-siatka-instancje`). Brzuch leży w piasku i jest pominięty.

## Źródło

[Z] widoczne krawędzie w najgorszym z czterech świateł 47,9 → 17,9 → 62,2%; kontrast w skali płytki 2,7 → 3,8 → 4,1; nierówność obrysu 0,35 → 0,54 → 1,0 px; skóra 0,66%. [K] erg-sandboard: łuski jako rowki w jednej powierzchni wyglądają z bliska jak bieżnik.
