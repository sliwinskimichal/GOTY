---
name: obiekty-proporcje-budowli
description: "Budowla, która wygląda na tyle metrów, ile ma: drzwi, stopnie, okna i balustrady w prawdziwych wymiarach, a wielkość bierze się z ich liczby. Sięgnij, gdy wieża, brama albo gmach ma robić wrażenie ogromu, gdy coś wygląda jak makieta albo gdy powiększasz gotowy model."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: uklad, tresc
  sprawdzony: 2026-12-27
---

# Proporcje budowli

## Problem

Budowla powiększona pięć razy ma okna wysokie na 7 metrów i stopnie po kolana. Oko odczytuje z nich, że to mały domek z bliska: rytm fasady mówi „27 metrów”, choć wieża ma 120.

## Przepis

1. Trzymaj się tabeli `MIARY`: stopień 17 cm, balustrada 1,05 m, drzwi 2,2 m, okno 1,5 m, piętro 3,6 m, warstwa kamienia 0,5 m. Te wymiary nigdy się nie skalują.
2. Większa budowla dostaje więcej części. `podziel(dlugosc, wymiar)` podaje, ile ich wejdzie i jaki mają dokładny rozstaw.
3. Zbuduj łańcuch wielkości: `lancuch(H)` od człowieka do całości, każde ogniwo najwyżej 3,4 raza większe od poprzedniego (człowiek, piętro, przypora, uskok, całość). Dziura w łańcuchu odbiera skalę z daleka.
4. W wielkim łuku postaw zwykłe drzwi. To najtańszy znak ogromu: jeden ciemny prostokąt.
5. Zewnętrzne schody z prawdziwych stopni prowadź przez całą ścianę. Pokazują wysokość i mówią, którędy się wchodzi.
6. Zostaw ścianie odpoczynek: ciężki dół bez okien i co trzecia oś pusta. Równa siatka okien wygląda jak blok mieszkalny.
7. Sprawdź funkcją `widoczne(wskazniki, d)`, czy z odległości, z której patrzy gracz, co najmniej dwa wskaźniki mają po 4 piksele.

## Kod

const g=gmach({H:120,a:35,u:3}); const M=g.z.gotowe({gy:0});
widoczne(g.wskazniki,150); // → ['balustrada','drzwi','okno','pietro']

## Próba

Czy gmach wysoki na 120 m wygląda na 120 m, a nie na powiększoną zabawkę?

| Miara | mała budowla powiększona 5× | gładka bryła | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd wysokości odczytanej z rytmu fasady (%) | 77,7 | 78,6 | 2,9 | < 15 |
| odczytana wysokość (m) | 26,8 | 25,7 | 123 |  |
| prawdziwych wskaźników skali z 30 m | 0 | 0 | 5 |  |
| ze 150 m | 0 | 0 | 4 | > 2 |
| z 600 m | 0 | 0 | 3 | > 0 |
| trójkątów | 16 890 | 132 | 85 970 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-proporcje-budowli`. Po lewej mała budowla powiększona pięć razy: domek z zamku z klocków. Po prawej ta sama wysokość z prawdziwymi wymiarami: kolos, przy którym człowiek i drzwi są punktami.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Powiększanie modelu (błąd odczytu 78%). Gładka bryła bez podziałów (79%): bez wskaźników wielkość jest dowolna. Okna w każdej osi: skala dobra, ale fasada nudna.

## Odbiór

- [ ] Rytm fasady zmierzony na zrzucie daje piętro 3–4 m.
- [ ] Z odległości drogi widać co najmniej dwa rodzaje części o znanej wielkości.
- [ ] W kadrze jest człowiek, drzwi albo schody.

## Granice

Gmach z próby ma 86 000 trójkątów, czyli za dużo dla gry. Fasadę daleką piecz na mapę (`mapa-cienia-i-normalnych`), a prawdziwe zostaw schody, drzwi i krawędzie. Budowli ruin nie układaj w tak równe rzędy.

## Źródło

[Z] próba i pomiar rytmu. [K] skala bierze się z porównania i z częstości podziałów, wystarczy ślad człowieka (schody, kolumny): Pat Presley, 80.lv. [K] barierki i drobne światła mówią oku o wzroście człowieka: Josh Rife, Lawbreakers, 80.lv. [K] postać i pudełka 1, 2, 3 m zawsze w scenie: Sychov, 80.lv.
