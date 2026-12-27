---
name: postac-wielkosc-w-kadrze
description: Odległość kamery i skala postaci liczone z tego, co gracz ma odczytać, w pikselach CSS, osobno dla ekranu pionowego i poziomego. Sięgnij, gdy ustawiasz kamerę za postacią, bohater maleje po obrocie telefonu albo nie widać zapowiedzi jego ruchu.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: wycinek, uklad
  sprawdzony: 2026-12-27
---

# Wielkość postaci w kadrze

## Problem

Kamera w stałej odległości daje w poziomie postać 35 px. Stałe 12% wysokości ekranu niewiele zmienia, bo ekran poziomy jest niski: 49 px.

## Przepis

1. Wypisz sygnały, które gracz ma odczytać z samej postaci. Progi zmierzone modelem oka: poza 40 px, zapowiedź skrętu tułowiem 74 px, sama głowa od tyłu 150 px (`PROGI`).
2. Weź największy potrzebny próg i pomnóż przez 1,45 zapasu (`potrzebne`). Dla pozy i skrętu wychodzi 107 px.
3. Licz w pikselach CSS, a nie w procentach ekranu. Piksel CSS to prawie ten sam kąt widzenia na telefonie i na komputerze.
4. Pole widzenia ustaw według krótszego boku: 1,20 rad w pionie, 0,98 w poziomie. Odległość wynika z wielkości (`kamera`).
5. Kamera nie podjeżdża bliżej niż 11 m, bo zniknie teren. Resztę oddaje skala postaci, najwyżej 1,7.
6. Głowy nie używaj jako sygnału z daleka: 150 px nie zmieści się w kadrze. Skręt zapowiada cały tułów.

## Kod

const k = kamera(innerWidth, innerHeight); // { d, pole, skala, px }

## Próba

Czy na każdym ekranie, pionowo i poziomo, z samej postaci widać pozę i zapowiedź skrętu?

| Miara | zwykła wersja | stałe 12% wysokości ekranu | przepis | Warunek |
|---|--:|--:|--:|---|
| trafne odczytania gorszego z dwóch sygnałów na najgorszym z czterech ekranów (%) | 36 | 48 | 90,7 | > 80 |
| najmniejsza postać (px CSS) | 34,8 | 49,4 | 107 |  |
| największa część wysokości ekranu (%) | 8,4 | 12 | 26 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-wielkosc-w-kadrze`. Ten sam jeździec na telefonie pionowo i poziomo przy stałych 20 m, przy 12% ekranu i w przepisie. W poziomie dwie pierwsze wersje maleją do 35 i 49 px, przepis trzyma 107 px w obu ułożeniach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stały procent wysokości ekranu: w poziomie najgorszy sygnał odczytany w 48% prób. Stała odległość: 36%. Liczenie w pikselach fizycznych: telefon o gęstości 3 dostaje postać trzy razy mniejszą dla oka.

## Odbiór

- [ ] Na telefonie pionowo, poziomo, na tablecie i komputerze postać ma od 105 do 110 px CSS.
- [ ] Po obrocie telefonu postać nie zmienia wielkości.
- [ ] Zajmuje najwyżej 26% wysokości ekranu, a trasa przed nią jest widoczna.
- [ ] Skala postaci nie przekracza 1,7.

## Granice

Na niskim ekranie poziomym postać zajmuje 26% wysokości i zasłania kawałek trasy, więc kamera musi patrzeć wyżej. Progi dotyczą postaci w trzech plamach, w innym stroju zmierz je od nowa.

## Źródło

[Z] trafne odczytanie gorszego z dwóch sygnałów na najgorszym z czterech ekranów: 36 → 48 → 91%. [S] odległość kamery z żądanej wielkości postaci: Game Developer, październik 2002.
