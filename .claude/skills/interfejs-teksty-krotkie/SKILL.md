---
name: interfejs-teksty-krotkie
description: "Komunikat w czasie jazdy: do trzech słów, zaczęty od czynności i pokazany tyle metrów wcześniej, żeby zdążyć przeczytać i zareagować. Sięgnij, gdy piszesz podpowiedzi, ostrzeżenia albo nazwy celów widoczne w trakcie gry."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc, szlif
  sprawdzony: 2026-12-28
---

# Krótkie teksty w jeździe

## Problem

Dziesięć dzisiejszych komunikatów ma średnio 6 słów, czyli 2,3 s patrzenia poza drogą. Przy prawdziwej prędkości w tych miejscach gracz zdąży z 45% z nich.

## Przepis

1. Napisz czynność i rzecz: „Omijaj czarny bazalt”. Powód i skutek zostaw do ekranu po upadku.
2. Najwyżej trzy słowa i 24 znaki, w jednym wierszu. `uwagi()` wypisze, co jest nie tak.
3. Policz miejsce pokazania funkcją `kiedy(tekst, manewr, v)`: czytanie, czas manewru, odruch .55 s i pół sekundy zapasu, razy prędkość.
4. Sprawdź to przy najwyższej prędkości, z jaką gracz tam wjeżdża, nie przy średniej.
5. Trzymaj na ekranie przez `naEkranie()`: dwa spokojne przeczytania.
6. Nazwa przycisku w cudzysłowie, dokładnie taka jak na ekranie.
7. Gdy w tym samym pasie pokazujesz kartę aktu, przepuść miejsce przez `przedKarta()`: komunikat z terminem idzie cały przed nią.

## Kod

if (m.s > przeszkoda.s - kiedy('Przytrzymaj „Nurkuj”', .6, m.v)) pokaz('Przytrzymaj „Nurkuj”', naEkranie('Przytrzymaj „Nurkuj”'));

## Próba

Czy gracz zdąży przeczytać komunikat, zanim trzeba zrobić to, o czym mówi?

| Miara | zwykła wersja | dziś w grze | krótko, w dzisiejszych miejscach | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| komunikaty przeczytane na czas (%) | 30 | 45 | 80 | 100 | > 98 |
| wzrok poza drogą na jeden komunikat (s) | 4,7 | 2,3 | 1,1 | 1,1 | < 1,3 |
| słowa w komunikacie | 13,1 | 5,9 | 2,4 | 2,4 | < 3,1 |
| komunikaty z uwagami (%) | 100 | 100 | 0 | 0 | < 1 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-teksty-krotkie`.

## Odrzucone

Samo skrócenie tekstów, bez zmiany miejsc: 80%. Próg do przeskoczenia wymaga dwóch sekund rozbiegu, więc nawet trzy słowa przychodzą za późno. Komunikat czekający w kolejce za kartą aktu: ten o kręgach piorunów nie pokazał się ani razu.

## Odbiór

- [ ] Każdy komunikat da się przeczytać na głos w jednym oddechu przed przeszkodą.
- [ ] Nie ma dwóch zdań w jednym komunikacie.
- [ ] Bez komunikatu też da się przejechać: tekst tylko pomaga.

## Granice

.343 s na słowo to średnia dla czytania po polsku na telefonie. Osoby czytające wolniej potrzebują obrazu zamiast tekstu.

## Źródło

[Z] dziesięć prawdziwych komunikatów, prędkości z dwóch przejazdów: na czas 30 → 45 (dziś) → 80 (krótkie w starych miejscach) → 100%, wzrok poza drogą 4,7 → 2,3 → 1,1 s. [S] tempo czytania: przegląd badań w menu-jezyk-i-teksty.
