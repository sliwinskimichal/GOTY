---
name: obiekty-zuzycie-od-przyczyny
description: "Brud i starcie liczone z przyczyn: wiatr z jednej strony, zacieki pod okapem, piasek przy ziemi, ślady dłoni. Sięgnij, gdy budowla jest równo pobrudzona szumem i nic z tego nie wynika."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Zużycie, które ma powód

## Problem

Szum rozkłada brud po równo, więc ściana wygląda na pochlapaną. Prawdziwe zużycie opowiada, skąd wieje i kędy płynie woda.

## Przepis

1. Ustal jeden kierunek wiatru dla całego świata i trzymaj go wszędzie: w wydmach, zaspach, tkaninach i murach.
2. Bazą jest ciemna patyna pustynna, a nie jasny kamień.
3. Od strony wiatru patyna jest zdarta do jasnego kamienia, najmocniej na krawędziach.
4. Dla każdego wierzchołka policz odległość do okapu nad nim. Zacieki zaczynają się pod okapem i gasną po 1–4 m, każdy inaczej.
5. Dolne 1,5 m jest jaśniejsze i w kolorze piasku. Mocniej od strony wiatru.
6. Między 0,7 a 1,75 m kamień jest wygładzony i cieplejszy, ale tylko tam, gdzie ludzie faktycznie przechodzili.
7. Na poziomych półkach leży kurz.

## Kod

`kod.mjs`: `okapy(M)` liczy na procesorze odległość do okapu, GLSL `PRZYCZYNY`: `slady(…)`, `zuzycie(…)`.

## Próba

Czy z samych śladów da się odczytać, skąd wieje wiatr i gdzie spływa woda?

| Miara | jednakowy brud wszędzie | przepis | Warunek |
|---|--:|--:|---|
| starcie od strony wiatru względem osłoniętej (×) | 1 | 62,4 | > 3 |
| zacieki pod okapem względem reszty ściany (×) | 1,7 | 5 | > 3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-zuzycie-od-przyczyny`. Po prawej jednym spojrzeniem widać, że wieje z lewej, a woda schodzi spod gzymsów. Po lewej tylko plamy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam szum: udział starcia po obu stronach identyczny (1,0).

## Odbiór

- [ ] Starcie od strony wiatru jest ponad 3 razy większe niż po osłoniętej.
- [ ] Zacieków pod okapem jest ponad 3 razy więcej niż na reszcie ściany.
- [ ] Ktoś z zewnątrz wskazuje palcem kierunek wiatru.

## Granice

Okapy działają na bryłach z zestawu klocków. Dla skanów i skał użyj promienia w polu odległości albo wypal je do tekstury.

## Źródło

Pomiar własny: wiatr 1 → 62 razy, okapy 1,7 → 5 razy [Z]. „Piasek tylko tam, gdzie mógł go nanieść wiatr”: P. Sims, 80.lv [K].
