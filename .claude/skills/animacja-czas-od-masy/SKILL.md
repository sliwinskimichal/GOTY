---
name: animacja-czas-od-masy
description: "Ile sekund ma trwać upadek, skok, kołysanie i krok rzeczy o danej wielkości, i odwrotnie: jak duża wydaje się rzecz przy obecnym tempie. Sięgnij, gdy wieża wygląda jak zabawka, potwór jak wąż ogrodowy albo gdy ustalasz grawitację gruzu."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Czas ruchu z wielkości

## Problem

Gra używa grawitacji 20–22 m/s², bo tak lepiej się steruje. Oglądane rzeczy przez to maleją: wieża 30 m spada jak 13-metrowa, dziki czerw jest 4,6 raza mniejszy, dzwon sześć razy.

## Przepis

1. Oddziel to, czym gracz steruje, od tego, na co patrzy. Skok czerwia zostaje szybki. Gruz, bryzgi, dzwon, dziki czerw i zrzucony jeździec dostają zwykłe 9,81 m/s².
2. Czas bierz z `CZAS`: spadanie, skok, kołysanie, przewracanie słupa, krok. Wielkość pod pierwiastkiem: cztery razy większe trwa dwa razy dłużej.
3. Sprawdź każde widowisko odwrotnie: `WIELKOSC.skacze(2.73)` mówi 9 m, a łuk ma 42 m. Różnica większa niż 1,3 raza jest widoczna jako zabawka.
4. Ruch po łuku ma własne przyspieszenie `v²/promień`. Dziki czerw przy 76 m/s i promieniu 120 m leci z siłą 4,9 g.
5. Dłuższe widowisko uruchom wcześniej. Skrócenie go psuje wielkość.
6. Gdy coś naprawdę musi spaść szybciej, pchnij to w dół na starcie (`pchnij`) i dalej zostaw zwykłe spadanie.

## Kod

const T = CZAS.skacze(42); /* 5,9 s */ blok.v0 = pchnij(30, 1.5).v; dzwon.kat = A * Math.sin(2 * Math.PI * t / CZAS.kolysze(6));

## Próba

Ile razy mniejsze wydają się rzeczy, bo poruszają się za szybko, i czy wystarczy wszystko tak samo zwolnić?

| Miara | stałe jak dziś w grze | wszystko 1,5× wolniej | przepis: czas z wielkości | Warunek |
|---|--:|--:|--:|---|
| ile razy mniejsza wygląda rzecz, niż jest (średnio z 8 widowisk) (×) | 2,7 | 1,3 | 1 | < 1,1 |
| najgorszy z ośmiu (×) | 6 | 2,7 | 1 | < 1,2 |
| o ile więcej kadru niż dziś zasłaniają bloki rozbitej wieży (p.p.) | 0 | 3,3 | 0 | < 1 |
| blok z wieży 30 m spada (s) | 1,7 | 2,5 | 2,5 |  |
| dziki czerw leci nad trasą (s) | 2,7 | 4,1 | 5,9 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-czas-od-masy`.

## Odrzucone

Wszystko 1,5 raza wolniej: spadanie trafia w punkt, ale dziki czerw i dzwon nadal są dwa razy za małe, a bloki wieży dłużej wiszą przed obiektywem.

## Odbiór

- [ ] Lista widowisk z wymiarem, czasem i wynikiem `WIELKOSC`; żadne nie odbiega o więcej niż 1,3 raza.
- [ ] Przejazd botem daje te same wyniki, bo zmieniły się tylko rzeczy do oglądania.
- [ ] Po zmianie grawitacji gruzu bloki nie zostają dłużej w kadrze.

## Granice

Wielkość z czasu to wniosek z praw fizyki, nie badanie na ludziach. Działa, gdy obok nie ma nic znanej wielkości; najlepiej łączyć ze `stworzenie-skala-przez-porownanie`. Wzór na przewracanie zakłada równy słup i start z miejsca.

## Źródło

[Z] osiem widowisk z gry: pomniejszenie 2,7 → 1,3 → 1,0 raza, najgorsze 6 → 2,7 → 1,0; bloki wieży zasłaniają tyle samo kadru co dziś, a przy zwolnieniu wszystkiego o 3,3 punktu więcej.
