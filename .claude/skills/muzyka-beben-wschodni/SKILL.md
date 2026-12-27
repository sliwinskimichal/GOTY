---
name: muzyka-beben-wschodni
description: Rytmy bębna obręczowego z cichymi uderzeniami pomiędzy głośnymi i z przejściem co osiem taktów. Sięgnij, gdy potrzebny jest napęd dla jazdy, pościgu albo marszu.
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Bęben obręczowy

## Problem

Równe ósemki to metronom. Brakuje różnicy między mocnym a cichym i nie słychać, gdzie zaczyna się takt.

## Przepis

1. Trzy uderzenia: „dum” ze środka skóry (siła 1), „tek” z obręczy (0,72), „ka” ledwie słyszalne (0,2).
2. Rytm ajub do jazdy, maksum do drogi, saidi do siły.
3. 12% cichych uderzeń opuść losowo, siły zmieniaj o ±7%.
4. Co czwarty takt jedno uderzenie więcej, co ósmy krótkie przejście na ostatniej ćwierćnucie.

## Kod

`rytm('ajub', takty, los)` z [kod.mjs](kod.mjs). Brzmienie z `dzwiek-beben-blona`: `poz` 0,22 i 0,86.

## Próba

Czy rytm ma mocne i ciche uderzenia, wyraźny początek taktu i nie jest za każdym razem identyczny?

| Miara | równe ósemki | przepis | Warunek |
|---|--:|--:|---|
| różnica między mocnymi a cichymi (dB) | 0 | 14,3 | > 10 |
| siła początku taktu względem średniej (×) | 2 | 2,9 | > 1,8 |
| podobieństwo sąsiednich taktów (%) | 100 | 93 | < 98 |
| uderzenia na takt | 8 | 9,6 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-beben-wschodni`.

## Odrzucone

Te same uderzenia z jedną siłą.

## Odbiór

- [ ] ciche uderzenia o ponad 10 dB słabsze
- [ ] początek taktu co najmniej 1,8 raza mocniejszy od średniej

## Granice

Trzy znane wzory uproszczone do siatki szesnastek. Prawdziwa gra na bębnie ma więcej barw. Na telefonie „dum” wzmocnij przez `dzwiek-bas-na-telefonie`.

## Źródło

Rytmy ajub, maksum i saidi, powszechnie znane **[S]**. Pomiar własny **[Z]**.
