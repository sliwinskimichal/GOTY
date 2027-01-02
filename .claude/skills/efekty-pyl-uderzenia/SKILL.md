---
name: efekty-pyl-uderzenia
description: Kurz, który po uderzeniu rozbiega się nisko po ziemi i na niej zostaje, zamiast zasłaniać zdarzenie. Sięgnij, gdy po uderzeniu cały kadr zalewa mgła albo gdy kurz znika równo w jednej chwili.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Kurz po uderzeniu

## Problem

Dziś 44 wielkie kłęby rodzą się naraz i lecą na boki. Przez pierwszą sekundę zasłaniają jedną trzecią światła dokładnie tam, gdzie coś się dzieje, a po trzech sekundach nie zostaje po nich nic.

## Przepis

1. Fali nie widać. Widać kurz, który ona podrywa. Niech więc rośnie promień miejsca, w którym rodzą się kłęby, a same kłęby prawie stoją.
2. Promień rośnie jak czas do potęgi 0,4: najpierw gwałtownie, potem coraz wolniej. Kłąb z odległości q rodzi się w chwili T·q^2,5.
3. Kłąb dostaje tylko 12% prędkości frontu, najwyżej 5,5 m/s, i szybko ją traci.
4. Kłęby są płaskie (1,3 na 0,75), leżą na ziemi i powoli znosi je wiatr.
5. Brzeg ma jęzory. Kierunki ściągnij ku pięciu kępom, a promień zmieniaj razem z nimi. Równy pierścień wygląda jak celownik.
6. Większość kłębów rodzi się dalej od środka, ale kilka zostaje w środku, żeby nie było dziury.
7. Kłąb żyje 3–5 s. Znika przez nadgryzanie od brzegów, a nie przez blednięcie.
8. Rysunek kłębu weź z `efekty-czastki-oswietlone`, a styk z ziemią z `efekty-czastki-miekkie`.

## Kod

const k = kleby(los, { ...DOMYSLNE, R: 17, T: .8, niesie: [vx, vz] }); // 42 kłęby po 12 liczb, raz na uderzenie
rysuj(VS, FS, [1, 1], k, { uWi: [wiatrX, wiatrZ] }); // wszystko inne liczy shader z czasu

## Próba

Ciało uderza w piasek 45 m od kamery. Jak rozesłać kurz, żeby było czuć rozchodzącą się falę, a nie mgłę, która zasłania samo zdarzenie?

| Miara | zwykła wersja | połowa dzisiejszych kłębów | kłęby lecą razem z frontem | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| zasłania miejsce zdarzenia, 4–14 m nad ziemią (% światła, średnio do 1,2 s) | 31 | 12,9 | 13,1 | 8,2 | < 15 |
| ziemia w promieniu 15 m przykryta kurzem po 1 s (%) | 100 | 96,7 | 86,3 | 96,3 | > 75 |
| zostaje po 3 s (% największego krycia) | 1,3 | 0,95 | 27,9 | 42,9 | > 25 |
| zasięg po 0,1 s (% końcowego) | 71,8 | 74,8 | 50,7 | 46,1 |  |
| średnio warstw na piksel | 3,5 | 1,7 | 1,7 | 1,2 |  |
| najwięcej warstw na piksel | 20 | 10 | 20 | 12 | < 14 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-pyl-uderzenia`. Górny rząd, dziś: gęsta mgła na pół kadru po 0,25 i 0,9 s, a po 2,6 s prawie pusto. Dolny, przepis: niskie strzępy kurzu rozbiegają się po ziemi, widać nad nimi tło, a po 2,6 s dalej leżą.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Połowa dzisiejszych kłębów: zasłania 13 zamiast 31%, ale po 3 s zostaje 1%. Kłęby lecące razem z frontem: zostają dłużej, lecz zbijają się na brzegu do 20 warstw w jednym pikselu.

## Odbiór

- [ ] Przez pierwszą sekundę widać przez kurz to, co uderzyło.
- [ ] Trzy sekundy później na ziemi wciąż leży kurz.
- [ ] Brzeg kurzu nie jest równym kołem.

## Granice

Próba sprawdza układ i ruch kłębów, a nie ich rysunek, który był wszędzie ten sam. Ziemia jest płaska, kamera stoi 45 metrów od uderzenia. W grze takich uderzeń bywa kilka naraz, więc trzeba je dodać do wspólnego budżetu.

## Źródło

[Z] zwykła wersja → połowa kłębów → lecą z frontem → przepis: zasłania miejsce zdarzenia 31 → 13 → 13 → 8%; ziemia w promieniu 15 m przykryta po sekundzie 100 → 97 → 86 → 96%; zostaje po 3 s 1 → 1 → 28 → 43%; średnio warstw na piksel 3,5 → 1,7 → 1,7 → 1,2; najwięcej 20 → 10 → 20 → 12. [K] Rosnący promień narodzin zamiast lecących kłębów i potęga 0,4: rng-vfx, MRRengi, MIT.
