---
name: animacja-zgniot-i-rozciagniecie
description: Zgniecenie i wydłużenie ciała w kierunku uderzenia bez utraty objętości i z poprawnym światłem, z granicami dla kamienia, postaci, olbrzyma i licznika. Sięgnij, gdy uderzenie jest „twarde jak plastik” albo gdy ktoś wpisał samo scale.y.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Zgniot i rozciągnięcie

## Problem

Samo `scale.y = 0.7` zabiera ciału 30% objętości. Popularna poprawka, czyli x i z większe o tyle, o ile maleje y, dodaje 43% i psuje światło o 37°.

## Przepis

1. Weź kierunek uderzenia, a nie oś świata: ziemia od dołu, ściana z boku, skos po lądowaniu na stoku.
2. Macierz: `macierz(os, s)`. Wzdłuż osi `s`, w poprzek `1/√s`, więc objętość zostaje ta sama.
3. Normalne obróć przez `doNormalnych(os, s)` i znormalizuj. Bez tego światło na zgniecionej głowie idzie obok.
4. Zginaj wokół punktu dotknięcia (`zegnij(p, M, stopa)`), nie wokół środka. Inaczej ciało wchodzi pod ziemię.
5. Ile wolno, mówi `GRANICE`: kamień 0, postać 3%, ciało olbrzyma 6%, licznik na ekranie 12%.
6. Czas i powrót daje `Zgniot`: pełna siła w klatce uderzenia, potem powrót z małym przestrzeleniem. Dla głowy czerwia to 5,5 px krawędzi i 0,37 s.
7. Kolizja się nie zgina. Zmienia się tylko to, co widać.

## Kod

const z = new Zgniot('ciało olbrzyma'); z.uderz(plan.s); const s = z.krok(dt); gl.uniform1f(uS, s); /* w shaderze: P = stopa + zgniot(os, s) * (P - stopa) */

## Próba

Jak zgnieść ciało przy uderzeniu, żeby nie traciło objętości i żeby światło na nim się zgadzało?

| Miara | skalowanie jednej osi | x i z rosną o tyle, o ile maleje y | przepis: 1/√s wzdłuż kierunku uderzenia | Warunek |
|---|--:|--:|--:|---|
| objętość ucieka (najgorszy z 12 przypadków) (%) | 30 | 42,9 | 5,6e−14 | < 0,5 |
| normalna obok prawdziwej (95% wierzchołków) (°) | 9,9 | 37,1 | 0,0000012 | < 1,5 |
| zgniot nie idzie w stronę uderzenia (%) | 6,5 | 18,2 | 2,2e−14 | < 0,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-zgniot-i-rozciagniecie`.

## Odrzucone

Skalowanie jednej osi świata: przy uderzeniu na skos odkształcenie idzie w złą stronę o 6%. Odwrotność na bokach: najgorsza z trzech, objętość rośnie o 43%.

## Odbiór

- [ ] Objętość siatki przed i po różni się o mniej niż 1%.
- [ ] Na zatrzymanej klatce nie widać gumy, a na filmie czuć miękkie uderzenie.
- [ ] Kamień i metal nie zmieniają kształtu wcale.

## Granice

Granice odkształceń są przyjęte z praktyki, nie zmierzone na ludziach. Kości postaci nie skaluj: silniki gubią się przy dzieciach kości, więc zgniot ciała rób pozą. Bryła w pudełku kolizji zostaje nietknięta.

## Źródło

[Z] ucieczka objętości 30 → 42,9 → 0%, normalna obok prawdziwej 9,9 → 37,1 → 0°, na 12 przypadkach (trzy osie, cztery siły). [K] zgniot tylko przez kilka klatek i przy stałej kolizji: C. Totten; kości lepiej nie skalować: J. Cooper.
