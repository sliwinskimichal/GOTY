---
name: obiekty-skala-pekniecia
description: "Spękania skały zgodne z jej warstwami: rzadkie w grubych ławicach, gęste w cienkich, urwane na granicy. Sięgnij, gdy skała z warstw ma za duże, gładkie ściany albo gdy spękania wyglądają jak potłuczona mozaika."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Spękania, które słuchają warstw

## Problem

Zwykłe komórki dzielą całą skałę jedną siatką. Pęknięcia przechodzą wtedy przez warstwy, a ściana wygląda jak bruk ustawiony pionowo.

## Przepis

1. Dziel każdą ławicę osobno. Odstęp spękań = jej grubość × 1,1, w granicach 0,5–3,2 m.
2. Użyj dwóch prawie prostopadłych kierunków, w każdej ławicy obróconych trochę inaczej.
3. Odstępy przesuń losowo do ±36%. Równe wyglądają jak mur.
4. Spękania podziel na trzy rodzaje: 42% zamkniętych, 43% wąskich, 15% rozwartych. Każde zwęża się w głąb.
5. Bloki cofnij nierówno (do ±10% grubości ławicy), a co dziesiąty wyjmij.
6. Miękkich ławic nie dziel. Im miększa, tym słabsze pęknięcia.

## Kod

`kod.mjs`: `spekania({ziarno,odstep,cof,brak,szcz})` – wynik podaj jako `blok` do `skala()` z `obiekty-skala-warstwy`.

## Próba

Czy spękania trzymają się ławic: gęste w cienkich, rzadkie w grubych, urwane na granicy?

| Miara | zwykłe komórki | przepis | Warunek |
|---|--:|--:|---|
| zgodność odstępu spękań z grubością ławicy (%) | 12,6 | 94,4 | > 70 |
| spękania przechodzące do sąsiedniej ławicy (%) | 89 | 21,1 | < 35 |
| odstęp względem grubości, środkowa ławica (×) | 1,5 | 1,6 |  |
| zmierzonych ławic | 137 | 137 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-skala-pekniecia`. Po lewej bruk z komórek na całej ścianie. Po prawej duże bloki w grubych ławicach, drobne w cienkich i pojedyncze szerokie szczeliny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedne komórki dla całej skały: 89% pęknięć przechodziło do sąsiedniej warstwy. Równa siatka spękań: skała zmieniała się w mur z cegieł.

## Odbiór

- [ ] Odstęp spękań idzie za grubością ławicy (zgodność co najmniej 70%).
- [ ] Najwyżej co trzecie pęknięcie trafia na pęknięcie w sąsiedniej ławicy.
- [ ] Widać ściany bez pęknięć, na których oko odpoczywa.

## Granice

Podnosi liczbę trójkątów o połowę. Dalszym skałom daj samą mapę normalnych.

## Źródło

Pomiar własny na 137 ławicach: zgodność 12,6% → 94,4%, przechodzenie 89% → 21,1% [Z]. Odstęp spękań bliski grubości ławicy to znana zależność z geologii [S].
