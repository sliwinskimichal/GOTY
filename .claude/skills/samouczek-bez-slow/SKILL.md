---
name: samouczek-bez-slow
description: "Lekcja jako nuta: u góry świat i tor czerwia, pod nim pasek, który pokazuje, kiedy nacisnąć i kiedy puścić, w prawdziwym tempie gry. Sięgnij, gdy grę otworzą ludzie, którzy nie znają jej języka, albo gdy samo zdanie nie mówi, jak długo trzymać."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: tresc, szlif
  sprawdzony: 2026-12-28
---

# Lekcja bez słów

## Problem

Zdanie „Zanurkuj przed progiem i puść” nie mówi, kiedy ani jak długo. Osoba, która zna język, trafia po nim za pierwszym razem w 27% prób, a osoba, która go nie zna, w 23%, czyli tyle, co losowe naciskanie.

## Przepis

1. Górny rząd pokazuje świat z boku: piasek, przeszkoda i tor głowy zapisany z fizyki gry, a nie narysowany z wyobraźni.
2. Głowę i przeszkodę rysuj w tej samej skali pionowej. Widać wtedy, że czerw nie zmieści się pod płytą, jeśli nie zanurkuje.
3. Dolny rząd to palec: znak tego samego przycisku, co na ekranie, i pasek od naciśnięcia do puszczenia, ustawiony dokładnie pod torem.
4. Kropka biegnie po obu rzędach w prawdziwym tempie, 62 px na sekundę. Gracz przejmuje rytm.
5. Skręcanie pokaż z góry, przodem do góry, tak jak na ekranie gry, a pod spodem palec na szynie.
6. Lekcję pokaż 276 m przed płytą i 327 m przed progiem (`kiedyPokazac()`), żeby zdążyć obejrzeć jeden przebieg.
7. Przy „mniej ruchu” podaj `faza: .6`. Nieruchomy obraz też działa, tylko słabiej.
8. Słowo zostaw w `podpis` dla czytników ekranu.

## Kod

pole.innerHTML = lekcja('skocz', { podpis: 'Przytrzymaj Nurkuj przed progiem i puść' }); // ruch w pętli 4,2 s, bez skryptu
pole.innerHTML = lekcja('skocz', { faza: .6 });                                          // jedna klatka

## Próba

Czy ktoś, kto nie zna języka gry, wykona nurkowanie i skok za pierwszym razem po samej lekcji?

| Miara | zwykła wersja (same słowa, dziś) | same strzałki | obraz nieruchomy | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| udane pierwsze podejście, osoba nie zna języka (płyta i grzbiet, bez zwalniania czasu) (%) | 22,8 | 26,9 | 67 | 79,8 | > 75 |
| to samo, osoba zna język (%) | 26,9 | 26,9 | 67 | 79,8 | > 75 |
| lekcje odróżnione jednym spojrzeniem 6° od środka wzroku (14 = zgadywanie) (%) | null | 99,1 | 100 | 100 | > 90 |
| jak długo trzeba patrzeć na lekcję (s) | 2,3 | 0,3 | 0,6 | 3 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-bez-slow`. Sześć wycinków na tle kadru z jazdy. Pierwszy to dzisiejsze zdanie w dwóch wierszach. Pozostałe to ciemne paski lekcji: głowa czerwia pod piaskiem i palec na jasnym pasku, głowa nad progiem i palec już w powietrzu, głowa mieszcząca się pod płytą, tor omijający czarny bazalt z palcem na szynie oraz ostroga z długim paskiem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Same strzałki: czyta się je w mgnieniu oka, ale nie mówią, kiedy puścić, więc wychodzą tak samo źle jak słowa. Obraz nieruchomy: 67%, bo proporcję trzeba przeliczyć na sekundy. Widok z boku dla skręcania: „w prawo” wychodziło na nim jako „w dół”.

## Odbiór

- [ ] Osoba nieznająca języka po jednym przebiegu wystukuje palcem rytm „trzymaj, puść”.
- [ ] Znak na pasku jest ten sam co na przycisku.
- [ ] Kropka mija przeszkodę w tej samej chwili co czerw w grze przy 60 m/s.
- [ ] Przy „mniej ruchu” nic się nie porusza, a pasek nadal ma oba końce.

## Granice

Procenty dotyczą osób, które zrozumiały obrazek. Ilu ich będzie, powie dopiero próba z ludźmi. Dokładność odtwarzania rytmu (błąd 8–25%) i proporcji (20–50%) to założenia. Obrazek trzeba oglądać dłużej niż krótkie zdanie czytać, więc pokaż go wcześniej albo zwolnij czas.

## Źródło

[Z] udane pierwsze podejście u osoby, która nie zna języka, 23 (słowa) → 27 (strzałki) → 67 (obraz nieruchomy) → 80%, u znającej 27 → 27 → 67 → 80%; obraz w ruchu lepszy od nieruchomego w 39 z 40 zestawów założeń, od słów w 40; lekcje odróżnione jednym spojrzeniem 99–100%; czas patrzenia 2,3 → 0,3 → 0,6 → 3,0 s. [K] „Samouczek ma się grać, a nie czytać”, Alex Pine 2019. [K] „Inside” uczy sześciu ruchów w ok. osiem minut bez słowa, Joey Simas 2016.
