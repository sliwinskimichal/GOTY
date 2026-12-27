---
name: stworzenie-oddech
description: "Olbrzym oddycha: boki rozchodzą się i wracają, wydech trwa dłużej niż wdech, a po wysiłku oddech przyspiesza. Sięgnij, gdy stwór w bezruchu wygląda jak posąg albo gdy kołysze się cały, jakby pływał."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Oddech

## Problem

W bezruchu oś ciała faluje dziś w górę i w dół co 4,8 s. Brzuch odrywa się od piasku o 24 cm, więc zwierzę wygląda jak zabawka na wodzie, a nie jak ktoś, kto żyje.

## Przepis

1. Trzymaj jedną fazę oddechu, od 0 do 1. Wdech to 38% cyklu, potem szybki, gasnący wydech i krótka przerwa (`objetosc`).
2. Rozszerzaj promień, nie ruszaj osią. Najmocniej na bokach, na grzbiecie i brzuchu osiem razy słabiej (`bok`).
3. Fala idzie od karku do ogona przez jedną piątą cyklu. Głowa i ostatnia część ciała nie oddychają.
4. Na wdechu rozchylaj łuski o ten sam ułamek (`luski`). Ciemne szpary między nimi widać lepiej niż sam ruch obrysu.
5. Wysiłek skraca okres z 9 do 3,4 s i pogłębia oddech. Rośnie w półtorej sekundy, opada przez osiem: tak wygląda zmęczenie.
6. W pierwszej połowie wydechu wypuść pył z nozdrzy i dźwięk (`podmuch`).

## Kod

o.krok(dt, { v, ostroga }); promien = R + o.wypchniecie(d, a); kat += o.luski(d, a);

## Próba

Czy w bezruchu widać, że olbrzym oddycha, a nie że unosi się na wodzie?

| Miara | cała oś faluje (dziś) | całe ciało puchnie sinusem | przepis | Warunek |
|---|--:|--:|--:|---|
| boki rozchodzą się na ekranie tytułowym (px CSS) | 0 | 12,1 | 12,1 | > 4 |
| brzuch odrywa się od piasku (cm) | 24 | 20,7 | 2,5 | < 4 |
| wydech dłuższy od wdechu (×) | 0 | 1 | 1,3 | > 1,2 |
| najsilniejsze szarpnięcie pod jeźdźcem (m/s²) | 0,2 | 0,1 | 0,44 | < 0,5 |
| oddech przyspiesza przy wysiłku (×) | 1 | 1 | 1,9 | > 1,3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-oddech`.

## Odrzucone

Całe ciało puchnie sinusem co 9 s: boki ruszają się tak samo (12 px), ale brzuch wbija się i odrywa o 21 cm, a wdech równy wydechowi wygląda jak pompka.

## Odbiór

- [ ] Na ekranie tytułowym oddech widać w ciągu pierwszych dziesięciu sekund.
- [ ] Brzuch leży na piasku w każdej fazie.
- [ ] Po ostrodze zwierzę jeszcze przez kilka sekund oddycha szybciej.

## Granice

9 s to tempo zwierzęcia o masie około 3 ton. Ze wzoru dla ssaków wychodzi, że stwór tej wielkości oddychałby raz na minutę, a tego na ekranie tytułowym nikt nie zauważy. Jeśli scena trwa długo, wydłuż spoczynek do 12–15 s.

## Źródło

[Z] boki 0 → 12 → 12 px na ekranie tytułowym; brzuch 24 → 21 → 2,5 cm; wydech 1,3 raza dłuższy; najsilniejsze szarpnięcie pod jeźdźcem 0,44 m/s²; na przejeździe bota oddech przyspiesza 1,95 raza. [S] tempo oddechu ssaków 0,89·M^−0,26 Hz: Worthington i Young 1991 za Stahlem.
