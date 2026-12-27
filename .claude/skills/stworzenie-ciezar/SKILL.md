---
name: stworzenie-ciezar
description: "Wielkość widać po czasie ruchu: mała część rusza od razu dla palca, a masa ciała rozpędza się późno i długo się uspokaja. Sięgnij, gdy ogromny stwór, statek lub maszyna porusza się jak coś małego i lekkiego."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Ciężar

## Problem

Przechył ciała dochodzi dziś do celu w pół sekundy. Taki czas ma zwierzę długości metra, nie stu trzydziestu.

## Przepis

1. Policz, na co wygląda twój ruch: `wielkosc(sekundy)`. Czas rośnie z pierwiastkiem wielkości, a cykl kroku człowieka to 1,1 s przy 1,8 m.
2. Rozdziel ruch na dwie części (`Masa`). Jedna piąta idzie za palcem w 80 ms, reszta wisi na sprężynie o okresie 3,2 s.
3. Pozwól masie przejechać za cel o 6%. Bez tego ruch tylko zwalnia i wygląda jak gumka.
4. Szybką część daj głowie, wolną całemu ciału za nią i kamerze.
5. Drżenie po uderzeniu rób niskie: 1,9 i 3,1 Hz, gasnące przez sekundę (`wstrzas`). Drżenie 12 Hz pasuje do pudełka zapałek.

## Kod

przechyl = masa.krok(cel, dt); const [x, y] = wstrzas(teraz - t0, .3);

## Próba

Na jak wielkie zwierzę wygląda ruch, jeśli palec nadal ma czuć odpowiedź od razu?

| Miara | przechył jak dziś | po prostu wolniej | przepis | Warunek |
|---|--:|--:|--:|---|
| wielkość ciała odczytana z czasu ruchu (m) | 0,91 | 12,5 | 12,9 | > 12 |
| pierwsza widoczna zmiana po ruchu palca (ms) | 33,3 | 83,3 | 66,7 | < 120 |
| przeciągnięcie za cel (%) | −6,7e-14 | −0,00014 | 6,5 | < 12 |
| ciało się rozpędza: prędkość po 0,5 s wobec 0,2 s (×) | 0,22 | 0,67 | 1,1 | > 1 |
| szarpanie przechyłu na przejeździe (°/s²) | 87,5 | 26 | 29 | < 60 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-ciezar`.

## Odrzucone

Po prostu wolniejsze dążenie do celu: daje tę samą wielkość z czasu (12,5 m), ale ciało najszybciej rusza się w pierwszej klatce i potem tylko hamuje. Nic nie nabiera rozpędu.

## Odbiór

- [ ] Po ruchu palca coś widocznego dzieje się przed upływem 120 ms.
- [ ] Ciało nadal się przechyla, kiedy głowa już stoi.
- [ ] Po uderzeniu kamera kołysze się, a nie brzęczy.

## Granice

Grawitacja w skoku wynosi w grze 20 m/s², czyli dwa razy więcej niż na Ziemi, więc każdy skok pomniejsza stwora o połowę. Fizyki nie zmieniamy, dlatego spadający piasek i gruz licz z 9,81: oko bierze z nich miarę. Mierzone na przechyle; sam skręt toru zostaje szybki.

## Źródło

[Z] wielkość odczytana z czasu ruchu 0,9 → 12,5 → 13 m; pierwsza zmiana po 67 ms; prędkość po pół sekundy wobec 0,2 s: 0,22 → 0,67 → 1,1; szarpanie na przejeździe bota 88 → 29°/s². [S] czas rośnie z pierwiastkiem długości: podobieństwo Froude’a.
