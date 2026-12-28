---
name: teren-kraj-swiata
description: "Koniec siatki terenu, którego nie widać: na ostatniej piątej części zasięgu góry zapadają się do gruntu, a mgła domyka się dopiero tam. Sięgnij, gdy dalekie wzgórza kończą się pionową ścianą, gdy mgła zjada cały widok albo gdy zwiększasz zasięg tylko po to, żeby ukryć krawędź."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Kraj świata

## Problem

Grzbiet ucięty na końcu siatki kończy się na niebie uskokiem. Zwykła rada, czyli gęstsza mgła, uskoku nie usuwa, a zabiera ponad połowę rysunku na 2,4–5 km.

## Przepis

1. Wielkim formom daj mnożnik wysokości: 1 do 80% zasięgu, 0 na samym końcu. Liczy się go w shaderze wierzchołków z odległości od oka.
2. Zapadaj tylko wielkie wydmy. Grunt zostaje, bo i tak leży na linii horyzontu.
3. Zwykłą mgłę zostaw taką, jaka jest. Dopiero od 86% zasięgu domknij ją do pełnej.
4. Barwa mgły musi być barwą nieba tuż nad horyzontem, w tym samym kierunku.
5. Tablice trasy mają się kończyć za metą dalej, niż sięga wzrok. Poza nimi powtarzaj ostatnią wartość.
6. Nie zwiększaj zasięgu, żeby ukryć koniec: dwa razy dalej to cztery razy większa powierzchnia.

## Kod

h = grunt + zapad(odleglosc, uZasieg) * wielkie;      // shader wierzchołków
mgla = domknij(mgla, odleglosc, uZasieg);             // shader pikseli, po zwykłej mgle

## Próba

Czy widać miejsce, w którym kończy się teren?

| Miara | zwykła wersja | mgła dwa razy gęstsza | siatka dwa razy dalej | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| najostrzejszy uskok linii nieba na końcu terenu (1 = zbocze 45°) | 0,41 | 0,41 | 0 | 0,21 | < 0,6 |
| kontrast rysunku między 2,4 a 5 km (%) | 3,2 | 1,4 | 3,2 | 3,2 | > 3 |
| kontrast dalej niż 5 km (%) | 1,9 | 0,53 | 2 | 1,9 |  |
| zasięg siatki (km) | 7,2 | 7,2 | 14,3 | 7,2 | < 8 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-kraj-swiata`. To samo miejsce, 2400 m trasy. Po lewej teren ucięty na 7,2 km, w środku gęstsza mgła: dalekie wydmy między bocznymi zboczami prawie znikają. Po prawej przepis: tak wyraźny jak pierwszy, a najdalsza grań schodzi ku horyzontowi łagodnie. Różnica jest mała i widać ją głównie w ruchu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Mgła dwa razy gęstsza: uskok ten sam (0,41), a kontrast na 2,4–5 km spada z 3,2 do 1,4%. Siatka dwa razy dalej: najczyściej (0,00), ale za cztery razy większą powierzchnię. Zapadanie już od 72% zasięgu: zabierało najładniejszy daleki plan.

## Odbiór

- [ ] Na nagraniu z jazdy żadna góra nie kończy się pionowo.
- [ ] Zrzut z przepisem i bez niego różni się tylko w najdalszym planie.
- [ ] Barwa ostatniego piksela terenu i pierwszego piksela nieba jest taka sama.
- [ ] Przejazd przez start i metę nie pokazuje końca tablic.

## Granice

Przy łagodnych wydmach uskok i bez przepisu jest mały, więc zysk jest niewielki; duży robi się tam, gdzie na końcu zasięgu stoi wysoka góra w poprzek. Lecąca kamera z dużej wysokości zobaczy koniec mimo wszystko.

## Źródło

[Z] najostrzejszy uskok linii nieba na końcu terenu, 1 = zbocze 45° (dziś → gęstsza mgła → dwa razy dalej → przepis) 0,41 → 0,41 → 0,00 → 0,21; kontrast na 2,4–5 km 3,2 → 1,4 → 3,2 → 3,2%. [K] Osiem odbitych lustrzanie kopii terenu jako inny sposób na koniec mapy: webgl-dunes, Oleksandr i Dmytro Popov, MIT.
