---
name: obiekty-glazura-turkusowa
description: Turkusowe szkliwione kafle w gwiazdy i krzyże, z ubytkami i odbiciem słońca na pojedynczych kaflach. Jeden chłodny kolor na ciepłej pustyni. Sięgnij, gdy kopuła lub portal wygląda jak pomalowany plastik albo gdy w kadrze brakuje akcentu.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Turkusowa glazura

## Problem

Jednolity turkus z połyskiem to zabawka z formy. Szkliwo żyje dlatego, że każdy kafel leży inaczej i ma inny ton.

## Przepis

1. Wybierz jeden chłodny kolor na cały świat. Zajmuje najwyżej 5–8% kadru i nie pojawia się na niczym innym.
2. Podziel powierzchnię na gwiazdy i krzyże. Gwiazda jaśniejsza, krzyż ciemniejszy i bardziej niebieski, ten sam odcień.
3. Każdemu kaflowi daj własny ton (0,64–1,40) i własne pochylenie do 3,5°. Słońce zapala wtedy pojedyncze kafle, a nie jedną plamę.
4. Szkliwo ma chropowatość 0,16–0,26, zaprawa 0,92.
5. Ubytki rób stadami, po kilkanaście kafli, i zostaw w zaprawie odcisk fug. Wystarczy 10–15% powierzchni.
6. Kurz tylko na górnych, poziomych częściach.
7. Od miejsca, w którym kafel ma mniej niż 2 piksele, przejdź na kolor średni i większą chropowatość. Inaczej migocze.

## Kod

`kod.mjs`: GLSL `GLAZURA`: `kafel(u,bok,ubytki)`, `glazura(u,bok,ubytki,T,B,p,ao,N,szor)`.

## Próba

Czy glazura wygląda na tysiące osobnych szkliwionych kafli, a nie na pomalowany plastik?

| Miara | farba | jeden gładki połysk | przepis | Warunek |
|---|--:|--:|--:|---|
| zróżnicowanie jasności między kaflami (%) | 2,9 | 3,1 | 9,3 | > 8 |
| odległość barwy od piasku w cieniu (×100) | 10,5 | 10,6 | 9,1 | > 9 |
| miejsca z odbiciem słońca (%) | 0 | 0,65 | 5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-glazura-turkusowa`. Po prawej kopuła, którą ktoś układał kafel po kaflu i której wiatr zabrał kilka płatów. Dwie pierwsze to tworzywo.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ubytki na połowie powierzchni: znikał kolor, a z nim cały sens. Ciemne, brązowe fugi: w cieniu gasiły turkus.

## Odbiór

- [ ] Jasność sąsiednich kafli różni się średnio o ponad 8%.
- [ ] Nawet w cieniu barwa trzyma odległość co najmniej 9 od piasku.
- [ ] W ruchu nic nie migocze.

## Granice

Na jasność w cieniu bardziej wpływa niebo niż farba: przy pomarańczowym zachodzie turkus szarzeje i trzeba go zostawić w słońcu.

## Źródło

Pomiar własny: zróżnicowanie 2,9 → 9,3%, odległość barwy w cieniu 9,1 [Z]. Gwiazda i krzyż to klasyczny podział płaszczyzny; wzór policzony od zera.
