---
name: samouczek-przypomnienie
description: Decyduje, komu po przerwie przypomnieć ruch słowami, na podstawie czasu od ostatniego udanego razu i liczby takich razy. Sięgnij, gdy ktoś wraca do gry po dniach i ginie na rzeczach, które kiedyś umiał, albo gdy gra każe wszystkim przechodzić samouczek od nowa.
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-28
---

# Przypomnienie po przerwie

## Problem

Lekcja tylko za pierwszym razem zostawia wracających bez pomocy: 9 błędów na 100 okazji. Cały samouczek od nowa zbija je do 7,5, ale co trzecia okazja każe czytać coś, co się pamięta.

## Przepis

1. Zapisuj dla każdego ruchu dwie liczby: ile razy wyszedł i kiedy ostatnio.
2. Licz szansę, że ktoś pamięta: `2^(-przerwa / (120 s · 1,8^razy))`. Każdy udany raz prawie podwaja pamięć, błąd dzieli liczbę razy na pół.
3. Szansa poniżej połowy: pierwsza okazja znowu dostaje słowa. Powyżej: sam znak.
4. Nie licz przerwy w dniach dla całej gry. Ten sam powrót po tygodniu znaczy co innego dla ruchu użytego 3 razy i 20 razy.
5. Pierwszej przeszkodzie po powrocie daj ciszę wokół, przez `rozsun()` z `samouczek-jedna-rzecz-naraz`.

## Kod

const P = new Pamietnik(zapis.wiedza); // ten sam zapis co w gasnących podpowiedziach
if (P.poziom('nurkuj', Date.now() / 1000) === 2) pokazSlowa();

## Próba

Czy ktoś, kto wraca po przerwie, jeszcze umie, a jeśli nie, to czy gra to zauważy?

| Miara | zwykła wersja (lekcja tylko pierwszym razem) | dziś w grze (słowa zawsze w tych samych miejscach) | wszystko od nowa po każdej przerwie | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| sekundy stracone po powrocie ponad idealnego pomocnika, na 100 okazji (s) | 20,5 | 73,1 | 36,4 | 13,7 | < 14 |
| błędy po powrocie na 100 okazji | 9 | 15 | 7,5 | 7,9 |  |
| zbędne słowa na 100 okazji | 5,8 | 4,7 | 32,7 | 8,4 | < 10 |
| komunikaty ze słowami na dwie minuty po powrocie | 1,8 | 1,7 | 8,4 | 3,1 | < 4 |
| zestawy założeń, w których przepis jest tańszy (% z 40) | 67,5 | 95 | 100 | null |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-przypomnienie`.

## Odrzucone

„Pierwsza okazja po przerwie dłuższej niż dzień” dla każdego ruchu tak samo: gorsza od zasady z liczbą razy przy każdej z czterech sprawdzonych przerw. Słowa w tych samych miejscach trasy, jak dziś: 15 błędów na 100 okazji, bo przy starcie od dalszego aktu tych miejsc się nie mija.

## Odbiór

- [ ] Po dwóch tygodniach przerwy ruch użyty dwa razy ma słowa, a użyty dwadzieścia razy już nie.
- [ ] Po dziesięciu minutach przerwy ruch, który wyszedł trzy razy, nie ma już słów.
- [ ] Zegar cofnięty w telefonie nie psuje zapisu.

## Granice

Zysk jest mały i niepewny: przepis wygrywa z „tylko pierwszym razem” w 27 z 40 zestawów założeń, średnio o 12 s na 100 okazji, a w pozostałych 13 traci średnio 4 s. Gdy znak na przeszkodzie sam dobrze przypomina, słowa po przerwie są zbędne. Zmierz to na ludziach, zanim to rozbudujesz.

## Źródło

[Z] stracone sekundy po powrocie na 100 okazji 20,5 → 73,1 (dziś) → 36,4 (od nowa) → 13,7; błędy 9,0 → 15,0 → 7,5 → 7,9; komunikaty na dwie minuty 1,8 → 1,7 → 8,4 → 3,1; powroty po 10 minutach, dniu, trzech dniach i dwóch tygodniach; na dzisiejszej trasie 7 z 15 pierwszych spotkań po starcie aktu ma spokój, resztę wystarczy przesunąć o najwyżej 2,3 s jazdy. [S] Zapominanie jako `2^(-przerwa / połowa)`, z połową rosnącą po każdym udanym razie: Duolingo.
