---
name: obiekty-osypisko
description: Stożek rumoszu pod ścianą skalną, z głazami ułożonymi według wielkości. Sięgnij, gdy ściana, łuk lub ruina styka się z piaskiem równą kreską i trzeba ukryć to miejsce czymś, co ma powód tam leżeć.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Osypisko pod ścianą

## Problem

Kamienie rozsypane po równo na stożku nie mówią, skąd spadły. Styk ściany z gruntem zostaje sztuczny.

## Przepis

1. Wierzchołek stożka postaw w żlebie, a nie w losowym miejscu przy ścianie.
2. Kąt u góry: 35–37°. U dołu łagodniej o ok. 5°, profil lekko wklęsły.
3. Kilka stożków łącz miękko. Obwód pofaluj o ±10%.
4. Im większy głaz, tym dalej się toczy: największe leżą przy końcu stożka i kawałek za nim.
5. Rozmiary losuj z prawa potęgowego: jeden wielki na kilkadziesiąt drobnych.
6. Każdy głaz zakop na 25–55% wysokości i pochyl zgodnie ze stokiem.
7. Między głazami daj drobny rumosz w materiale. Z bliska użyj `piasek-zwir-i-kamyki`.

## Kod

`kod.mjs`: `osypisko({zleby:[{x,z,H}],kat,wkl,n,ziarno,pas})` → `y(x,z)` i `glazy`; bryły bierz z `okruch` (`obiekty-gruz-rozsypany`).

## Próba

Czy osypisko ma kąt sypkiego kamienia, a duże głazy leżą na dole?

| Miara | kamienie wszędzie po równo | przepis | Warunek |
|---|--:|--:|---|
| zależność wielkości głazu od drogi w dół (%) | 0,4 | 69,4 | > 55 |
| odchyłka kąta górnej części od 36° (°) | 5,3 | 3,3 | < 4 |
| o ile łagodniejszy jest dół (°) | −3 | 4,9 | > 4 |
| głazy wiszące nad stokiem (%) | 100 | 0 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-osypisko`. Po lewej kopce posypane jednakowymi klockami. Po prawej wielkie bloki na dole, drobnica u góry i ściana, która naprawdę się sypie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stożek o kącie 45°: tak stromo sypki kamień nie leży.

## Odbiór

- [ ] Wielkość głazu rośnie z drogą w dół (zgodność co najmniej 55%).
- [ ] Górna część ma 32–40°.
- [ ] Żaden głaz nie wisi nad stokiem.

## Granice

Głazy nie są podparte fizycznie, tylko zakopane. Z bardzo bliska dołóż drobne przy ich podstawie.

## Źródło

Pomiar własny: zależność wielkości od drogi 0,4% → 70,9% [Z]. Kąt i sortowanie głazów: znana obserwacja z geologii stoków [S].
