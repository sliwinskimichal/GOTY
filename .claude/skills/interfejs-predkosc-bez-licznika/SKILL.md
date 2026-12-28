---
name: interfejs-predkosc-bez-licznika
description: "Wzór ziemi, po którym widać prędkość bez licznika: nieregularne łachy i kamyki zamiast równych zmarszczek. Sięgnij, gdy jazda wydaje się wolna albo grunt migocze i „stoi” przy dużej prędkości."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: uroda, szlif
  sprawdzony: 2026-12-28
---

# Prędkość bez licznika

## Problem

Przy 60 m/s piasek przeskakuje o metr na klatkę. Równe zmarszczki co .55 m łączą się wtedy oku z sąsiednimi i prawdziwy ruch widać tylko na 16% gruntu. Mocniejsze zmarszczki nic nie dają.

## Przepis

1. Na barwę gruntu nałóż `ruch(p, k)`: miękkie łachy ciemniejsze o 13% i rozrzucone kamyki ciemniejsze o 22%.
2. Rozmiar `k = rozmiar(v)`, czyli droga w 1/60 s przy zwykłej prędkości poziomu. Stały: zmieniany w trakcie jazdy pływałby po ziemi.
3. Wzory równe (zmarszczki, płyty, deski) wygaszaj, gdy na klatkę przypada więcej niż ćwierć ich okresu: `regularne(v, okres)`.
4. Kontrast poniżej 8% przestaje działać. Lepsza słabsza plama wszędzie niż mocna co kilka metrów.
5. Licznik km/h wyrzuć z ekranu. Zostaw go na ekran wyniku.

## Kod

barwa *= ruch(pw.xz, 1.); // k = 1 m przy 60 m/s; po WZORY i GLSL

## Próba

W jakiej części gruntu przed czerwiem oko widzi prawdziwy ruch, a nie migotanie?

| Miara | zwykła wersja | mocniejsze zmarszczki | duże łachy co 9 m | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| okienka gruntu z prawdziwym ruchem przy 60 m/s i 60 klatkach (%) | 16,4 | 15,6 | 46,1 | 92,5 | > 80 |
| to samo przy 30 klatkach (%) | 10,7 | 10,9 | 34,4 | 88,3 | > 70 |
| widziana część prawdziwej prędkości przy 80 m/s | 0,54 | 0,64 | 0,71 | 0,99 | > 0,9 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-predkosc-bez-licznika`. Ten sam grunt w czterech wersjach. Zwykły jest gładki z równą falą, w przepisie widać drobne ciemne kamyki i miękkie łachy aż po horyzont.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Duże łachy co 9 m, pierwszy pomysł: ruch widoczny na 46% gruntu. Ostre plamy bez zmiękczenia: 90%, ale piasek wygląda jak moro. Kontrast 5%: 66%.

## Odbiór

- [ ] Na nagraniu bez dźwięku i licznika widać różnicę między 45 a 75 m/s.
- [ ] Grunt nie „stoi” i nie płynie wstecz przy 30 klatkach na sekundę.
- [ ] Wzór trzyma się ziemi, gdy kamera zwalnia.

## Granice

Ruch liczony dopasowaniem okienek między dwiema klatkami, na płaskim gruncie z kamery gry. Jedno wywołanie to osiem odczytów szumu; w grze upiecz je w teksturze. Szersze pole widzenia i smugi wiatru to osobne elementy.

## Źródło

[Z] okienka gruntu z prawdziwym ruchem przy 60 klatkach 16 → 16 → 46 → 93%, przy 30 klatkach 11 → 11 → 34 → 88%, widziana część prędkości przy 80 m/s .54 → .64 → .71 → .99.
