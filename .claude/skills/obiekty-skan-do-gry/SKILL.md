---
name: obiekty-skan-do-gry
description: "Jedno polecenie zamienia darmowy skan muzealny w rzeźbę do gry: 183 KB zamiast 12 MB, z wersją bliską i daleką. Sięgnij, gdy w scenie ma stanąć prawdziwa rzeźba albo gdy własna wygląda jak ulepiona z plasteliny."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Skan do gry

## Problem

Skan ma jakość, której nie da się wyrzeźbić kodem, ale waży tyle co cała gra.

## Przepis

1. Sprawdź licencję u źródła, zanim cokolwiek trafi do repozytorium. Zapisz autora i adres.
2. Wybierz rzeźby ubrane i zniszczone. Znane arcydzieło zrywa nastrój, bo gracz rozpoznaje muzeum.
3. Sklej wierzchołki, odchudź do 5000 trójkątów, daj więcej twarzy niż cokołowi.
4. Wypal nową mapę 1024 (`obiekty-mapa-cienia-i-normalnych`).
5. Z tej samej siatki zrób wersję daleką, 1600 trójkątów. Mapa jest wspólna, więc światło się nie zmienia.
6. Spakuj siatki (`obiekty-pakowanie-siatek`), mapę zapisz jako WebP.
7. W grze dodaj ślady wieku: kolor kamienia, starcie, piasek, pęknięcie. Goła rzeźba wygląda na wstawioną.
8. Daj skalę: ciosy, cokół, człowiek obok. Bez nich statua 60 m wygląda jak figurka.

## Kod

`kod.mjs`: `doGry(skan,{bliska,daleka,R,wazne})` → `{bliska,daleka,tek,webp,kb,ms}`, `webp(lab,tek,jakość)`.

## Próba

Ile może ważyć rzeźba ze skanu, żeby z drogi nikt nie zauważył różnicy?

| Miara | pliki ze skanu | przepis | Warunek |
|---|--:|--:|---|
| waga w pliku gry (KB) | 12 160 | 183 | < 260 |
| wersja bliska z 17 m: różnica obrazu (%) | 0 | 2,8 | < 4 |
| wersja daleka z 80 m: różnica obrazu (%) | 0 | 3,8 | < 4 |
| trójkątów z bliska | 21 000 | 5000 |  |
| trójkątów z daleka | 21 000 | 1600 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-skan-do-gry`. Pierwsza to skan, ostatnia ma 1600 trójkątów i dalej widać twarz, palce i fałdy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wersja daleka bez mapy, ze szczegółem w wierzchołkach: różnica 6,2%, z chusty zostawał worek.

## Odbiór

- [ ] Rzeźba z obiema wersjami waży poniżej 260 KB.
- [ ] Z 17 m i z 80 m różnica obrazu jest mniejsza niż 4%.
- [ ] Autor skanu jest wymieniony w plikach gry.

## Granice

Skany Three D Scans mają w opisie Keijiro Takahashiego zgodę na użycie, ale strony źródłowej nie dało się stąd otworzyć. Do potwierdzenia przed wydaniem.

## Źródło

Pomiar własny: 12 160 → 183 KB, 2,8% z bliska, 3,8% z daleka [Z]. Skany: github.com/keijiro/ThreeDScans [K].
