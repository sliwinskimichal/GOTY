---
name: piasek-spekana-glina
description: "Wyschnięte, spękane dno z dużymi płytami, drobniejszą siatką w części z nich i podwiniętymi brzegami. Sięgnij, gdy potrzebujesz odpoczynku od piasku: dna doliny, wyschniętego jeziora, brzegu oazy."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Spękana glina

## Problem

Zwykłe komórki Woronoja są podobnej wielkości, a szerokość szczelin zależy od przypadku. Wychodzi szkło w witrażu.

## Przepis

1. Odległość do krawędzi licz dokładnie (do symetralnej między punktami), nie jako różnicę F2 − F1.
2. Płyty ok. 95 cm. Szczelina 0,7–1,8 cm, szersza w węzłach.
3. Drugie pęknięcia (27 cm) tylko w 58% płyt, trzy razy cieńsze, znikają przy głównej szczelinie.
4. Brzeg płyty podnieś o 13 mm na ostatnich 5 cm. To ten detal łapie światło.
5. Płyty różnią się odcieniem o 9%, a dno szczeliny jest ciemne i ma 5,5 cm głębokości.

## Kod

`glina(p)` z [kod.mjs](kod.mjs) zwraca wysokość, maskę pęknięcia i odcień płyty.

## Próba

Czy glina pęka na płyty różnej wielkości z podwiniętymi brzegami, a nie na równe komórki?

| Miara | zwykłe komórki Woronoja | przepis | Warunek |
|---|--:|--:|---|
| duże płyty względem małych (powierzchnia) (×) | 5,7 | 52,5 | > 6 |
| podniesienie brzegu płyty (mm) | −0,066 | 3,5 | > 2 |
| powierzchnia pęknięć (%) | 12,5 | 10,6 | < 14 |
| płyt na metr kwadratowy | 3,2 | 3,5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-spekana-glina`. Po prawej wygląda jak zdjęcie wyschniętego jeziora, a duże i małe płyty dają skalę. Po lewej kafelki.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Drugie pęknięcia w każdej płycie: jednolita drobnica bez skali.

## Odbiór

- [ ] duże płyty co najmniej sześć razy większe od małych
- [ ] pęknięcia zajmują 4–14% powierzchni
- [ ] brzeg podniesiony o co najmniej 2 mm względem środka

## Granice

Dwa razy po 34 punkty: dużo na telefon. Upiecz do tekstury wysokości i odczytuj. Dalej niż 30 m zostaw samą barwę.

## Źródło

Dokładna odległość do krawędzi: I. Quilez **[S]**. Budowa i liczby własne **[Z]**.
