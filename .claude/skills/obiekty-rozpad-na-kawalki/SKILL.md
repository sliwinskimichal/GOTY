---
name: obiekty-rozpad-na-kawalki
description: "Podział posągu, wieży albo skały na zamknięte kamienne bryły gotowe do zawalenia: drobne przy uderzeniu, wielkie dalej, z listą styków między sąsiadami. Sięgnij, gdy coś ma się rozbić, runąć albo odłamać i musi mieć środek, a nie pustą skorupę."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Rozpad na kawałki

## Problem

Najprostszy podział rozrywa powierzchnię na płaty. W locie widać puste skorupy, a złudzenie kamienia pryska. Kawałki muszą być pełne, a przed uderzeniem nikt nie może zauważyć, że posąg jest podzielony.

## Przepis

1. Weź siatkę zamkniętą (bez dziur). Dla skanu użyj wersji bliskiej ze `skan-do-gry`.
2. `ziarna(M, {n:36, uderzenie:[x,y,z]})` rozkłada środki kawałków: gęsto przy uderzeniu, rzadko dalej. Bryły daleko od uderzenia wychodzą 3,9 razy większe.
3. `rozpad(M, C)` wycina komórki Woronoja płaszczyznami i zamyka przekroje, także z dziurami w środku. Suma objętości zgadza się z całością co do zaokrągleń.
4. Każdy kawałek ma środek ciężkości, objętość, promień i listę styków z polem. Styki wykorzysta fizyka: bryła bez podparcia spada później niż ta uderzona.
5. Trójkąty starej powierzchni są na początku listy (`nP` indeksów), przełomy na końcu. Przełomy rysuj dopiero, gdy kawałek ruszy. Wcześniej prześwitują na liniach cięcia przez niedokładność głębi.
6. Przełom ma UV = −1. Materiał daje mu jaśniejszy, chropowaty kamień bez patyny: oko od razu widzi świeże pęknięcie.
7. Ruch dużej budowli bierz z nagrania: skill `fizyka-rozpad-z-podporami`. Wzór „każda bryła leci sama, im dalej od uderzenia, tym później” zostaw drobnym i dalekim obiektom, bo przy posągu 37 m 80% brył wchodzi w siebie.

## Kod

const C=ziarna(M,{n:36,uderzenie:[1.2,7.2,.6]}), K=rozpad(M,C); // K[i]={P,T,U,E,c,V,r,nP,styki}

## Próba

Czy posąg da się podzielić na pełne kamienne bryły tak, żeby przed uderzeniem nikt nie zauważył podziału?

| Miara | sama powierzchnia w płatach | równe komórki | przepis | Warunek |
|---|--:|--:|--:|---|
| brakująca objętość (%) | 100 | 1,8e−7 | 3,4e−13 | < 0,5 |
| zmienione piksele przed uderzeniem (%) | 0 | 0,02 | 0,021 | < 0,3 |
| bryły daleko od uderzenia są większe (×) | 0 | 0,86 | 3,9 | > 2,5 |
| trójkątów po podziale | 5000 | 20 420 | 20 190 |  |
| czas podziału (ms) | 1243 | 2123 | 1293 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-rozpad-na-kawalki`. Posąg z 36 brył wygląda jak cały. W locie płaty bez środka pokazują brązowe wnętrze, a kawałki z przepisu mają jasne przełomy i ciężar.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Płaty powierzchni (brakuje 100% objętości). Równe komórki: wszystko pęka na bryły jednej wielkości i wygląda jak układanka. Cofnięcie przełomów w głąb kawałka: pogorszyło prześwity, bo brzeg wychodził przed powierzchnię.

## Odbiór

- [ ] Suma objętości różni się od całości o mniej niż 0,5%.
- [ ] Klatka przed uderzeniem i klatka z kawałkami na miejscu różnią się w mniej niż 0,3% pikseli.
- [ ] Obok uderzenia widać drobnicę, a dalej wielkie bryły.

## Granice

36 kawałków z 5000 trójkątów daje 20 000 trójkątów i liczy się ponad sekundę, więc dziel przy budowaniu gry, a nie w trakcie. Do dalekich obiektów dziel wersję 1600 trójkątów. Mur z ciosów rozpada się po fugach: tam kawałkami są same bloki (skill `mur-z-blokow`).

## Źródło

[Z] próba na skanie. Komórki Woronoja jako kształt pęknięć to metoda powszechna w grach [S]. Triangulacja przekroju z dziurami: obcinanie uszu z mostkami, własny zapis.
