---
name: stworzenie-slad-w-terenie
description: "Ślad mówi, co tędy przeszło, w którą stronę i gdzie skoczyło: koryto z odciskiem każdego segmentu, przerwa na lot, wydłużony lej lądowania. Użyj, gdy za stworem lub pojazdem zostaje gładki rów, który mógłby zrobić ktokolwiek."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: rozgrywka, uroda
  sprawdzony: 2026-12-27
---

# Ślad w terenie

## Problem

Dzisiejszy rów jest równy jak wykopany koparką, a w miejscu skoku i lądowania leżą dwa jednakowe okrągłe kratery ze ścianami 65°.

## Przepis

1. Szerokość i głębokość koryta licz ze styku (`slStyk`): im wyżej oś ciała, tym węższy i płytszy ślad. W locie sam znika.
2. Koryto i wały weź z `piasek-bruzda-z-walami`, żeby piasek się zgadzał.
3. Odcisk segmentu rób z piły o okresie długości segmentu: koryto rozszerza się i pogłębia powoli, a potem urywa stromo. Stroma ścianka pokazuje kierunek.
4. W zakręcie wyższy wał daj po zewnętrznej (`skret`).
5. Lądowanie to jeden lej wydłużony wzdłuż lotu, z piaskiem wyrzuconym do przodu (`slLadowanie`). W miejscu odbicia krateru nie ma.
6. Zapisuj wiek śladu. Odciski segmentów znikają po pół minucie, samo koryto po kilku.

## Kod

float h = slad(d, z, wysokoscOsi, 4.6, skret, wiek) + slLadowanie(vec2(d, z - zLadowania), 4.6, sila, wiek);

## Próba

Czy ze śladu da się odczytać, co przeszło i w którą stronę?

| Miara | rów i okrągłe kratery (dziś) | gładkie koryto | przepis | Warunek |
|---|--:|--:|--:|---|
| rytm segmentów w jasności dna koryta (%) | 0,18 | 0,14 | 46,3 | > 5 |
| stoki z przodu i z tyłu odcisku różnią się (×) | 18,7 | 1 | 5 | > 1,6 |
| piasek w wałach wobec wyjętego (%) | 77,4 | 70 | 59,7 | > 55 |
| najstromsza ściana koryta (°) | 64,8 | 31,9 | 37,9 | < 38 |
| kadr inny niż dziś (%) | 0 | 13,3 | 15,1 |  |
| ślad w połowie skoku (powinien zniknąć) (%) | 0 | 0 | 2,8 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-slad-w-terenie`. Ten sam ślad ze skokiem widziany z góry. Dziś: prosty rów, przy skoku i lądowaniu postrzępione kratery. Gładkie koryto: czysto, ale nic nie mówi. Przepis: światło na ścianie układa się w równe łuki co segment, jak na śladzie gąsienicy, a w miejscu lotu piasek jest nietknięty.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Podłużne rysy na dnie: z góry wyglądały jak zadrapania na obrazie, nie jak ślad. Krater w miejscu odbicia: nic tam nie uderza, więc oko pyta, co wybuchło.

## Odbiór

- [ ] Osoba, która nie widziała stwora, wskaże kierunek jazdy.
- [ ] Miejsce lotu jest gładkie.
- [ ] Rytm odcisków zgadza się z długością segmentu na ciele.

## Granice

Odcisk potrzebuje tekstury śladu z krokiem co najwyżej pół metra, czyli takiej jak dzisiejsza, i zapisu drogi oraz wysokości osi. Gracz patrzy do przodu, więc ślad zobaczy przy spojrzeniu wstecz, na początku i w finale. W kamerze jazdy ważniejsza jest fala przed czołem.

## Źródło

[Z] rytm segmentów w jasności dna 0,18 → 0,14 → 46%; stok po jednej stronie odcisku 5 razy ostrzejszy niż po drugiej; w wałach leży 60% wyjętego piasku, reszta się zagęszcza; najstromsza ściana 65 → 32 → 38°; w połowie skoku zostaje 2,8% śladu.
