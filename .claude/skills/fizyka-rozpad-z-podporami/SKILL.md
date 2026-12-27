---
name: fizyka-rozpad-z-podporami
description: Zawalenie posągu, wieży lub mostu, w którym góra traci podparcie i spada w całości, a pęka dopiero przy uderzeniu. Ruch liczy raz silnik Jolt na warsztacie, gra odtwarza nagranie 22 KB. Sięgnij, gdy coś wielkiego ma runąć i musi mieć ciężar, a w grze nie ma miejsca na silnik fizyki.
disable-model-invocation: true
metadata:
  dziedzina: fizyka
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
  pochodzenie: "Silnik fizyki: Jolt Physics, Jorrit Rouwe, licencja MIT. W repozytorium są tylko mój program i nagrania, bez kodu silnika."
---

# Rozpad z podporami

## Problem

Gdy każda bryła leci osobno według wzoru, posąg rozsypuje się jak piasek: kawałki przechodzą przez siebie i nic nie ma ciężaru. Prawdziwy silnik fizyki w przeglądarce to dodatkowy moduł do pobrania i praca w każdej klatce, a zawalenie w ustalonym miejscu zawsze przebiega tak samo.

## Przepis

1. Podziel bryłę skillem `rozpad-na-kawalki` (60 kawałków, drobne przy uderzeniu). Komórki się nie przenikają, więc od razu nadają się na otoczki do fizyki.
2. `wejscie(K, C, {s, taran})` zapisuje bryły, masy (2300 kg/m³) i styki. Styk to środek i pole przełomu między sąsiadami oraz oparcie o ziemię.
3. Zbuduj piec raz: `bash piec/zbuduj.sh <JoltPhysics> <folder>` (około 45 s). Potem `node piec/upiecz.mjs <folder>` liczy 5,6 s zawalenia w 0,4 s.
4. Styk puszcza tylko od ciosu szybszego niż 8 m/s. Zasięg zniszczenia rośnie z prędkością i maleje z polem styku: 0,25 m na każdy m/s przy taranie, 0,9 przy ziemi.
5. Kierunek opowieści ustawia `bok` taranu. 6 m od osi: posąg przechyla się jak ścięte drzewo, sekundę po ciosie 89% masy leci w jednym kawałku. 0 m: podstawa się rozsypuje, a góra spada pionowo.
6. Po ciosie taran nurkuje, a tłumienie działa tylko na bryły leżące na piasku.
7. Nagranie: co druga klatka z 30, 16 bitów, różnice drugiego rzędu, deflate. `new Nagranie(b).poza(t)` daje położenia i obroty do tekstury 2 × 60, `BRYLY` ustawia wierzchołki. Całość to jedno wywołanie rysowania.
8. Przed ciosem rysuj zwykły posąg. W klatce ciosu podmień go na `razem(K)`. Kurz i drżenie kamery uruchamiaj w chwilach uderzeń z nagrania.

## Kod

const N=new Nagranie(inflate(plik)), S=razem(K); /* co klatkę */ texSubImage2D(…, 2, 60, RGBA, FLOAT, N.poza(t));

## Próba

Czy posąg wysoki na 37 metrów może runąć tak, żeby żadna bryła nie wisiała w powietrzu i nie wchodziła w inną, a gra nie liczyła przy tym fizyki?

| Miara | każda bryła leci sama | wszystkie spadają naraz | przepis | Warunek |
|---|--:|--:|--:|---|
| niefizyczne bryły (wiszą albo wchodzą w inne) (%) | 80,5 | 89,7 | 0,21 | < 5 |
| w tym wiszące bez podparcia (%) | 0,83 | 0 | 0,21 |  |
| w tym wbite w inne lub w ziemię (%) | 79,8 | 89,7 | 0 |  |
| masa spadająca w jednym kawałku po sekundzie (%) | 4,5 | 4,5 | 88,6 |  |
| nagranie (KB) | 0 | 0 | 21,9 | < 40 |
| odczyt pozy 60 brył w klatce (µs) | 37,5 | 23,7 | 5,1 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba fizyka-rozpad-z-podporami`. Górny rząd (każda bryła leci sama): posąg zmienia się w chmurę kawałków, które przenikają się i układają w płaską stertę. Środkowy (przepis): przechyla się w całości, kładzie na bok i dopiero wtedy pęka, tors i nogi zostają rozpoznawalne. Dolny (taran w środek podstawy): góra koziołkuje i rozbija się na miejscu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wytrzymałość liczona z sił w więzach: w sieci 244 sztywnych styków są fałszywe (pod samym ciężarem do 195 razy za duże), więc posąg pękał cały w pierwszej sekundzie, także po wygładzeniu w czasie. Blokada zderzeń brył do chwili rozdzielenia: wchodziły w siebie na 2,5 m. Tłumienie zależne od wysokości: hamowało kawałki w locie. Stały krok zapisu 1/256 m: bryły dalej niż 128 m przeskakiwały na drugą stronę.

## Odbiór

- [ ] Przed ciosem piec zgłasza „samo stanie: pękło 0”.
- [ ] Niefizycznych brył jest mniej niż 5% (próba liczy wiszące i wbite).
- [ ] Sekundę po ciosie co najmniej połowa masy leci w jednym kawałku.
- [ ] Miejsce i kierunek taranu zgadzają się z tym, co widać w grze.

## Granice

Nagranie nie reaguje na gracza. Dla innego kierunku upiecz drugie albo obróć całość. Ziemia jest płaska: na wydmie podaj piecowi prawdziwy kształt terenu, inaczej gruz zawiśnie lub zniknie w piasku. Piec wymaga kompilatora C++ i sklonowanego JoltPhysics, gra nie potrzebuje niczego. Gdy zawalenie ma zależeć od gracza, weź Jolt w wersji WebAssembly (rozdział 22).

## Źródło

[Z] próba w tym repozytorium, [K] dokumentacja JoltPhysics `Docs/Architecture.md` (więzy, które można zrywać, zakres rozmiarów i prędkości, powtarzalność)
