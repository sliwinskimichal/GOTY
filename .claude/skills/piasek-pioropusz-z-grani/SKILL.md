---
name: piasek-pioropusz-z-grani
description: "Piasek zrywany wiatrem z grani wydmy: włóknista smuga, która płynie z prędkością wiatru, przychodzi porywami i świeci pod słońce. Sięgnij, gdy wydma ma żyć albo gdy trzeba pokazać siłę i kierunek wiatru bez słów."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Pióropusz z grani

## Problem

Obłok z szumu nad granią wygląda jak dym z ogniska. Nie ma kierunku i nie zgadza się z wiatrem reszty sceny.

## Przepis

1. Wszystkie wzory liczone w układzie poruszającym się z wiatrem (`x − v·t`). Obwiednia stoi przy grani, włókna przez nią płyną.
2. Włókna: szum rozciągnięty sześciokrotnie wzdłuż wiatru, plus drobniejszy.
3. Smuga wznosi się lekko, potem opada i grubieje o 6 cm na metr. Gęstość spada trzykrotnie co 10 m.
4. Porywy: wolny szum, też jadący z wiatrem, z minimum 25%.
5. Barwa zależy od kąta do słońca: pod słońce kilka razy jaśniej.
6. Tylko na wysokich graniach i tylko na tle nieba albo cienia. Na jasnym piasku nie widać.

## Kod

`pioro(vec3(zaGranią, nadGranią, wzdłuż), czas, wiatr)` i `pioroBarwa(cos, słońce, niebo)` z [kod.mjs](kod.mjs).

## Próba

Czy piasek z grani jest niesiony przez wiatr włóknami, a nie wisi jak obłok?

| Miara | obłok z szumu | przepis | Warunek |
|---|--:|--:|---|
| długość włókien względem grubości (×) | 1,7 | 9,6 | > 2,5 |
| błąd prędkości względem wiatru (%) | 100 | 0 | < 12 |
| gęstość 27 m za granią względem początku (%) | 19,4 | 23,2 | < 30 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-pioropusz-z-grani`. Po prawej cienka świetlista wstęga przyklejona do grani, najjaśniejsza przy słońcu. Po lewej rozmyta plama i promienie, których tam nie powinno być.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Gęstość spadająca wolniej (0,085 na metr): pył wypełniał pół nieba.

## Odbiór

- [ ] włókna co najmniej 2,5 raza dłuższe niż grube
- [ ] prędkość zgodna z wiatrem do 12%
- [ ] 27 m za granią mniej niż 30% gęstości

## Granice

Przepis to gęstość. W grze rysuj ją na wstędze z 2–3 warstw przyklejonej do grani, bo marsz po objętości jest za drogi na telefon.

## Źródło

Pióropusz: 15% jaśniejszy piasek i rozpraszanie w przód z rozdziału 04 **[K]**. Kształt i liczby własne **[Z]**.
