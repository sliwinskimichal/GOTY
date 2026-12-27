---
name: stworzenie-wynurzenie
description: "Piasek wie wcześniej niż oko: zmarszczki gasną, rośnie kopuła, pęka wzdłuż grzbietu i dopiero przez szczelinę wychodzi pancerz. Sięgnij, gdy stwór przenika przez ziemię jak duch albo wyskakuje bez ostrzeżenia."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Wynurzenie

## Problem

Ciało przecina dziś płaski piasek ostrą linią. Nie ma ostrzeżenia, a wypchnięty piasek po prostu znika.

## Przepis

1. Steruj wszystkim jedną liczbą: wysokością osi ciała nad piaskiem (`c`). Ta sama funkcja działa przy każdym tempie i w obie strony.
2. Najpierw zgaś zmarszczki wiatrowe (`wyRuszony`) i dodaj drżenie 3 cm (`drzenie`). Dzieje się to, gdy grzbiet jest jeszcze 5–10 m pod ziemią.
3. Podnoś kopułę. Pole jej przekroju to jedna trzecia przekroju ciała: reszta piasku się zagęszcza i spływa pod brzuch.
4. Pęknięcia prowadź wzdłuż grzbietu, poprzeczne rób słabsze. Pokazują, którędy wyjdzie ciało.
5. Kiedy grzbiet przebija kopułę, przenieś ten sam piasek do wałów po bokach. Nic nie znika.
6. Grzbiet zostaw przez dwie sekundy przysypany i sypiący się. Dźwięk zacznij razem z drżeniem.

## Kod

float h = wynurzenie(p.x, c, 4.6) - .65 * wyPekniecia(p, c, 4.6); float zmarszczki = 1. - wyRuszony(p.x, c, 4.6);

## Próba

Czy piasek ostrzega, zanim pokaże się pancerz, i czy nie znika bez śladu?

| Miara | płaski piasek (dziś) | gładki garb | przepis | Warunek |
|---|--:|--:|--:|---|
| piasek rusza się widocznie przed pierwszym pancerzem (s) | 0 | 0,75 | 0,75 | > 0,5 |
| ciemne szczeliny na kopule, zanim wyjdzie pancerz (% kadru) | 0 | 0 | 0,11 | > 0,05 |
| najstromszy stok (bez szczelin) (°) | 0 | 26,6 | 34,3 | < 38 |
| tyle samo piasku nad ziemią przed i po pęknięciu (%) | 0 | 92,8 | 84,4 | > 60 |
| najwyższa kopuła (m) | 0 | 3,2 | 2,5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-wynurzenie`. Osiem ujęć tego samego ruchu z boku. Górny rząd, dziś: przez 1,25 s nic, potem z płaskiego piasku wychodzi gotowy grzbiet. Dolny rząd: po 0,9 s spulchniony pas bez zmarszczek, po 1,25 s jasna kopuła, po 1,6 s ciemne szczeliny wzdłuż grzbietu, po 2,6 s pancerz między dwoma wałami piasku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Gładki garb: ostrzega tak samo wcześnie, ale nie pęka, więc wygląda jak wydma, która się rusza, a nie jak coś, co zaraz wyjdzie.

## Odbiór

- [ ] Od pierwszego ruchu piasku do pierwszej łuski mija co najmniej pół sekundy.
- [ ] Miejsce wyjścia da się wskazać przed wyjściem.
- [ ] Po wyjściu po obu stronach ciała leżą wały.

## Granice

Sypiący się piasek i pył to osobne cząsteczki, tu jest tylko powierzchnia. Szczeliny węższe niż 20 cm znikają na telefonie z 30 m. Siatka terenu w grze musi mieć w tym miejscu oczka najwyżej co metr, a szczeliny rysuj w materiale, nie w siatce.

## Źródło

[Z] piasek rusza się 0 → 0,75 → 0,75 s przed pancerzem; szczeliny 0 → 0 → 0,11% kadru, najwięcej tuż przed wyjściem; najstromszy stok 34°; ilość piasku przed i po pęknięciu zgodna w 84%; kopuła 2,5 m.
