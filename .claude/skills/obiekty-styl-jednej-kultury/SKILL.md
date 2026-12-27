---
name: obiekty-styl-jednej-kultury
description: Zestaw kilku liczb i kształtów (pochylenie ścian, kształt otworów, zwieńczenie, ornament, rytm), z którego powstaje każda budowla jednego ludu. Sięgnij, gdy projektujesz drugą i kolejną budowlę, gdy świat wygląda na zlepek albo gdy ruiny mają opowiadać o dwóch epokach.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Styl jednej kultury

## Problem

Gdy każdą budowlę wymyśla się osobno, każda może być ładna, a razem nie tworzą miejsca. Różnice w obrębie „kultury” są wtedy takie same jak między kulturami (stosunek 1,1).

## Przepis

1. Opisz kulturę ośmioma polami w `KULTURY`: pochylenie ściany, kształt otworu, jego smukłość, zwieńczenie, pas ornamentu, rytm przęseł, wysokość warstwy, barwa akcentu.
2. Buduj tylko przez `new Architekt(kultura)`: `bryla, otwor, korona, pas`. Kto chce dodać nowy kształt, dodaje go do kultury, a nie do budowli.
3. Różnicuj przeznaczenie, a nie słownik: brama, wieża i hala mają inne obrysy (najbardziej podobna para różni się o 39%), ale ten sam łuk, tę samą krawędź na każdym uskoku i ten sam pas.
4. Jeden kształt niech będzie widoczny z najdalszej odległości: schodkowe blanki u młodszych, rogi u starszych. Znak rozpoznawczy noszą tylko szczyty, żeby nie spowszedniał.
5. Dwie kultury obok siebie opowiadają historię bez słów. Różnij je kilkoma polami naraz: starsi mają ściany pochylone pięć razy mocniej, trapezowe wejścia i czerwoną glinkę zamiast turkusu.
6. Zepsuty obiekt nadal przestrzega reguł. Ruina to budowla minus kamienie, a nie nowy pomysł.

## Kod

const A=new Architekt(KULTURY.starsi,7), g=A.bryla(0,0,0,6,5,14); A.korona(g); A.otwor(0,0,5,1.6); const M=A.z.gotowe({gy:0});

## Próba

Czy po samych kształtach widać, że trzy różne budowle postawił ten sam lud?

| Miara | każda budowla wymyślona osobno | ta sama budowla trzy razy | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica w obrębie kultury do różnicy między kulturami (×) | 1,1 | 0 | 0,61 | < 0,62 |
| najbardziej podobne obrysy w kulturze (% różnicy) | 50 | 0 | 39,4 | > 15 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-styl-jednej-kultury`. Trzy rzędy po trzy budowle. W górnym każda jest z innej bajki, w środkowym widać jeden lud od blanków i turkusowych pasów, w dolnym drugi, z rogami i skosem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ten sam materiał na różnych kształtach: spójny kolor, obca forma. Ta sama budowla trzy razy: zgodność idealna, ale to kopie, a nie miasto.

## Odbiór

- [ ] Rozkład kierunków skosów i łuków różni się w kulturze najwyżej w 62% tego, co między kulturami.
- [ ] Z samych czarnych obrysów da się powiedzieć, które budowle są z jednego ludu.
- [ ] Każda budowla w grze ma pole „kultura” i nie ma wyjątków.

## Granice

Miara patrzy na skosy i łuki z przodu. Kolor, ornament i zużycie oceniaj okiem. Dwie kultury na godzinę gry to dość, trzecia rozmywa obie.

## Źródło

[Z] próba na 6 budowlach i 12 losowych zestawach (przypadek nigdy nie zszedł poniżej 0,87, kultura ma 0,61). [K] cywilizację poznaje się po krótkiej liście powtarzanych znaków, jednym kierunku i małej bibliotece części: Scott Pearce, Warhammer 40K, 80.lv. [K] kształty niosą nastrój, prostokąt daje siłę, skos daje zagrożenie: Emilia Schatz, Naughty Dog, 80.lv.
