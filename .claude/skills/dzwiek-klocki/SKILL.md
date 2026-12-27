---
name: dzwiek-klocki
description: "Wspólna podstawa dźwięków liczonych w kodzie: szum z ziarnem, filtr odporny na szarpanie, krzywe, zapis WAV. Sięgnij, gdy tworzysz nowe brzmienie bez nagrań albo potrzebujesz identycznego dźwięku przy każdym uruchomieniu."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Klocki syntezy

## Problem

Brzmienia składane z przypadkowych fragmentów kodu trzeszczą przy szybkiej zmianie filtra i za każdym razem brzmią inaczej, więc nie da się ich porównać ani naprawić.

## Przepis

1. Losowość tylko z `los(ziarno)`. To samo ziarno daje bajt w bajt ten sam dźwięk.
2. Filtr `F` (postać TPT) wolno przestrajać w każdej próbce. Metody `lp`, `bp`, `hp`, dobroć jako drugi parametr `set`.
3. Przebiegi w czasie pisz krzywą `krz(t0, v0, t1, v1, …)`. Odcinki są wygładzone, więc nie ma załamań.
4. Powolne falowanie: `falo(ziarno, Hz)`. Szumy: `b_()` biały, `roz()` różowy, `braz()` brązowy.
5. `wav(L, R)` zwraca bajty: w Node do pliku, w przeglądarce do `decodeAudioData`.

## Kod

[kod.mjs](kod.mjs). Wszystkie skille `dzwiek-*` i `muzyka-*` importują ten plik.

## Próba

Czy filtr wytrzymuje gwałtowną zmianę częstotliwości i czy to samo ziarno daje ten sam dźwięk?

| Miara | zwykły biquad i Math.random | te klocki | Warunek |
|---|--:|--:|---|
| szczyt przy szarpanym filtrze | 55,3 | 2,3 | < 4 |
| dwa przebiegi z tym samym ziarnem są identyczne | 0 | 1 | > 0,5 |
| czas na sekundę szumu z filtrem (ms) | 17,6 | 11,5 | < 60 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-klocki`.

## Odrzucone

Zwykły filtr biquad: przy skoku 150 ↔ 9000 Hz czterdzieści razy na sekundę daje szczyt 25 razy wyższy. `Math.random()`: nie da się powtórzyć próby.

## Odbiór

- [ ] dwa uruchomienia z tym samym ziarnem dają identyczne bajty
- [ ] żaden filtr z ruchomą częstotliwością nie ma szczytu wyższego niż wejście × dobroć

## Granice

Liczenie na wątku gry zacina obraz. Dźwięki licz przy wczytywaniu albo w osobnym wątku. Na żywo użyj filtrów WebAudio, bo to przepis na nagrania.

## Źródło

Pomiar własny. Postać filtra: Andrew Simper (Cytomic), znana z literatury **[S]**.
