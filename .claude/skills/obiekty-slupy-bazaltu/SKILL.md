---
name: obiekty-slupy-bazaltu
description: "Kępa bazaltowych słupów: nierówny plaster z wielokątów, wysokości schodzące stopniami, poprzeczne spękania. Sięgnij, gdy teren potrzebuje ciemnej skały wulkanicznej, naturalnych schodów albo przeszkody innej niż piaskowiec."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Słupy bazaltu

## Problem

Równe sześciokąty z losową wysokością wyglądają jak piszczałki organów, nie jak zastygła lawa.

## Przepis

1. Punkty z siatki sześciokątnej mocno rozrzuć (0,85 rozstawu) i dwa razy lekko wygładź. Wychodzą wielokąty o 5–7 bokach i różnym przekroju.
2. Zarys zbocza podaj funkcją 0…1. Dodaj do niego szeroki szum i zaokrąglij do stopni ok. 1,5 m.
3. Każdy słup przesuń losowo w pionie o ±17 cm. Co dwudziesty ułam niżej.
4. Rób tylko tę część boku, która wystaje ponad sąsiada: wychodzi ok. 26 trójkątów na słup.
5. Krawędź wierzchu zetnij fazką, bok opuść z przyciemnieniem ku dołowi.
6. Poprzeczne spękania rysuj w materiale co 1,7–3 m, na każdym słupie w innym miejscu.
7. Najniższe słupy zostaw jako bruk przysypany piaskiem.

## Kod

`kod.mjs`: `plaster`, `slupy({r,d,H,stopien,nier,ziarno,zarys})` → siatka z atrybutami, GLSL `BAZALT`.

## Próba

Czy słupy są nierówne w rzucie, a wysokości schodzą kępami, zamiast stać jak piszczałki organów?

| Miara | równy plaster, losowe wysokości | przepis | Warunek |
|---|--:|--:|---|
| podobieństwo wysokości sąsiadów (%) | 0,57 | 93,9 | > 65 |
| słupy o 5–7 bokach (%) | 100 | 96,3 | > 90 |
| zróżnicowanie przekroju (%) | 2,3e−13 | 17,4 | > 12 |
| trójkąty na słup | 16 | 25,9 | < 90 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-slupy-bazaltu`. Po lewej rząd rur różnej długości. Po prawej urwisko schodzące kępami do bruku z wielokątów.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Spękania w samej bryle: zostawiały szpary, przez które prześwitywał piasek. Wysokości z samego oddalenia od środka: wychodziła piramida.

## Odbiór

- [ ] Wysokości sąsiadów są podobne (co najmniej 65%).
- [ ] 90% słupów ma 5–7 boków, a przekroje różnią się o ponad 12%.
- [ ] Najwyżej 90 trójkątów na słup.

## Granice

Słupy stoją prawie pionowo. Wygięte wachlarze wymagają osobnego zapisu osi.

## Źródło

Pomiar własny: podobieństwo sąsiadów 1% → 93,9%, 25,9 trójkąta na słup [Z].
