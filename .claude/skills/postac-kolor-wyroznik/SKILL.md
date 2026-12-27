---
name: postac-kolor-wyroznik
description: Jeden kolor zarezerwowany dla gracza, policzony z barw całej gry i sprawdzony w cieniu oraz dla osób nierozróżniających czerwieni i zieleni. Sięgnij, gdy wybierasz kolor szala, celu, znacznika lub drużyny albo gdy ważna rzecz ginie w kadrze.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Kolor gracza

## Problem

Ochrowy szal na pustyni znika (odstęp 0,8 od najbliższej barwy). Czerwień z dotychczasowej gry miała 3,5: widać ją, ale nie od razu.

## Przepis

1. Zbierz barwy z prawdziwych kadrów: 9–14 miejsc trasy, w każdym 8–10 głównych barw, kolor piasku i udział pyłu (`miejsce`).
2. Policz, jak kolor materiału wygląda w świetle i mgle każdego miejsca, i zmierz odległość do najbliższej barwy (`odstep`). Liczy się najgorsze miejsce, a nie średnia.
3. Przeszukaj wszystkie kolory (`szukaj`), z zakazem dla odcieni, które już coś znaczą.
4. Cel: ponad 7 w skali Oklab × 100. Karmin [.72, .028, .045] ma 7,9.
5. Dodaj jasny brzeg. W cieniu każda czerwień spada do 1–3, a różnica jasności szala i brzegu (24) zostaje.
6. Sprawdź oczy bez czerwieni i zieleni. Karmin spada tam do 0,7, więc w ustawieniach daj zamiennik: ultramaryna [.045, .030, .55] ma 8,5.
7. Zarezerwuj ten kolor: niczego innego w grze nim nie maluj.

## Kod

const w = odstep(WYROZNIK.szal, MIEJSCA.map((m) => miejsce(m))); // { zwykle, protan, deutan, najgorsze }

## Próba

Czy kolor zarezerwowany dla gracza odcina się od wszystkiego w każdym miejscu trasy?

| Miara | zwykła wersja | czerwień z dotychczasowej gry | przepis | Warunek |
|---|--:|--:|--:|---|
| odstęp od najbliższej barwy w najgorszym miejscu trasy (ΔE) | 0,8 | 3,5 | 7,9 | > 7 |
| to samo dla oczu bez czerwieni lub zieleni (ΔE) | 0,45 | 0,86 | 0,75 |  |
| po włączeniu zamiennika (ΔE) | 0,45 | 0,86 | 8,5 |  |
| różnica jasności szala i brzegu | 0 | 0 | 23,6 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-kolor-wyroznik`. Ten sam jeździec z szalem w ochrze, w starej czerwieni, w karminie z jasnym brzegiem i w ultramarynie. Ochra ginie w piasku, karmin i ultramaryna odcinają się od razu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Najdalej od wszystkiego leży fiolet #5118e0 (ponad 12 dla każdych oczu), ale nie pasuje do świata z lnu i piasku; został jako zamiennik w głębszej, niebieskiej odmianie. Szkarłat 7,4, magenta 7,7 i turkus 7,8 dają tyle co karmin i tak samo zawodzą przy ślepocie na czerwień. Biel 3,1.

## Odbiór

- [ ] Odstęp w najgorszym miejscu trasy jest większy od 7.
- [ ] Zamiennik ma ponad 7 dla trzech rodzajów oczu.
- [ ] Szal ma jasny brzeg o różnicy jasności ponad 20.
- [ ] Nic poza graczem nie ma tego koloru.

## Granice

Miara nie zna ruchu ani wielkości plamy, a falujący szal widać łatwiej niż nieruchomy. Po każdej zmianie palety miejsc policz od nowa.

## Źródło

[Z] najgorsze z 14 miejsc: 0,8 → 3,5 → 7,9. [S] macierze ślepoty barw: Machado i in. 2009. [K] jedna wielka plama koloru czyta się najlepiej z całej drużyny (Tracer): 80.lv.
