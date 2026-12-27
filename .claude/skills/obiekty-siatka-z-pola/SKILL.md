---
name: obiekty-siatka-z-pola
description: "Zamienia pole odległości w siatkę trójkątów bez dziur i z ostrymi krawędziami, także gdy bryła stoi krzywo do oczek. Użyj, gdy z rzeźby opisanej kodem ma powstać model do gry: skała, posąg, mur, statek."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Siatka z pola, która nie ścina krawędzi

## Problem

Zwykłe metody stawiają wierzchołek w środku przecięć. Każda krawędź kamienia wychodzi wtedy postrzępiona i ścięta, jak nadgryziona.

## Przepis

1. Policz pole w węzłach. Bloki 4×4×4, których środek leży daleko od powierzchni, pomiń.
2. Na każdej krawędzi oczka, która zmienia znak, znajdź punkt przecięcia dwiema poprawkami siecznej.
3. W każdym takim punkcie weź normalną z pola, z kroku równego 4% oczka.
4. Wierzchołek postaw tam, gdzie te płaszczyzny się spotykają (najmniejsze kwadraty z lekkim przyciąganiem 0,03 do środka przecięć).
5. Nie wypuszczaj go z oczka dalej niż o 5%. Na miejscach gładkich dociągnij go do powierzchni jednym krokiem.
6. Czworokąt dziel krótszą przekątną.
7. Na końcu sprawdź `szczelnosc(M)`: `dziury` i `nadmiar` mają być zerem.

## Kod

`kod.mjs`: `siatka(f, lo, hi, h, {ostro})`, `nachylenie(f,x,y,z,e)`, `szczelnosc(M)`.

## Próba

Czy siatka nie ma dziur i trzyma ostre krawędzie, choć stoją krzywo do oczek?

| Miara | wierzchołek w środku przecięć | przepis | Warunek |
|---|--:|--:|---|
| ścięcie ostrej krawędzi względem oczka (%) | 51,8 | 7,3 | < 12 |
| średni błąd powierzchni względem oczka (%) | 5,1 | 0,53 | < 3 |
| dziury i krawędzie z nadmiarem | 0 | 0 | < 1 |
| trójkątów | 5620 | 5620 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-siatka-z-pola`. Ten sam krzywo stojący blok z gzymsem i otworem. Po lewej krawędzie są poszarpane, po prawej proste, przy tej samej liczbie trójkątów.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wierzchołek w środku przecięć (`ostro: 0`): ta sama liczba trójkątów, a krawędź ścięta o połowę oczka. Zostaje tylko dla brył obłych, gdzie jest szybszy.

## Odbiór

- [ ] Zero dziur i zero krawędzi z trzema trójkątami.
- [ ] Ostra krawędź obróconego bloku ścięta najwyżej o 12% oczka.
- [ ] Oczko jest mniejsze niż najcieńszy element modelu.

## Granice

Cieńszych elementów niż jedno oczko nie zobaczy. Do gry siatkę trzeba potem uprościć (`obiekty-uproszczenie-siatki`).

## Źródło

Pomiar własny: ścięcie krawędzi 51,8% → 7,3% oczka, błąd powierzchni 5,1% → 0,53% [Z]. Metoda: „Dual Contouring of Hermite Data”, Ju i in. 2002 [S].
