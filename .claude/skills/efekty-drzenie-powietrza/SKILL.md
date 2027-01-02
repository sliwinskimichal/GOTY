---
name: efekty-drzenie-powietrza
description: "Żar nad pustynią w ostatnim przebiegu obrazu: daleki horyzont drży i rozpływa się w miraż, a przeszkody przed graczem stoją. Sięgnij, gdy pustynia ma być gorąca albo gdy zwykłe falowanie obrazu psuje ostrość tego, co trzeba ominąć."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: uroda
  sprawdzony: 2027-01-02
---

# Drżenie gorącego powietrza

## Problem

Zwykły sposób przesuwa cały obraz falą. Krawędź wieży 90 metrów przed graczem pływa wtedy o 2 piksele, tak samo jak skała półtora kilometra dalej.

## Przepis

1. Licz drżenie z drogi promienia, nie z miejsca na ekranie. Powietrze drży najmocniej tuż nad ziemią, a z wysokością słabnie jak h^(−4/3). Zsumuj cztery miejsca na promieniu.
2. Część drogi bliższa oku waży więcej niż ta przy przedmiocie. Dlatego daleka skała drży, a bliska wieża nie.
3. Promieni biegnących w górę i wszystkiego bliżej niż 60 m nie ruszaj wcale. To oszczędza większość kadru.
4. Plamy przesunięcia mają być szerokie (około 1/60 radiana), płyną w górę i z wiatrem w dwóch tempach. Drobny szum wygląda jak zepsuty obraz.
5. Próbkę z rzeczy, która stoi dużo bliżej, odrzuć. Inaczej wieża rozmaże się na tle.
6. Próbkuj z filtrem liniowym. Bez niego krawędzie dostają zęby.
7. Pod horyzontem, dalej niż 300 m, wstaw płaty odbitego nieba. To miraż i to on mówi „gorąco”.

## Kod

po: { glsl: GLSL, u: u(t) } // ostatni przebieg; potrzebuje scena(p), scenaL(p) z filtrem i promien(p)
u(t, [.00042, .017, .9, .5]); // siła (rad), kąt mirażu pod horyzontem (rad), siła mirażu, wiatr wzdłuż x

## Próba

Jak pokazać żar nad pustynią, żeby daleki horyzont drżał, a przeszkoda 90 metrów przed graczem stała nieruchomo?

| Miara | zwykła wersja | falowanie rośnie z odległością | przepis | Warunek |
|---|--:|--:|--:|---|
| krawędź wieży 90 m przed graczem przesuwa się o (px) | 2 | 1 | 0,33 | < 0,35 |
| krawędź skały 1,5 km dalej drży o (px) | 2,2 | 1,1 | 0,91 | > 0,6 |
| miraż: pas pod horyzontem ma barwę nieba (%) | 10,4 | 9,4 | 37,3 | > 20 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-drzenie-powietrza`. Trzy powiększenia horyzontu. W środkowym (faluje cały obraz) pływają krawędzie bliskiej wieży. W dolnym, z przepisu, wieża jest prosta, dalekie skały drżą, a ich podstawy toną w płatach odbitego nieba.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Fala sinus na całym obrazie: rusza przeszkody. Drżenie rosnące z samą odległością: wieża przesuwa się o piksel, a horyzont tylko o 1,1. Model z trzech warstw powietrza: drżenie za słabe.

## Odbiór

- [ ] Krawędź najbliższej przeszkody nie porusza się o więcej niż pół piksela.
- [ ] Pod horyzontem widać jasne płaty w barwie nieba.
- [ ] Przy ustawieniu „mniej ruchu” efekt znika.

## Granice

Siła jest z przesady: prawdziwe drżenie z 14 m nad ziemią ledwo widać. Wieża mieści się w progu na styk (0,33 przy progu 0,35). Dwie wcześniejsze miary odrzuciliśmy w trakcie strojenia, bo nie mierzyły tego, co widać. Wieczorem i w burzy miraż wyłącz.

## Źródło

[Z] falowanie całego obrazu → rosnące z odległością → przepis: krawędź wieży 90 m przed graczem 2 → 1 → 0,33 px; krawędź skały 1,5 km dalej 2,2 → 1,1 → 0,91 px; pas pod horyzontem w barwie nieba 10 → 9 → 37%. [K] Przesuwanie obrazu szumem: Codrops, „Animated Heat Distortion”; drobny szum płynący w górę, najmocniejszy tuż nad źródłem: rng-vfx (MRRengi, MIT). Prawo h^(−4/3) podane z pamięci, bez sprawdzenia w źródle.
