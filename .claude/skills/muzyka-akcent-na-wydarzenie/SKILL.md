---
name: muzyka-akcent-na-wydarzenie
description: Krótki akcent po trafieniu, zagrany nutami akordu, który właśnie brzmi, na najbliższej szesnastce. Sięgnij, gdy nagroda, uderzenie albo odkrycie ma mieć muzyczną odpowiedź.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Akcent na wydarzenie

## Problem

Stały akord zwycięstwa zgrzyta z muzyką, która akurat zmieniła harmonię.

## Przepis

1. Weź częstotliwości brzmiące teraz w tle i podnieś je o oktawę lub dwie.
2. Liczba nut 2–5, zależnie od wagi zdarzenia.
3. Start na najbliższej szesnastce: przy tempie 104 najwyżej 153 ms czekania, zwykle o połowę mniej.
4. Głośność 4–8 dB nad tłem.
5. Przerwa między akcentami 1,2 s, chyba że zdarzenie jest bardzo ważne.

## Kod

`new Akcenty(zegar).zagraj(t, akord, siła, poziom_tła)` z [kod.mjs](kod.mjs).

## Próba

Czy akcent po trafieniu pasuje do muzyki, która akurat gra, i czy przychodzi od razu?

| Miara | zawsze ten sam akord D-dur, natychmiast | przepis | Warunek |
|---|--:|--:|---|
| zgrzyt akcentu z tłem (×100) | 48,9 | 19,3 | < 25 |
| najdłuższe czekanie (ms) | 0 | 153 | < 160 |
| odejście od siatki rytmu (ms) | 37,6 | 1,1e−12 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-akcent-na-wydarzenie`.

## Odrzucone

Zawsze D-dur: zgrzyt 49 wobec 19.

## Odbiór

- [ ] czekanie krótsze niż 160 ms
- [ ] akcent zmienia się razem z muzyką

## Granice

Efekt samego zdarzenia (huk) gra natychmiast, tylko akcent czeka na siatkę. W ciszy między utworami graj z toniki.

## Źródło

Ozdoby przy zbieraniu 1, 5 i 10 rzeczy w Journey **[K]**. Pomiar własny **[Z]**.
