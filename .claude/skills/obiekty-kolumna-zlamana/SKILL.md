---
name: obiekty-kolumna-zlamana
description: "Złamana kolumna z bębnów: ukośny przełom, a reszta leży w kierunku upadku w kolejności, w jakiej stała. Sięgnij, gdy ruina ma ucięte kolumny, a brakującej połowy nigdzie nie widać."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Złamana kolumna

## Problem

Ucięty walec na podstawie to nie ruina, tylko niedokończony model. Połowa kamienia znikła bez śladu.

## Przepis

1. Zbuduj kolumnę z bębnów wysokości ok. 1,45 promienia. Żłobienia 12–16, trzon lekko zwężony ku górze.
2. Zostaw 40–60% wysokości. Ostatni stojący bęben zetnij ukośną, chropowatą płaszczyzną.
3. Wybierz jeden kierunek upadku. Resztę bębnów połóż w tej linii, każdy w odległości równej wysokości, na której stał.
4. Obróć je o kilkanaście stopni i zakop na 20–45% promienia. Bliższe leżą ciaśniej.
5. Głowica ląduje najdalej, przechylona. To ona mówi, że kolumna była cała.
6. Dosyp drobny gruz przy przełomie (`obiekty-gruz-rozsypany`).
7. Policz bilans: co najmniej 88% kamienia ma być w kadrze albo pod piaskiem z widocznym śladem.

## Kod

`kod.mjs`: `kolumna({H,r,zl,stoi,kier,ziarno,y})` → `{z, bilans, spadle}`.

## Próba

Czy złamana kolumna ma swoje brakujące kawałki tam, gdzie musiały upaść?

| Miara | ucięty walec | przepis | Warunek |
|---|--:|--:|---|
| kamień, który został w kadrze (%) | 49,2 | 93,8 | > 88 |
| skos przełomu (m) | 0 | 0,63 | > 0,4 |
| kolejność bębnów zgodna z upadkiem (%) | 0 | 100 | > 90 |
| trójkątów | 180 | 8132 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-kolumna-zlamana`. Po prawej wzrok sam przechodzi od przełomu po bębnach do głowicy. Upadek widać, choć nic się nie rusza.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Losowo rozsypane bębny: dużo kamieni, żadnej historii.

## Odbiór

- [ ] Kolejność leżących bębnów zgadza się z tym, jak stały.
- [ ] Przełom ma skos co najmniej 0,4 m.
- [ ] Bilans kamienia ponad 88%.

## Granice

Kolumna obalona pchnięciem u podstawy leży inaczej: bębny zostają w jednym kawałku trzonu.

## Źródło

Pomiar własny: kamień w kadrze 49% → 94%, kolejność 100% [Z].
