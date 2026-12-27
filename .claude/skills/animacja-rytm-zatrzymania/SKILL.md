---
name: animacja-rytm-zatrzymania
description: Zatrzymanie świata na uderzeniu w dwóch krokach, 65 ms prawie bezruchu i 240 ms rozpędzania, które słabnie w serii i omija drobne uderzenia. Sięgnij, gdy rozbicie wieży nie robi wrażenia albo gdy częste zatrzymania czuć jak zacinanie.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Rytm zatrzymania

## Problem

Bez zatrzymania czerw w 80 ms po zderzeniu jest już 6,3 m dalej i nikt nie widzi momentu trafienia. Stałe zatrzymanie przy każdym uderzeniu daje cztery razy na minutę dwa zacięcia w pół sekundy.

## Przepis

1. Daj każdej rzeczy siłę 0…1 z tego, czym jest: kolumna 0,3, mur 0,5, wieża 0,6, kolos 1. Siła poniżej 0,3 nie zatrzymuje.
2. W klatce trafienia `uderz(sila)`. Tempo świata spada do 5% na 33–65 ms, a potem rośnie do pełnego przez 130–240 ms.
3. Rząd uderzeń męczy: każde następne w ciągu dwóch sekund jest słabsze i krótsze. Pilnuje tego `zm` w środku klasy.
4. Na zwolnionym czasie jadą czerw, gruz, piasek i kamera za czerwiem. Dźwięk, wstrząs kamery, wibracja i interfejs jadą na prawdziwym.
5. Jedną przerysowaną klatkę (`animacja-zgniot-i-rozciagniecie`) pokaż na początku bezruchu. Wtedy jest na nią czas.
6. Palec działa także w bezruchu: czytaj go co klatkę i zastosuj, gdy świat ruszy.

## Kod

const z = new Zatrzymanie(); if (trafil) z.uderz(SILA[rzecz.k]); const dtSwiata = dt * z.krok(dt); sim.step(dtSwiata); wstrzas.krok(dt);

## Próba

Jak zatrzymać świat na uderzeniu, żeby było czuć siłę, a nie zacięcie?

| Miara | bez zatrzymania, jak dziś | stałe 100 ms przy każdym uderzeniu | przepis: dwa kroki i zmęczenie | Warunek |
|---|--:|--:|--:|---|
| świat ucieka spod uderzenia w pierwszych 80 ms (mocne uderzenia) (m) | 6,3 | 0 | 0,69 | < 1,5 |
| zatrzymania jedno po drugim w pół sekundy (/min) | 0 | 3,7 | 0 | < 0,5 |
| skok tempa w jednej klatce przy powrocie (%) | 0 | 100 | 21,9 | < 25 |
| czas oddany na zatrzymania (s/min) | 0 | 1,2 | 0,91 | < 2 |
| najdłuższy bezruch (ms) | 0 | 100 | 100 | < 120 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-rytm-zatrzymania`.

## Odrzucone

Stałe 100 ms: w chwili powrotu tempo skacze o 100% w jednej klatce, a szereg jedenastu kolumn zamienia się w pokaz slajdów.

## Odbiór

- [ ] Klatkę trafienia w wieżę da się opisać po obejrzeniu filmu raz.
- [ ] Przejazd przez rząd kolumn płynie bez szarpania.
- [ ] Czas oddany na zatrzymania nie przekracza sekundy na minutę.

## Granice

Siły rzeczy są ustalone ręcznie. Próba liczy obraz i rytm, a nie odczucie siły, które oceni dopiero człowiek. Tempo świata zmienia wynik przejazdu, jeśli symulacja liczy krokiem zmiennym, więc podawaj jej więcej lub mniej stałych kroków.

## Źródło

[Z] 41 rozbić z czterech odcinków przejazdu: świat ucieka o 6,3 → 0 → 0,69 m, zatrzymania jedno po drugim 0 → 3,7 → 0 na minutę, skok tempa 0 → 100 → 22%, czas oddany 0 → 1,2 → 0,9 s na minutę. [K] jedna karykaturalna klatka na uderzenie, i tylko jedna: D. Bleja (Spryke).
