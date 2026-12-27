---
name: stworzenie-segmenty
description: "Rytm pierścieni na długim ciele: zwężenie, grubszy kołnierz i ciemny fałd. Sięgnij, gdy z daleka nie widać, z czego składa się czerw, wąż lub ogon, albo gdy zgięcie wygląda jak wygięta guma."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Segmenty ciała

## Problem

Równa szachownica łusek z daleka zlewa się w gładką rurę. Kontrast w rytmie segmentów to 0,05%, a oko potrzebuje około 0,5%. Zgięcie rozkłada się na całą długość, więc nie widać, gdzie ciało pracuje.

## Przepis

1. Podziel ciało na odcinki po 7,4 m, po 6 rzędów łusek, 28 na obwodzie.
2. Tuż za kołnierzem zwęź ciało o 9%, potem rozszerzaj aż do +5% przy następnym (`promienSegmentu`).
3. Rzędy rosną ku kołnierzowi: długość z 2,2 do 3,1 kroku, grubość z 0,7 do 1,9 (`rzadSegmentu`). Ostatni rząd nachodzi na zwężenie.
4. Odcinki trzymaj sztywno w 85%, a zgięcie zbieraj w fałdach (`ramaSegmentu`). Widać wtedy, jak po jednej stronie szpary się otwierają, a po drugiej zamykają.
5. Fałd leży w cieniu kołnierza: zasłonięcie nieba 0,12, barwa ×0,40. Kołnierz trze o piasek, więc jego czubki są jaśniejsze (`SEGMENT`).
6. W fałdzie pokaż pomarszczoną skórę z piaskiem w bruzdach (`zmarszczki`, `skoraFaldu`).
7. Miejsce rzędu w segmencie zapisz w danych tarczy (`wSegmencie`). Przyda się przy falowaniu i starzeniu.

## Kod

const L = rozstaw({ dl, krok: krokSegmentu(), wokol: SEGM.wokol, rzad: rzadSegmentu() }).map((l) => wSegmencie(l));
const Q = L.map((l) => naCiele(l, ramaSegmentu(os, rama), promienSegmentu(promien)));

## Próba

Czy z daleka widać, z czego składa się ciało i gdzie się zgina?

| Miara | równa szachownica | sam kształt, bez malowania | przepis | Warunek |
|---|--:|--:|--:|---|
| kontrast rytmu segmentów ze 150 m, najgorsze z 4 świateł (%) | 0,052 | 0,66 | 1,3 | > 1 |
| ile razy silniejszy od innych okresów (×) | 0,4 | 2,6 | 5 | > 4 |
| rytm na obrysie grzbietu (px) | 0,057 | 0,74 | 0,74 | > 0,5 |
| część zgięcia skupiona w fałdach, łuk 45 m (%) | 28,4 | 89,2 | 89,2 | > 70 |
| tarcze przebite na łuku 45 m (%) | 0,23 | 4,4 | 4,4 | < 5 |
| tysięcy trójkątów na 60 m ciała | 83,5 | 83,5 | 83,5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-segmenty`. Po lewej równa szachownica: z bliska szyszka, ze 150 m gładka rura. Po prawej te same łuski z segmentami: kołnierz rzuca cień na fałd, a z daleka widać ząbkowany grzbiet i ciemne pierścienie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam kształt bez malowania. W słońcu wystarcza, ale pod światło rytm spada do 0,66%, bo cień kołnierza znika.

## Odbiór

- [ ] Ze 150 m widać pierścienie także pod światło i w cieniu (kontrast ponad 1%).
- [ ] Obrys grzbietu ma ten sam rytm co cienie.
- [ ] Ponad 70% zgięcia mieści się w fałdach.
- [ ] Na łuku o promieniu 45 m przebija mniej niż 5% tarcz.

## Granice

Przy łuku ciaśniejszym niż 45 m kołnierz po wewnętrznej stronie zaczyna wchodzić w następny segment. Próg widoczności 0,5% pochodzi z drugiej ręki.

## Źródło

[Z] kontrast rytmu ze 150 m, najgorsze z czterech świateł 0,05 → 0,66 → 1,3%; rytm na obrysie 0,06 → 0,74 px; część zgięcia w fałdach 28 → 89%; tarcze przebite 4,4%. [S] próg czułości oka na kontrast przy około 2 cyklach na stopień: 0,5%.
