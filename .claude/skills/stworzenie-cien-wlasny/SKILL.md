---
name: stworzenie-cien-wlasny
description: "Mapa cieni ułożona wzdłuż widocznego kawałka ciała, a nie wokół kamery: ostrzejszy cień łuski na łusce i mniejsza tekstura. Sięgnij, gdy główna postać wypełnia kadr, a jej drobne cienie są rozmyte, przeciekają albo mapa cieni za dużo waży."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Cień ciała na sobie

## Problem

Dzisiejsza mapa obejmuje koło o promieniu 62 m, z czego większość to pusty piasek. Na łuski zostaje piksel 12 cm.

## Przepis

1. Wyznacz kawałek ciała, który widzi kamera: od głowy do 36. metra, razem z jeźdźcem.
2. Obróć mapę tak, by dłuższy bok szedł wzdłuż ciała widzianego ze słońca (`dopasuj`). Wystarcza prostokąt 1024×384.
3. Do tej mapy rysuj tylko łuski, kolce, głowę i jeźdźca, tymi samymi zakresami co w `stworzenie-siatka-instancje`.
4. W świetle weź mniejszą z dwóch wartości: `cienCiala` dla pancerza i zwykłą mapę wokół kamery dla skał, łuków i burzy.
5. Odsuń odczyt wzdłuż normalnej o półtora piksela mapy, nie o stałą liczbę centymetrów.
6. Dużą mapę możesz teraz zmniejszyć o połowę: cienie na piasku zniosą grubszy piksel.

## Kod

const m = dopasuj(rama, promien, slonce); gl.uniformMatrix4fv(uCz, false, m.M); // w shaderze: c = min(cienM(p), cienCiala(p, N));

## Próba

Czy łuski rzucają na siebie cień tam, gdzie powinny, i ile to kosztuje?

| Miara | mapa wokół kamery, promień 62 m (dziś) | ta sama mapa i wzór na cień łuski | przepis | Warunek |
|---|--:|--:|--:|---|
| pancerz źle oświetlony, najgorsze z trzech świateł (%) | 5,4 | 13,1 | 1,5 | < 3 |
| średni błąd światła (%) | 7,9 | 11,8 | 3,1 | < 5 |
| piksel mapy cieni (cm) | 12,1 | 12,1 | 5 |  |
| rozmiar mapy (Mpx) | 1,1 | 1,1 | 0,39 | < 0,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-cien-wlasny`. Trzy zbliżenia grzbietu pod nisko świecące słońce. Dziś: przy nasadach łusek jaśniejsze plamy, jakby światło przeciekało. Wzór: cień ma dziwne, okrągłe granice. Przepis: ciemne, równe cienie u nasady każdej łuski, a czubki świecą na bursztynowo.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Cień liczony wzorem z miejsca na łusce i kierunku słońca: źle oświetlał 13% pancerza, dwa razy więcej niż gruba mapa, bo sąsiednie łuski mają różne wysokości.

## Odbiór

- [ ] Pod niskie słońce żadna nasada łuski nie świeci.
- [ ] Na zakręcie cień nie pełza po pancerzu.
- [ ] Jeździec rzuca cień na łuski, na których stoi.

## Granice

Wzorcem jest mapa z pikselem około 1 cm, nie śledzenie promieni. Mapa obraca się razem z ciałem, więc przy szybkim skręcie brzegi cieni mogą drżeć; tego próba nie sprawdza. Spojrzenie wstecz wymaga innego zakresu metrów.

## Źródło

[Z] pancerz źle oświetlony 5,4 → 13 → 1,5%; średni błąd światła 7,9 → 11,8 → 3,1%; piksel mapy 12,1 → 5,0 cm; rozmiar 1,05 → 0,39 megapiksela.
