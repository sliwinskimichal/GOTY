---
name: efekty-zebranie
description: Zebrana rzecz rozpada się na odłamki, które wpadają do jeźdźca, a każda sztuka daje osobny błysk na nim. Sięgnij, gdy zebranie nie daje satysfakcji, nagroda zostaje za plecami albo leci do licznika, na który nikt nie patrzy.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, szlif
  sprawdzony: 2027-01-02
---

# Zebranie, które czuć

## Problem

Dziś po zebraniu zostaje w miejscu świecąca plama i po 0,35 s jest już 15 metrów za jeźdźcem. Z sześciu sztuk zebranych jedna po drugiej widać tylko trzy mignięcia.

## Przepis

1. Nagroda leci do postaci, bo tam patrzy gracz. Nigdy do licznika w rogu.
2. Tor licz względem jadącej postaci wzorem z `miejsce`. Odłamek startuje z prędkością, z którą rzecz nadjeżdżała, więc nie ma skoku, i zawsze dociera po 0,20–0,32 s.
3. Nie dosuwaj „co klatkę o 15% bliżej”. Przy 60 m/s odłamki zostają prawie 6 m z tyłu na zawsze.
4. Siedem odłamków na sztukę rozchodzi się na boki o 0,7–2 m i zbiega na końcu. Sam ruch po prostej wygląda jak usterka.
5. Każda sztuka daje osobny, krótki błysk na postaci (0,13 s). Przerwa między błyskami jest ważniejsza niż ich siła.
6. Odłamek ma jasny środek i ciemną, nasyconą obwódkę. Widać go wtedy na piasku i na ciemnej zbroi.
7. Dźwięk i drgnięcie daj w chwili dotarcia (`dotarcie`), nie w chwili zetknięcia.

## Kod

const W = warstwy(los, t, [{ d: [dx, dy, dz], od: t0 }], [celX, celY, celZ], [vx, vy, vz]); // d: skąd względem postaci w chwili t0
if (puls(t, chwile) > .9) zagraj(); // chwile: lista t0 kolejnych sztuk

## Próba

Jak pokazać zebranie rzeczy przy pełnej prędkości, żeby każda sztuka była zauważona?

| Miara | zwykła wersja | gonią postać co klatkę | leci do licznika w rogu | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| osobnych mignięć przy 6 sztukach zebranych co 0,2 s | 3 | 3 | 6 | 6 | > 5 |
| zauważone zebranie, kątem oka (50 = zgadywanie) (%) | 95,9 | 100 | 51,6 | 100 | > 90 |
| gdzie jest nagroda po 0,35 s: od postaci (m) | 14,9 | 5,3 | null | 0 | < 1 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-zebranie`. Górny rząd, dziś: żółta plama zostaje na drodze i wyjeżdża dołem kadru. Dolny, przepis: pomarańczowe kreski zbiegają się do jeźdźca, a na nim rozbłyska krąg.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Lot do licznika w rogu: osobne mignięcia są, ale kątem oka nikt ich nie widzi (52%, czyli zgadywanie). Gonienie postaci co klatkę: zostaje z tyłu, a na wolnym telefonie jeszcze dalej.

## Odbiór

- [ ] Przy sześciu sztukach pod rząd policzysz sześć błysków.
- [ ] Przy 90 m/s żaden odłamek nie zostaje za postacią.
- [ ] Bez patrzenia na licznik wiesz, że coś zebrano.

## Granice

Zauważenie liczył model oka, a nie ludzie. Przy kilku sztukach w tej samej chwili błyski się zleją, więc rozsuń je o 0,1 s. Dźwięku nikt z tym nie połączył.

## Źródło

[Z] dziś → gonienie co klatkę → lot do rogu → przepis: osobnych mignięć przy sześciu sztukach 3 → 3 → 6 → 6; zauważone kątem oka 96 → 100 → 52 → 100%; nagroda po 0,35 s jest 14,9 → 5,3 → (w rogu) → 0 m od postaci. [Z] Odległość przy gonieniu = prędkość · czas klatki · (1 − k) / k.
