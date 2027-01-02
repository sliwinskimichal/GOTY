---
name: efekty-czastki-miekkie
description: Styk kłębu pyłu z ziemią i ścianą bez widocznego cięcia, policzony z grubości kłębu. Sięgnij, gdy karty dymu wchodzą w ziemię prostą kreską, gdy kurz pod murem znika albo gdy telefon nie może czytać głębi.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2027-01-02
---

# Miękki styk kłębu ze sceną

## Problem

Zwykły sposób wygasza kartę tuż przed ścianą. Gasi przy tym cały kłąb: w próbie dzisiejszy wzór myli się bardziej niż zupełny brak zmiękczania, 12 wobec 5%.

## Przepis

1. Traktuj kartę jak kłąb, który ma grubość. W odległości u od środka wynosi ona 2·R·√(1−u²).
2. Policz, jaka część tej grubości jest przed sceną: f = (odległość sceny − odległość środka + pół grubości) / grubość.
3. Nowe krycie to 1 − (1 − a)^f. Tak gaśnie światło w dymie, więc gęsty kłąb zostaje gęsty do końca.
4. Kartę rysuj przysuniętą do kamery o promień, ale tylko w głębi. Inaczej test głębi utnie przednią połowę kłębu.
5. Przy samej ziemi nie trzeba tekstury głębi. Podaj wysokość gruntu pod kłębem i policz, gdzie promień w nią trafia (`ziemia`).
6. Tekstury głębi użyj tylko tam, gdzie kurz dotyka murów i ciała.

## Kod

gl_Position = przysun(ekran(p), R); // VS: x i y bez zmian, tylko głębia bliżej
a = styk(a, vU, zKarty, zSceny, R); // FS, z teksturą głębi
a = styk(a, vU, zKarty, ziemia(vP, oko, przod, wysokoscGruntu), R); // FS, bez niej

## Próba

Kłąb pyłu wchodzi w ziemię i w mur. Jak ukryć cięcie, nie gasząc całego kłębu?

| Miara | zwykła wersja | ostre cięcie | zanik na 1 metrze, karta przysunięta | przepis bez tekstury głębi | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| błąd krycia względem prawdziwej bryły (% średnio na kłębach) | 12,2 | 4,9 | 8,7 | 2,8 | 2,7 | < 5 |
| ostrych szwów, których nie ma w prawdzie (na 1000 pikseli) | 24,2 | 13,3 | 15,5 | 1,9 | 1,4 | < 3 |
| odczytów głębi na piksel | 1 | 0 | 1 | 0 | 1 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-czastki-miekkie`. Ten sam zestaw dwunastu kłębów cztery razy. Prawdziwa bryła: kłęby przy murze pełne, a te przy ziemi mają okrągły dół. Dziś: dwa kłęby na murze są ciemne i prawie przezroczyste, a kłąb w cieniu ma prosty dół. Ostre cięcie: dół jak od linijki. Przepis: jak prawdziwa bryła, tylko dół kłębu w cieniu jest bardziej miękki.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zanikanie na stałym metrze przed sceną: błąd 9%, bo małe kłęby bledną w całości. Ostre cięcie: średni błąd mały, ale 13 szwów na tysiąc pikseli.

## Odbiór

- [ ] Żaden kłąb nie kończy się prostą kreską.
- [ ] Kłąb wciśnięty w mur jest tak samo gęsty jak wolny.
- [ ] Wersja bez głębi i z głębią dają na piasku ten sam obraz.

## Granice

Wzór zakłada, że kłąb jest mniej więcej kulą. Wersja bez tekstury głębi nie wie o murach i zakłada płaską ziemię pod kłębem; w próbie obie wypadły prawie tak samo, choć murów dotykało pięć kłębów z dwunastu, bo gęsty kłąb odcięty od tyłu wygląda tak samo jak cały. Kod przysuwania jest pisany dla głębi liniowej stołu prób, przy zwykłej macierzy trzeba go przeliczyć.

## Źródło

[Z] zwykła wersja → ostre cięcie → stały metr → przepis bez głębi → przepis: średni błąd krycia na kłębach 12,2 → 4,9 → 8,7 → 2,8 → 2,7%; ostrych szwów na 1000 pikseli 24 → 13 → 15 → 1,9 → 1,4; odczytów głębi 1 → 0 → 1 → 0 → 1. [K] Wysokość cząstki zamiast tekstury głębi: Versant, MIT.
