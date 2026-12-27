---
name: menu-znak-gry
description: "Znak gry z trzech plam wziętych z najmocniejszego kadru: tło, piasek i czerwona peleryna, w pół kilobajta SVG. Sięgnij, gdy potrzebna jest ikona, znaczek na karcie przeglądarki albo znak obok nazwy."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Znak gry

## Problem

Cały zrzut ekranu wciśnięty w ikonę rozpoznaje się dopiero od 16 px, litera P od 20 px. Do tego zrzut waży 60 KB i nie działa w jednej barwie.

## Przepis

1. Znajdź w grze jeden kształt i jedną barwę, których nie ma nikt inny. Tu to czerwona peleryna na piasku.
2. Najpierw sprawdź ciasny kadr z gry. Jeśli wygrywa z rysunkiem, rysunek jest zły.
3. Sprowadź kadr do trzech plam: ciemne tło, jasny dół, jeden kształt w barwie zarezerwowanej dla postaci. Kształt ma zająć około jednej trzeciej pola.
4. Między głową a peleryną zostaw szczelinę, dzięki niej znak działa w jednej barwie.
5. Ten sam rysunek daj wszędzie: `ikona()` do karty przeglądarki, `znak()` obok nazwy, `jednobarwny()` do powiadomień.
6. Na końcu obejrzyj go w 16, 24 i 48 px na jasnym i ciemnym tle.

## Kod

document.head.insertAdjacentHTML('beforeend', `<link rel="icon" href="${ikona()}">`);

## Próba

Jaki znak poznasz kątem oka wśród innych ikon, gdy ma tylko kilkanaście pikseli?

| Miara | zwykła wersja | litera P | kadr na pelerynie | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| najmniejsza ikona rozpoznawana w 80% bez pomyłek (px CSS) | 16,3 | 20,3 | 11,7 | 11,7 | < 24 |
| to samo w jednej barwie na zdjęciu (px CSS) | 6,2 | 10,8 | 6,2 | 8,7 |  |
| waga ikony (B) | 60 270 | 2916 | 58 680 | 557 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-znak-gry`. Cztery rzędy: zmniejszony zrzut ekranu, litera P, ciasny kadr na pelerynie i narysowany znak, każdy w pięciu wielkościach od 72 do 16 px. Po prawej to samo w jednej barwie. Peleryna z przepisu jest czytelna nawet w 16 px.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Łuk grzbietu czerwia z kolcami: wyglądał jak koń z gwiazdą i wymagał 13,5 px. Postać jadąca na wzgórzu na bursztynowym tle: 15 px, bo tło miała takie jak inne ikony.

## Odbiór

- [ ] Znak ma najwyżej trzy plamy i czyta się go w 16 px.
- [ ] Wersja w jednej barwie nadal przypomina postać w pelerynie.
- [ ] Barwa szala jest ta sama co w grze.

## Granice

Próba mierzy rozpoznawanie kątem oka wśród dziewięciu innych ikon, a nie to, czy znak się podoba. Znak pokazuje postać, a nie czerwia: czerw w tej skali był mylony ze wzgórzem.

## Źródło

[Z] próg rozpoznania 16,3 → 20,3 → 11,7 → 11,7 px, waga 60 KB → 0,6 KB. [K] test zmrużonych oczu, najmniejszy rozmiar i sylwetka ikon: O. Younas, GDC 2018.
