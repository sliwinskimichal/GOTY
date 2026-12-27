---
name: animacja-upadek
description: "Upadek jako jeden plan: przyczyna w kadrze, lot o ustalonym czasie, zasłona z piasku i od razu nowa próba, bez tablicy na środku. Sięgnij, gdy po porażce gracz czeka, nie wie, w co uderzył, albo odkłada telefon."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Upadek

## Problem

Dziś od zderzenia do steru mija co najmniej 3,5 s, a kamera w pół sekundy przenosi się za jeźdźca. W co dziesiątym wypadku przeszkodę widać razem z nim najwyżej przez 0,13 s.

## Przepis

1. W chwili zderzenia zatrzymaj świat w dwóch krokach (`animacja-rytm-zatrzymania`, siła 1). Kamera zostaje tam, gdzie była podczas jazdy.
2. Najpierw ustal czas lotu, 1,15 s, a potem policz rzut: `rzut` dobiera pionową prędkość do wysokości i ziemi. Grawitacja jest prawdziwa, 9,81.
3. Stronę rzutu wybiera `strona`: tam, gdzie do skały jest dalej.
4. Przez pierwsze pół sekundy kamera patrzy między przeszkodę a postać, potem płynnie na samą postać i zbliża się do 11,5 m.
5. Piasek z lądowania zakrywa ekran przez 0,16 s. Pod zasłoną ustaw nową próbę, gdy `wznow` jest prawdą. Ster wraca 0,1 s później.
6. Dotknięcie ekranu po 0,4 s od razu przechodzi do zasłony. Wcześniejsze dotknięcia pomijaj, bo to jeszcze sterowanie.
7. Radę („Zanurkuj wcześniej”) pokaż jako jedno zdanie nad nową próbą przez 3 s. Muzyka nie zaczyna się od nowa.

## Kod

const u = new Upadek({ p, v, kat, bok: strona(p, v, kat, ziemia, wolne), przyczyna, oko, na, ziemia }); const r = u.krok(dtPrawdziwy, stuk); if (r.wznow) sim.reset(punkt);

## Próba

Co pokazać po zderzeniu, żeby gracz zrozumiał błąd i zaraz spróbował znowu?

| Miara | zwolniony lot i tablica, jak dziś | natychmiastowe cięcie | przepis: przyczyna, krótki lot i zasłona z piasku | Warunek |
|---|--:|--:|--:|---|
| od zderzenia do odzyskania steru (s) | 3,5 | 0,39 | 1,6 | < 2 |
| przyczyna i postać razem w kadrze (gorsze 10% wypadków) (s) | 0,13 | 0 | 0,77 | > 0,4 |
| postać w kadrze i co najmniej 80 px (gorsze 10%) (% czasu) | 100 | 0 | 100 | > 90 |
| największy obrót kamery w jednej klatce (°) | 1,6 | null | 1 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-upadek`.

## Odrzucone

Natychmiastowe cięcie: ster po 0,4 s, ale przyczyny nie widać wcale, więc gracz powtarza ten sam błąd. Zwolniony lot z tablicą: ładny raz, za piątym razem jest karą.

## Odbiór

- [ ] Od zderzenia do steru mija mniej niż 2 s bez dotykania ekranu.
- [ ] Osoba z boku po jednym upadku mówi, w co uderzył czerw.
- [ ] Postać nie wpada w skałę i nie znika z kadru.

## Granice

Zasłonięcia postaci przez skałę próba nie liczy. Poza w locie to zwinięte ciało z obrotem, bez bezwładnych kończyn. Czy krótki upadek mniej boli, oceni dopiero człowiek. Śmierć w burzy wymaga innego planu.

## Źródło

[Z] 32 miejsca wypadków z całej trasy: ster po 3,5 → 0,4 → 1,6 s, przyczyna i postać razem w kadrze 0,13 → 0 → 0,77 s w gorszych 10%. [S] w Super Meat Boy nowa próba zaczyna się prawie natychmiast i akcja trwa mimo śmierci: E. McMillen.
