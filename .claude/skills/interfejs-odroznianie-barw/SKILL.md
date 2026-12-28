---
name: interfejs-odroznianie-barw
description: "Kontrola, czy stany w grze widać także bez rozróżniania czerwieni i zieleni oraz w pełnym słońcu, i drugi sygnał obok barwy: gruba ciemna ramka. Sięgnij, gdy barwa oznacza dobrze albo źle, mało albo dużo."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: wycinek, stabilnosc
  sprawdzony: 2026-12-28
---

# Odróżnianie barw

## Problem

Zielony i czerwony pasek osoba z deuteranopią rozróżnia kątem oka w 67–73% spojrzeń, gdy ekran raz jest w słońcu, a raz w cieniu. Zgadywanie daje 50%. Zwykłe oko też traci pewność, gdy jedyną różnicą jest barwa.

## Przepis

1. Wypisz pary stanów, które gracz musi odróżnić: dużo i mało, spokojnie i groźnie, weź i uciekaj.
2. `slabe(pary)` pokaże te, których barwy są za blisko dla któregoś z czterech typów widzenia.
3. Każdy stan alarmowy dostaje drugi sygnał, który zmienia kształt: `drugi(['.pn.niski'])` dodaje ciemną ramkę 6 px.
4. Na ziemi: jasne znaczy „weź”, ciemne znaczy „omijaj”. Krąg pioruna ma ciemny środek, bursztyn jasny.
5. Sprawdzaj przy zmiennym świetle. Bez tego nawet złe barwy pasków wychodzą na 96–100%.
6. Nie dawaj graczowi osobnego trybu dla daltonistów. Jeden dobry zestaw działa u wszystkich.

## Kod

console.table(slabe({ chwyt: ['#f8ecd6', '#ff3d14'], krag: ['#ffc02e', '#2f7dff'] })); styl.textContent += drugi(['.pn.niski', '.pg.groznie']);

## Próba

Czy osoba, która nie odróżnia barw, odczyta kątem oka te same stany co wszyscy?

| Miara | zwykła wersja | dziś w grze | sama dobrana barwa | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| najgorzej odczytana para stanów wśród czterech typów widzenia (50 = zgadywanie) (%) | 66,7 | 50 | 86,7 | 98,3 | > 90 |
| średnio odczytane stany (%) | 88,4 | 75,8 | 94 | 99,4 | > 95 |
| przypadki poniżej 90% (z 16) | 8 | 12 | 3 | 0 | < 1 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-odroznianie-barw`. Te same cztery pary stanów oczami trzech typów widzenia. W pierwszej kolumnie zieleń i czerwień stają się dwiema oliwkami, w ostatniej stan alarmowy zawsze ma ciemną ramkę.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jasna ramka: pomaga paskowi chwytu, paskowi burzy szkodzi. Pasek wyższy o połowę: najwyżej 6 punktów więcej. Sama lepiej dobrana barwa: najsłabsza para 87%.

## Odbiór

- [ ] Zrzut ekranu zamieniony na szarość nadal pokazuje, co jest alarmem.
- [ ] Żadna informacja nie istnieje tylko jako zmiana barwy.
- [ ] Wszystkie pary stanów mają ponad 90% w próbie.

## Granice

Pełna postać zaburzenia według wzorów Viénot 1999 i Brettel 1997; łagodne postacie wypadają lepiej. Model oka, nie ludzie.

## Źródło

[Z] najsłabsza para wśród czterech typów widzenia 67 → 50 (dziś: seria bez żadnego znaku) → 87 (sama barwa) → 98%. [K] macierze z libDaltonLens, domena publiczna.
