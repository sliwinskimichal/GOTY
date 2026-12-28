---
name: interfejs-pole-dotyku
description: Pole dotyku większe niż obrazek, w którym wygrywa przycisk o najbliższej krawędzi, a pole samo dopasowuje się do kciuka gracza. Sięgnij, gdy gracz wciska przyciski bez patrzenia i zdarza się, że nic się nie dzieje albo rusza inna akcja.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: uklad, stabilnosc
  sprawdzony: 2026-12-28
---

# Pole dotyku

## Problem

W czasie jazdy nikt nie patrzy na przyciski. Przy polu równym obrazkowi dziś 8,6% naciśnięć nie robi nic albo robi co innego. Powiększenie każdego kółka o 12 px zostawia 3,2%.

## Przepis

1. Obrazek może mieć 58 px i więcej, z przerwą co najmniej 20 px. Mniejszych akcji nie wciskaj w czasie jazdy.
2. Nie pytaj, czy palec trafił w kółko. Pytaj, która krawędź jest najbliżej: `pola.wcisnij(x, y)`, do 64 px poza obrazkiem.
3. Dotyk dalej niż 64 px od wszystkich przycisków należy do steru.
4. Każde dotknięcie przesuwa wszystkie pola o 14% pomyłki. Obrazki zostają na miejscu.
5. Palec przesunięty bez odrywania przechodzi na sąsiedni przycisk: `pola.przesun(x, y, teraz)`, z 12 px zapasu.

## Kod

const pola = new Pola(P); el.onpointerdown = (e) => { const id = pola.wcisnij(e.clientX, e.clientY); id ? wlacz(id) : ster(e); };

## Próba

Ile naciśnięć bez patrzenia na przycisk robi to, czego gracz chciał?

| Miara | zwykła wersja | dziś w grze (pole = obrazek) | pole większe o 12 px | najbliższa krawędź bez nauki | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| naciśnięcia bez skutku albo ze złym skutkiem (%) | 59,7 | 8,6 | 3,2 | 0,81 | 0,4 | < 4 |
| w tym bez skutku (%) | 51,5 | 8,4 | 2,7 | 0 | 0 |  |
| w tym inna akcja (%) | 8,2 | 0,15 | 0,55 | 0,81 | 0,4 | < 4 |
| po dwudziestu naciśnięciach (%) | 58,8 | 8,2 | 2,9 | 0,69 | 0,34 | < 4 |
| dolna połowa ekranu, która zostaje dla steru (%) | 97,1 | 90,1 | 84,4 | 66,8 | 66,8 | > 45 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-pole-dotyku`.

## Odrzucone

Samo powiększanie kółek: przy 12 px pola zaczynają na siebie nachodzić i rośnie liczba pomyłek akcji (0,15 → 0,55%).

## Odbiór

- [ ] Sto naciśnięć bez patrzenia: najwyżej jedno bez skutku.
- [ ] Palec, który zsunął się z „Nurkuj” na „Ostrogę”, zmienia akcję bez odrywania.
- [ ] Ster rusza na co najmniej połowie dolnej części ekranu.

## Granice

To model dłoni, nie badanie: rozrzut 3,2 mm, stałe przesunięcie 2,4 mm, powolne błądzenie .35 mm na dotknięcie. Dobrany tak, żeby zgadzał się z opublikowaną celnością bez patrzenia na siatce 4 × 4.

## Źródło

[Z] naciśnięcia bez skutku lub ze złym skutkiem 59,7 → 8,6 (dziś) → 3,2 → 0,81 (bez uczenia) → 0,40%, miejsce dla steru 97 → 90 → 84 → 67 → 67%. [S] celność kciuka bez patrzenia 99,6% na siatce 2 × 2 i 85% na 4 × 4: Wang i in., MobileHCI 2013.
