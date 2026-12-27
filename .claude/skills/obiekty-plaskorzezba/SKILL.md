---
name: obiekty-plaskorzezba
description: "Fryz z własną opowieścią świata, wykuty z prawdziwą głębią: cofnięte tło, wypukłe postacie, podcięty kontur. Sięgnij, gdy ściana ma coś opowiedzieć albo gdy ornament z tekstury znika w każdym świetle poza jednym."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Płaskorzeźba

## Problem

Rysunek na ścianie jest plakatem. Sama mapa normalnych działa tylko w bocznym słońcu, bo niczego nie zasłania i nie rzuca cienia.

## Przepis

1. Wymyśl własne znaki: 4–6 kształtów, które znaczą coś w tym świecie. Tu: czerw, jeździec, słońce, ludzie z laskami.
2. Rysuj je jako pola odległości 2D. Z nich wychodzą naraz: wysokość, kontur i maska.
3. Tło cofnij o 0,4 m na każde 6 m wysokości panelu. Postać ma być zaokrągloną wypukłością, a nie wyciętą płytą.
4. Kontur podetnij o połowę głębiej niż tło, w pasie kilku centymetrów. To on daje czarną linię w każdym świetle.
5. Dno zabarw ciemniej i cieplej, na poziomych krawędziach połóż kurz.
6. Uszkodzenia dawaj szumem o długości 1–2 m: jedna postać starta, reszta cała.
7. Z bliska użyj siatki z głębią, od 60 m tej samej mapy jako normalnych.

## Kod

`kod.mjs`: `fryz(x,y)`, `relief2(x,y,{gl,podc,zuz})`, `mapa(n,m)` (r,g nachylenie; b zacienienie; a wysokość), `plyta()` siatka z głębią.

## Próba

Czy scenę na ścianie da się przeczytać z drogi, w słońcu i w cieniu?

| Miara | narysowane na ścianie | sama mapa normalnych | przepis | Warunek |
|---|--:|--:|--:|---|
| kontrast znaku z tłem w bocznym słońcu (%) | 21,3 | 73,1 | 82 | > 45 |
| kontrast w najgorszym z trzech świateł (%) | 11,3 | 20,1 | 42,9 | > 12 |
| trójkątów | 96 | 96 | 153 600 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-plaskorzezba`. Trzy stopnie: szablon z farby, medalik, wykuta ściana. Dopiero w trzecim rama rzuca cień na scenę, a jeździec odkleja się od tła.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sama mapa normalnych z bliska: w bocznym słońcu 73% kontrastu, ale w najgorszym z trzech świateł już tylko 20%.

## Odbiór

- [ ] W bocznym słońcu kontrast znaku z tłem przekracza 45%, w najgorszym świetle 12%.
- [ ] Scenę da się streścić jednym zdaniem po trzech sekundach patrzenia.
- [ ] Znaki są własne: nie kopiują pisma ani symboli żywej religii.

## Granice

Siatka 150 tysięcy trójkątów to wersja do jednego ujęcia z bliska. W ruchu wystarczy mapa i płytka rama z cieniem.

## Źródło

Pomiar własny: boczne słońce 21 → 73 → 82%, najgorsze światło 11 → 20 → 43% [Z].
