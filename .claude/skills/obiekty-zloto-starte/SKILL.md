---
name: obiekty-zloto-starte
description: Złoto położone na kamieniu, które przetrwało na płaszczyznach i w zagłębieniach, a znikło z grzbietów i z wysokości dłoni. Sięgnij, gdy złoty element świeci jak żółta farba albo gdy skarb ma wyglądać na stary.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Starte złoto

## Problem

Żółty kolor to nie złoto. Złoto nie ma własnej barwy na świetle: pokazuje to, co się w nim odbija.

## Przepis

1. Trzy warstwy: kamień, czerwona glinka, płatki. Na brzegu ubytku glinka musi być widoczna jako cienka, ciemnoczerwona obwódka.
2. Policz wypukłość z mapy normalnych. Grzbiety są starte, płaszczyzny całe, w rowkach złoto trzyma się najlepiej.
3. Do 1–3 m nad ziemią nie ma prawie nic: tam sięgały ręce i tam bije piasek.
4. Reszta ubytków to łaty wielkości pół metra, a nie drobny szum. Drobny szum daje kamuflaż.
5. Metal bez rozproszenia, chropowatość 0,22–0,44, lekkie falowanie blachy.
6. Dodaj odbicie rozgrzanego piasku od dołu. W pustyni to ono robi złoto złotym, samo niebo daje oliwkową zieleń.
7. Zostaw złoto w jednym, dwóch miejscach w kadrze: iglica, tarcza słońca, twarz.

## Kod

`kod.mjs`: GLSL `ZLOTO`: `zostalo(p,wyp,ao,y,N,ile)`, `zloto(p,V,z,ao,alb,metal,szor,N,swiec)`. Wypukłość ze skanu: kanał `a` z `skany.mjs`.

## Próba

Czy złoto jest metalem i zostało tylko tam, gdzie nic go nie starło?

| Miara | żółta farba | metal wszędzie | przepis | Warunek |
|---|--:|--:|--:|---|
| złoto w zagłębieniach minus na wypukłościach (pp) | 0,016 | 0,016 | 50,7 | > 35 |
| gradacja barwy na złocie (×100) | 2,8 | 2 | 2,2 |  |
| najjaśniejsze miejsca względem ciemnych (×) | 1,3 | 3,8 | 3,1 |  |
| powierzchnia pokryta złotem (%) | 100 | 100 | 51,9 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-zloto-starte`. Po prawej złoto łapie słońce na czole i policzku, brodę ma startą, a u dołu goły kamień. Środkowa wersja to odlew z brązu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Złoto tylko w rowkach: technicznie poprawne, w kadrze wyglądało jak plamy pleśni.

## Odbiór

- [ ] W zagłębieniach jest o ponad 35 punktów więcej złota niż na wypukłościach.
- [ ] Od strony słońca widać ciepły błysk, od strony nieba chłodniejszy ton.
- [ ] Na granicy ubytku widać glinkę.

## Granice

Liczby nie odróżniły tu złota od farby: gradację barwy farba miała nawet większą. Metaliczność rozstrzygnęło oko, a pomiar tylko rozmieszczenie.

## Źródło

Pomiar własny: różnica rozmieszczenia 0 → 50,7 punktu, pokrycie 52% [Z]. Rzeźba do próby: Three D Scans (Oliver Laric), wersja Keijiro Takahashiego [K].
