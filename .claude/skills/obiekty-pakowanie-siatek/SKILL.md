---
name: obiekty-pakowanie-siatek
description: Zapisuje modele w jednym pliku HTML po około 4 bajty na trójkąt i rozpakowuje je w przeglądarce bez bibliotek. Sięgnij, gdy gra ma być jednym plikiem, a rzeźby ważą za dużo albo ładują się za długo.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Pakowanie siatek

## Problem

Surowe liczby zmiennoprzecinkowe prawie się nie kompresują. Trzeba zapisać to, czego nie da się zgadnąć z sąsiadów.

## Przepis

1. Ułóż trójkąty tak, żeby sąsiednie szły po sobie. Karta liczy wtedy każdy wierzchołek raz, a kompresja ma co zgadywać.
2. Trójkąt zapisz jednym bajtem: z którą z 15 ostatnich krawędzi się styka i czy trzeci wierzchołek jest nowy.
3. Położenie zaokrąglij do 13 bitów wspólnej skali. Nowy punkt zgadnij z równoległoboku, zapisz tylko błąd.
4. Normalną zapisz w dwóch bajtach (ośmiościan) albo wcale, jeśli światło idzie z mapy płatów.
5. Młodsze i starsze bajty trzymaj w osobnych ciągach, całość zamknij w deflate.
6. W przeglądarce użyj `DecompressionStream('deflate-raw')`, a gdy go nie ma, małego własnego rozpakowania.
7. Po rozpakowaniu porównaj objętość i pole z oryginałem. Jeden zły indeks potrafi przejść niezauważony.

## Kod

`kod.mjs`: `pakuj(M,{bity})`, `rozpakuj(b)`, `koduj`, `dekoduj` (bez zależności od Node), `kolejnosc(T,nv)`.

## Próba

Ile bajtów naprawdę kosztuje trójkąt, gdy cała gra ma być jednym plikiem?

| Miara | JSON w kodzie strony | surowe tablice binarne | przepis | Warunek |
|---|--:|--:|--:|---|
| bajtów na trójkąt po deflate | 12,5 | 15,7 | 4,1 | < 5 |
| największy błąd położenia (mm) | 0,12 | 0 | 2,4 | < 5 |
| rozpakowanie 100 tys. trójkątów (ms) | 204 | 0 | 111 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-pakowanie-siatek`.

## Odrzucone

JSON w kodzie strony: 12,5 bajta na trójkąt. Surowe tablice binarne: 15,7, czyli gorzej niż tekst.

## Odbiór

- [ ] Poniżej 5 bajtów na trójkąt razem z normalnymi i zacienieniem.
- [ ] Błąd położenia mniejszy niż 5 mm przy obiekcie 22 m.
- [ ] Bryła po rozpakowaniu ma tę samą objętość i pole.

## Granice

Zaokrąglenie jest wspólne dla osi, więc bardzo długi obiekt traci dokładność w poprzek. Podziel go albo daj 15 bitów.

## Źródło

Pomiar własny: 12,5 → 4,1 bajta, 100 tys. trójkątów w 50–110 ms w Node na tym komputerze [Z]. Pomysł bajtu na trójkąt: kodek meshoptimizera, A. Kapoulkine [S]. Kod własny.
