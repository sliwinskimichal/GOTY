---
name: postac-material-tkaniny
description: Światło na lnie i wełnie liczone jak warstwa odstających włókien, z miękką krawędzią tylko od strony słońca i splotem nitek w zbliżeniu. Sięgnij, gdy ubranie wygląda jak glina lub plastik albo gdy krawędź tkaniny świeci także w cieniu.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Tkanina zamiast gliny

## Problem

Zwykłe cieniowanie matowe myli się na fałdzie o 31% i ubranie wygląda jak ulepione. Popularna sztuczka z rozjaśnianiem brzegu jest jeszcze gorsza: 35%.

## Przepis

1. Użyj `tkaninaS` zamiast zwykłego światła i nie dodawaj połysku.
2. `puch` to gęstość odstających włókien: .10 len, .30 wełna.
3. Przy krawędzi widać więcej włókien niż płótna. Jaśnieją tylko tam, gdzie dochodzi słońce, więc funkcja dostaje cień z mapy cieni.
4. Pod słońce włókna świecą mocniej niż ze słońcem. Robi to rozpraszanie zależne od kąta między okiem a słońcem.
5. Granica światła i cienia ma być miękka: włókna zaokrąglają kształt.
6. Splot nitek dokładaj dopiero w zbliżeniu (`splotG`). Znika, zanim nitka zrobi się mniejsza od piksela, więc nie migocze.
7. Nitki mają różną grubość, a co kilkanaście trafia się wyraźnie grubsza. Równa kratka wygląda jak siatka druciana.

## Kod

m.swiec = tkaninaS(m.alb, N, V, uS, SL, nie, cienM(pw), .10); m.alb = vec3(0.); m.szor = 1.;

## Próba

Czy len wygląda jak miękki materiał, a nie jak glina, w każdym ustawieniu słońca?

| Miara | zwykła wersja | świecąca krawędź | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd światła na fałdzie wobec policzonej warstwy włókien (%) | 30,8 | 34,8 | 1,1 | < 5 |
| różnica budowy splotu od skanu lnu (dwie części tego samego skanu: 5) | 35,1 | 45,2 | 17,1 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-material-tkaniny`. Peleryna pod światło i ze słońcem: jak glina, ze świecącą krawędzią i w przepisie. Druga wersja ma białą obwódkę także w cieniu, przepis jest matowy i miękki.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stały jasny brzeg (Fresnel): większy błąd niż brak efektu. Szum zamiast splotu: różnica budowy od skanu 35 wobec 17. Regularna kratka z sinusów: 45.

## Odbiór

- [ ] Błąd światła na fałdzie poniżej 5% w dziewięciu ustawieniach słońca.
- [ ] W cieniu krawędź nie świeci.
- [ ] Przy oddalaniu splot znika bez migotania.
- [ ] Z odległości gry tkanina ma wyraźnie inny charakter niż skóra i piasek.

## Granice

Nie obejmuje jedwabiu i satyny, które mają połysk wzdłuż nitek. Światła przechodzącego na wylot tu nie ma: od tego jest `postac-przeswit-tkaniny`.

## Źródło

[Z] błąd wobec policzonej warstwy włókien: 30,8 → 34,8 → 1,1%; budowa splotu wobec skanu rough_linen (Poly Haven, CC0): 35 → 45 → 17, a dwie części tego samego skanu różnią się o 5. [K] wełna i luźne włókna jaśnieją na brzegach, a środek jest ciemny: Mahon, 80.lv.
