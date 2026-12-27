---
name: obiekty-skala-warstwy
description: Skała osadowa zbudowana z ławic o różnej grubości i twardości, wspólnych dla całego świata. Sięgnij, gdy stawiasz ostańce, ściany kanionu albo cokoły skalne na pustyni i nie mają wyglądać jak pofalowany walec.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Skała z ławic

## Problem

Sinus albo szum rozciągnięty w poziomie daje równe fałdy bez ścian i półek. Oko odczytuje to jako plastelinę, nie jako skałę.

## Przepis

1. Ułóż jedną listę ławic dla całego świata (`lawice(ziarno)`): co druga twarda. Grubość twardych idzie z sześcianu losowej liczby, więc kilka jest masywnych, a większość cienka.
2. Od wierzchołka w dół licz promień: twarda ławica schodzi pionowo, miękka cofa się i schodzi skosem ok. 45°.
3. Rzut zbuduj z 5–7 płaskich ścian, nie z koła. Lekko go powyginaj szumem.
4. Pionowe filary (komórki bardzo rozciągnięte w górę) dodaj wspólne dla wszystkich ławic. Między nimi zostaw głębokie żleby.
5. Każdą ławicę potraktuj jak osobną płytę z własną krawędzią. Zaokrąglenie: najwyżej 0,3 m.
6. Drobną rzeźbę dodaj na końcu, do ok. 10 cm.
7. Barwę bierz z numeru ławicy: twarde rdzawe i ciemniejsze, miękkie jasne. Na pionowych ścianach dodaj ciemne zacieki.
8. Dwie skały obok siebie buduj z tej samej listy ławic, tylko z innym `ziarno`.

## Kod

`kod.mjs`: `lawice`, `profilSkaly`, `skala({L,H,R,ziarno,…})`, `odcienLawicy(L)`, GLSL `BARWA_WARSTW`.

## Próba

Czy skała ma pionowe ściany i półki o różnej grubości, zgodne z sąsiednią skałą, a nie równe fałdy?

| Miara | pofalowany walec | szum rozciągnięty w poziomie | przepis | Warunek |
|---|--:|--:|--:|---|
| powierzchnia będąca ścianą albo półką (%) | 18,7 | 38,6 | 82,5 | > 80 |
| powtarzalność w pionie (%) | 99,4 | 37 | 38,1 | < 45 |
| zgodność warstw w dwóch różnych skałach (%) | 54,2 | −40,7 | 95,7 | > 50 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-skala-warstwy`. Po lewej równe fałdy jak na śrubie. Po prawej masywna ławica na górze, cienkie i kruche w środku, gruby cokół i filary.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Szum rozciągnięty w poziomie: ścian i półek tylko 39%, a sąsiednie skały nie mają wspólnych warstw. Wersja bez filarów wyglądała jak piramida schodkowa.

## Odbiór

- [ ] Co najmniej 80% powierzchni to ściana albo półka.
- [ ] Układ nie powtarza się w pionie (najwyżej 45%).
- [ ] Dwie różne skały mają półki na tych samych wysokościach.

## Granice

To skała osadowa. Granit, lawa i bazalt potrzebują innego układu (`obiekty-slupy-bazaltu`).

## Źródło

Pomiar własny: ściany i półki 18,7% → 82,5%, zgodność warstw 95,7% [Z]. Skalowanie każdej warstwy osobno zamiast wypychania po normalnych: M. Skidmore, Gunfire Games, 80.lv [K].
