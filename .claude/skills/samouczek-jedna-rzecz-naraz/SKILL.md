---
name: samouczek-jedna-rzecz-naraz
description: Sprawdza na prawdziwej trasie, ile innych spraw dzieje się w chwili, gdy gra pierwszy raz pokazuje coś nowego, i rozsuwa je. Sięgnij, gdy układasz początek poziomu, dodajesz nową przeszkodę albo testy mówią „nie zauważyłem, że gra coś tłumaczy”.
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: uklad, rozgrywka
  sprawdzony: 2026-12-28
---

# Jedna nowość naraz

## Problem

Dziś przy pięciu z dziesięciu pierwszych spotkań obok dzieje się coś innego: przeszkoda do rozbicia, karta aktu albo druga nowość. Przy 15% pierwszych potrzeb gracz nie ma wiedzy, której właśnie potrzebuje.

## Przepis

1. Przelicz trasę na sekundy jazdy nowej osoby. Metry oszukują, bo prędkość się zmienia.
2. Wypisz wszystko, co prosi o uwagę: przeszkody, napisy, karty aktów, pioruny.
3. Dla każdej nowości zaznacz pierwszą prawdziwą potrzebę, czyli chwilę, w której bez tej wiedzy się przegrywa.
4. Daj jej ciszę: 5 s przed i 2 s po. Nauka zaczyna się 4,6 s przed potrzebą, nie wcześniej.
5. `rozsun()` szuka najbliższej wolnej chwili. Przesunięcie lekcji o sekundę waży tyle, co zabranie z trasy jednej rzeczy.
6. To, co wymieni w `usun`, przestaw poza okno, a nie kasuj.
7. Dwie nowości dzieli co najmniej 7 s.

## Kod

const plan = rozsun(lekcje, reszta); // → […, { co: 'dzwon', t: 51.6, byla: 47.3, usun: ['taranuj', 'karta aktu'] }, …], czasy w sekundach jazdy

## Próba

Czy gracz dojeżdża do każdej nowości z wiedzą, której właśnie potrzebuje?

| Miara | zwykła wersja (wszystko w pierwszej minucie) | co 20 s nowa rzecz | dziś w grze | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| pierwsze potrzeby, do których gracz dojeżdża z wiedzą (%) | 68,2 | 9,1 | 85 | 97,5 | > 90 |
| inne sprawy obok w chwili nauki (średnio) | 1,4 | 1,1 | 0,8 | 0 | < 0,4 |
| średnie przesunięcie nowości wobec dzisiejszego miejsca (s jazdy) | 0 | 0 | 0 | 0,72 |  |
| przeszkody i napisy zabrane z okna ciszy | 0 | 0 | 0 | 17 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-jedna-rzecz-naraz`.

## Odrzucone

Wszystko w pierwszej minucie, jak plansza ze sterowaniem: 68%, bo zanim wiedza się przyda, mija do dwóch minut i wchodzą następne nowości. Nowa rzecz co 20 s według zegara: lekcja przychodzi po potrzebie. Okno 4 s zamiast 5: nauka zaczyna się 4,6 s przed potrzebą, więc na jej początku nadal coś przeszkadzało.

## Odbiór

- [ ] Przy żadnej pierwszej potrzebie `obok()` nie zwraca niczego.
- [ ] Karta aktu nie wchodzi w okno nowości.
- [ ] Po każdej zmianie trasy lista liczy się od nowa z przejazdu, nie z metrów.

## Granice

Czasy nowości z przejazdu bota, a człowiek jest modelem: obsługuje sprawy po jednej, poznaje nową w 1,2–2,4 s i zapomina szybciej, im więcej nowości jest po drodze. Wynik nie mówi, czy lekcja jest zrozumiała, tylko czy jest na nią miejsce.

## Źródło

[Z] dojazd z wiedzą 68 (wszystko naraz) → 9 (co 20 s) → 85 (dziś) → 97,5%; inne sprawy obok 1,4 → 1,1 → 0,8 → 0; średnie przesunięcie 0,7 s jazdy, 17 rzeczy do przestawienia ze 188. [K] W pamięci roboczej mieszczą się około trzy rzeczy, Celia Hodent, GDC 2016. [K] Najpierw sama nowość na otwartym polu, potem powtórka, na końcu próba, w której błąd boli, Josh Bycer 2015.
