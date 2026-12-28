---
name: menu-powrot-z-tla
description: Zapis przejazdu w pamięci przeglądarki, z którego gra wraca dokładnie tam, gdzie była, także po ubiciu karty przez telefon. Sięgnij, gdy partia trwa dłużej niż minutę, a gracz może w tym czasie odebrać telefon albo zmienić aplikację.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: stabilnosc
  sprawdzony: 2026-12-27
---

# Powrót z tła

## Problem

Telefon wyrzuca kartę z pamięci bez ostrzeżenia i żadne zdarzenie o tym nie mówi. Dziś przepada wtedy cały przejazd. Zapis tylko na początku aktu cofa gracza o tyle samo, jeśli akt dopiero się kończył.

## Przepis

1. Zbierz stan w jeden obiekt samych liczb i tablic: `zapis(m)`. Rzeczy, które da się policzyć od nowa, pomiń.
2. Zapisuj co 5 s jazdy, a poza tym przy ukryciu karty i przy `pagehide`. Klasa `Kopia` robi to sama.
3. Dopisz wersję zasad. Po zmianie poziomu stary zapis jest odrzucany, a nie naprawiany.
4. Po wczytaniu pokaż zatrzymaną scenę z „Jedź dalej”, nigdy od razu ruch.
5. Skasuj kopię po finale i po „Zakończ”. Nie zapisuj w chwili upadku.
6. Po utracie karty graficznej zapisz stan i wczytaj stronę od nowa zamiast pokazywać błąd.

## Kod

const k = new Kopia('przejazd', 'p1', () => (jedzie ? zapis(m) : null)); k.krok(dt); const s = k.wczytaj(); if (s) przywroc(m, s);

## Próba

Ile drogi traci gracz, gdy telefon wyrzuci kartę z pamięci, i czy gra po powrocie jest naprawdę tą samą grą?

| Miara | zwykła wersja | zapis na początku aktu | przepis | Warunek |
|---|--:|--:|--:|---|
| stracona droga, gdy karta zostaje ubita bez ostrzeżenia (m) | 1556 | 1556 | 19,2 | < 400 |
| stracona droga, gdy gracz zamknie kartę (m) | 1555 | 1555 | 0 | < 100 |
| różnica położenia po 10 s jazdy z wczytanego stanu (cm) | null | null | 0 | < 5 |
| rozmiar zapisu (KB) | null | null | 29,2 |  |
| czas zapisu (ms) | null | null | 0,79 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-powrot-z-tla`.

## Odrzucone

Zapis tylko na początku aktu: w próbie 1556 m straty, prawie tyle, co bez zapisu. Sam zapis przy ukryciu karty nie wystarcza, bo ubita karta nie wysyła zdarzenia.

## Odbiór

- [ ] Karta ubita w połowie aktu wraca najwyżej 5 s jazdy wcześniej.
- [ ] Dziesięć sekund po wczytaniu gra z tym samym sterem jest w tym samym miejscu co do centymetra.
- [ ] Zapis z innej wersji gry nie psuje startu.
- [ ] W trybie prywatnym, bez pamięci, gra działa jak dotąd.

## Granice

Najgorsza strata to 5 s, czyli około 300 m. Zapis 29 KB zajmuje 0,8 ms na komputerze próbnym. Punkt 6 wynika z budowy, nie był sprawdzony na utraconej karcie graficznej. Strona w ramce bez własnego adresu nie ma pamięci.

## Źródło

[Z] stracona droga po ubiciu karty 1556 → 1556 → 19 m, po zamknięciu 1555 → 1555 → 0 m, różnica położenia po 10 s w 12 miejscach trasy 0 cm. [S] cykl życia strony i wyrzucanie kart: dokumentacja Chrome, „Page Lifecycle API”.
