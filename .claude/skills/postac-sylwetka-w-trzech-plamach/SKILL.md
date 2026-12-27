---
name: postac-sylwetka-w-trzech-plamach
description: Paleta ubrania z trzech plam jasności, dzięki której pozę małej postaci widać od razu na każdym tle. Sięgnij, gdy bohater zlewa się z otoczeniem, na telefonie jest ciemną kropką albo gdy wybierasz kolory stroju.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: wycinek
  sprawdzony: 2026-12-27
---

# Sylwetka w trzech plamach

## Problem

Strój w odcieniach otoczenia zamienia bohatera w grudkę. Nawet przy 170 px wysokości nie widać kątem oka, w jakiej jest pozie.

## Przepis

1. Podziel strój na trzy grupy, a nie na dziewięć kolorów: jasna góra (kaptur, peleryna), ciemny dół (szata, spodnie), średnie dodatki (pasy, buty, drewno).
2. Różnica jasności odczuwanej góry i dołu ma być większa od 0,35 (`jasnosc`). Przepis ma 0,42.
3. Jasne i ciemne obok siebie działa na każdym tle: gdy tło zgubi jedną plamę, druga zostaje.
4. Jasna jest góra, bo to ona pokazuje pochylenie i skręt tułowia. Ciemna góra podnosi próg do 125 px.
5. Dodatki trzymaj w średniej jasności. Mają łączyć plamy, a nie tworzyć czwartą.
6. Kolor dobierz na końcu. O czytelności decyduje jasność: indygo i len można zamienić na inne barwy o tej samej jasności.
7. Sprawdź na obrazie wielkości 60 px, a nie w zbliżeniu.

## Kod

mat = PALETA3 + '… m.alb = paleta(int(e.z+.5), m); …'; // albo własna: palette([dol, gora, spod, skora, …])

## Próba

Jak mała może być postać, żeby jednym rzutem oka odróżnić jej sześć póz na każdym tle?

| Miara | zwykła wersja | każda część w innym średnim odcieniu | przepis | Warunek |
|---|--:|--:|--:|---|
| najmniejsza czytelna wysokość postaci (px CSS) | 170 | 170 | 36,6 | < 50 |
| trafne rozpoznania przy 70 px (%) | 64,4 | 66,7 | 99,4 |  |
| różnica jasności góry i dołu | 0 | 0,068 | 0,42 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-sylwetka-w-trzech-plamach`. U góry dwie pozy w jednej barwie, w średnich odcieniach i w przepisie, na dole to samo przy 60 px. Bez przepisu zostaje brązowa grudka, z przepisem widać jasny tułów nad ciemną szatą i jego przechył.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ciemna szata z jasnymi dodatkami 39,8 px, indygo 49,5, wszystko białe 51,4, jasna szata 59,5, poprzednia paleta 66,7, ciemna góra 125 px. Powiększanie głowy, barków i dłoni przy tej samej palecie: bez mierzalnej różnicy (35–40 px, szum pomiaru 3 px).

## Odbiór

- [ ] Sześć póz da się odróżnić przy wysokości postaci poniżej 50 px CSS.
- [ ] Różnica jasności góry i dołu jest większa od 0,35.
- [ ] Zrzut zmniejszony do 60 px dalej pokazuje przechył tułowia.
- [ ] Działa na najjaśniejszym piasku i na najciemniejszym grzbiecie z gry.

## Granice

Próg pochodzi z modelu oka (rzut oka kątem, 6° od punktu patrzenia), a nie z badania ludzi. Jasny len przy jasnym pyle burzy traci górną plamę i wtedy ratuje go tylko dół.

## Źródło

[Z] najmniejsza czytelna postać: 170 → 170 → 36,6 px CSS; trafne przy 70 px: 64 → 67 → 99%. [K] wąska paleta, duże spokojne powierzchnie i ścisła hierarchia jasności: Coelho-Kostolny o Team Fortress 2 i Overwatch, 80.lv. [K] szczegół wszędzie to brak szczegółu: Teguh, Riot, 80.lv.
