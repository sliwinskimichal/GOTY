---
name: postac-przeswit-tkaniny
description: Cienka tkanina pod słońce świeci nasyconym kolorem, a szwy i podwójne warstwy zostają ciemne. Sięgnij, gdy peleryna, szal, żagiel lub namiot oglądane pod światło są czarną plamą albo świecą jak lampa.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Prześwit tkaniny

## Problem

Bez światła przechodzącego na wylot materiał pod słońce jest czarny (błąd 45%). Stałe rozjaśnienie od tyłu daje szarą lampę bez fałd (32%).

## Przepis

1. Dodaj `przeswit` do światła odbitego. Potrzebuje koloru materiału, normalnej, słońca, nieba, cienia i zagłębienia.
2. Cień próbkuj w punkcie odsuniętym o 3–5 cm w stronę słońca. Inaczej materiał zasłoni sam siebie i nigdy nie zaświeci.
3. Światło przechodząc nabiera koloru: jasny len robi się miodowy, a nie biały. Wykładnik 1,43 wychodzi z pomiaru.
4. `T` to przepuszczalność: .22 cienki len, .10 grube płótno, 0 skóra. Tam, gdzie materiał leży na ciele, pomnóż przez .45.
5. `ile` to liczba warstw: szew, rąbek i zakładka mają 2 i zostają ciemne. Bez tego tkanina wygląda jak bibuła.
6. Fałdy oddają sobie światło. Człon z zagłębieniem odpowiada za to, że dno fałdy pod światło jest jaśniejsze, a nie czarne.

## Kod

m.swiec += przeswit(m.alb, N, uS, SL, nie, cienM(pw+uS*.04), k==1 ? .22 : .10, ile, m.ao);

## Próba

Czy materiał pod światło świeci jak prawdziwy, zamiast być czarną plamą albo lampą?

| Miara | zwykła wersja | stałe świecenie od tyłu | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd światła na pofałdowanej zasłonie wobec wzorca (%) | 45,4 | 31,7 | 7,8 | < 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-przeswit-tkaniny`. Dwa ujęcia jeźdźca pod słońce, w każdym: bez prześwitu, ze stałym świeceniem i w przepisie. Pierwsza peleryna jest czarna, druga płaska i szara, trzecia miodowa z czytelnymi fałdami.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stałe świecenie od tyłu: gubi fałdy. Stałe dobrane i mierzone na tej samej zasłonie: wynik ładniejszy niż prawda, dlatego strojenie i pomiar mają osobne kształty.

## Odbiór

- [ ] Błąd na pofałdowanej zasłonie poniżej 12% dla słońca od 12° do 172° względem zasłony.
- [ ] Peleryna pod światło ma kolor własnego materiału, tylko cieplejszy.
- [ ] Szwy i zakładki są ciemniejsze od reszty.
- [ ] Skóra i metal nie przepuszczają nic.

## Granice

Jedna próbka cienia nie wie, co dokładnie stoi za materiałem, więc cień dłoni na pelerynie jest ostrzejszy niż w naturze. Przy słońcu w zenicie efekt prawie nie występuje.

## Źródło

[Z] błąd wobec światła policzonego przez kolejne warstwy (192 promienie na punkt): 45,4 → 31,7 → 7,8%, a na trzeciej zasłonie 6,5%. [K] światło przechodzące według mapy przezroczystości: Mahon, 80.lv.
