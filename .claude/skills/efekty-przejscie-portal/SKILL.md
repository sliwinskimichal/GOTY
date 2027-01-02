---
name: efekty-przejscie-portal
description: Przejazd przez bramę do miejsca o innym świetle i powietrzu, bez białego błysku, cięcia i drugiego rysowania sceny. Sięgnij, gdy finał albo wejście do nowego aktu ma być jednym ciągłym ruchem.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Przejście przez Wrota

## Problem

Zwykłe przejście to rozjaśnienie do bieli i nowa scena. Przez 0,8 s na ekranie nie widać nic, a cel podróży pojawia się dopiero po wszystkim.

## Przepis

1. Próg to płaszczyzna w świecie: miejsce, kierunek jazdy, pół szerokości i wysokość otworu z półokrągłym szczytem.
2. W ostatnim przebiegu obrazu sprawdź dla każdego piksela, czy jego promień przecina otwór, zanim trafi w scenę. Jeśli tak, pokaż tę samą geometrię w nowym świetle.
3. Mgłę nowego świata licz od progu, a nie od kamery. Dlatego w chwili przejazdu grubość mgły się nie zmienia i nic nie skacze.
4. Gdy kamera minie próg, zastosuj nowy świat do całego kadru. To jeden warunek w shaderze, bez drugiej sceny.
5. Przy brzegu otworu ściągnij obraz ze środka i daj cienki, jasny pierścień. Zgaś go na ostatnich metrach, inaczej przeleci przez kamerę jak błysk.
6. Zacznij pokazywać drugi świat z daleka. Przez ostatnie 0,75 s ma być widoczny cały czas.

## Kod

po: { glsl: GLSL(inny({ swiatlo: [.34, .52, .95], mgla: [.30, .55, 1.05], gest: 1 / 260 })), u: u({ gdzie: [x, y, z], szer: 6, kier: [0, 0, 1], wys: 15, sila: 1 }, t) }

## Próba

Jak przejechać przez bramę do innego świata bez błysku i cięcia?

| Miara | zwykła wersja | obrazek w ramie | przepis | Warunek |
|---|--:|--:|--:|---|
| czas, w którym na ekranie nic nie widać (s) | 0,83 | 0,033 | 0 | < 0,05 |
| największa zmiana obrazu między dwiema klatkami (z 255) | 20,8 | 36,5 | 10,3 | < 20 |
| drugi świat widoczny przed wjazdem (część ostatnich 0,75 s) (%) | 0 | 95,6 | 100 | > 90 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-przejscie-portal`. Górny rząd, zwykłe przejście: biel przed progiem i zaraz za nim. Dolny, przepis: w bramie między skałami widać od początku niebieski świat z tymi samymi wieżami, łuk rośnie i ogarnia kadr, a po przejeździe obraz jest ten sam.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zdjęcie drugiego świata naklejone na otwór: w chwili przejazdu obraz skacze (zmiana 36 z 255), bo zdjęcie nie ma głębi.

## Odbiór

- [ ] Zatrzymaj nagranie na progu: dwie sąsiednie klatki różnią się tak samo jak inne.
- [ ] Przed wjazdem widać, dokąd się jedzie.
- [ ] Nie ma klatki bez żadnego kształtu.

## Granice

Drugi świat ma tę samą ziemię i skały, zmienia się tylko światło, mgła i niebo. Inna geometria za progiem wymaga drugiego rysowania. Rzeczy przed otworem muszą być w głębi sceny. Cienie zostają w starym kierunku, więc słońce po obu stronach musi stać podobnie.

## Źródło

[Z] rozjaśnienie do bieli → zdjęcie w ramie → przepis: czas bez obrazu 0,83 → 0,03 → 0 s; największa zmiana między dwiema klatkami 20,8 → 36,5 → 10,3 z 255; drugi świat widoczny przez 0 → 96 → 100% ostatnich 0,75 s. [K] Portal ściąga obraz ku środkowi i ma cienki pierścień zagiętego światła: rng-vfx (MRRengi, MIT).
