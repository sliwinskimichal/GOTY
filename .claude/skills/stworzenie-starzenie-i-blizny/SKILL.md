---
name: stworzenie-starzenie-i-blizny
description: "Ślady życia na ciele potwora: rysy po skałach, cięcia po walce, dziury po hakach, wypłowiały grzbiet i segmenty w różnym wieku. Sięgnij, gdy długi stwór lub budowla wygląda jak nowy albo jak powielony kawałek."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Starzenie i blizny

## Problem

Pancerz bez historii jest nudny i widać, że to powielony wzór. Rysy rozsypane losowo niewiele pomagają: segmenty nadal są podobne, a gracz nie ma czego odczytać.

## Przepis

1. Zacznij od listy zdarzeń z przyczyną (`historia`). Skała rysuje pękami wzdłuż boku, przeciwnik tnie na ukos raz na całe ciało, haki dziurawią kark tam, gdzie stają jeźdźcy.
2. Wypal je w jednej mapie w układzie ciała: metry od głowy i kąt (`mapaBlizn`). Rana przechodzi wtedy przez kilka łusek bez przerwy.
3. Zapisuj odległość od brzegu rany, nie głębokość. Krawędź jest ostra nawet z 13-centymetrowego piksela.
4. Rana ma trzy strefy: ciemne dno, jasny poszarpany brzeg, wypolerowany wał wokół (`postarz`).
5. Każdy segment linieje w innym czasie (`wiek`): obok wypłowiałego leży świeży, ciemny i lśniący.
6. Łuski, którym rana trafiła w czubek, skróć o 1/4 do 2/5 (`zlamana`). W starych segmentach ułam też do dziesięciu na sto bez powodu.
7. Najciekawsze zdarzenie postaw tam, gdzie patrzy kamera, czyli 20 m za głową.

## Kod

const S = historia({ dl: 132, ziarno: 5 }), tB = mapaBlizn(S); const k = zlamana(luska, S); // mnożnik długości łuski

## Próba

Czy każdy kawałek grzbietu jest inny i czy widać to z kamery gry?

| Miara | pancerz jak nowy | losowe rysy wszędzie | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica między dwoma najbardziej podobnymi segmentami z ośmiu (L·100) | 6,8 | 7,9 | 9,5 | > 8 |
| część pancerza, na której z kamery gry widać historię (%) | 0 | 9,9 | 5,1 | > 3 |
| pamięć mapy (MB) | 0 | 1 | 1 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-starzenie-i-blizny`. U góry pancerz jak nowy, u dołu z historią, w dwóch światłach. Trzy jasne cięcia biegną na ukos przez kilka tarcz, wyżej widać dziury po hakach, z lewej rysy wzdłuż ciała.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Losowe rysy wszędzie: zmieniają dwa razy więcej powierzchni, a segmenty i tak są bardziej do siebie podobne. Mapa z głębokością rany: z bliska rozmazane plamy jak kamuflaż. Cztery równe cięcia w poprzek wyglądały jak pomalowane pasy.

## Odbiór

- [ ] Każdy ślad da się wytłumaczyć jednym zdaniem.
- [ ] Rana nie urywa się na granicy łusek.
- [ ] Dwa sąsiednie segmenty różnią się wiekiem.
- [ ] Historia zajmuje najwyżej kilkanaście procent pancerza.

## Granice

Mapa 1024×256 zajmuje 1 MB i jedno miejsce na teksturę. Ślady na brzuchu nie istnieją, bo mapa obejmuje 109° na każdą stronę od grzbietu. Świeżych ran w trakcie gry nie sprawdzano.

## Źródło

[Z] różnica między dwoma najbardziej podobnymi segmentami z ośmiu 6,8 → 7,9 (losowo) → 9,5 L; historia widoczna z kamery gry na 5% pancerza (losowe rysy: 10%); 755 łusek na 60 m, tyle samo rysowań co bez śladów.
