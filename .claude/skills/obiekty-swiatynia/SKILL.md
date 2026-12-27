---
name: obiekty-swiatynia
description: Świątynia z rytmem kolumn, szerszym przęsłem w środku i ciemnym wejściem, które wciąga wzrok. Sięgnij, gdy budowla ma być celem drogi albo gdy fasada jest równo oświetlona i nie wiadomo, gdzie patrzeć.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Świątynia

## Problem

Kolumny przyklejone do pudełka nie tworzą głębi. Wejście o jasności ściany jest plamą, a nie zaproszeniem.

## Przepis

1. Schody co 0,3 m na całą szerokość, szersze od budowli. Ustalają skalę.
2. Nieparzysta liczba przęseł. Środkowe szersze o 45%: rytm łamie się dokładnie tam, gdzie wejście.
3. Kolumny w dwóch rzędach, 3 m od siebie. Między nimi musi przejść światło i cień.
4. Ścianę cofnij o 5 m za kolumny. Ma być 2–5 razy ciemniejsza od nich.
5. Wejście z ostrym łukiem na całą wysokość środkowego przęsła, w środku prawie czarne. Wstaw wnękę, nie czarną płytę na licu.
6. Belkowanie wysuń nad kolumny, żeby rzucało na nie cień od góry.
7. Jeden narożnik zrujnuj: złamana kolumna, brak belki nad nią. Reszta zostaje cała.

## Kod

`kod.mjs`: `swiatynia({n,d,r,H,srodek,stopnie,glab,ziarno,ubytek})` → `{z, X, ys, w}`. Materiał `K = 9` to czerń wnętrza.

## Próba

Czy wejście wciąga wzrok: jasne kolumny, półcień za nimi i ciemność w środku?

| Miara | pudełko z naklejonymi kolumnami | przepis | Warunek |
|---|--:|--:|---|
| jasność lica względem wejścia (×) | 14 | 324 | > 12 |
| jasność kolumn względem ściany za nimi (×) | 19,8 | 4,3 | > 3 |
| trójkątów | 1156 | 48 620 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-swiatynia`. Po lewej magazyn z kolumnami. Po prawej warstwy: słońce na kolumnach, półcień na ścianie, noc za łukiem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pudełko z kolumnami: ściana za nimi tonie w czerni (różnica 20 razy), więc ciemne wejście niczym się od niej nie odróżnia.

## Odbiór

- [ ] Lico jest co najmniej 12 razy jaśniejsze od wejścia.
- [ ] Ściana za kolumnami jest 2–5 razy ciemniejsza od kolumn, a nie czarna.
- [ ] Zmrużone oczy trafiają na wejście w pierwszej sekundzie.

## Granice

Działa, gdy słońce pada na front pod kątem 40–75°. Pod słońce świątynia jest tylko obrysem i wtedy liczy się jej korona.

## Źródło

Pomiar własny: lico do wejścia 14 → 324 razy, kolumny do ściany 20 → 4,3 raza [Z].
