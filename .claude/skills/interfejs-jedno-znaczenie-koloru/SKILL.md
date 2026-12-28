---
name: interfejs-jedno-znaczenie-koloru
description: "Słownik czterech barw, z których każda odpowiada na pytanie „co mam zrobić”: wiedz, weź, uważaj, uciekaj. Sięgnij, gdy nadajesz barwę czemuś w interfejsie albo efektom i gdy ta sama barwa znaczy dwie rzeczy."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-28
---

# Jedno znaczenie koloru

## Problem

Bursztyn znaczy dziś pięć rzeczy: zasób, nagrodę, wciśnięty przycisk, miejsce na trasie i polecenie. Z samej barwy, widzianej kątem oka, znaczenie da się odgadnąć w 64% spojrzeń, a zgadywanie daje 25%.

## Przepis

1. Barwa odpowiada na pytanie „co mam zrobić”, a nie „co to jest”. Cztery odpowiedzi wystarczą: `BARWY`.
2. Wiedz: kość `#f8ecd6`. Weź: bursztyn `#ffc02e`. Uważaj: `#ff3d14`. Uciekaj: `#2f7dff`.
3. Wciśnięty przycisk, polecenie i miejsce na trasie to „wiedz”, więc kość.
4. Czerwień szala `#c41f1c` należy do postaci. W interfejsie jej nie ma.
5. Style biorą barwy tylko ze zmiennych z `css`. Nowa barwa wymaga nowego znaczenia.
6. Przed wydaniem spisz użycia i zawołaj `klotnie(uzycia)`. Lista ma być pusta.

## Kod

styl.textContent = css; console.assert(klotnie([{ co: 'napisy', znaczenie: 'wiedz', barwa: BARWY.wiedz }, { co: 'bursztyn', znaczenie: 'wez', barwa: BARWY.wez }]).length === 0);

## Próba

Czy z samej barwy, widzianej kątem oka, wiadomo, co zrobić?

| Miara | zwykła wersja (jedna barwa akcentu) | dziś w grze | światła uliczne | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| znaczenie odgadnięte z samej barwy (25 = zgadywanie) (%) | 29,6 | 63,9 | 76,7 | 90,3 | > 88 |
| kłótnie: jedna barwa o dwóch znaczeniach albo dwie barwy jednego | 20 | 12 | 3 | 0 | < 1 |
| różne barwy w interfejsie | 2 | 8 | 6 | 4 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-jedno-znaczenie-koloru`. Cztery zestawy barw z podpisami użyć. Dziś w rzędzie „wiedz” stoi pięć barw, w tym trzy bursztynowe; w przepisie każdy rząd ma jedną.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna barwa akcentu do wszystkiego: 30%, czyli zgadywanie. Światła uliczne: 77%, bo żółte ostrzeżenie myli się z bursztynem. Jasny błękit pioruna `#8fc4ff`: w słońcu wygląda jak biały napis.

## Odbiór

- [ ] Na zrzucie z jazdy każda rzecz w barwie „weź” jest naprawdę do wzięcia.
- [ ] Lista kłótni jest pusta także dla ekranów menu.
- [ ] Barwy efektów (iskry, poświata) też pochodzą ze słownika.

## Granice

Barwy dobrane do nieba i piasku tej gry. Przy innym tle zrób przegląd od nowa. Najsłabiej wypadają oczy bez niebieskiego (78% w przeglądzie): im pomaga kształt z `interfejs-odroznianie-barw`.

## Źródło

[Z] znaczenie z samej barwy 30 → 64 (dziś) → 77 → 90%, kłótnie 20 → 12 → 3 → 0, barwy 2 → 8 → 6 → 4; przegląd 64 zestawów przy pięciu rodzajach światła. Po zmianie barw poprawiły się też pasek napięcia i punkty.
