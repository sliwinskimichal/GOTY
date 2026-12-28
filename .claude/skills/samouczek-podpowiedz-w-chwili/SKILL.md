---
name: samouczek-podpowiedz-w-chwili
description: Podpowiedź, która czeka do ostatniej chwili, w której jeszcze pomoże, i pokazuje się tylko komuś, kto sam nie zaczął ruchu. Sięgnij, gdy nowe osoby giną na pierwszej przeszkodzie albo gdy wprawni gracze narzekają, że gra ich zatrzymuje i poucza.
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-28
---

# Podpowiedź w ostatniej chwili

## Problem

Tekst w stałym miejscu trasy ratuje 89% osób bez wiedzy na pierwszej płycie i tylko 3% na pierwszym progu, bo tam liczy się chwila puszczenia. Dzisiejsze zwolnienie czasu ratuje wszystkich, ale zatrzymuje na 2,4 s także tych, którzy ruch znają.

## Przepis

1. Zmierz na fizyce gry, kiedy najpóźniej ruch jeszcze się udaje. Tu: płyta – nacisnąć 0,35 s przed, próg – nacisnąć 1,65 s i puścić 0,72 s przed.
2. Rozbij ruch na kroki. Każdy ma słowa, ostatnią udaną chwilę i warunek „zrobione”.
3. Wywołaj `krok()` co klatkę. Nic nie pokaże, dopóki zostaje czas, a gdy ktoś już robi to, co trzeba, przechodzi dalej.
4. W ostatniej chwili gra zwalnia do 6% prędkości i dopiero wtedy pokazuje dwa, trzy słowa. Czas zwolnienia wychodzi z długości tekstu i odruchu, nie z sufitu.
5. Zwolnienie wprowadź płynnie (16 na sekundę) i dolicz drogę, którą zjada.
6. Zostaw bezpiecznik: po 7 s zwolnienia gra rusza dalej, nawet jeśli nikt nie dotyka ekranu.

## Kod

const P = new Podpowiedz([{ slowa: 'Przytrzymaj „Nurkuj”', ostatnia: 1.65, zrobione: (q) => q.nurkuje || q.bylo }, { slowa: 'Puść!', ostatnia: .72, zrobione: (q) => q.bylo && !q.nurkuje }]);
const { tekst, tempo } = P.krok((przeszkoda.s - m.s) / m.v, stan, dt); m.step(dt * tempo, ster);

## Próba

Czy podpowiedź ratuje tego, kto nie zna ruchu, i nie przeszkadza temu, kto go zna?

| Miara | zwykła wersja (tekst w stałym miejscu) | dziś w grze | zwolnienie od razu, 3 s przed | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| osoby bez wiedzy, które przeszły pierwszą płytę i pierwszy próg (%) | 43,3 | 100 | 100 | 100 | > 97 |
| zwolniony czas u kogoś, kto zna ruch (s) | 0 | 2,4 | 7 | 0,16 | < 0,2 |
| osoby znające ruch, którym pokazano tekst (%) | 100 | 100 | 100 | 9,6 | < 15 |
| zwolniony czas u kogoś bez wiedzy (s) | 0 | 2,6 | 3,4 | 2,6 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-podpowiedz-w-chwili`.

## Odrzucone

Zwolnienie od razu, 3 s przed przeszkodą: ratuje tak samo, a znającym ruch zabiera 7 s. Zwolnienie do 14% i do 8%: podpowiedź musiała zacząć się wcześniej i łapała od 12 do 32% osób, które za chwilę zrobiłyby to same.

## Odbiór

- [ ] Osoba, która robi tylko to, co przeczyta, przechodzi pierwszą płytę i pierwszy próg.
- [ ] Kto zna ruch, zwykle nie widzi ani tekstu, ani zwolnienia.
- [ ] Bez żadnego dotyku gra po 7 s rusza dalej.

## Granice

Fizyka i czasy ruchu są prawdziwe, osoby są modelem: czytają około trzech słów na sekundę, reagują po ok. 0,55 s i robią dokładnie to, co zdążą przeczytać. Zwolnienie uczy, co zrobić, ale nie kiedy: samodzielny ruch trzeba przećwiczyć osobno (`samouczek-bezpieczna-porazka`).

## Źródło

[Z] uratowani 43 → 100 (dziś) → 100 (3 s przed) → 100%; zwolniony czas u znających ruch 0 → 2,4 → 7,0 → 0,16 s; tekst pokazany znającym ruch 100 → 100 → 100 → 10%; udane puszczenie przed progiem 0,7–1,6 s, niezależnie od prędkości 30–75 m/s. [K] „Nie karz, gdy uczysz” i uczenie przez działanie w sytuacji, Celia Hodent, GDC 2016. [K] Prolog „Celeste” zatrzymuje czas, aż gracz zrobi zryw, opis Alexa Pine'a.
