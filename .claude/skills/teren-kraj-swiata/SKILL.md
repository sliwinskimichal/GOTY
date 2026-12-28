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

Grzbiet ucięty na końcu siatki kończy się na niebie pionowym uskokiem. Zwykła rada, czyli gęstsza mgła, uskoku nie usuwa, a zabiera ponad połowę rysunku na 2,4–5 km.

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
| najostrzejszy uskok linii nieba na końcu terenu (1 = zbocze 45°) | 0,96 | 0,96 | 0,28 | 0,44 | < 0,6 |
| kontrast rysunku między 2,4 a 5 km (%) | 4,1 | 1,6 | 4,1 | 4,1 | > 3 |
| kontrast dalej niż 5 km (%) | 2,4 | 0,54 | 2,2 | 2,3 |  |
| zasięg siatki (km) | 7,2 | 7,2 | 14,3 | 7,2 | < 8 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-kraj-swiata`. To samo miejsce, 2400 m trasy. Po lewej teren ucięty na 7,2 km: trochę na lewo od środka stoi jasna góra, która kończy się w powietrzu. W środku gęstsza mgła: ta sama góra, tylko wyblakła, a z nią całe tło. Po prawej przepis: góra schodzi łagodnie ku horyzontowi, reszta kadru bez zmian.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Mgła dwa razy gęstsza: uskok ten sam (0,96), a kontrast na 2,4–5 km spada z 4,1 do 1,6%. Siatka dwa razy dalej: najczyściej (0,28), ale za cztery razy większą powierzchnię. Zapadanie już od 72% zasięgu: zabierało najładniejszy daleki plan.

## Odbiór

- [ ] Na nagraniu z jazdy żadna góra nie kończy się pionowo.
- [ ] Zrzut z przepisem i bez niego różni się tylko w najdalszym planie.
- [ ] Barwa ostatniego piksela terenu i pierwszego piksela nieba jest taka sama.
- [ ] Przejazd przez start i metę nie pokazuje końca tablic.

## Granice

Przy grzbietach ukośnych do drogi uskok bez przepisu odpowiada zboczu 45°, więc bywa trudny do zauważenia; zysk jest większy tam, gdzie góra stoi w poprzek. Lecąca kamera z dużej wysokości zobaczy koniec mimo wszystko. Próg pomiaru dobrano po pierwszym biegu, przed oficjalną próbą.

## Źródło

[Z] najostrzejszy uskok linii nieba na końcu terenu (dziś → gęstsza mgła → dwa razy dalej → przepis) 0,96 → 0,96 → 0,28 → 0,44; kontrast na 2,4–5 km 4,1 → 1,6 → 4,1 → 4,1%. [K] Osiem odbitych lustrzanie kopii terenu jako inny sposób na koniec mapy: webgl-dunes, Oleksandr i Dmytro Popov, MIT.
