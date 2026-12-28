---
name: interfejs-punkty-ktore-rosna
description: Nagroda widoczna przy rozbitej rzeczy, a licznik w rogu reaguje w tej samej klatce i kończy dodawać w pół sekundy. Sięgnij, gdy punkty wpadają często, a gracz ich nie zauważa albo licznik wlecze się za prawdą.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc, szlif
  sprawdzony: 2026-12-28
---

# Punkty, które rosną

## Problem

Zmiana cyfr w rogu jest kątem oka niewidoczna: 63% przy 50% za zgadywanie. Dopisek pod licznikiem daje 71%. Liczenie w stałym tempie wygląda ładnie na nagraniu, ale przez 36% jazdy pokazuje nieprawdę.

## Przepis

1. „+220” pokaż tam, gdzie gracz patrzy: 78 px nad rozbitą rzeczą, pismo 32 px z obrysem, w barwie nagrody. Robi to `Dopisek`.
2. Punkty z następnej pół sekundy dopisz do tej samej liczby. Nie układaj stosu.
3. Licznik w rogu: w pierwszej klatce skacze o jedną trzecią, resztę dogania w .4 s. Robi to `Licznik`.
4. Nazwę rzeczy („Kolumna”) pomiń w czasie jazdy. Zostaw ją na ekran wyniku.
5. Tekst zmieniaj tylko przy nowej liczbie, a dopisek ruszaj przez `transform`.

## Kod

const L = new Licznik(), D = new Dopisek(); L.dodaj(p); D.dodaj(p, x, y, w, h); const n = L.krok(dt), d = D.krok(dt);

## Próba

Czy gracz widzi, że właśnie dostał punkty, i czy liczba na ekranie szybko mówi prawdę?

| Miara | zwykła wersja | stałe tempo 400 na sekundę | dziś w grze (skok i dopisek pod licznikiem) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| zauważone punkty 80 ms po zdarzeniu, kątem oka (50 = zgadywanie) (%) | 63,1 | 64,4 | 71,3 | 91,9 | > 90 |
| część jazdy, w której licznik pokazuje nieprawdę (%) | 0 | 36,3 | 0 | 5,9 | < 15 |
| najdłużej bez prawdy (s) | 0 | 50,8 | 0 | 0,33 | < 1,5 |
| pierwsza widoczna zmiana liczby (ms) | 16,7 | 239 | 16,7 | 16,7 | < 40 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-punkty-ktore-rosna`.

## Odrzucone

Powiększanie samego licznika w rogu: 70%, tyle co nic. Stałe tempo 400 na sekundę: licznik spóźniony nawet o 51 s.

## Odbiór

- [ ] Gracz mówi, za co dostał punkty, bez patrzenia w róg.
- [ ] Po każdej nagrodzie licznik mówi prawdę najdalej po pół sekundy.
- [ ] Dopisek nie zasłania drogi ani następnej przeszkody.

## Granice

Model oka na dziesięciu kadrach, punkty z dwóch prawdziwych przejazdów botów. Dopisek leży tu 3° od środka wzroku; dalszy będzie słabiej widoczny.

## Źródło

[Z] zauważone po 80 ms: 63 → 64 → 71 (dziś) → 92%, jazda z nieprawdziwym licznikiem 0 → 36 → 0 → 6%, najdłuższe spóźnienie 0 → 51 → 0 → .33 s.
