---
name: piasek-mokry-piasek
description: "Mokry piasek: ciemniejszy, ale bardziej nasycony, gładszy i z połyskiem, z postrzępioną linią zasięgu wody. Sięgnij, gdy pojawia się oaza, brzeg, krew, rosa albo deszcz."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Mokry piasek

## Problem

Barwa razy 0,5 daje brudny cień, a nie wilgoć. Brakuje głębi koloru i odbicia nieba.

## Przepis

1. Podnieś barwę do potęgi ok. 1,6 i przemnóż przez .82. Jasność spada o połowę, nasycenie rośnie o połowę.
2. Dwa progi: do połowy wilgoci tylko ciemnieje, potem pojawia się film wody i szorstkość spada z .9 do .22.
3. Zmarszczki słabną o 45% w wilgotnym i o 90% pod filmem wody.
4. Woda wspina się w piasku 13–27 cm nad lustro. Brzeg strzępi szum, a przejście jest wąskie.
5. Odbicie nieba dodawaj dopiero pod filmem wody.

## Kod

`mokry(m, barwa, szorstkość, siłaZmarszczek)` i `wilgoc(nadWodą, p)` z [kod.mjs](kod.mjs).

## Próba

Czy mokry piasek ma głębszą barwę i połysk, a nie jest po prostu przyciemniony?

| Miara | barwa razy 0,5 | przepis | Warunek |
|---|--:|--:|---|
| wzrost nasycenia po zmoczeniu (%) | −3,1e-13 | 51,4 | > 15 |
| jasność mokrego względem suchego (%) | 50 | 51,5 | < 60 |
| jasność odbicia słońca względem suchego (×) | 1 | 16,9 | > 10 |
| postrzępienie granicy wody (cm) | 0 | 3,1 | > 1,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-mokry-piasek`. Po prawej ciemny, ciepły brąz z wyraźną, nierówną linią, a woda odbija słońce. Po lewej szara plama bez krawędzi.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sama potęga 2: piasek robi się pomarańczowy jak glina.

## Odbiór

- [ ] nasycenie rośnie co najmniej o 15%
- [ ] jasność spada do 40–60%
- [ ] granica postrzępiona co najmniej o 1,5 cm

## Granice

Tafla wody to osobny element. Piasek pod lustrem przyciemnij jeszcze raz o połowę.

## Źródło

Ciemnienie mokrych, porowatych powierzchni: Lekner i Dorf 1988 **[S]**, trzy materiały piasku: 80.lv **[K]**. Liczby własne **[Z]**.
