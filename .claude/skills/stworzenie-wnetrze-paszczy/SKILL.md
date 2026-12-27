---
name: stworzenie-wnetrze-paszczy
description: Mokre mięso, ciemniejące gardło i jedno światło w głębi, przed którym zęby stają się sylwetkami. Sięgnij, gdy wnętrze paszczy, jaskini lub rany wygląda jak pomalowany karton albo gdy w cieniu znika w nim głębia.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Wnętrze paszczy

## Problem

Dzisiejsze gardło ma jedną barwę i matową powierzchnię. W cieniu odblask jest tylko 1,4 raza jaśniejszy od reszty, więc mięso wygląda na suche, a pomarańczowa plama na dnie oświetla wszystko po równo.

## Przepis

1. Opisz głębokość jedną liczbą: 0 przy czubku szczęki, 0,35 przy zawiasie, 1 na dnie gardła.
2. Światło dnia gaś wykładniczo, zieleń i błękit dwa razy szybciej niż czerwień (`miesoGasnie`). Mięso samo robi się w głębi ciemnoczerwone.
3. Powierzchnia ma fałdy i żyłki (`miesoRzezba`), a szorstkość 0,17. Bez fałd nie ma na czym zobaczyć wilgoci.
4. W gardle odbijaj tylko otwór paszczy (`miesoMokre`), na szczękach wąski jasny pas nad horyzontem (`szczekaMokra`). Powstają cienkie smugi, a nie powłoka.
5. Daj jedno światło: żar w 4/5 długości gardła (`zarGardla`). Siła 0,3 w spokoju, 1 przy szale.
6. Zęby w gardle przygaszaj od przodu z głębokością, a żarem oświetlaj ich tył (`zabGardla`). Dalsze pierścienie stoją wtedy jako ciemne sylwetki.

## Kod

m.alb = miesoBarwa(gl, rz); m.szor = .17; m.swiec = miesoMokre(p, m.N, V, 3.9, otwor) * exp(-2.*gl) + zarGardla(t, rz, sila);

## Próba

Czy w gardle widać kolejne plany i czy mięso wygląda na mokre w każdym świetle?

| Miara | jak dziś w grze | jedna barwa z przygaszeniem | przepis | Warunek |
|---|--:|--:|--:|---|
| odblask wobec zwykłej jasności mięsa, najgorsze z 4 świateł (×) | 1,4 | 1,3 | 2,6 | > 2,5 |
| zęby gardła odcinają się od tego, co obok, najgorsze światło (L·100) | 8,9 | 6,3 | 10 | > 10 |
| nasycenie barwy w gardle (C·100) | 2,8 | 1,6 | 3,4 | > 3 |
| powierzchnia zalana bielą (%) | 0 | 0 | 0,76 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-wnetrze-paszczy`. U góry dzisiejsze gardło, u dołu przepis: słońce w paszczę, z boku i w cieniu. Nowe mięso ma mokre smugi także w cieniu, a żar przechodzi od czerwieni do pomarańczu i wycina zęby.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Samo przygaszanie w głąb, bez żaru. Mgiełka przed paszczą podnosi czerń, więc w cieniu dno i zęby zlewają się w szarość (różnica 1,6 L). Równa powłoka odbicia na całej szczęce wygląda jak brązowa farba.

## Odbiór

- [ ] W cieniu widać na mięsie jasne, wąskie smugi.
- [ ] Da się policzyć co najmniej trzy pierścienie zębów, każdy innej jasności niż tło.
- [ ] Biel zajmuje mniej niż 4% powierzchni, także w pełnym słońcu.
- [ ] W spokoju żar jest ledwie widoczny, rośnie przy szale.

## Granice

Drugi pierścień zębów odcina się słabiej (4,5–7 L), gdy słońce jest za stworem. Odbicie otworu zakłada, że gardło jest prostą rurą wzdłuż osi głowy. Nitki śliny nie są sprawdzone.

## Źródło

[Z] odblask wobec zwykłej jasności mięsa, najgorsze z czterech świateł 1,4 → 1,3 → 2,6 raza; zęby gardła wobec otoczenia 8,9 → 6,3 → 10,0 L; nasycenie w gardle 2,8 → 1,6 → 3,4; biel 0,8%.
