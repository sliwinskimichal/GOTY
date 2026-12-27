---
name: obiekty-luk-skalny
description: "Naturalny łuk skalny z cienkiej ściany z ławic: lekki zwornik, ciężkie i nierówne filary, otwór o zarysie odwróconego łańcucha. Sięgnij, gdy trasa ma przejść przez bramę skalną albo kadr potrzebuje ramy dla dalekiego celu."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Łuk skalny

## Problem

Prostopadłościan z wyciętym walcem wygląda jak brama z klocków: równe filary, płaski szczyt, idealne półkole.

## Przepis

1. Zacznij od cienkiej ściany z ławic (`skala` z `wydl` ok. 4), nie od bloku.
2. Otwór to odwrócony łańcuch: stromy u dołu, okrągły u góry. Tak układa się skała, w której zostaje tylko to, co jest ściskane.
3. Przesuń szczyt otworu o ok. 14% szerokości w bok i zrób jedno ramię szersze.
4. Zwornik ma mieć 0,35–0,7 grubości filaru.
5. Rozszerz otwór lejkowato ku obu licom. Twarde ławice niech wystają w świetle otworu.
6. Szczyt obniż po jednej stronie i pogryź szumem: żadnej prostej kreski na tle nieba.
7. Pod łuk wsyp osypisko (`obiekty-osypisko`), a w otwór wpisz następny cel gracza.

## Kod

`kod.mjs`: `luk({L,rozp,H,klucz,przes,gr,ziarno,spek})` → pole odległości.

## Próba

Czy łuk ma lekki zwornik na mocnych, nierównych filarach, a nie wygląda jak brama z klocków?

| Miara | klocek z dziurą | przepis | Warunek |
|---|--:|--:|---|
| grubość zwornika względem filaru (×) | 0,95 | 0,55 | < 0,7 |
| niesymetria otworu (%) | 1,5 | 29,9 | > 12 |
| proste odcinki szczytu (%) | 75,2 | 16,8 | < 45 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-luk-skalny`. Po lewej równa brama z płaskim szczytem. Po prawej poszarpana płetwa ze spękanymi ławicami i lekkim, krzywym zwornikiem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Blok minus walec: zwornik tak gruby jak filary (0,95), 75% szczytu to prosta kreska.

## Odbiór

- [ ] Zwornik cieńszy niż 0,7 filaru.
- [ ] Lewa i prawa połowa otworu różnią się co najmniej o 12%.
- [ ] W kadrze gracza przez otwór widać niebo i cel, nie następną ścianę.

## Granice

Siatka z oczkiem 0,26 m to ok. 200 tys. trójkątów: przed grą uprość ją i zrób daleką wersję.

## Źródło

Pomiar własny: zwornik 0,95 → 0,55 filaru, niesymetria 1,5% → 29,9% [Z]. Kształt od ściskania: badania nad łukami z piaskowca [S].
