---
name: postac-szata-warstwy
description: Rzeźbiona szata i peleryna jadą na rzadkiej klatce z symulowanych węzłów, więc fałdy zostają, a materiał kładzie się na udach, ramionach i ziemi. Sięgnij, gdy spódnica, płaszcz lub peleryna przenika nogi przy siadaniu albo sztywno sterczy.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Szata na klatce

## Problem

Szata przybita do kości sterczy jak blacha i w 10% tkwi w ciele albo w ziemi. Sama symulacja bez zderzeń nic nie poprawia.

## Przepis

1. Rozdziel kształt i ruch: gęsta siatka z fałdami jest przyklejona do klatki 21 × 7 (szata) i 22 × 6 (peleryna), a liczy się tylko klatka.
2. Węzły klatki połóż w połowie grubości materiału: promień z osi ciała szuka miejsca, gdzie pole jest najmniejsze.
3. Każdy wierzchołek pamięta miejsce na klatce (u, v) i przesunięcie w jej osiach. W pozie wyjściowej kształt wychodzi idealnie taki sam.
4. Ciało to dwanaście kapsuł (`kapsuly`): biodra, tułów, barki, głowa, ramiona, uda, golenie. Do tego wysokość podłoża.
5. Górny rząd przypnij do pasa lub kołnierza. Pelerynę przytrzymaj też tam, gdzie leży na niej posłanie.
6. Przy grzbiecie wiatr słabnie. Bez tego szata wisi poziomo jak na wentylatorze.
7. Po ustawieniu nowej pozy daj materiałowi 1–2 s na ułożenie (`uloz`), zanim pokażesz kadr.
8. Na karcie to 16 odczytów tekstury na wierzchołek (`KLATKA`); procesor przesyła tylko 279 węzłów.

## Kod

const s=new Szaty(J).podlacz(M); s.krok(dt,K,{wiatr,a,grunt}); s.rozwin(zegnij(M,W,K)); // albo KLATKA w shaderze

## Próba

Czy szata i peleryna układają się na zgiętych nogach i ramionach, zamiast przechodzić przez ciało i ziemię?

| Miara | zwykła wersja | klatka bez zderzeń | przepis | Warunek |
|---|--:|--:|--:|---|
| część materiału schowana w ciele albo w ziemi, najgorsza z czterech póz (%) | 10,4 | 10,9 | 2,8 | < 4 |
| największe rozciągnięcie (%) | 0 | 3,4 | 40,3 |  |
| czas liczenia jednej klatki (serwer) (µs) | 0 | 424 | 471 |  |
| różnica między shaderem a procesorem (mm) | 0 | 0 | 0,00045 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-szata-warstwy`. Szata przybita do kości, a obok ta sama szata w luzie, mocnym ciągu i nurkowaniu: układa się na udach, a z tyłu faluje.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Klatka bez zderzeń: 10,9% materiału w ciele. Symulacja pełnej siatki 9000 trójkątów: za droga na telefon i gubi wyrzeźbione fałdy. Wiatr o pełnej sile przy ziemi: szata w locie odsłaniała nogi od tyłu.

## Odbiór

- [ ] Mniej niż 4% materiału w ciele lub ziemi w najgorszej z czterech póz.
- [ ] Obie klatki razem poniżej 0,6 ms na serwerze.
- [ ] Położenia z karty i z procesora różnią się o mniej niż 0,01 mm.
- [ ] Wyrzeźbione fałdy są widoczne po ułożeniu.

## Granice

Pojedyncze kolumny materiału przy wysuniętym kolanie rozciągają się miejscowo do 40%: fałdy są wyrzeźbione, więc materiał nie ma z czego się rozprostować. Widać to dopiero z bliska. Warstwy nie zderzają się ze sobą.

## Źródło

[Z] cztery sytuacje jazdy: 10,4 → 10,9 → 2,8%. [K] góra ubrania przypięta, dół wolny, siatka ciała jako przeszkoda, liczenie rzadkie i rysowanie gęste: three-drape, Codrops. [K] powłoka ubrania nie może przeciąć ciała w żadnej pozie: img2threejs.
