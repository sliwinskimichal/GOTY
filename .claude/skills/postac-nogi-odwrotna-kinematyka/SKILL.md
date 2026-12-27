---
name: postac-nogi-odwrotna-kinematyka
description: "Stopy stoją na ruchomym, nierównym podłożu: szukają płaskiego miejsca, trzymają je i przestawiają się pojedynczo. Sięgnij, gdy stopy ślizgają się, wiszą nad ziemią albo wbijają w nią na grzbiecie zwierzęcia, schodach czy wydmie."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Stopy na ruchomym grzbiecie

## Problem

Stopy przyczepione do bioder ślizgają się lub wiszą o 17,5 cm. Poprawienie samej wysokości zostawia 7,8 cm: podeszwa stoi na krawędzi łuski.

## Przepis

1. Pozycję stopy trzymaj w układzie podłoża, a nie postaci. Gdy grzbiet się wygina, stopa jedzie razem z łuską.
2. Podeszwa to prostokąt: `podeszwa()` dopasowuje płaszczyznę do kilku punktów i zwraca wysokość, pochylenie oraz luz pod butem.
3. Zanim postawisz stopę, przejrzyj okolicę 13 cm wokół (`miejsce`) i wybierz punkt z najmniejszym luzem, a nie najbliższy.
4. Krok zrób dopiero, gdy stopa odeszła od wygodnego miejsca o więcej niż 16 cm. Naraz porusza się jedna noga.
5. Krok trwa 0,26 s, idzie łukiem 9 cm nad ziemią i trafia tam, gdzie wygodne miejsce będzie po kroku.
6. Biodra obniż, gdy niższej nodze brakuje długości (`opad`).

## Kod

const n=new Nogi({}), w=n.krok(biodra,(x,z)=>wysokosc(x,z),dt); // w.L.{biodro,kolano,kostka,R,stoi}, w.opad

## Próba

Czy stopy jeźdźca stoją na łuskach falującego grzbietu bez ślizgania i bez wiszenia w powietrzu?

| Miara | zwykła wersja | tylko wysokość stopy | przepis | Warunek |
|---|--:|--:|--:|---|
| poślizg w 0,1 s albo odstęp podeszwy od łuski (95% czasu) (cm) | 17,5 | 7,8 | 0,14 | < 4 |
| kroki w 15 s | 0 | 0 | 14 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-nogi-odwrotna-kinematyka`. Stopa sztywna z ciałem tonie w grzbiecie po kostkę. Sama wysokość stawia but na krawędzi łuski. W przepisie leży płasko na jej środku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Najbliższy punkt zamiast płaskiego: but opiera się na krawędzi, luz 6,5 cm. Ciągłe przesuwanie obu stóp ku wygodnemu miejscu: ślizganie widać od razu.

## Odbiór

- [ ] Poślizg albo luz pod podeszwą poniżej 4 cm przez 95% czasu.
- [ ] Mniej niż jeden krok na sekundę przy spokojnej jeździe.
- [ ] Nigdy obie stopy w powietrzu, poza skokiem.

## Granice

To stanie i przestępowanie. Chód i bieg potrzebują fazy zależnej od przebytej drogi (skille domeny `animacja`). Wysokość podłoża musi pochodzić z tej samej funkcji co obraz.

## Źródło

[Z] piętnaście sekund na falującym grzbiecie z łusek: 17,5 → 7,8 → 0,14 cm, 14 kroków. [K] faza chodu rośnie z przebytą drogą, a w bezruchu nic się nie porusza: wolffe, character-model. [K] teren i ciężar jako osobne kary do prędkości: Kleanthous, GDC 2021.
