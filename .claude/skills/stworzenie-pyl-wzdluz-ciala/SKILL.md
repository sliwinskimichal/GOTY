---
name: stworzenie-pyl-wzdluz-ciala
description: "Pył tylko tam, gdzie ciało trze o piasek: przy głowie i po zewnętrznej stronie zakrętu, nigdy na bohaterze i z twardym budżetem krycia. Sięgnij, gdy pył zasłania modele, pożera klatkę na telefonie albo leci po równo z każdej strony."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Pył wzdłuż ciała

## Problem

Dziś kłęby sypią się po równo z obu stron, zakrywają 40% kadru, w tym łuski, na które poszła praca, i przy najwyższej jakości kosztują osiem pełnych ekranów rysowania (przy najniższej około dwóch).

## Przepis

1. Źródło licz ze styku, prędkości i nacisku (`zrodlo`). Nacisk w zakręcie to krzywizna toru: pył idzie na zewnątrz.
2. Najmocniej pyli przy głowie, dalej falami co 44 m, tam gdzie ciało grubieje.
3. Nie syp tam, gdzie kłąb zaraz przeleci przez kamerę (`warto`). Świat ucieka 46 m/s, więc kłąb spod głowy dogania kamerę w pół sekundy.
4. Krycie wygaś w promieniu 90 px od jeźdźca i bliżej niż 11 m od kamery (`przejrzyj`).
5. Sumuj pola kłębów na ekranie i co klatkę podawaj sumę do `Budzet`. Zwraca mnożnik tempa sypania.
6. Zanim dodasz kłęby, sprawdź, czy widać je na tym tle. Jasny pył na jasnym piasku ginie, widać go na cieniu i na pancerzu.

## Kod

const q = zrodlo(d, bok, stan), n = q ? q.ile * dt * k * warto(d, 32) : 0; k = budzet.krok(sumaPol, dt);

## Próba

Czy pył pokazuje, gdzie ciało naprawdę trze o piasek, i czy nie zasłania gry?

| Miara | po równo z obu stron (dziś) | bez pyłu | przepis | Warunek |
|---|--:|--:|--:|---|
| w zakręcie więcej pyłu po zewnętrznej stronie (pkt %) | 12,8 | 0 | 72,7 | > 40 |
| jeździec zasłonięty pyłem w gorszych klatkach (%) | 9 | 0 | 0,18 | < 8 |
| suma kłębów na ekranie w gorszych klatkach (ekranów) | 8,4 | 0 | 1,3 | < 1,5 |
| kadr pokryty pyłem (%) | 40,3 | 0 | 14,8 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-pyl-wzdluz-ciala`. Zakręt z kamery gry. Dziś: dolna połowa kadru w mlecznej mgle, łuski po obu bokach zatarte. Przepis: pancerz czysty aż po dolną krawędź, po lewej, zewnętrznej stronie cienka smuga pyłu u podstawy ciała.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pył do samej kamery: połowa budżetu szła na kilka kłębów tuż przed obiektywem. Mnożnik liczony wprost z przekroczenia: zatrzymywał się w połowie drogi i suma zostawała o 70% za duża.

## Odbiór

- [ ] W zakręcie widać, na którą stronę ciało napiera.
- [ ] Jeździec i trzy najbliższe rzędy łusek są czyste.
- [ ] Suma kłębów na najsłabszym telefonie nie przekracza półtora ekranu.

## Granice

Próba liczy pole kwadratu, w którym leży kłąb, czyli górną granicę kosztu. Smuga jest delikatna; mocny pył zostaw na lądowanie, ryk i uderzenie. W burzy podnieś krycie, nie liczbę kłębów.

## Źródło

[Z] przewaga strony zewnętrznej 13 → 73 punkty procentowe; jeździec zasłonięty w gorszych klatkach 9 → 0,2%; suma kłębów 8,4 → 1,3 ekranu; kadr pod pyłem 40 → 15%.
