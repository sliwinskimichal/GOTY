---
name: teren-siatka-wachlarz
description: Siatka terenu złożona z kilkunastu prostokątów stawianych tylko tam, gdzie patrzy kamera, z kolumnami biegnącymi po graniach wydm. Sięgnij, gdy grań wielkiej wydmy ma zęby, gdy teren zjada większość trójkątów albo gdy dalekie wydmy drżą w trakcie jazdy.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: wycinek, stabilnosc
  sprawdzony: 2026-12-28
---

# Siatka terenu: wachlarz przed kamerą

## Problem

Grań wydmy biegnie na ukos do oczek siatki, więc w każdej zwykłej siatce dostaje zęby. Dołożenie trójkątów tylko je zmniejsza: dziś przy 46 tysiącach wierzchołków linia nieba myli się średnio o 1,3 px.

## Przepis

1. Siedem pasów, jeden za drugim, aż do 7 km. Oczka mają 2, 2, 4, 8, 16, 32 i 64 m, a każdy pas od drugiego sięga dwa razy dalej niż poprzedni.
2. Pas to prostokąt 48 oczek w poprzek. Policz, gdzie leżą oba brzegi kadru, i postaw obok siebie tyle prostokątów, ile trzeba. W pionowym kadrze wychodzi około 15 na cały teren.
3. Pochylona kamera widzi dolnymi rogami szerzej niż środkiem. Weź kąt z `wBok`, inaczej przy brzegu kadru zostanie dziura.
4. Wierzchołki trzymaj na wielokrotnościach oczka, licząc w świecie, a nie od kamery. Siatka przyklejona do kamery wrze.
5. Kolumny co 128 m przypisz graniom z tabeli grzbietów i przesuń je dokładnie na grań. Reszta kolumn rozkłada się równo między nimi.
6. Dwie kolumny przy drodze, 128 m w lewo i w prawo, zostają na miejscu. Dzięki nim pas jazdy się nie przesuwa.
7. Zanim pas się skończy, co drugi wierzchołek zsuwa się na sąsiada (`teren-szwy-bez-dziur`).

## Kod

const W = new Wachlarz(), w = wezly(grzbiety); // raz: W.wierzcholki i W.indeksy do karty
W.ustaw(kam.x, kam.s, kam.kier, wBok(polX, polY, pochyl), kolumnaW(grzbiety, w, srodekTrasy)); // co klatkę: W.kloc → iN, W.cw, W.oko
gl.drawElementsInstanced(gl.TRIANGLES, W.indeksy.length, gl.UNSIGNED_SHORT, 0, W.n);
// vertex shader: vec2 q = wachlarz(aP, iN, cw, oko); float u = wzdluzGrani(q.x, granie); // granie: położenia w wierszu q.y, odczytane z tabeli grzbietów

## Próba

Czy z tej samej liczby wierzchołków widać wierniejsze wydmy i czy siatka nie wrze w trakcie jazdy?

| Miara | zwykła wersja | dzisiejsza: kwadraty | wachlarz przyklejony do kamery | prostokąty o prostych kolumnach | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| piksele, w których widać nie to miejsce (%) | 5,2 | 3,6 | 2,8 | 2,6 | 1,2 | < 2 |
| błąd linii nieba (px) | 0,82 | 1,3 | 1,3 | 1,1 | 0,44 | < 0,8 |
| wrzenie grani przy 60 m/s (px/s) | 0,73 | 0,96 | 4,3 | 0,85 | 0,72 | < 1,5 |
| błąd gruntu do 120 m przed czerwiem (cm) | 45,6 | 0,2 | 4,9 | 0,007 | 0,11 | < 1 |
| wierzchołki (tys.) | 45,8 | 46,3 | 46,1 | 38,9 | 45,8 | < 50 |
| kawałki siatki | 1 | 59 | 1 | 13 | 15,3 |  |
| GLSL wobec JS (cm) | null | null | null | null | 0,024 | < 1 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-siatka-wachlarz`. Ten sam kadr z 2400 m trasy cztery razy. Prawdziwy teren: gładka, ciemna grań wielkiej wydmy po lewej. Dzisiejsze kwadraty i prostokąty o prostych kolumnach: ta sama grań poszarpana, a w cieniu jasne plamy. Przepis: grań gładka jak w prawdziwym terenie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Siatka przyklejona do kamery: daleka grań wrze 4,3 px na sekundę, sześć razy mocniej niż w przepisie. Prostokąty o prostych kolumnach: najmniej wierzchołków i mało drżenia, ale zęby zostają (1,1 px). Równa siatka na cały teren: pod samym czerwiem grunt myli się o 46 cm.

## Odbiór

- [ ] Grań najbliższej wielkiej wydmy nie ma zębów na zrzucie w pełnej rozdzielczości.
- [ ] W jeździe na wprost daleka grań nie drży.
- [ ] Obrót kamery w bok i do tyłu nie odsłania pustego miejsca przy brzegu kadru.
- [ ] W pionowym kadrze jest mniej niż 50 tysięcy wierzchołków terenu.

## Granice

Próba liczy kształt, a nie czas karty graficznej. Kolumny pilnują tylko grani z tabeli grzbietów, a te nie mogą się przecinać. Średnie wydmy, co 118 m, idą na ukos do oczek i dalej niż pół kilometra giną między węzłami, więc ich światło musi liczyć każdy piksel (`teren-normalne-z-wysokosci`). W poziomym kadrze prostokątów jest więcej.

## Źródło

[Z] piksele, w których widać inne miejsce terenu niż powinno (równa siatka → dzisiejsze kwadraty → przyklejona do kamery → proste kolumny → przepis), 5,2 → 3,6 → 2,8 → 2,6 → 1,2%; błąd linii nieba 0,8 → 1,3 → 1,3 → 1,1 → 0,4 px; wierzchołki 46 → 46 → 46 → 39 → 46 tys.; na terenie z trzema skalami wydm przepis ma 1,3% i 0,5 px, dzisiejsze kwadraty 3,3% i 1,3 px. [K] Jedna płaska siatka rysowana wiele razy w coraz większej skali i środki przyciągane do kratki: geo-clipmap, tschie, MIT.
