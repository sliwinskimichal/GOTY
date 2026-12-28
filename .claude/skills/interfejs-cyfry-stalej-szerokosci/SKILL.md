---
name: interfejs-cyfry-stalej-szerokosci
description: Licznik punktów, w którym rusza się tylko cyfra, która się zmieniła, także gdy krój nie ma cyfr stałej szerokości. Sięgnij, gdy rosnąca liczba drży albo gdy `tabular-nums` niczego nie zmienia.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-28
---

# Cyfry stałej szerokości

## Problem

`font-variant-numeric: tabular-nums` działa tylko wtedy, gdy krój ma cechę `tnum`. Arsenal SC jej nie ma, więc dzisiejsze punkty w grze drżą tak samo jak bez tej linijki: średnio o 2,4 px, najwięcej o 12,3 px na jedną zmianę.

## Przepis

1. Sprawdź krój, zanim zaufasz regule CSS: zmierz szerokość znaków „1” i „0” na stronie. National Park ma `tnum` na liście cech, a szerokości i tak się nie zmieniają.
2. Każda cyfra dostaje własną komórkę o szerokości najszerszej z nich. Liczy ją `szerokosc()` raz, po `document.fonts.ready`.
3. Komórki licz od prawej. Nowa cyfra z przodu dochodzi po lewej i niczego nie przesuwa.
4. `pisz()` zmienia tylko te komórki, w których cyfra jest inna. Odstęp tysięcy ma własną, węższą komórkę.
5. Całą liczbę podaj czytnikom w `aria-label`, bo osobne komórki czytałyby po jednej cyfrze.

## Kod

const c = new Cyfry(document.getElementById('sc')); c.pisz(liczba(licznik.krok(dt)));

## Próba

Czy cyfry, które się nie zmieniły, stoją w miejscu, gdy licznik rośnie?

| Miara | zwykła wersja | dziś w grze (tabular-nums na kroju bez tnum) | krój z tnum na liście cech (National Park) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| średnie przesunięcie cyfry, która się nie zmieniła (px) | 2,4 | 2,4 | 2,2 | 0 | < 0,05 |
| największe przesunięcie (px) | 12,3 | 12,3 | 11,2 | 0 | < 0,5 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-cyfry-stalej-szerokosci`.

## Odrzucone

Sama reguła CSS: zero różnicy na tym kroju. Drugi krój dla liczb: tylko 2,2 zamiast 2,4 px i obcy wygląd.

## Odbiór

- [ ] Przy szybkim liczeniu cyfry tysięcy stoją nieruchomo.
- [ ] Przejście z 999 na 1 000 nie przesuwa ostatnich trzech cyfr.
- [ ] Zmiana kroju wymaga ponownego pomiaru szerokości.

## Granice

Tylko liczby na jednym wierszu, wyrównane do prawej. Zwykły tekst zostaw bez komórek.

## Źródło

[Z] prawdziwe punkty z 90 s przejazdu wpisane w licznik na stronie: średnio 2,4 → 2,4 (dziś) → 2,2 (National Park) → 0 px, najwięcej 12,3 → 12,3 → 11,2 → 0 px.
