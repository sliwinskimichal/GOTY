---
name: animacja-ruch-w-shaderze
description: "Ruch setek drobiazgów liczony przez kartę graficzną z numeru kopii, zegara i kilku zdarzeń: kołysanie, podmuch po uderzeniu, składanie się części i znikanie. Sięgnij, gdy procesor co klatkę wysyła macierze albo wierzchołki."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Ruch w shaderze

## Problem

600 kęp suchej trawy policzonych przez procesor to 6 ms i 169 KB na klatkę. Same macierze kosztują 0,3 ms, ale nie potrafią zgiąć łodygi i mylą się o 5 cm.

## Przepis

1. Kopia dostaje na stałe: miejsce, numer i liczbę cykli z `cykle(Hz)`. Nic z tego nie zmienia się w trakcie gry.
2. Co klatkę wysyłaj tylko `zegar(t)` i najwyżej osiem zdarzeń: środek i wiek w sekundach. Razem 132 bajty.
3. Zegar zawija się co 64 s. Każda kopia robi w tym czasie całkowitą liczbę cykli, więc szwu nie ma, a dokładność nie spada po godzinach gry.
4. Uderzenie to `szturch`: słabnie do zera na promieniu i dociera później do dalszych kopii. Wynik podaj jako kąt do `zegnij`.
5. Zginanie prowadź po łuku koła, z szeregu, a nie z `sin` i `cos` dzielonych przez małe wygięcie.
6. Rzecz budują i zabierają części w kolejce (`kolejka`), a znikanie to malenie do własnej osi (`zniknij`). Przezroczystość jest droższa i brzydsza.
7. Gdy kod potrzebuje położenia (dźwięk, zderzenie), woła te same funkcje w JS.

## Kod

vec2 a = vec2(.1*fala(uT,aCykle,faza(aNr)),0.) + szturch(aMiejsce,uZd[0],30.,45.,14.,.22).xz; vec3 p = aMiejsce + zegnij(aP,1.6,a);

## Próba

Kto ma ruszać setkami drobiazgów: procesor czy karta graficzna?

| Miara | procesor liczy wierzchołki | procesor liczy macierze | przepis: numer, zegar i zdarzenia | Warunek |
|---|--:|--:|--:|---|
| dane wysyłane na kartę co klatkę (600 kęp) (KB) | 169 | 28,1 | 0,13 | < 1 |
| czas procesora na klatkę (ms) | 6,1 | 0,29 | 0,00011 | < 0,05 |
| odstępstwo od wzorcowego ruchu, najgorszy punkt (mm) | 0 | 48 | 0,059 | < 2 |
| to samo po trzech godzinach gry (mm) | 0 | 48 | 0,056 | < 2 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-ruch-w-shaderze`.

## Odrzucone

Macierz na kopię z procesora: 28 KB na klatkę i sztywne patyki zamiast trawy. Losowanie fazy z `fract(sin())`: na telefonach daje pasy i powtórki.

## Odbiór

- [ ] W trakcie jazdy żaden bufor kopii nie jest wysyłany ponownie.
- [ ] Fala od uderzenia idzie przez trawę, bliższe kępy ruszają pierwsze.
- [ ] Po 64 sekundach w ruchu nie widać szarpnięcia.

## Granice

Ruch nie pamięta przeszłości: kępa nie zostanie przygnieciona na stałe bez dodatkowej tekstury śladów. Zgięcie do 1,5 rad. Próba liczy wzory na programowej karcie, a nie na telefonie.

## Źródło

[Z] 169 → 28 → 0,13 KB i 6,1 → 0,29 → 0,0001 ms na klatkę, odstępstwo 0 → 48 → 0,06 mm, tak samo po trzech godzinach; pierwszy wzór na zginanie mylił się o 4,3 mm, bo karta liczy sinus z błędem 0,0002. [K] trafienie jako odległość · kierunek · krzywa, składanie deska po desce i znikanie do osi: J. Lindquist, „Fortnite”, GDC 2013.
