---
name: obiekty-kamien-trzyplaszczyznowy
description: Tekstura kamienia rzutowana z boków, bez rozwijania siatki, dwoma odczytami zamiast trzech. Sięgnij, gdy skała, posąg albo mur z kodu ma dostać rysunek kamienia, a tekstura smuży się na ścianach lub świeci z niewłaściwej strony.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Kamień z dwóch rzutów

## Problem

Rzut z góry rozmazuje się na ścianach w pionowe smugi. Zwykłe trzy rzuty kosztują trzy odczyty, tracą kontrast na stykach i odwracają wypukłości na części ścian.

## Przepis

1. Upiecz jedną płytkę RGBA: nachylenie w poziomie, nachylenie w pionie, wysokość, odcień. Wystarczy 256×256.
2. Z normalnej wybierz dwie najważniejsze osie i czytaj tylko dwa rzuty. Pochodne podaj wprost (`textureGrad`), inaczej na styku pojawią się kreski.
3. Na ścianach pionem tekstury jest zawsze wysokość świata. Warstwy leżą wtedy poziomo na każdej ścianie.
4. Wagi: `(|n| − 0,577) / 0,423`, do kwadratu, potem dodaj wysokość z płytki. Na styku wygrywa to, co wystaje.
5. Nachylenie zamień na kierunek w świecie i dopiero wtedy przechyl nim normalną (`pochyl`). Znaki zgadzają się same.
6. Rozmiar płytki licz w metrach: skała 4–5 m, blok 2–3 m, okruch poniżej 1 m.

## Kod

`kod.mjs`: `plytka(n, ziarno)` → dane RGBA, GLSL `DWIE`: `Kam dwie(sampler2D, vec3 p, vec3 n)`, `pochyl(N, k.G, siła)`.

## Próba

Czy tekstura z boków nie rozmazuje się, trzyma warstwy poziomo i świeci od właściwej strony?

| Miara | rzut z góry | trzy rzuty, zwykłe wagi | przepis | Warunek |
|---|--:|--:|--:|---|
| zgodność cieni z wypukłościami na ścianach (%) | 72,3 | 48,8 | 92,8 | > 80 |
| kontrast na stykach względem środka ściany (%) | 120 | 73 | 102 | > 80 |
| przewaga poziomych warstw na gorszej ze ścian (×) | 0,038 | 0,42 | 1,3 | > 1,2 |
| odczytów tekstury | 1 | 3 | 2 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-kamien-trzyplaszczyznowy`. Po lewej pionowe smugi, w środku lekko rozmyte styki, po prawej czytelne poziome warstewki i wżery.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zwykłe trzy rzuty z wagami |n|: kontrast na stykach spada do 73%, a na części ścian warstwy stoją pionowo.

## Odbiór

- [ ] Cienie na ścianach zgadzają się z wypukłościami co najmniej w 80%.
- [ ] Kontrast na stykach to co najmniej 80% kontrastu w środku ściany.
- [ ] Dwa odczyty na piksel.

## Granice

Przy kącie dokładnie 45° we wszystkich osiach trzeci rzut byłby lepszy. Na skale tego nie widać, na gładkiej kuli tak.

## Źródło

Pomiar własny: zgodność cieni 72% → 92,8%, styki 73% → 102%, 3 → 2 odczyty [Z]. Wybór dwóch osi: Inigo Quilez, „Biplanar mapping” [K]. Wagi z wysokości i poziome warstwy: zmiana własna [Z].
