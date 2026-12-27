---
name: postac-kaptur-i-twarz
description: Głowa w kapturze bez modelowania twarzy, z ciemnym otworem, który pokazuje kierunek patrzenia, i goglami ożywającymi dopiero w zbliżeniu. Sięgnij, gdy twarz z kodu wygląda jak manekin albo gdy trzeba pokazać, dokąd patrzy bohater.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kaptur zamiast twarzy

## Problem

Gładka głowa z kodu wygląda jak manekin, a kierunku patrzenia nie widać pewnie nawet przy postaci wysokiej na 480 px.

## Przepis

1. Nie rób twarzy. Owiń głowę ciemną tkaniną i nałóż jasny kaptur z otworem od przodu.
2. Kierunek patrzenia niesie ciemny otwór w jasnej tkaninie. Otwór ma być jednolicie ciemny: wszystko, co w nim świeci, rozbija plamę.
3. Z daleka oprawa i szkła gogli są prawie czarne (`GOGLE` z `blisko=0`).
4. Od 300 px wysokości postaci szkła zaczynają odbijać niebo i słońce, od 600 px świecą w pełni (`zblizenie`). Odblask daje życie, którego nie ma twarz.
5. Fałdy kaptura prowadź wzdłuż brzegu otworu, wtedy go podkreślają.
6. W grze, gdy kamera stoi z tyłu, nie licz na głowę: jej kierunku nie widać poniżej 150 px. Skręt pokazuje tułów.

## Kod

gogle(int(e.z+.5), normalize(uC-pw), uS, uBlisko, m); // uBlisko = zblizenie(wysokość postaci w px CSS)

## Próba

Czy bez modelowania twarzy widać, dokąd patrzy postać, i to z dalszego planu?

| Miara | zwykła wersja | gogle zawsze z jasnym odblaskiem | przepis | Warunek |
|---|--:|--:|--:|---|
| najmniejsza postać, przy której widać kierunek patrzenia (px CSS) | 480 | 190 | 137 | < 200 |
| trafne odczytania przy 180 px (%) | 55,3 | 80 | 82 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-kaptur-i-twarz`. Goła głowa jak manekin, jasne gogle z daleka, przepis z daleka (sam cień w kapturze) i zbliżenie z odblaskiem słońca w szkłach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Gogle zawsze z jasnym odblaskiem: próg 190 px zamiast 137, bo dwa jasne punkty w otworze psują plamę. Goła głowa z nosem i oczodołami: nieczytelna nawet przy 480 px (dalej nie mierzono) i wygląda jak manekin.

## Odbiór

- [ ] Kierunek patrzenia z przodu widać przy postaci mniejszej niż 200 px CSS.
- [ ] Z daleka w otworze kaptura nie świeci żaden punkt.
- [ ] W zbliżeniu w szkłach widać niebo i słońce od właściwej strony.
- [ ] Przejście między tymi stanami jest płynne.

## Granice

Nie nadaje się do postaci, która mówi i pokazuje emocje twarzą. Pomiar dotyczy pięciu kierunków w zakresie ±60° i widoku z przodu.

## Źródło

[Z] najmniejsza postać z widocznym kierunkiem patrzenia: 480 → 190 → 137 px CSS. [K] postać bez twarzy opowiada się strojem i ekwipunkiem: Gereev, Outlaw, 80.lv. [K] odblask w oku ożywia postać: img2threejs.
