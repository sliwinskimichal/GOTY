---
name: teren-szwy-bez-dziur
description: Łączenie gęstej siatki terenu z rzadszą tak, żeby między nimi nie prześwitywało niebo, a grunt nie przeskakiwał w jeździe. Sięgnij, gdy na wydmach migają jasne kreski, gdy teren podskakuje pod kołami albo gdy budujesz teren z kawałków o różnej gęstości.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: stabilnosc
  sprawdzony: 2026-12-28
---

# Szwy terenu bez dziur

## Problem

Na styku gęstej i rzadszej siatki gęsta ma wierzchołek, o którym rzadsza nie wie, i zostaje szczelina. Dzisiejsza gra ma na to przejście, ale duży kawałek zaczyna je, zanim przestanie dotykać mniejszego. Na mojej kopii tej reguły niebo prześwituje w 79% kadrów.

## Przepis

1. Ponumeruj wierzchołki kawałka od zera. Parzyste stoją, nieparzyste się ruszają.
2. Im bliżej końca pasa, tym bardziej nieparzysty wierzchołek zsuwa się na sąsiada. Na końcu siatka jest dokładnie taka jak następna, dwa razy rzadsza.
3. Najpierw przesuń, a dopiero potem czytaj wysokość w nowym miejscu. Uśrednianie wysokości daje inny kształt niż u sąsiada.
4. Przejście licz od kamery, nie od brzegu kawałka. Brzeg przestawia się co kilka metrów jazdy, a grunt przeskakuje razem z nim.
5. Skończ przejście jedno oczko przed granicą.
6. Kwadraty dzielone według odległości: większy nie może ruszyć, dopóki dotyka mniejszego. Miejsce startu daje `najwczesniej`. Gdy kawałek o boku a jest używany do odległości 3a, na przejście nie ma już miejsca; potrzeba co najmniej 4a.
7. Fartuch, czyli pasek w dół na obwodzie, zostaw dla cudzych siatek, których nie da się ruszyć.

## Kod

vec2 q = zsun(numer, przejscie(odlegloscOdKamery, .6 * zasieg, zasieg - oczko));
vec2 p = poczatek + q * oczko; float h = wysokosc(p); // wysokość dopiero po przesunięciu

## Próba

Czy przez łączenia gęstej siatki z rzadszą nie prześwituje niebo i czy grunt nie przeskakuje w trakcie jazdy?

| Miara | zwykła wersja | fartuchy | zszyty tylko brzeg | dzisiejsza: przejście w kwadratach | kwadraty z poprawioną granicą | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| obce piksele w kadrze (dziura albo fartuch) | 3,5 | 9,4 | 0 | 2,9 | 0 | 0 | < 0,05 |
| kadry z choć jednym obcym pikselem (%) | 75 | 95,8 | 0 | 79,2 | 0 | 0 | < 1 |
| największy przeskok gruntu na metr jazdy (px) | 0,85 | 0,85 | 0,85 | 0,26 | 0,027 | 0,0081 | < 0,1 |
| trójkąty (tys.) | 91,3 | 96,1 | 91,3 | 68,9 | 94,9 | 91,3 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-szwy-bez-dziur`. Wycinek 90 na 60 px w dużym powiększeniu, teren zielony, tło celowo różowe. Zwykła wersja: trzy różowe kreski, czyli dziury. Fartuchy: te same trzy miejsca zasłonięte niebieskim paskiem. Przepis: czysto.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Fartuchy: dziury znikają, ale sam pasek widać w 96% kadrów. Zszywanie tylko brzegu kawałka: ani jednej dziury, za to grunt przeskakuje o 0,85 px na metr jazdy, tak samo jak bez zszywania. Poprawiona reguła kwadratów działa równie dobrze jak przepis, lecz zużywa 52 zamiast 38 tysięcy wierzchołków.

## Odbiór

- [ ] Teren narysowany na różowym tle nie ma ani jednego różowego piksela poniżej linii nieba, w co najmniej 12 miejscach i trzech kierunkach patrzenia.
- [ ] W wolnej jeździe grunt przed kamerą nie podskakuje.
- [ ] Ten sam test wykrywa dziury, gdy przejście celowo wyłączysz.

## Granice

Kadry są liczone bez wygładzania krawędzi, które część szczelin rozmywa, więc w grze może ich być widać mniej. Dziury liczyłem na kopii reguły podziału, a nie na zrzutach z telefonu. Przepis zakłada, że sąsiednie poziomy różnią się gęstością dokładnie dwa razy.

## Źródło

[Z] kadry z choć jednym obcym pikselem (bez zszycia → fartuchy → zszyty brzeg → dziś → poprawione kwadraty → przepis) 75 → 96 → 0 → 79 → 0 → 0%; największy przeskok gruntu na metr jazdy 0,85 → 0,85 → 0,85 → 0,26 → 0,03 → 0,01 px. [K] Podział po najdłuższym boku nie robi szczelin z zasady, ale wymaga shaderów obliczeniowych, których WebGL2 nie ma: Deliot, Dupuy i inni, Unity, SIGGRAPH 2021. [K] Dodatkowy rząd oczek przeciw szczelinom: geo-clipmap, tschie, MIT.
