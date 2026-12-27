---
name: stworzenie-polysk-rogu
description: "Pancerz z ciemnego, lśniącego rogu zamiast brązowych desek: barwa równa, rysunek przyrostów tylko w odblasku, brzegi bursztynowe. Sięgnij, gdy łuski, kopyta, pazury lub chitynowy pancerz wyglądają jak kamień albo gont."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Połysk rogu

## Problem

Tarcze z dobrym kształtem nadal wyglądały z bliska jak drewniany gont. Winna była barwa: jasny brąz z ciemnymi rowkami to dokładnie rysunek deski. Do tego pancerz zlewał się z piaskiem.

## Przepis

1. Barwa ciemna i prawie równa (`rogBarwa`): 0,014 u nasady, 0,036 przy czubku. Tonacja obrazu i tak ją rozjaśni.
2. Rysunek przyrostów daj szorstkości (`rogSzor`) i lekko normalnej (moc 0,55), nie barwie. Widać go wtedy tylko tam, gdzie pada błysk.
3. Pył kładź łatami u nasady (`rogPyl`), nigdy w każdym rowku, bo wracają słoje.
4. Brzeg i czubek są cieńsze, więc bursztynowe.
5. Tarcza jest prawie płaska i zapala się cała naraz. Dołóż udawaną wypukłość (`rogWypukly`, 0,75), a błysk zwęzi się do smugi wzdłuż grzbietu.
6. Błysk słońca rozciągnij w poprzek włókien (`rogOdblask`) i ogranicz miękko, żeby nie zlał się w biel.
7. W cieniu pracuje odbicie nieba (`rogNiebo`): chłodna poświata na krawędziach.

## Kod

vec3 N = luskaN(rogWypukly(N0, X, Z, uv, .75), t, X, Z, .55); m.swiec = SL*cien*rogOdblask(N, Z, V, S, szor, .6) + rogNiebo(N, V, niebo(r), szor, ao);

## Próba

Czy pancerz lśni jak róg, a nie wygląda jak kamień albo gont?

| Miara | jak kamień (dotąd) | ta sama barwa, równy połysk | róg bez wypukłości | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| zmiana jasności łusek przy obrocie ciała o 8°, pod słońce (%) | 13,3 | 44,3 | 40,7 | 39,7 | > 30 |
| słoje widoczne w samej barwie (%) | 17,1 | 17,1 | 8,1 | 8,1 | < 10 |
| pancerz ciemniejszy od piasku, średnio z 3 świateł (L·100) | 14,6 | 13,3 | 16,8 | 19,6 | > 18 |
| łuski zalane bielą, najgorsze światło (%) | 0 | 0,0059 | 7,3 | 2,5 | < 4 |
| punkty, które mrugają przy ruchu o ułamek piksela (%) | 0,13 | 0,19 | 0,83 | 0,63 | < 1,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-polysk-rogu`. U góry pancerz z dotychczasową barwą, u dołu róg, w trzech światłach. Róg jest prawie czarny, z chłodnym połyskiem i rudymi brzegami, a pod słońce ma złote smugi na grzbietach tarcz.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ten sam jasny brąz z równym połyskiem: błyska tak samo, ale słoje zostają (17%) i pancerz dalej ginie w piasku. Róg bez wypukłości: całe tarcze robią się białe (7,3% powierzchni). Tłumienie migotania z pochodnych normalnej nic nie zmieniło, więc go nie ma.

## Odbiór

- [ ] Nikt nie mówi „drewno” ani „dach”.
- [ ] Pod słońce widać wąskie smugi, a nie białe tarcze.
- [ ] W cieniu krawędzie mają chłodny połysk nieba.
- [ ] Pancerz jest wyraźnie ciemniejszy od piasku.

## Granice

Z góry i z boku błysk słońca nie trafia w kamerę, tam robotę wykonuje niebo i ciemna barwa. Przy burzy, gdy niebo szarzeje, trzeba podać `rogNiebo` jego nową barwę.

## Źródło

[Z] zmiana jasności przy obrocie o 8° pod słońce 13 → 40%; słoje w barwie 17 → 8%; pancerz ciemniejszy od piasku o 15 → 20 L; biel 2,5%; mrugające punkty 0,1 → 0,6% (próg 1,5%).
