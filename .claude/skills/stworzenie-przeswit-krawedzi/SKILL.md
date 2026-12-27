---
name: stworzenie-przeswit-krawedzi
description: Cienkie czubki i brzegi łusek przepuszczają słońce i świecą bursztynowo pod światło. Sięgnij, gdy jazda pod słońce ma wyglądać jak najlepszy kadr gry albo gdy róg, płetwa, ucho czy liść są pod światło martwe i czarne.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Prześwit krawędzi

## Problem

Pod słońce czubek łuski ma tę samą jasność co jej środek (1,0 raza), więc pancerz jest jednolitą ciemną plamą. Łatka w postaci stałej poświaty krawędzi świeci także w cieniu i przy słońcu za plecami.

## Przepis

1. Policz grubość z układu tarczy (`rogGrubosc`): 0,04 na czubku, mniej na bokach, pełna od nasady do 70% długości.
2. Światło gaśnie w grubości wykładniczo, niebieskie najszybciej, czerwone najwolniej. Cienki brzeg wychodzi bursztynowy, grubszy rudy, środek zostaje czarny.
3. Mnóż przez zgodność kierunku patrzenia ze światłem do sześcianu. Przy słońcu za kamerą zostaje 6%.
4. Uwzględnij cień rzucany, ale sprawdzaj go 35 cm w stronę słońca, inaczej tarcza zasłania samą siebie.
5. Dodaj to do światła, które materiał już oddaje, na końcu.

## Kod

m.swiec += rogPrzeswit(rogGrubosc(uv), m.N, V, uS, SL, cienM(pw + uS*.35), 1.);

## Próba

Czy cienkie końce łusek świecą pod słońce, a przy innym świetle nic się nie zmienia?

| Miara | bez prześwitu | stała poświata krawędzi | przepis | Warunek |
|---|--:|--:|--:|---|
| czubek wobec środka łuski, pod słońce (×) | 0,99 | 13 | 3,1 | > 3 |
| zmiana jasności, gdy słońce jest za kamerą (L·100) | 0 | 2,4 | 0,65 | < 1,5 |
| światło wychodzące z cienkiego brzegu wobec wpadającego (×) | 0,36 | 1,2 | 0,62 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-przeswit-krawedzi`. Od lewej: bez prześwitu, stała poświata, przepis. U góry pod słońce, u dołu słońce za kamerą. W przepisie bursztynowe są tylko krawędzie w słońcu, a dolny obraz wygląda jak bez prześwitu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stała poświata krawędzi: czubki w pełnym cieniu świecą jak lampki, a łączne światło przekracza to, które wpadło (1,16 raza). Słabsze gaszenie czerwieni (2,4 zamiast 4,6): całe tarcze robiły się ceglaste.

## Odbiór

- [ ] Pod słońce każda tarcza w obrysie ma cienki, ciepły brzeg.
- [ ] Tarcze w cieniu nie świecą.
- [ ] Gdy słońce jest za kamerą, włączenie prześwitu niczego nie zmienia.

## Granice

Grubość jest zgadywana z układu tarczy, nie mierzona z siatki. Dla płetwy, ucha lub liścia trzeba podać własną, na przykład z mapy grubości.

## Źródło

[Z] czubek wobec środka pod słońce 1,0 → 13 (stała poświata) → 3,1 raza; zmiana przy słońcu za kamerą 0,7 L; światło wychodzące wobec wpadającego 0,62.
