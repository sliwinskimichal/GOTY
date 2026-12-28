---
name: samouczek-pierwsze-trzydziesci-sekund
description: "Układ pierwszej połowy minuty: skutek, który zobaczy każdy, skutek własnego ruchu i brak pustych odcinków, z audytem liczonym z dziennika zdarzeń. Sięgnij, gdy układasz początek gry albo ludzie wychodzą, zanim cokolwiek się wydarzy."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: tresc, szlif
  sprawdzony: 2026-12-28
---

# Pierwsze trzydzieści sekund

## Problem

Dziś pierwsza wieża pęka po 15,5 s, a najdłuższa przerwa bez niczego nowego trwa 7 s. Zwykły początek, czyli pusta droga z napisami, każe czekać na pierwszy skutek 24 s.

## Przepis

1. Pierwsze kruszenie postaw na środku trasy, w piątej sekundzie. Zdarzy się nawet komuś, kto nie dotknął ekranu.
2. Zacznij od małego: cienka kolumna, potem wieża, potem długi mur. Każda następna rzecz jest większa.
3. Drugi skutek daj temu, kto skręca: kolumny i wieża stoją na szczytach pierwszego łuku bursztynu, więc bierna osoba je mija.
4. Napis o taranowaniu pokaż dopiero po pierwszym skruszeniu. Nazywa to, co ktoś już zrobił.
5. Około dwudziestej sekundy pokaż zagrożenie, które jeszcze nic nie robi: piorun 60 m z boku.
6. Pierwszy nowy ruch zaczyna się po 24 s.
7. Po każdej zmianie początku puść `audyt()` na trzech osobach: biernej, nowej i wprawnej.

## Kod

const a = audyt(nowa, bierna); // → { skutek: 5.4, skutekBierny: 5.3, wlasny: 4.3, luka: 5.1, nowe: 10, … } w sekundach

## Próba

Co musi się wydarzyć w pierwszej połowie minuty, żeby każdy zobaczył skutek i poczuł, że to jego skutek?

| Miara | zwykła wersja (najpierw pusta droga i napisy) | dziś w grze | pierwsza wieża wcześniej, reszta jak dziś | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| pierwsze kruszenie u kogoś, kto nie dotyka ekranu (s) | 24,4 | 15,4 | 5,8 | 5,3 | < 7 |
| pierwsze kruszenie u nowej osoby, która gra (s) | 24,4 | 15,5 | 5,8 | 5,4 | < 7 |
| pierwszy skutek własnego ruchu (s) | 30 | 4,3 | 4,3 | 4,3 | < 5 |
| najdłuższa przerwa bez niczego nowego w pierwszych 30 s u nowej osoby (s) | 6,1 | 7 | 15,6 | 5,1 | < 6 |
| różne rzeczy poznane w 30 s | 7 | 9 | 9 | 10 |  |
| zderzenia w pierwszych 27 s | 0 | 0 | 0 | 0 | < 1 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-pierwsze-trzydziesci-sekund`.

## Odrzucone

Przesunięcie samej pierwszej wieży na szóstą sekundę: skutek jest, ale potem przez 15,6 s nie dzieje się nic nowego. Same napisy co sześć sekund: przerwy krótkie, a pierwszy skutek własnego ruchu dopiero w trzydziestej sekundzie.

## Odbiór

- [ ] Bez dotykania ekranu coś pęka przed siódmą sekundą.
- [ ] Osoba, która skręci za bursztynem, rozbija coś, czego bierna nie rozbiła.
- [ ] W pierwszych 30 s nie ma sześciu sekund bez niczego nowego.
- [ ] W tym czasie nie da się przegrać.

## Granice

Fizyka i trasa prawdziwe, osoby to boty. Audyt liczy, że coś się dzieje, a nie że robi wrażenie: to zależy od obrazu i dźwięku. Cel na horyzoncie ma osobny przepis (`samouczek-cel-na-horyzoncie`).

## Źródło

[Z] pierwsze kruszenie u biernej osoby 24,4 → 15,4 (dziś) → 5,8 (sama wieża wcześniej) → 5,3 s; pierwszy skutek własnego ruchu 30 → 4,3 → 4,3 → 4,3 s; najdłuższa przerwa 6,1 → 7,1 → 15,6 → 5,1 s; różnych rzeczy w 30 s 7 → 9 → 9 → 10; zderzeń 0. [K] „Mega Man X” pokazuje, że coś jest możliwe, tuż przed chwilą, w której to się przyda, zbiór „7 introductory levels”, 2017. [S] Zaciekaw w pierwszych 15 minutach, Bruce Shelley; na telefonie to za długo.
