---
name: obiekty-uproszczenie-siatki
description: "Zdejmuje z siatki trójkąty, których nikt nie zauważy: obrys, palce i szwy tekstury zostają na miejscu. Sięgnij, gdy model z pola odległości albo skanu ma za dużo trójkątów lub gdy potrzebna jest wersja daleka."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Odchudzanie siatki

## Problem

Zlepianie wierzchołków do kratki psuje wszystko po równo. Trójkąty mają znikać tam, gdzie jest płasko, a zostać tam, gdzie skręca obrys.

## Przepis

1. Zacznij od siatki 5–10 razy gęstszej niż docelowa. Zbyt rzadkie źródło nie ma czego oddać.
2. Usuwaj krawędzie od najtańszej (kwadryki błędu). Odrzuć ruch, który odwraca trójkąt w przestrzeni albo na mapie UV.
3. Podaj wagę 3–6 dla miejsc, na które patrzy gracz: palce, twarz, krawędź łuku.
4. Po odchudzeniu dociągnij wierzchołki tak, żeby trójkąty średnio leżały na powierzchni. Bez tego bryła chudnie, bo cięciwa leży pod łukiem.
5. Siatkę z UV odchudzaj razem ze szwami: bliźniacze krawędzie znikają jednocześnie. Wtedy mapa jest wspólna dla wszystkich wersji.
6. Gdy mapa ma ponad 200 płatów, najpierw zrób nową (`obiekty-mapa-cienia-i-normalnych`). Przy 1500 płatach nie da się zejść poniżej 5000 trójkątów.
7. Normalne policz od nowa, wspólne po obu stronach szwu.

## Kod

`kod.mjs`: `uprosc(M,cel,{waga})`, `dociagnij(M,f)`, `normalne(M)`, `sklej(M)`, `kratka(M,h)` do porównań.

## Próba

Czy siatka prawie dziewięć razy lżejsza ma ten sam obrys i te same palce?

| Miara | zlepianie do kratki | kwadryki bez ochrony | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica obrysu przy 220 pikselach (%) | 4,6 | 0,89 | 1,1 | < 2 |
| średnia odchyłka powierzchni (cm) | 6,7 | 1,9 | 1,5 | < 5 |
| odchyłka na palcach (cm) | 9 | 2,1 | 1,5 | < 4 |
| trójkątów | 1781 | 1800 | 1800 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-uproszczenie-siatki`. Dłoń ma 8,6 razy mniej trójkątów, a palce i pęknięcia zostały. Zlepiona do kratki traci krawędź dłoni.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zlepianie do kratki: obrys 4,6% obok, palce ucięte.

## Odbiór

- [ ] Obrys przy 220 pikselach różni się o mniej niż 2%.
- [ ] Zero otwartych krawędzi po sklejeniu położeń.
- [ ] W ruchu nie widać trójkątów, które migają czernią.

## Granice

Dociąganie wymaga pola odległości. Dla skanu wystarczą same kwadryki, a różnicę i tak zakryje mapa.

## Źródło

Pomiar własny: obrys 4,6 → 1,1%, palce 9 → 1,5 cm przy dłoni 22 m [Z]. Trzy skany do 1200 trójkątów, zero pęknięć [Z]. Metoda: Garland i Heckbert, kwadryki błędu [S].
