---
name: piasek-zmarszczki-wiatrowe
description: "Zmarszczki na piasku jak po prawdziwym wietrze: długi stok od wiatru, krótki stromy za nim, kręte grzbiety i rozwidlenia. Sięgnij, gdy piasek z bliska wygląda jak blacha falista albo jak gładki plastik."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Zmarszczki po wietrze

## Problem

Zwykły sinus daje równe, symetryczne prążki. Oko rozpoznaje je od razu jako wzór z komputera.

## Przepis

1. Profil fali: zniekształć fazę (`f + .60/2π · cos 2πf`), wtedy stok od wiatru jest dwa razy dłuższy od zawietrznego.
2. Faza płynie: dodaj szum w dwóch skalach (12 i 3 długości fali), a jego pochodną dolicz do nachylenia.
3. Dwie rodziny fal o kierunku różnym o 12° i długości różnej o 14%. Tam, gdzie się spotykają, wygrywa wyższy grzbiet. Stąd rozwidlenia w kształcie litery Y.
4. Długość 42 cm i wysokość 3 cm. W naturze jest 10–14 cm, ale gra pokazuje piasek z kilku metrów, a zmarszczka musi mieć kilka punktów ekranu.
5. Siłę zmniejszaj na stoku zawietrznym do zera, w świeżych smugach o połowę.

## Kod

`zmarszczki(p, wiatr, siła)` zwraca wysokość i oba nachylenia. `zmFazy()` daje fazy do cienia i zanikania. Plik [kod.mjs](kod.mjs), wymaga `piasek-klocki-wzorow`.

## Próba

Czy zmarszczki są niesymetryczne i nieregularne jak po wietrze, a nie jak blacha falista?

| Miara | sinus | przepis | Warunek |
|---|--:|--:|---|
| długość stoku od wiatru względem stoku za wiatrem (×) | 1,1 | 2 | > 1,4 |
| powtarzalność po pięciu falach (%) | 95,5 | 15,3 | < 55 |
| zgodność kierunku (%) | 100 | 92,3 | > 70 |
| nachylenie stoku za wiatrem (°) | 11,7 | 17,2 | > 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-zmarszczki-wiatrowe`. Po lewej równe pasy, po prawej piasek po wietrze: grzbiety się wiją, łączą i słabną. Różnicę widać nawet na miniaturze.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna rodzina fal z szumem w fazie: grzbiety się wiją, ale nigdy nie łączą. Miękkie mieszanie dwóch rodzin: w strefie spotkania zmarszczki znikały.

## Odbiór

- [ ] stok od wiatru co najmniej 1,4 razy dłuższy
- [ ] po pięciu falach powtarzalność poniżej 55%
- [ ] widać choć jedno rozwidlenie na 3 × 3 m

## Granice

Bez `piasek-zanikanie-zmarszczek` mrowią w oddali. Bez `piasek-cien-w-zmarszczkach` przy niskim słońcu wyglądają płasko.

## Źródło

Kierunek i skale: rozdział 04 bazy wiedzy, Journey **[S]**, directed-desert (MIT) **[K]**. Liczby własne **[Z]**.
