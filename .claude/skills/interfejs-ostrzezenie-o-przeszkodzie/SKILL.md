---
name: interfejs-ostrzezenie-o-przeszkodzie
description: Znak na samej przeszkodzie, pokazany tylko wtedy, gdy obecny tor gracza w nią trafia i zostaje akurat dość czasu na manewr. Sięgnij, gdy gracze giną „znikąd” albo gdy ostrzeżenia świecą bez przerwy i nikt ich nie słucha.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-28
---

# Ostrzeżenie o przeszkodzie

## Problem

Ostrzeżenie 60 m przed przeszkodą przychodzi za późno w 43% zderzeń, bo przy 60 m/s to jedna sekunda. Ostrzeżenie 200 m przed zdąża prawie zawsze, ale świeci przez 35% czystej jazdy.

## Przepis

1. Zmierz, ile sekund przed zderzeniem trzeba najpóźniej zacząć manewr. Tu: ominąć .35, nurkować .6, skoczyć 2 s. Wpisz do `MANEWR`.
2. Dodaj .55 s na odruch gracza. To jest chwila ostrzeżenia, inna dla każdego rodzaju przeszkody.
3. Dziesięć razy na sekundę policz `tor(stan, krok, 3)`: własne równanie ruchu gry przy obecnym sterze.
4. `krok()` porównuje tor z przeszkodami. Pas niepewności rośnie o 4 m na sekundę, bo gracz jeszcze skręci.
5. Gdy gracz już wykonuje właściwy manewr, znak gaśnie. Najwyżej dwa znaki naraz.
6. Rysuj `znak()` na przeszkodzie, nie w rogu: tam gracz i tak patrzy. Na długiej płycie w punkcie `x`, w którym przejdzie tor, a nie na jej środku.
7. Szerokość znaku licz od ciała gracza, najwyżej 12 m, nie od długości przeszkody. Środek trzymaj `polowa()` px od krawędzi wolnego pola.

## Kod

for (const { rzecz, za, x } of o.krok(tor(stan, krokGry, 3), rzeczy, robi, dt)) { const q = rzut(x, rzecz.y, rzecz.s), d = 2 * Math.min(rzecz.r, 6) * f / q.z; svg += znak(q.x, q.y, d, rzecz.co, za, strona(rzecz)); }

## Próba

Czy gracz dowiaduje się o przeszkodzie na czas, i czy ostrzeżenia nie krzyczą bez powodu?

| Miara | zwykła wersja | stała odległość 200 m | dwie sekundy przed, na wprost | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| zderzenia bez ostrzeżenia albo z ostrzeżeniem za późnym (%) | 43,1 | 2 | 25,5 | 5,9 | < 10 |
| ostrzeżenia na minutę w czystym przejeździe | 6,9 | 10,8 | 8,1 | 4,2 | < 6 |
| część czystego przejazdu z ostrzeżeniem na ekranie (%) | 11,2 | 34,8 | 19,7 | 9,1 | < 12 |
| koszt jednego sprawdzenia (µs) | 0,91 | 0,98 | 0,92 | 8,9 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-ostrzezenie-o-przeszkodzie`. Cztery kadry z trasy ze znakami na słupach bazaltu. Podwójne strzałki pokazują stronę ucieczki, na drugim kadrze prowadzą w przerwę między dwiema przeszkodami.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stałe dwie sekundy dla wszystkiego, na wprost: 25% za późno. Jeden znak naraz: druga przeszkoda tuż za pierwszą przychodziła bez zapowiedzi. Znak na środku płyty długiej na 270 m: w złożonym interfejsie w co dwudziestej chwili stał ponad 500 px od miejsca, w które jedzie czerw; w punkcie toru 130 px.

## Odbiór

- [ ] Każda przeszkoda, w którą gracz by trafił, ma znak na czas.
- [ ] W czystej jeździe znak pojawia się najwyżej kilka razy na minutę.
- [ ] Bez dźwięku i bez słów wiadomo, czy omijać, nurkować, czy skakać.

## Granice

51 prawdziwych zderzeń botów, a czas odruchu .55 s przyjęty, nie zmierzony na ludziach. Przeszkoda zasłonięta przez czerwia też dostaje znak, narysowany na jego grzbiecie.

## Źródło

[Z] za późno lub wcale 43 → 2 (200 m) → 25 (2 s) → 6%, ostrzeżenia na minutę czystej jazdy 6,9 → 10,8 → 8,1 → 4,2, czas z ostrzeżeniem 11 → 35 → 20 → 9%, sprawdzenie 9 µs; w złożonym interfejsie znak stoi typowo 0, najdalej 60 px od przeszkody. [S] ostrzeżenia w samochodach: obraz ok. 4 s, dźwięk ok. 2 s przed zderzeniem, NHTSA.
