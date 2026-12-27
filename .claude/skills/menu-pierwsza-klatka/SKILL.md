---
name: menu-pierwsza-klatka
description: Gotowy obraz tytułu i napis zamieniony na ścieżkę stoją na początku pliku gry, przed krojami pisma i kodem, a potem bez przeskoku ustępują żywej scenie. Sięgnij, gdy gra w jednym pliku HTML zaczyna się od czarnego ekranu albo paska.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Pierwsza klatka

## Problem

W dzisiejszym pliku przed ekranem ładowania stoi 444 KB krojów pisma. Na słabym łączu przez 2,4 s nie widać nic, a pierwszy ładny obraz pojawia się po 8 do 11 s.

## Przepis

1. Upiecz obraz tytułu kamerą telefonu, ale z polem widzenia większym o 12% i w proporcji 7:10. Starczy na każdy ekran pionowy. Osobny zrób na poziomy.
2. Zapisz go jako WebP do 30 KB. Rozmyta miniatura przed nim nic nie daje, bo ostry i tak jest po 0,1 s.
3. Napis tytułu zamień na ścieżkę SVG funkcją `sciezka`: 2,5 KB zamiast 221 KB kroju. Kapitaliki z tabeli podmian są uwzględnione.
4. `poczatek()` składa pierwsze kilobajty pliku: krótki styl, obraz, napis. Kroje, dane i skrypty dopiero za nimi.
5. Gdy żywa scena ma pierwszą klatkę, `dopasuj()` ustawia obraz tak, żeby obie postacie stały w tym samym miejscu. Potem obraz znika w 0,45 s.
6. Do tej chwili zatrzymaj kołysanie kamery w fazie, w której obraz był upieczony.

## Kod

const k = dopasuj([820, 1180], POSTAC_Z_OBRAZU, [innerWidth, innerHeight], prostokatPostaci()); img.style = `width:${820 * k.s}px;height:auto;left:${k.x}px;top:${k.y}px`;

## Próba

Po ilu sekundach od otwarcia widać gotowy, ładny obraz i czy zamiana na żywą scenę jest niewidoczna?

| Miara | zwykła wersja | obraz w danych gry | przepis | Warunek |
|---|--:|--:|--:|---|
| obraz tytułowy na ekranie, łącze 10 Mb/s (s) | 8,4 | 0,68 | 0,11 | < 1 |
| to samo na słabym łączu 1,6 Mb/s (s) | 11,5 | 3,9 | 0,38 | < 2,5 |
| cokolwiek na ekranie, słabe łącze (s) | 2,4 | 2,4 | 0,38 |  |
| postać przeskakuje przy zamianie na żywą scenę (px CSS) | null | 44,5 | 0,076 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-pierwsza-klatka`. Dwa telefony, 360 × 640 i 430 × 932. Ramka przerywana to miejsce, w którym stoi postać w żywej scenie. Obraz wycięty na środku mija się z nią, dosunięty trafia dokładnie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Obraz wśród danych gry: 3,9 s na słabym łączu i postać przesunięta o 44 px. Osobna rozmyta wersja na start: niepotrzebna przy 27 KB.

## Odbiór

- [ ] Na łączu 1,6 Mb/s obraz i tytuł widać przed upływem pół sekundy.
- [ ] Przy zamianie na żywą scenę postać nie drgnie.
- [ ] W pliku nic cięższego niż 50 KB nie stoi przed obrazem.

## Granice

Mierzone z lokalnego serwera z ograniczonym łączem, bez czasu połączenia ze stroną claude.ai. Czas ładowania gry (7,8 s) pochodzi z komputera spowolnionego cztery razy, a nie z telefonu. Obraz trzeba piec od nowa po każdej zmianie tytułu.

## Źródło

[Z] obraz na ekranie po 8,4 → 0,7 → 0,11 s, na słabym łączu 11,5 → 3,9 → 0,38 s, przeskok postaci 44 → 0,1 px. [K] dwa megabajty na wolnym łączu to minuta, ekran ładowania jest pierwszą próbką wyglądu gry: Lovato, 2015.
