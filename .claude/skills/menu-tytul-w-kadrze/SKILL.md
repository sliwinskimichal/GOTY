---
name: menu-tytul-w-kadrze
description: "Szuka w kadrze ekranu tytułowego spokojnego pola na napis: omija postać i przyciski, liczy kontrast z prawdziwego obrazu w kilku chwilach ruchu kamery i dobiera największe pismo. Sięgnij, gdy tytuł ma leżeć na scenie z gry, a nie na czarnej planszy."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Tytuł w kadrze

## Problem

Dzisiejszy napis ma 56 px, mieści się w nim 65% szerokości ekranu, a na jasnym niebie kontrast spada do 3,5. Napis na środku jest większy, ale zasłania 64% postaci.

## Przepis

1. Zmniejsz kilka klatek tej samej sceny do około 100 px szerokości i zamień na jasność względną. Bierz różne chwile, bo kamera się kołysze.
2. Podaj miejsca zakazane: prostokąt postaci z zapasem 14 px i pas przycisków.
3. Wywołaj `miejsce(kadry, { w, h, uklady, zakaz })` z dwoma układami: jedna linia i dwie linie. Szerokość napisu przy piśmie 1 px zmierz w przeglądarce.
4. Funkcja patrzy na najjaśniejsze miejsca pod napisem, a nie na średnią, i odrzuca pola, które wymagałyby przyciemnienia mocniejszego niż 42%.
5. Gdy przyciemnienie jest potrzebne, użyj szerokiego pasa w barwie sceny z miękkimi brzegami. Poświata wokół liter wygląda tanio.
6. Wynik policz raz przy składaniu gry, osobno dla ekranu pionowego i poziomego. W trakcie gry napis stoi.

## Kod

const z = miejsce(kadry, { w: 412, h: 915, uklady, zakaz: [[0, 680, 412, 915], postac] }); const { html, css } = tytul(z);

## Próba

Gdzie i jak duży ma być tytuł, żeby był czytelny na każdym kadrze, nawet w miniaturze zrzutu, i nie zasłaniał postaci?

| Miara | zwykła wersja | duży na środku | przepis | Warunek |
|---|--:|--:|--:|---|
| najgorszy kontrast na czterech kadrach i w kołysaniu (:1) | 3,5 | 1,4 | 5,4 | > 4,5 |
| najmniejsza miniatura telefonu, na której tytuł da się odczytać (px szerokości) | 49 | 36,3 | 44 | < 60 |
| zasłonięta postać (%) | 0 | 63,7 | 0,57 | < 1 |
| szerokość tytułu w pionowym kadrze (% ekranu) | 65,1 | 88 | 72,6 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-tytul-w-kadrze`. Od lewej: dzisiejszy tytuł, napis na środku i przepis na ekranie tytułowym, a potem to samo na jasnym finale. W przepisie pierwszy napis stoi w dwóch dużych liniach nad postacią, drugi schodzi pod nią, na ciemny grzbiet czerwia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Napis na środku: najlepiej czytelny w miniaturze, ale kontrast 1,4 i zasłonięta postać. Tytuł schowany w połowie za grzbietem burzy: model oka odczytywał go zawsze, także ucięty w połowie, więc próba niczego nie rozstrzygnęła.

## Odbiór

- [ ] Najgorszy kontrast liter w całym cyklu ruchu kamery wynosi co najmniej 4,5.
- [ ] Napis nie dotyka postaci ani przycisków na ekranie pionowym i poziomym.
- [ ] Na zrzucie zmniejszonym do 60 px szerokości da się odczytać tytuł.

## Granice

Funkcja nie ocenia, czy napis ładnie leży, tylko czy jest czytelny i duży. O wyborze między dwoma dobrymi polami decyduje oko. Sprawdzono cztery kadry jednej gry i jeden krój.

## Źródło

[Z] kontrast 3,5 → 1,4 → 5,4, najmniejsza czytelna miniatura 49 → 36 → 44 px, zasłonięta postać 0 → 64 → 0,6%. [K] tytuł jako pierwszy rozdział gry: Pears, „Setting the Tone: Main Menus are the Game”, 2016. [K] pole uwagi, margines 10% i najwyżej dwa kroje: O. Younas, „Art Direction for AAA UI”, GDC 2018.
