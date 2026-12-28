---
name: teren-wydmy-podluzne
description: Długie grzbiety po bokach drogi zapisane jako cztery liczby co 8 m trasy, z zsypem po wklęsłej stronie każdego zakola. Sięgnij, gdy trasa biegnie przez pustkę, gdy cel ginie na równym horyzoncie albo gdy chcesz wielkich wydm bez zmiany toru jazdy i fizyki.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad
  sprawdzony: 2026-12-28
---

# Wydmy podłużne

## Problem

Dziś po bokach trasy jest płasko, więc w większości miejsc horyzont nad celem nie różni się od reszty. Ziemia w pierwszych aktach nie ma ciemnej strony i wygląda jak jedna plama.

## Przepis

1. Każdy grzbiet to cztery liczby co 8 m trasy: gdzie leży grań, jak jest wysoka, jak stromy ma lewy i prawy bok.
2. Odległość licz od osi trasy, a nie od zera mapy. Grzbiety skręcają wtedy razem z drogą.
3. Zostaw wolny pas jazdy i narastaj dopiero za nim, na 45 metrach. Tor i fizyka się nie zmieniają.
4. Po trzy grzbiety z każdej strony: około 60 m wysokości przy 220 m od drogi, 115 m przy 630 m i 165 m przy 1300 m.
5. Grań się wije, a stromy bok 33° leży zawsze po wklęsłej stronie zakola. Światło i cień się przeplatają.
6. Grzbietom po stronie słońca daj przewagę stromego boku od drogi. Jedna ściana korytarza jest ciemna, druga jasna.
7. Tabelę wyślij do karty jako teksturę 2112 × 6 i czytaj w shaderze wierzchołków.

## Kod

const g = new Grzbiety(LISTA, { slonce: 1 });          // 1: słońce z prawej
const h = ziemia + wejscie * g.wysokosc(x - srodekTrasy(s), s); // wejscie: 0 na pasie jazdy, 1 za nim
// GLSL: vec2 q = grzbiety(tGrz, u, s, -1024., 8.); q.x wysokość, q.y nachylenie w poprzek

## Próba

Czy wydmy po bokach prowadzą wzrok do celu i mają widoczną bryłę?

| Miara | zwykła wersja | proste wały | wydmy w poprzek | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| cel stoi we wcięciu horyzontu głębokim na (°) | 0,87 | 3,2 | 2,6 | 2,8 | > 2,5 |
| miejsca trasy, w których boki stoją wyżej niż cel o ponad 1° (%) | 41,7 | 91,7 | 91,7 | 83,3 | > 80 |
| granica światła i cienia na wydmach (px) | 497 | 677 | 930 | 898 | > 450 |
| ziemia w cieniu (%) | 16,5 | 42,4 | 34,2 | 34,5 | > 25 |
| rozpiętość jasności ziemi (0–255) | 24,4 | 64,1 | 62 | 55,4 | > 50 |
| czas jednego punktu (ns) | 200 | 227 | 376 | 205 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wydmy-podluzne`. U góry akt II, na dole akt III, po lewej dziś, po prawej przepis, z tych samych kamer gry. Dziś horyzont jest niemal poziomą kreską. W przepisie z lewej wyrasta jasna ściana z ciemną nieckią, z prawej ciemna, a między nimi zostaje wolny przesmyk w stronę celu. Pas, po którym się jedzie, jest identyczny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Proste wały: wcięcie nad celem mają nawet głębsze, ale wyglądają jak nasyp kolejowy, a granica światła i cienia jest o jedną czwartą krótsza. Zwykłe wydmy w poprzek: prowadzą wzrok równie dobrze, lecz kosztują prawie dwa razy więcej i nie da się ustawić ręcznie pojedynczej grani.

## Odbiór

- [ ] W co najmniej ośmiu z dziesięciu miejsc trasy boki stoją wyżej niż cel.
- [ ] Wysokość na pasie jazdy jest co do milimetra taka jak przed zmianą, a boty przejeżdżają tak samo.
- [ ] Jedna strona korytarza jest wyraźnie ciemniejsza.
- [ ] Program do odcinania niewidocznego terenu zna nową najwyższą grań.

## Granice

Pomiar obalił moje założenie: do celu prowadzi wolny pas między wydmami, a nie ich kierunek, bo wydmy poprzeczne dają prawie to samo wcięcie. W dwóch z dwunastu miejsc wcięcia nadal nie ma. Grzbiety stoją w miejscu wież i ruin, więc przed budowaniem trzeba sprawdzić, co zasłonią. Tabela 200 KB przy sześciu grzbietach.

## Źródło

[Z] wcięcie horyzontu nad celem (dziś → proste wały → w poprzek → przepis) 0,9 → 3,2 → 2,6 → 2,8°; ziemia w cieniu 17 → 42 → 34 → 35%; granica światła i cienia 497 → 677 → 930 → 898 px; czas punktu 0,20 → 0,23 → 0,38 → 0,21 µs. [S] Wydmy podłużne biegną wzdłuż wypadkowego wiatru i mają dwa stoki zsypowe, do 300 m wysokości.
