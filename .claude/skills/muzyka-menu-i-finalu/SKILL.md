---
name: muzyka-menu-i-finalu
description: "Dwa gotowe utwory z jednego motywu: ciche menu w pętli bez szwu i finał z pełną orkiestrą, oraz mały dyrygent do składania następnych. Sięgnij, gdy potrzebna jest muzyka na ekran tytułowy, zakończenie albo własny utwór z gotowych instrumentów."
disable-model-invocation: true
metadata:
  dziedzina: muzyka
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Muzyka menu i finału

## Problem

Jedna pętla wszędzie sprawia, że finał nie jest wydarzeniem, a jej złączenie słychać co kilkanaście sekund.

## Przepis

1. Menu: tempo 52, sam kamienny flet, dron i dwa szarpnięcia liny. −23 LUFS.
2. Pętla bez szwu: ogon każdej nuty zawijaj na początek, a pogłos licz na dwóch obiegach i zostaw drugi.
3. Finał: tempo 104, bęben saidi, serce, ostinato liny, chór z motywem dwa razy wolniej, na końcu dzwon. −16 LUFS.
4. Ten sam motyw w obu, więc gracz rozpoznaje go na końcu.
5. Bęben i serce przez `dzwiek-bas-na-telefonie`.

## Kod

`menu()`, `final()` i klasa `Partytura` z [kod.mjs](kod.mjs).

## Próba

Czy menu i finał to ten sam temat w dwóch różnych skalach, a pętla menu nie ma szwu?

| Miara | jedna pętla do wszystkiego | przepis | Warunek |
|---|--:|--:|---|
| finał głośniejszy od menu (LU) | 0 | 6,8 | > 5 |
| szew pętli menu (dB) | 27,6 | 1,3 | < 3 |
| zakres głośności menu (LU) | 1,2 | 5,2 | > 3 |
| strata finału na telefonie (LU) | 5,2 | 3,5 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba muzyka-menu-i-finalu`.

## Odrzucone

Finał ze zwykłym bębnem: na telefonie tracił 4,7 LU, po poprawce 3,5.

## Odbiór

- [ ] finał co najmniej 5 LU głośniejszy od menu
- [ ] złączenie pętli poniżej 3 dB
- [ ] ktoś posłuchał i nie mówi, że brzmi sztucznie

## Granice

Liczenie obu utworów trwa ok. 10 s, więc licz je w osobnym wątku albo zapisz do pliku. Brzmienia nie ocenił jeszcze żaden człowiek.

## Źródło

Pomiar własny **[Z]**.
