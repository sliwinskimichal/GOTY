---
name: postac-dlonie-i-chwyt
description: "Zaciśnięta pięść trzymająca uchwyt na końcu liny: nadgarstek zostaje prosty, a drążek leży w otworze palców. Sięgnij, gdy postać trzyma linę, drążek, włócznię lub ster, a dłoń przenika przedmiot albo skręca się pod dziwnym kątem."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Dłoń i chwyt

## Problem

Lina wprost w pięści wymusza nadgarstek zgięty o 73 stopnie. Człowiek trzyma tak ciężar tylko chwilę, a w grze wygląda to jak złamana ręka.

## Przepis

1. Nie trzymaj liny. Daj poprzeczny uchwyt: drewniany drążek 15,5 cm i żelazny trójkąt, od którego lina odchodzi prostopadle.
2. Dłoń to pięść z czterech walców palców i kciuka, zamkniętych wokół osi drążka. Otwór pięści jest policzony, a nie zgadnięty (`osieDloni`).
3. `chwyt()` obraca dłoń tak, żeby drążek był w otworze, a lina w przedłużeniu przedramienia. Resztę kąta dzieli mniej więcej po połowie między nadgarstek i obrót drążka.
4. Uchwyt rysuj w układzie dłoni, a linę zaczynaj w `wyjscieLiny`, nie w środku pięści.
5. Rękawica zakrywa stawy: z daleka liczy się zwarta bryła pięści o 18% większa od prawdziwej.

## Kod

const c=chwyt(J,'L',kierunekLiny,kierunekReki); K[11].R=c.R; const s=dod(nadg,c.otwor), start=wyjscieLiny(s,kierunekLiny);

## Próba

Czy nadgarstek jeźdźca zostaje w naturalnej pozycji, a to, co trzyma, naprawdę leży w otworze pięści?

| Miara | zwykła wersja | dłoń obrócona do liny | przepis | Warunek |
|---|--:|--:|--:|---|
| największy błąd chwytu: zgięcie nadgarstka albo odchylenie trzymanej rzeczy od otworu pięści (°) | 73,3 | 72,7 | 28,1 | < 30 |
| średni luz między palcami a trzymaną rzeczą (mm) | 6,5 | 6,5 | 1,3 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-dlonie-i-chwyt`. Zbliżenie dłoni: lina w nieobróconej pięści, dłoń obrócona do liny z wygiętym nadgarstkiem oraz pięść zamknięta na drążku z żelaznym trójkątem, z boku i z góry.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Dłoń obrócona do liny: nadgarstek nadal 72,7 stopnia. Osobna animacja palców: z odległości gry niewidoczna.

## Odbiór

- [ ] Zgięcie nadgarstka i odchylenie przedmiotu od otworu poniżej 30 stopni.
- [ ] Luz między palcami a drążkiem poniżej 2 mm, bez przenikania.
- [ ] Lina wychodzi z okucia, a nie z dłoni.

## Granice

Dłoń jest zawsze zaciśnięta. Puszczenie i złapanie uchwytu wymaga drugiej siatki otwartej dłoni i krótkiego przejścia.

## Źródło

[Z] siedem sytuacji: 73,3 → 72,7 → 28,1 stopnia, luz 1,3 mm. [K] zwykłe chwyty licz z powierzchni, a ręcznie ustawiaj tylko szczególne przedmioty: Copenhaver, Lone Echo, GDC 2017. [K] większe dłonie czytają się z daleka: Tides of Fortune, notatki.
