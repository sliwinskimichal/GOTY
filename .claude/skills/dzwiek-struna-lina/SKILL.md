---
name: dzwiek-struna-lina
description: Napięta lina, cięciwa albo struna z pudłem, dokładnie nastrojona, z barwą zależną od miejsca szarpnięcia. Sięgnij, gdy lina ma zagrać pod dłonią albo potrzebna jest melodia na instrumencie z epoki.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Struna i napięta lina

## Problem

Podstawowy algorytm Karplusa–Stronga nie stroi (błąd do 14 centów) i każda nuta brzmi tak samo.

## Przepis

1. Długość pętli = SR / f − (1 − tl) / tl, gdzie `tl` to współczynnik filtra w pętli. Filtr sam opóźnia sygnał i trzeba to odjąć.
2. Ułamek próbki przez interpolację liniową.
3. Miejsce szarpnięcia: od pobudzenia odejmij jego kopię opóźnioną o `poz` okresu. 0,08 przy mostku jest ostre, 0,5 pośrodku miękkie.
4. Cztery rezonanse pudła: 210, 390, 760 i 1500 Hz.
5. Ślizg początku 2% w 50 ms, wibrato 5,4 Hz po pierwszych 0,3 s.

## Kod

`struna(Hz, sekundy, {poz, jas, slizg, wib, tl, gas})` z [kod.mjs](kod.mjs).

## Próba

Czy struna stroi i czy słychać, gdzie została szarpnięta?

| Miara | podstawowy Karplus–Strong | przepis | Warunek |
|---|--:|--:|---|
| największy błąd stroju (centy) | 13,6 | 0,18 | < 4 |
| zmiana barwy z miejscem szarpnięcia (%) | 0 | 31,7 | > 8 |
| strata na telefonie (dB) | −0,084 | 1,4 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-struna-lina`.

## Odrzucone

Odjęcie stałej połowy próbki: błąd 7,2 centa. Po uwzględnieniu filtra 0,18.

## Odbiór

- [ ] błąd stroju poniżej 4 centów na sześciu wysokościach
- [ ] nuty tej samej wysokości różnią się miejscem szarpnięcia

## Granice

Powyżej ok. 1200 Hz interpolacja przyciemnia ton. Gruba lina okrętowa: f poniżej 60 Hz i `dzwiek-bas-na-telefonie`.

## Źródło

K. Karplus i A. Strong, 1983 **[S]**. Poprawka stroju i liczby własne **[Z]**.
