---
name: piasek-zanikanie-zmarszczek
description: Drobny wzór słabnie dokładnie o tyle, o ile uśredniłby go piksel, więc w oddali nie mrowi i nie urywa się na progu odległości. Sięgnij, gdy daleka powierzchnia migocze, mieni się prążkami albo widać granicę, za którą znika szczegół.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Zanikanie według piksela

## Problem

Zmarszczka mniejsza od piksela zamienia się w przypadkowe kropki. Wygaszanie od stałej odległości nie wie, pod jakim kątem patrzy kamera.

## Przepis

1. Policz ślad piksela na ziemi z promienia i normalnej (`sladPiksela`), nie z `dFdx`: na krawędziach wydm `dFdx` kłamie.
2. Gradient fazy fali pomnóż przez ten ślad. Wynik to liczba fal na piksel w poziomie i w pionie ekranu.
3. Osłabienie to `sin(πx) / πx` dla obu kierunków, a powyżej jednej fali na piksel zero.
4. Pomnóż przez nie nachylenie, cień w bruździe i wszystko, co ma tę samą skalę. Różnicę jasności oddaj przez `piasek-daleka-powierzchnia`.

## Kod

`zanikFali(ślad, gradientFazy)` i `sladPiksela(promień, normalna, odległość, kątPiksela)` z [kod.mjs](kod.mjs).

## Próba

Czy zmarszczki znikają w oddali tak, jak uśredniłoby je oko, bez mrowienia i bez utraty z bliska?

| Miara | bez zanikania | zanikanie od odległości 20–60 m | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd względem wzorca w oddali (%) | 40,4 | 29,3 | 11,4 | < 12 |
| siła zmarszczek z bliska względem wzorca (%) | 112 | 112 | 105 | > 90 |
| mrowienie w oddali (zmiana błędu między klatkami) (%) | 12,3 | 9,4 | 4,4 | < 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-zanikanie-zmarszczek`.

## Odrzucone

Próg od 20 do 60 m: błąd względem wzorca 29% zamiast 11%, mrowienie dwa razy większe.

## Odbiór

- [ ] błąd względem 144 próbek na piksel poniżej 12% w oddali
- [ ] z bliska zostaje co najmniej 90% siły zmarszczek

## Granice

Dotyczy wzorów okresowych. Dla szumu z wielu oktaw pomijaj oktawy krótsze niż dwa piksele.

## Źródło

Filtr pudełkowy fali to wzór podręcznikowy; pomysł osobnego zanikania każdej skali: tidewater (MIT) **[K]**. Liczby własne **[Z]**.
