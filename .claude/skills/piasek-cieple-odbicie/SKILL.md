---
name: piasek-cieple-odbicie
description: Ciepłe światło od nasłonecznionego piasku na spodzie i zacienionej stronie obiektów, z uwzględnieniem ich własnego cienia. Sięgnij, gdy zacieniona strona postaci, posągu lub skały jest szara i martwa.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Ciepłe odbicie od ziemi

## Problem

Stałe światło otoczenia maluje spód na szaro. Na pustyni ziemia jest największą lampą po słońcu i świeci na pomarańczowo.

## Przepis

1. Punkt widzi ziemię w ułamku `.5 − .5·N.y`. Tyle światła może dostać.
2. Rzuć pięć promieni w dół, w stronę normalnej, i sprawdź, czy trafiają w cień tego samego obiektu (kula lub walec zastępczy).
3. Im dalej do ziemi, tym bardziej rozmyty wynik jednego promienia. Bez tego widać krawędzie.
4. Barwa = słońce × barwa piasku × wysokość słońca. Czerwieni jest siedem razy więcej niż błękitu.
5. Spód blisko ziemi zostaje ciemny, bo stoi we własnym cieniu.

## Kod

`odbicie(P, N, środek, promień, doSłońca)` i `odbicieBarwa(…)` z [kod.mjs](kod.mjs). Dla siatek można policzyć w wierzchołkach.

## Próba

Czy spód obiektu świeci ciepłym światłem od piasku tam, gdzie powinien?

| Miara | stałe światło otoczenia | przepis | Warunek |
|---|--:|--:|---|
| średni błąd względem 1600 promieni (%) | 61 | 3,2 | < 15 |
| największy błąd (100 = pełne światło ziemi) | 73,9 | 21,3 | < 25 |
| czerwień względem błękitu (×) | 1 | 7,2 | > 3 |
| najostrzejszy skok jasności na obwodzie | 0 | 1,6 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-cieple-odbicie`. Po prawej kula stoi na pustyni: spód świeci bursztynem, a przy cieniu gaśnie. Po lewej ta sama kula jest wklejona z innego zdjęcia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedno wzorowe oszacowanie cienia elipsą: średni błąd 9%, ale przy ziemi pomyłka o 94%. Ostra granica próbek: na kuli widać było zarysy cieni.

## Odbiór

- [ ] średni błąd względem 1600 promieni poniżej 15%
- [ ] brak widocznych krawędzi na zacienionej stronie

## Granice

Duży obiekt podziel na kilka kul lub walców. Nad skałą albo wodą zmień barwę podłoża.

## Źródło

Ciepłe odbicie od piasku: rozdziały 03 i 04 **[K]**. Metoda pięciu promieni i liczby własne **[Z]**.
