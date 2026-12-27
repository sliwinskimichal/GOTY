---
name: animacja-tkanina-na-krzywej
description: Wstążka, proporzec albo szal z opóźnionego toru zaczepu i trzech fal wiatru, bez symulacji, za 2 mikrosekundy. Sięgnij, gdy na ekranie ma powiewać dużo tkanin naraz albo gdy dalsza postać potrzebuje taniego szala.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Tkanina na krzywej

## Problem

Pełna symulacja szala kosztuje 0,1 ms, więc dwadzieścia proporców zjada całą klatkę telefonu. Dzisiejszy łańcuch 24 punktów kosztuje 25 µs, rozciąga się o 17–45% i prawie nie faluje na boki.

## Przepis

1. Punkt oddalony o `s` metrów od zaczepu robi to, co zaczep robił `s / c` sekund temu. Szarpnięcie biegnie po materiale z prędkością 0,8 prędkości wiatru.
2. Kierunek bierz z wiatru względem zaczepu, z opadem od ciężaru. Im słabszy wiatr, tym bardziej wisi.
3. Dodaj trzy fale jadące od zaczepu do końca, rosnące z odległością. Liczby w `FALE` są dopasowane do pełnej symulacji.
4. Każdy odcinek przywróć do swojej długości. Dzięki temu wstążka nie rozciąga się nawet przy skoku zaczepu.
5. Każdej kopii daj inne `ziarno`, inaczej proporce machają równo jak w wojsku.
6. Szerokość paska licz z `brzeg`: skręca się razem z falą, więc widać raz jedną, raz drugą stronę.

## Kod

const w = new Wstazka({ dl: 2.6, n: 9, ziarno: i }); const P = w.krok(zaczep, wiatrWzgledny, dt); const b = brzeg(P, q, w.n, t, .5);

## Próba

Czy setka wstążek może ruszać się jak prawdziwa tkanina bez symulowania każdej?

| Miara | sinus w górę i w dół | łańcuch 24 punktów, jak dziś | przepis: opóźniony tor zaczepu i trzy fale | Warunek |
|---|--:|--:|--:|---|
| ruch końca obok pełnej symulacji (pięć cech, sześć wiatrów) (%) | 60,4 | 55,3 | 8,1 | < 25 |
| koszt jednej wstążki na klatkę (µs) | 0,5 | 25 | 2,1 | < 5 |
| pełna symulacja szala kosztuje (µs) | null | null | 95 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-tkanina-na-krzywej`.

## Odrzucone

Sinus w górę i w dół: 60% obok prawdziwego ruchu, szal wygląda jak wskazówka. Łańcuch z więzami: drożej o rząd wielkości i gorzej, bo przy jednym kroku na klatkę się rozciąga.

## Odbiór

- [ ] Szarpnięcie zaczepu widać na końcu z opóźnieniem, a nie w tej samej klatce.
- [ ] Długość wstążki jest stała przy skoku postaci i przy 30 klatkach na sekundę.
- [ ] Obok siebie wisi pięć proporców i żadne dwa nie machają razem.

## Granice

Nie zderza się z ciałem ani z ziemią i nie robi fałd w poprzek. Bohater w zbliżeniu dostaje `postac-szal-symulacja`. Fale dobrane dla lekkiej tkaniny o długości 2,6 m i wiatrów 3,6–26 m/s; przy samym słabym wietrze błąd jest największy.

## Źródło

[Z] pięć cech ruchu końca na sześciu wiatrach, innych niż przy dobieraniu liczb: 60 → 55 → 8% obok pełnej symulacji; koszt 0,5 → 25 → 2,1 µs, pełna symulacja 95 µs.
