---
name: menu-ruch-w-menu
description: "Ruch na ekranie tytułowym, który zostawia wzrok przy postaci i przycisku: jedna rzecz rusza się szybko, kamera ledwo płynie, napisy stoją. Sięgnij, gdy menu jest martwe albo przeciwnie, wszystko na nim pulsuje i lata."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: uroda, szlif
  sprawdzony: 2026-12-28
---

# Ruch w menu

## Problem

Typowe ożywione menu ma pył przed napisami, pulsujący przycisk i kołyszący się tytuł. Poza postacią rusza się wtedy wyraźnie 31% ekranu, a samo pole tytułu dziesięć razy mocniej niż w przepisie.

## Przepis

1. Wybierz jedną rzecz, która rusza się szybko. U nas to czerwona peleryna.
2. Kamera krąży wokół postaci najwyżej ±0,1 radiana. Dalekie tło płynie wolniej niż 20 px na sekundę: `predkoscTla(t)`.
3. Złóż kołysanie z dwóch fal o niezgodnych okresach, żeby nie było widać powtórki: `kolysanie(t)`.
4. Napisy stoją. Nic nie lata przed nimi.
5. Przycisk stoi przez pierwsze 6 sekund. Potem bierze jeden oddech (4,5% większy, 0,9 s) co 9 sekund, dopóki gracz niczego nie dotknie.
6. Przy ograniczonym ruchu w systemie kamera i oddech stoją, tkanina może falować.

## Kod

const k = kolysanie(t, { mocno: spokoj ? 0 : 1 }); kamera.obroc(k.obrot); oddech.krok(t);

## Próba

Czy ekran tytułowy żyje, ale prowadzi wzrok do postaci i przycisku?

| Miara | zwykła wersja | obraz stoi, przycisk pulsuje | jak dziś | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| część ekranu poza postacią, która wyraźnie się rusza (%) | 31,2 | 1,6 | 0,95 | 0,19 | < 5 |
| najdłuższy bezruch (s) | 0 | 0 | 0 | 0 | < 1,5 |
| przycisk rusza się w pierwszych sześciu sekundach (s) | 5,8 | 5,8 | 0 | 0 | < 0,3 |
| ruch w polu tytułu (‰ jasności na klatkę) | 59,1 | 0 | 7,3 | 5,5 | < 10 |
| przycisk odzywa się, gdy gracz zwleka | 1 | 1 | 0 | 1 | > 0,5 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-ruch-w-menu`.

## Odrzucone

Obraz stojący z pulsującym przyciskiem: mało ruchu, ale wzrok ma jedno miejsce, a gra wygląda jak reklama. Pył przed kamerą: ruch na napisach.

## Odbiór

- [ ] Zmniejszony film z ekranu tytułowego: widać ruch postaci i nic więcej.
- [ ] Tytuł czyta się tak samo w każdej chwili kołysania.
- [ ] Przycisk rusza się dopiero, gdy ktoś zwleka.

## Granice

Dzisiejszy ekran tytułowy prawie to spełnia (0,95% ekranu). Nowe są tylko dwie fale i oddech przycisku. Kadr w próbie jest prawdziwy, a ruch złożony z niego. Czy oddech pomaga ludziom zacząć, nie sprawdzono.

## Źródło

[Z] ruch poza postacią 31 → 1,6 → 0,95 → 0,19% ekranu, ruch w polu tytułu 59 → 0 → 7,3 → 5,5 promila, przycisk w pierwszych 6 s 5,8 → 5,8 → 0 → 0 s.
