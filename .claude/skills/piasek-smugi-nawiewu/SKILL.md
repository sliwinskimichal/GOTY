---
name: piasek-smugi-nawiewu
description: Wydłużone smugi świeżo nawianego piasku, które wygładzają zmarszczki i prawie nie zmieniają barwy. Sięgnij, gdy duża połać piasku jest zbyt jednolita, a dodane plamy koloru wyglądają jak brud.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Smugi nawiewu

## Problem

Plamy ciemniejszej barwy z szumu wyglądają jak rozlana woda. Prawdziwy piasek różni się fakturą, a nie kolorem.

## Przepis

1. Wzór rozciągnij pięciokrotnie wzdłuż wiatru i lekko powyginaj.
2. Smuga osłabia zmarszczki o 62%, wygładza połysk i rozjaśnia barwę tylko o 4,5%.
3. Pokrycie ok. 20%. Więcej i zmarszczki znikają z całego kadru.
4. W zagłębieniach smug jest więcej: podaj wklęsłość terenu.

## Kod

`smugi(p, wiatr, wklęsłość)` i `smugaNa(s)` z [kod.mjs](kod.mjs): jasność, siła zmarszczek, gładkość.

## Próba

Czy powierzchnię łamią smugi od wiatru, a nie kolorowe grochy?

| Miara | ciemniejsze plamy | przepis | Warunek |
|---|--:|--:|---|
| długość smugi względem szerokości (×) | 0,93 | 4,3 | > 2,2 |
| różnica jasności barwy (%) | 11,2 | 1,5 | < 3 |
| wygładzenie zmarszczek w smudze (%) | 0 | 62 | > 45 |
| pokrycie (%) | 34,8 | 22,2 | < 28 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-smugi-nawiewu`. Po lewej widać plamę, po prawej tylko to, że piasek miejscami jest gładszy. Tak ma być: smugi nie wolno zauważyć jako osobnego elementu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Osłabienie zmarszczek o 88% i pokrycie 31%: w próbie „cały piasek” pierwszy plan zrobił się pusty.

## Odbiór

- [ ] smuga co najmniej 2,2 raza dłuższa niż szersza
- [ ] jasność barwy zmienia się o mniej niż 3%
- [ ] pokrycie poniżej 28%

## Granice

Nie używaj na stoku zawietrznym, tam jest `piasek-osypywanie`.

## Źródło

Zasada „trzy materiały piasku” i barwa bez plam: 80.lv, rozdział 04 **[K]**. Liczby własne **[Z]**.
