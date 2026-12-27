---
name: obiekty-skala-do-gry
description: "Ściany kanionu, łuki i iglice w kilku tysiącach trójkątów: w siatce tylko filary i półki, a bloki i szczeliny na jednej płytce wspólnej dla całego świata, przyłożonej według wysokości. Sięgnij, gdy skała z pola odległości ma trafić do gry albo gdy skały zjadają budżet trójkątów."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Skała do gry

## Problem

Ściana policzona z pola ma 438 tysięcy trójkątów, a cały kadr na telefonie może mieć około 300 tysięcy. Samo odchudzenie zamienia bloki w kolce: 12% ściany to gładkie odłamki bez rysunku, a obrys ucieka o 36 cm.

## Przepis

1. Granice siatki licz funkcją `pudelko(pole, opis)`. Miękkie ławice rozszerzają podstawę i zgadywane pudełko obcina przód: widać wtedy przez skałę na wylot.
2. `bryla(opis, {ile:6000})` robi siatkę bez bloków i szczelin, usuwa okruchy wiszące w powietrzu i odchudza. Obrys różni się od pełnej ściany o 21 cm.
3. Normalne i zagłębienie wierzchołków weź z pola bryły: `ubierz(M.pole, M, {s:.5})`. Uśrednianie z trójkątów daje smugi na krawędziach.
4. `plytkaWarstw(L)` rysuje jedną płytkę 32 × 48 m: bloki w każdej ławicy, co trzecia szczelina zamknięta, część rozwarta na dłoń, ściany bloków pochylone, krawędzie wyszczerbione.
5. Płytkę przykładaj według wysokości (`sciana`), a nie według UV. Ławice w siatce i na płytce pochodzą z tej samej listy, więc szczeliny kończą się dokładnie na półkach, na każdej skale i na łuku.
6. Barwę ławic trzyma tekstura 1024 × 1 (`pasyWarstw`). Wszystkie skały świata mają ten sam układ pasów na tej samej wysokości.
7. Cały materiał to jedno wywołanie `skalaGry(…)`. Z bliska dokłada płytkę kamienia ze skilla `kamien-trzyplaszczyznowy`.

## Kod

const M=bryla({L,H:26,R:9,ziarno:5,wydl:2.2},{ile:6000}), S=ubierz(M.pole,M,{s:.5}), tS=plytkaWarstw(L), tW=pasyWarstw(L);
// shader: DWIE + BARWA_WARSTW + SCIANA(tS,tW); skalaGry(tS,tW,tK,p,e.x,m.N,m.alb,m.ao);

## Próba

Czy sześć tysięcy trójkątów i wspólna płytka oddają ścianę, która ma ich pół miliona?

| Miara | samo odchudzenie | gładka bryła z płytką kamienia | przepis | Warunek |
|---|--:|--:|--:|---|
| inny rysunek krawędzi niż na wzorcu (%) | 11,1 | 22,4 | 6,2 | < 20 |
| gładkie płaty bez rysunku (wzorzec: 1%) (%) | 11,7 | 21,9 | 2,2 | < 5 |
| odchyłka obrysu (cm) | 35,8 | 23,1 | 21 | < 30 |
| trójkątów | 20 650 | 6000 | 6000 | < 8000 |
| waga jednej skały po spakowaniu (KB) | 79,7 | 26,4 | 23,6 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-skala-do-gry`. Wzorzec z 438 tysięcy trójkątów, sterta kolców po samym odchudzeniu i lekka ściana z blokami, szczelinami i półkami, nie do odróżnienia w ruchu od wzorca.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Osobna mapa na każdą skałę: obraz najbliższy wzorcowi, ale 1403 płatki, 350 KB i 12 s wypalania na sztukę. Bloki zostawione w siatce: w sześciu tysiącach trójkątów rozsypują się w smugi. Pierwsza płytka z równymi blokami: wyglądała jak mur z cegły.

## Odbiór

- [ ] Skała ma do 7000 trójkątów, daleka do 2000.
- [ ] Rysunek krawędzi różni się od pełnej ściany o mniej niż 20%, a gładkich płatów jest mniej niż 5%.
- [ ] Na sąsiednich skałach pasy leżą na tej samej wysokości.
- [ ] Nic nie wisi w powietrzu i przez skałę nie widać nieba.

## Granice

Płytka powtarza się co 32 m: przesuń ją dla każdej skały o losową wartość. Na półkach nachylonych do góry rysunek zanika i kładzie się piasek. Ściany bliżej niż 5 m od kamery dostają własną bryłę bloków z `mur-z-blokow` albo głazy u stóp. Płytka po spakowaniu waży ok. 300 KB, raz na całą grę.

## Źródło

[Z] próba w trzech światłach z dwóch miejsc, miary rysunku i gładkich płatów sprawdzone na odwrotnej stronie tej samej skały (4,5% i 1,3%). [K] najpierw kształt i przekrój, potem ławice, szczegół w teksturze trzech rzutów: Skidmore, Gunfire Games, 80.lv. [K] niska siatka jako rzadsza wersja bryły przed detalem: ten sam tekst.
