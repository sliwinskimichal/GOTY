---
name: efekty-odciski-na-powierzchni
description: Pęknięcia i plamy, które same kładą się na ziemi, stopniach, gruzie i ścianach, bo każdy piksel odczytuje swoje miejsce w świecie z głębi. Sięgnij, gdy po uderzeniu nic nie zostaje albo ślad wisi nad nierównym podłożem.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, uroda
  sprawdzony: 2027-01-02
---

# Odcisk na dowolnym kształcie

## Problem

Płaski prostokąt z pęknięciem leży na równej ziemi, a na stopniu chowa się pod spód. W próbie tylko 45% śladu było tam, gdzie powinno.

## Przepis

1. Narysuj kartę wokół miejsca uderzenia. W każdym pikselu odczytaj głębię i policz, na jakim miejscu świata leży.
2. Miejsce przelicz na układ odcisku: środek, kierunek od powierzchni, promień, grubość. Poza kołem i grubością piksel odrzuć.
3. Policz pochylenie z sąsiednich głębi i weź bliższego sąsiada. Na ścianach ustawionych bokiem odcisk wygaś, inaczej rozciągnie się w smugi.
4. Wzór: dziewięć rys różnej długości, węższych ku końcom, z odgałęzieniami, i zmiażdżony środek. Dwa odciski z innym losem nigdy nie są takie same.
5. Dalszy brzeg rysy rozjaśnij tylko tam, gdzie dochodzi słońce. Świecące brzegi w cieniu zdradzają sztuczność.
6. Odcisk rośnie przez pierwsze 0,05 s. Zasypywanie zaczyna się od cienkich końców.
7. Rysuj po terenie i budowlach, a przed czerwiem i jeźdźcem. Wtedy nie potrzebujesz żadnej maski.

## Kod

rysuj(VS, FS(slonceGLSL), [1, 1], new Float32Array(odcisk({ p: [x, y, z], R: 5, kier: [0, 1, 0], grub: 1, los: .37, od: t0, zasyp: 12 })));

## Próba

Jak położyć pęknięcia i plamy na schodkach, gruzie i murze bez osobnej siatki?

| Miara | zwykła wersja | rzut przez głębię, bez nachylenia | przepis | Warunek |
|---|--:|--:|--:|---|
| odcisk leży tam, gdzie powinien (wspólna część pola) (%) | 45,4 | 95,9 | 99,8 | > 95 |
| rozciągnięty w smugi na stromych ścianach (część odcisku) (%) | 0,35 | 4,1 | 0,061 | < 1 |
| punkty migające przy ruchu kamery (na 10 000) | 0,38 | 0 | 0,17 | < 5 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-odciski-na-powierzchni`. Uderzenie w brzeg kamiennego stopnia. Zwykły prostokąt znika pod stopniem. W przepisie rysy przechodzą przez piasek, kamień i stopień bez przerwy. Ostatni kadr: w połowie zasypany, drugi odcisk na murze.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Rzut przez głębię bez sprawdzania pochylenia: 4% odcisku to smugi na pionowych ścianach. Osobna siatka przycięta do podłoża: trzeba ją liczyć przy każdym uderzeniu.

## Odbiór

- [ ] Ślad przechodzi przez krawędź stopnia bez przerwy.
- [ ] Na pionowej ścianie pod spodem nie ma smug.
- [ ] Przy ruchu kamery nic nie miga.
- [ ] Postać przejeżdża nad śladem, a nie pod nim.

## Granice

Na sypkim piasku lepsze jest prawdziwe wgłębienie: `piasek-odcisk-stopy` i `stworzenie-slad-w-terenie`. Rysy nie zmieniają kształtu powierzchni, więc z bardzo bliska widać, że są płaskie. Potrzebna jest głębia sceny w chwili rysowania.

## Źródło

[Z] prostokąt 4 cm nad ziemią → rzut bez pochylenia → przepis, porównanie z obliczeniem z wymiarów sceny: odcisk na właściwym miejscu 45 → 96 → 99,8%; smugi na stromych ścianach 0,3 → 4,1 → 0,1% odcisku; migające punkty 0,4 → 0 → 0,2 na 10 000. [K] Nieregularny kształt, promieniste smugi, ślad pojawia się w szczycie uderzenia: rng-vfx (MRRengi, MIT).
