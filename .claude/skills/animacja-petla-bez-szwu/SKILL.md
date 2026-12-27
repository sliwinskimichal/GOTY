---
name: animacja-petla-bez-szwu
description: "Pętla, w której nie widać początku: szum okresowy dla ruchu z wzoru i zszywanie nagrania zapasem klatek spoza pętli, z miarą szwu. Sięgnij, gdy flaga, szal albo oddech szarpie co kilka sekund lub gdy zapisujesz symulację do tekstury."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Pętla bez szwu

## Problem

Nagranie ucięte po czterech sekundach ma na końcu skok przyspieszenia 202 razy większy niż zwykła klatka. Puszczone tam i z powrotem ma skok sześciokrotny i wygląda jak wahadło.

## Przepis

1. Ruch, który da się policzyć, rób od razu okresowy: `szum(t / T, komorek)`. Ten sam wzór jest w `GLSL`, więc shader i kod dają to samo.
2. Nagranie zrób dłuższe o zapas: jedna piąta długości pętli, dla czterech sekund 24 klatki przy 30 na sekundę.
3. `zszyj(dane, na, n, zapas)` przeprowadza koniec pętli w klatki sprzed jej początku. Pierwsza klatka jest więc dalszym ciągiem ostatniej.
4. Zmierz: `szew(petla, na)` zwraca trzy liczby. Każda poniżej 1,5 znaczy, że szwu nie da się odróżnić od zwykłej klatki.
5. Kilka pętli naraz ma mieć długości bez wspólnych dzielników. Pętle 5, 7 i 11 s grają razem to samo dopiero po 385 sekundach.
6. Symulację rozbiegnij 3 sekundy przed nagraniem, inaczej w pętli zostaje start z bezruchu.

## Kod

const petla = zszyj(nagraj(120 + 24), 12, 120, 24); if (Math.max(...szew(petla, 12)) > 1.5) throw Error('szew widać');

## Próba

Jak zrobić z nagrania pętlę, w której nie widać początku?

| Miara | nagranie ucięte | tam i z powrotem | przepis: zapas klatek spoza pętli | Warunek |
|---|--:|--:|--:|---|
| szew wobec zwykłej klatki (najgorszy z trzech: skok, prędkość, przyspieszenie) (×) | 202 | 6 | 1,3 | < 1,5 |
| skok położenia (×) | 7,9 | 0,5 | 0,97 |  |
| skok prędkości (×) | 36,4 | 2,3 | 1 |  |
| skok przyspieszenia (×) | 202 | 6 | 1,3 |  |
| szum okresowy z wzoru: szew (×) | null | null | 0,76 |  |
| ten sam szum w shaderze i w kodzie, różnica (%) | null | null | 0,00012 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-petla-bez-szwu`.

## Odrzucone

Tam i z powrotem: położenie pasuje, ale ruch odwraca się w jednej klatce i ciężar znika. Zwykłe ucięcie: szew widać od razu.

## Odbiór

- [ ] Wszystkie trzy liczby z `szew` są poniżej 1,5.
- [ ] Oglądaj pięć obiegów: nie potrafisz wskazać, kiedy pętla wraca.
- [ ] Dwie kopie obok siebie startują z różnych miejsc pętli.

## Granice

Zszywanie miesza dwa różne układy, więc przy rzeczach stojących na ziemi (stopa, kamień) powstaje poślizg. Szum powtarza się co całą pętlę i przy mniej niż pięciu komórkach widać to gołym okiem.

## Źródło

[Z] szew wobec zwykłej klatki 202 → 6,0 → 1,3 raza na nagraniu czterech rzemieni (12 liczb na klatkę); szum z wzoru 0,76 raza; shader i kod różnią się o mniej niż 0,001%.
