---
name: interfejs-seria-i-mnoznik
description: Seria trafień jako gruby pasek, który z obu stron schodzi się do środka, a po utracie pęka na dwie części. Sięgnij, gdy gra ma mnożnik albo serię, a gracz nie wie, ile ma czasu ani kiedy ją stracił.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-28
---

# Seria i mnożnik

## Problem

Dziś mnożnik jest tylko w dopisku, który znika po .85 s. Zapas czasu serii da się odgadnąć w 41% prób, a jej koniec nie zostawia żadnego śladu.

## Przepis

1. Pokaż serię od drugiego ogniwa, u góry pośrodku, na niebie: tam tło jest najspokojniejsze.
2. Pasek 132 × 14 px kurczy się z obu stron do środka. Nie myli się wtedy z paskami, które mają początek i koniec.
3. Ostatnie 30% czasu bierze barwę ostrzeżenia i ciemną ramkę 6 px. Mnożnik stoi pod paskiem i służy tylko do patrzenia wprost.
4. Koniec serii: na .45 s pasek pęka na dwa jasne kawałki. W tej samej klatce `krok()` zwraca `'pekla'`: jeden dźwięk i jedno drgnięcie.
5. Zderzenie i koniec czasu wyglądają tak samo. Powód powie zderzenie.

## Kod

const s = new Seria(el); if (s.krok(m.chain, m.chainT / 4.2, dt) === 'pekla') dzwiek('pekla');

## Próba

Czy gracz wie, ile czasu zostało serii, i czy czuje, że ją stracił?

| Miara | zwykła wersja | dziś w grze (dopisek na 0,85 s) | pierścień w rogu | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| dobrze odczytany zapas czasu (dużo, połowa, zaraz koniec) (%) | 48,9 | 41,1 | 96,1 | 100 | > 95 |
| zauważona utrata serii (50 = zgadywanie) (%) | 85 | 50 | 93,3 | 100 | > 95 |
| odległość od środka wzroku (°) | 8,6 | 8,6 | 8,6 | 8,5 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-seria-i-mnoznik`. Cztery wersje w trzech chwilach: świeża seria, końcówka i utrata. Tylko w przepisie na trzecim kadrze coś widać: dwa jasne, odchylone kawałki paska.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pierścień w rogu: czas czytelny w 96%, ale utrata wygląda jak zwykłe zniknięcie. Sam napis „Seria ×1,5”: czasu nie pokazuje wcale.

## Odbiór

- [ ] Gracz zdąży ruszyć po następny cel, zanim seria zgaśnie.
- [ ] Utratę serii widać bez dźwięku.
- [ ] Pasek nie zasłania przeszkód ani komunikatów.

## Granice

Miejsce policzone na dziesięciu kadrach w pionie. Podziel je z komunikatami u góry: w jednej chwili tylko jedna z tych dwóch rzeczy.

## Źródło

[Z] odczytany zapas czasu 49 → 41 (dziś) → 96 (pierścień) → 100%, zauważona utrata 85 → 50 → 93 → 100%, odległość od środka wzroku 8,5°.
