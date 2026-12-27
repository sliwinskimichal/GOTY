---
name: stworzenie-nurkowanie
description: "Ziemia zamyka się za ogonem: przy wchodzącym ciele rośnie kołnierz, potem ściany leja osuwają się, dno podnosi i zostaje płytkie zagłębienie. Użyj, gdy stwór, pojazd lub pocisk znika pod powierzchnią, a ta nawet nie drgnie."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Nurkowanie

## Problem

Ogon dziś po prostu znika, a krater z pieczątki leży gotowy, zanim ciało wejdzie. Nic nie mówi, że pod ziemią jest coś wielkiego.

## Przepis

1. Dopóki ciało wchodzi, trzymaj przy nim kołnierz wypchniętego piasku (`nuKolnierz`).
2. Lej zacznij, gdy ciało zwęża się w ogon, nie gdy zniknie. Ogon wsuwa się wtedy we własną dziurę.
3. Pole leja wynika z pola przekroju ciała. Ściany zaczynają od 60° i w pół sekundy kładą się do 32°, dlatego lej się poszerza (`nuStok`).
4. Dno podnosi się przez trzy sekundy, aż zostanie jedna czwarta. Resztę wypełnia piasek z boków.
5. Tam, gdzie `nuPlynie` jest większe od zera, sypnij pył i dźwięk osypywania.
6. Im głębiej szło ciało, tym płytszy ślad. Dwa promienie pod ziemią nie widać już nic.

## Kod

float t = teraz - chwilaZwezenia(z); float h = nurkuje(p.x, t, R, wysokoscOsi(z));

## Próba

Czy ziemia zamyka się za ogonem, czy tylko ogon znika?

| Miara | krater ze stempla (dziś) | ogon po prostu znika | przepis | Warunek |
|---|--:|--:|--:|---|
| piasek płynie jeszcze po zniknięciu ogona (s) | 0 | 0 | 1,8 | > 0,6 |
| najstromsza ściana leja po 3 s (°) | 40,8 | 0 | 32,6 | < 35 |
| lej po ciele wobec przekroju ciała (%) | 13,4 | 0 | 11,5 |  |
| lej wypełnia się w 3 s o (%) | 0 | 0 | 59 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-nurkowanie`. Osiem ujęć stwora wchodzącego w piasek pod kątem 32°. Górny rząd, dziś: okrągły krater leży nieruchomo od początku do końca. Dolny rząd: kołnierz przy ciele, potem ogon wsuwa się w podłużny lej, a po 1,6 s zostaje płytkie zagłębienie bez wału.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Lej liczony od zniknięcia czubka ogona: przez chwilę stał obok niego ostry szczyt piasku. Lej bez podnoszenia dna: po trzech sekundach nadal był dziurą głębszą niż człowiek.

## Odbiór

- [ ] Po zniknięciu ogona piasek rusza się jeszcze ponad sekundę.
- [ ] Żadna ściana nie zostaje bardziej stroma niż 34°.
- [ ] Głębokie nurkowanie zostawia mniejszy ślad niż płytkie.

## Granice

Gracz nurkuje płytko, 4,4 m, więc u siebie zobaczy głównie kołnierz i falę. Pełny lej pokazują dzikie czerwie, start i finał. Funkcja liczy przekrój w poprzek, więc końce leja muszą wygasnąć razem z głębokością ciała.

## Źródło

[Z] po zniknięciu ogona kadr zmienia się jeszcze przez 0 → 0 → 1,8 s; najstromsza ściana 41 → 33°; lej po 3 s to 12% przekroju ciała, wypełnił się o 59%.
