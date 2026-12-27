---
name: postac-cien-kontaktowy
description: Przyciemnienie ziemi pod postacią z pięciu kapsuł ciała, które działa także w cieniu i w burzy, gdy słońce niczego nie rzuca. Sięgnij, gdy postać, zwierzę lub pojazd wygląda, jakby unosiły się nad ziemią.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Cień kontaktowy

## Problem

Bez cienia pod spodem postać wisi. Okrągła plama myli się o 55%, bo siedzący człowiek nie jest kołem, a przy nurkowaniu plama zostaje nie tam, gdzie ciało.

## Przepis

1. Zastąp ciało pięcioma kapsułami: tułów z głową .263 m, uda .159, golenie .073 (`kapsulyCienia`). Biorą się z kości, więc jadą z pozą.
2. Dla punktu ziemi policz, ile nieba zasłania każda kapsuła (`cienKapsul`), i pomnóż wyniki.
3. Mnóż tylko światło nieba i odbić. Słońce ma własną mapę cieni, a podwójne przyciemnienie robi pod postacią dziurę.
4. Dalej niż 3 m od postaci nie licz nic.
5. Tę samą funkcję nałóż na wszystko, co leży pod postacią: piasek, łuski, siodło.
6. Szukaj efektu w cieniu i w burzy. W pełnym słońcu jest prawie niewidoczny i tak ma być.

## Kod

gl.uniform4fv(uKap, kapsulyCienia(kapsuly(J, K))); // w shaderze: swiatloNieba *= cienKapsul(p, n);

## Próba

Czy ziemia pod postacią ciemnieje tak, jak pod prawdziwą bryłą, w każdej pozie?

| Miara | zwykła wersja | okrągła plama | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd przyciemnienia ziemi w najgorszej z pięciu póz (%) | 100 | 55,4 | 19,9 | < 25 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-cien-kontaktowy`. Dwie pozy w świetle burzy: bez cienia, z okrągłą plamą i w przepisie. W przepisie ziemia ciemnieje między udami i pod butami, a nie w kółku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Okrągła plama dobrana osobno do każdej pozy: i tak 37–38% błędu. Dwanaście kapsuł: drożej, a ręce i dłonie są za wysoko, żeby coś zmienić.

## Odbiór

- [ ] Błąd w najgorszej z pięciu póz poniżej 25%.
- [ ] Po zmianie pozy cień idzie za ciałem.
- [ ] W cieniu skały postać dalej stoi na ziemi.
- [ ] W pełnym słońcu pod postacią nie ma drugiej, ciemnej plamy.

## Granice

Peleryna i ekwipunek nie zasłaniają nieba, tylko ciało. Dla postaci dużo większej od człowieka przeskaluj promień odcięcia 3 m.

## Źródło

[Z] błąd wobec siatki oglądanej ze 110 kierunków nieba: 100 → 55,4 → 19,9%. [K] zasłonięcie nieba przez kulę, cos · (r/d)²: iquilezles.org. [K] postać bez cienia pod spodem unosi się: wolffe/three.js-skills.
