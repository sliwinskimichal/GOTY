---
name: dzwiek-dzwon-niestrojny
description: Dzwon z niestrojnych składowych, który po uderzeniu ciemnieje i faluje. Sięgnij, gdy potrzebny jest dzwon, gong, znajdźka w starym metalu albo znak, że coś ważnego się stało.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Dzwon

## Problem

Składowe równe wielokrotnościom, gasnące razem, brzmią jak organy.

## Przepis

1. Jedenaście składowych: 0,5; 1; 1,183; 1,506; 2; 2,514; 2,662; 3,011; 4,166; 5,433; 6,79 razy ton.
2. Im wyższa, tym krócej brzmi: od pełnego czasu do 5%.
3. Każda podwójna, rozstrojona o −0,09% i +0,11%. Stąd falowanie.
4. Najniższa składowa cicho (0,16), bo na telefonie i tak zniknie.

## Kod

`dzwon(Hz, sekundy, ziarno)` z [kod.mjs](kod.mjs).

## Próba

Czy dzwon ciemnieje po uderzeniu i faluje, zamiast grać równo jak organy?

| Miara | harmoniczne z tym samym wybrzmieniem | przepis | Warunek |
|---|--:|--:|---|
| jasność: chwila uderzenia do trzeciej sekundy (razy) | 1 | 1,8 | > 1,5 |
| falowanie wybrzmienia (dB) | 0,26 | 2,9 | > 0,8 |
| strata na telefonie (dB) | 6,2 | 5,5 | < 8 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-dzwon-niestrojny`.

## Odrzucone

Mocna składowa oktawę niżej i słabe górne: strata na telefonie 10,8 dB, a dzwon prawie nie ciemniał.

## Odbiór

- [ ] chwila uderzenia co najmniej 1,5 raza jaśniejsza niż trzecia sekunda
- [ ] strata na telefonie poniżej 8 dB

## Granice

Mała tercja 1,183 gryzie się z jasnym akordem durowym. Graj dzwon na tonice albo kwincie.

## Źródło

Proporcje składowych dzwonów kościelnych, podręcznikowe **[S]**. Pomiar własny **[Z]**.
