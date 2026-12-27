---
name: menu-ladowanie-szczere
description: Pasek ładowania, który pamięta czasy kroków z poprzedniego razu i płynie nawet wtedy, gdy kod gry stoi na kompilacji shaderów. Sięgnij, gdy wczytywanie trwa ponad dwie sekundy, a pasek skacze albo zatrzymuje się przed końcem.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Ładowanie, które nie kłamie

## Problem

Dzisiejszy pasek dochodzi do 97% w pierwszej trzeciej czasu, a potem stoi do 3,8 s. Gracze czytają taki bezruch jako zawieszenie.

## Przepis

1. Podziel wczytywanie na kilka nazwanych kroków i wołaj `krok(nazwa)` tuż przed pracą, a po nim `await oddech()`.
2. Pasek dostaje animację `transform` na cały przewidywany czas kroku. Prowadzi ją osobny wątek przeglądarki, więc płynie, choć kod jest zablokowany.
3. Długości kroków bierz z ostatniego wczytania na tym urządzeniu. Za pierwszym razem użyj typowych i przeskaluj je czasem kroków już zrobionych.
4. Gdy krok się przedłuża, pasek zwalnia na ostatnich 8% swojego odcinka, zamiast stanąć.
5. `koniec()` domyka pasek w 0,14 s i zapisuje czasy na następny raz.
6. Pasek pokazuj dopiero po około dwóch sekundach, na obrazie z `menu-pierwsza-klatka`. Bez porad i bez procentów.

## Kod

const p = new Pasek(el, { teren: 2000, ruiny: 750, czerw: 200, obraz: 2600 }, { pamiec: localStorage }); p.krok('teren'); await oddech(); await teren(); p.krok('ruiny');

## Próba

Skąd pasek ma wiedzieć, ile zostało, i co zrobić, żeby nie stał, gdy kod jest zablokowany?

| Miara | zwykła wersja | udawany postęp | przepis | Warunek |
|---|--:|--:|--:|---|
| średnie odstępstwo paska od prawdziwego upływu czasu (pkt proc.) | 18,5 | 16,3 | 2,2 | < 8 |
| najdłuższy bezruch paska (s) | 3,8 | 3,7 | 0,26 | < 0,6 |
| skok na samym końcu (pkt proc.) | 2,9 | 62,1 | 5,1 |  |
| odstępstwo przy pierwszym wczytaniu, bez pamięci (pkt proc.) | 18,5 | 16,3 | 9,5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-ladowanie-szczere`.

## Odrzucone

Udawany postęp z zegara: rusza się tylko wtedy, gdy kod nie pracuje, więc stoi tak samo długo, a na końcu przeskakuje 62 punkty.

## Odbiór

- [ ] W drugim uruchomieniu pasek ani razu nie stoi dłużej niż pół sekundy.
- [ ] Połowa paska przypada na połowę czasu, z błędem do 10 punktów.
- [ ] Wyczyszczenie pamięci przeglądarki nie psuje ładowania.

## Granice

Osiem zapisanych wczytań pochodzi z komputera z programową kartą graficzną, spowolnionego do sześciu razy. Na telefonie proporcje kroków będą inne, dlatego pamięć jest ważniejsza niż wartości domyślne. Przy pierwszym wczytaniu błąd wynosi 9,5 punktu.

## Źródło

[Z] odstępstwo 18,5 → 16,3 → 2,2 punktu, bezruch 3,8 → 3,7 → 0,26 s, wątek zablokowany na 1,5 s i 87 klatek paska w tym czasie. [K] wskaźnik postępu powyżej około 4 s, bez porad: „Game Design Rules: Loading Screens”, 2009. [K] pięć sekund bez reakcji i wszyscy testujący uznali grę za zawieszoną: „The Importance of a Loading Screen”, 2021.
