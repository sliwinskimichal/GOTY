---
name: postac-poziomy-szczegolu-postaci
description: "Lekka wersja postaci na daleki plan: 551 wierzchołków zamiast 8251, ten sam szkielet i te same pozy, a obrys rusza się o mniej niż piksel. Sięgnij, gdy w kadrze ma być kilka postaci, gdy postać widać tylko z daleka albo gdy mapa cienia rysuje pełny model."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: stabilnosc
  sprawdzony: 2026-12-27
---

# Lżejsza postać z daleka

## Problem

Zwykłe odchudzanie modelu z teksturą zatrzymuje się na 3187 wierzchołkach, bo szwy tekstury trzymają naroża płatów. Odchudzanie na siłę do 600 trójkątów zjada pelerynę, a zostawia klamry: obrys ucieka o 13–17 cm.

## Przepis

1. Daleka wersja nie używa tekstury. Kolor bierze z numeru materiału, a zacienienie z bajtu wierzchołka odczytanego raz z tekstury.
2. Sklej wierzchołki rozcięte szwami, ale tylko w obrębie jednej części ubioru (`bezSzwow`).
3. Policz, jaką częścią widocznej powierzchni jest każda część (`widoczne`). Poniżej 0,8% znika: klamry, rzemienie, gogle, szkła, owijki.
4. Każda część dostaje własny budżet trójkątów, według widocznej powierzchni do potęgi 0,62. Przy jednym wspólnym budżecie uparte klamry i zwoje zostawały, a znikały buty.
5. Zostaw to, po czym postać się poznaje, choć jest małe: hak z wagą 2, kaptur 1,3 (`wazne`). Gdy ręce mają się prostować, dopisz owijki nadgarstków, bo inaczej między dłonią a rękawem jest dziura.
6. Część, której nie da się odchudzić przez zwijanie krawędzi (zwinięty koc), dostaje siatkę z kratki. Robi to `dalsza`.
7. Wagi kości policz od nowa tą samą funkcją `wagi`. Szkielet, pozy i tkaniny zostają wspólne.
8. Włącz ją, gdy postać ma mniej niż 45 px CSS. Próg dla innego modelu poda `doIlu(błąd w metrach)`.

## Kod

const L = dalsza(M, 950, { wazne: { [nrHaka]: 2, [nrKaptura]: 1.3 } }); L.W3 = wagi(J, L);

## Próba

Ile wierzchołków potrzebuje postać z daleka, żeby nikt nie zauważył podmiany?

| Miara | z tą samą teksturą | bez tekstury, wszystkie części | przepis | Warunek |
|---|--:|--:|--:|---|
| wierzchołków, przy których obrys rusza się o mniej niż piksel (postać 45 px) | 3187 | 736 | 551 | < 650 |
| trójkątów | 2430 | 1383 | 948 |  |
| przesunięcie obrysu w najgorszej z trzech póz (px) | 1,2 | 0,98 | 0,98 | < 1 |
| piksele postaci, których jasność skacze przy podmianie (%) | 8,2 | 10,4 | 10,3 | < 15 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-poziomy-szczegolu-postaci`. Model do gry i trzy lżejsze wersje, z bliska i w wielkości 45 px. Wersja z teksturą ma czarne pęknięcia na szacie, wersja bez wyboru części gubi hak, przepis ma hak, okrągły kaptur i buty.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jeden wspólny budżet dla całej postaci z wagą 60 na haku: 565 wierzchołków, ale z przodu znikały buty. Jedna skóra zdjęta z pola całej postaci: 40–59 mm błędu, bo zlewają się nogi z szatą i znika drzewce. Mniej niż 800 trójkątów bez wyboru części: 36–47 mm.

## Odbiór

- [ ] Mniej niż 650 wierzchołków przy obrysie przesuniętym o mniej niż piksel w najgorszej pozie.
- [ ] Przy podmianie jasność skacze na mniej niż 15% pikseli postaci.
- [ ] Hak, broń albo ogon dalej widać.
- [ ] Podmiana przez rozproszenie z `obiekty-poziomy-szczegolu`, a nie w jednej klatce.

## Granice

Sprawdzone z kamery gry, od tyłu i z góry. Dla postaci oglądanej z bliska ta wersja jest za prosta: nie ma fałd ani twarzy. Szal liczony osobno trzeba uprościć osobno.

## Źródło

[Z] wierzchołków przy obrysie poniżej piksela: 3187 → 736 → 551; trójkątów 2430 → 1383 → 948; skok jasności 8,2 → 10,4 → 10,3% pikseli. Trzy pozy: jazda, nurkowanie, skręt. Odchudzanie: kwadryki Garlanda i Heckberta z `obiekty-uproszczenie-siatki`.
