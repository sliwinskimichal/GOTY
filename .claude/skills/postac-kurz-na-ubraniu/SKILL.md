---
name: postac-kurz-na-ubraniu
description: "Ubranie kurzy się w trakcie jazdy tam, gdzie piasek naprawdę by osiadł: na butach, od strony wiatru, w osłoniętych fałdach. Sięgnij, gdy postać po długiej drodze wygląda jak prosto ze sklepu albo gdy brud jest równym szumem."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: uroda, szlif
  sprawdzony: 2026-12-27
---

# Kurz na ubraniu

## Problem

Szum rozłożony po całej postaci myli się o 106%, a prosta zasada „im niżej, tym więcej” o 97%. Do tego jasny kurz łatwo rozjaśnia ciemny dół ubrania i postać przestaje być czytelna.

## Przepis

1. Policz opad raz, przy budowaniu gry (`opad`). Są trzy źródła: ziarna lecące nisko pod wiatr, drobny pył z góry w osłoniętych miejscach i sypanie spod nóg.
2. Policz go dla trzech póz tej samej siatki: jazdy, luzu i nurkowania. Zapisz średnią jako jeden bajt wierzchołka (`wypiek`). Bajt jedzie z siatką, więc działa w każdej pozie.
3. W grze zmieniaj tylko ilość: `zDrogi(metry)`. Kurz przybywa szybko na początku, a potem coraz wolniej.
4. Każdy materiał ma własne największe krycie (`KRYCIE`): skóra 0,90, metal 0,60, len 0,40, ciemna szata 0,22.
5. Ciemnemu dołowi daj najmniej. Przy kryciu 0,34 i mocniejszym narastaniu różnica jasności góry i dołu spadała z 0,42 do 0,26.
6. Kurz gasi połysk: szorstkość idzie do 1, a metal przestaje być metalem.
7. Drobna nierówność w shaderze (`fbm`) rozbija równą plamę.

## Kod

zakurz(vKurz, uIle, u, kryc, m.alb, m.szor, m.metal); // vKurz: bajt z wypiek(), uIle = zDrogi(metry)

## Próba

Czy kurz siada tam, gdzie naprawdę by osiadł, i nie zjada czytelności postaci?

| Miara | zwykła wersja | im niżej, tym więcej | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd rozkładu kurzu wobec średniej z całej trasy (%) | 106 | 97,3 | 16,3 | < 25 |
| różnica jasności góry i dołu na końcu trasy, z kamery gry | 0,38 | 0,34 | 0,36 | > 0,35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-kurz-na-ubraniu`. Postać z przodu i z kamery gry na starcie oraz po całej trasie w trzech wersjach. W przepisie buty, golenie i przednie części ud jaśnieją, a granatowy dół z tyłu dalej jest ciemny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Dopasowanie kurzu wzorem z wysokości, kierunku ściany i zagłębień: 63–67% błędu. Wypiek z jednej pozy: 30–38% w innych pozach, średnia z trzech póz jest lepsza.

## Odbiór

- [ ] Błąd rozkładu wobec średniej z całej trasy poniżej 25%.
- [ ] Na końcu trasy różnica jasności góry i dołu z kamery gry powyżej 0,35.
- [ ] Na starcie nie ma ani śladu kurzu.
- [ ] Zakurzona skóra i metal nie błyszczą.

## Granice

Wzorcem jest ten sam model opadu policzony dla siedmiu sytuacji (skręty, mocny ciąg, wiatr z boku), a nie zdjęcie prawdziwego podróżnika. Z kamery gry różnica jest mała: liczy się w zbliżeniach i na ekranie końcowym.

## Źródło

[Z] błąd rozkładu 106 → 97,3 → 16,3%, różnica jasności na końcu trasy 0,38 → 0,34 → 0,36 (bez kurzu 0,42).
