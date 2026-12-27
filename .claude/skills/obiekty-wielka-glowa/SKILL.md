---
name: obiekty-wielka-glowa
description: "Oderwana głowa kolosa leżąca w piasku: chropowaty przełom, pęknięcie przez twarz, przechył i wkopanie. Sięgnij, gdy trzeba jednym obiektem opowiedzieć, że ten świat miał wielką przeszłość, albo gdy głowa stoi prosto jak wazon."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Głowa w piasku

## Problem

Cała głowa postawiona pionowo na piasku wygląda jak rekwizyt. Twarz z kilku brył rozmywa się w płaskim świetle.

## Przepis

1. Weź skan głowy z mapą normalnych. Twarz rób z pola odległości tylko wtedy, gdy ma być maską.
2. Odetnij ją chropowatą, pochyloną płaszczyzną w połowie szyi (`przetnij`). Miejsce złamania zaszyj osobnym materiałem.
3. Podwójną głowę albo tył, którego nie widać, odetnij drugim cięciem.
4. Przechyl w bok o 20–25° i do przodu o 5–10°. Obróć o ok. 30° od kamery.
5. Zakop tyle, żeby nad piaskiem zostały oba oczy, nos i usta.
6. Poprowadź jedno pęknięcie przez oko i czoło, szerokości 5–16 cm. Jedno, nie pięć.
7. Z jednej strony daj wydmę pod brodę, z drugiej kilka odłamków (`obiekty-gruz-rozsypany`).
8. Światło ustaw nisko i z boku. Twarz w cieniu ma być z profilu.

## Kod

`kod.mjs`: `przetnij(M, g, {n,szorst,wsp})` tnie dowolną siatkę i zaszywa przełom, `przelom(y0,{…})`, GLSL `RYSA`.

## Próba

Czy twarz czyta się w każdym świetle i z profilu, a głowa wygląda na przewróconą, nie na postawioną?

| Miara | jajo z nosem | głowa z pola odległości | przepis | Warunek |
|---|--:|--:|--:|---|
| kontrast rysów w najgorszym z sześciu świateł (%) | 6,2 | 15,7 | 12,2 | > 12 |
| załamania profilu od czoła do brody | 1 | 7 | 7 | > 3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-wielka-glowa`. Po lewej jajko z nosem. W środku poprawna maska. Po prawej przechylona, pęknięta głowa z odłamkami: jedyna, która opowiada, co się stało.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Głowa z pola odległości: kontrast rysów ma nawet wyższy (15,7), ale stoi prosto i wygląda na wydrukowaną.

## Odbiór

- [ ] W najgorszym z sześciu niskich świateł kontrast rysów to co najmniej 12%.
- [ ] Profil załamuje się między czołem a brodą więcej niż 3 razy.
- [ ] Oczy, nos i usta wystają nad piasek z kierunku jazdy.

## Granice

Cięcie działa na siatkach zamkniętych. Przy kilku osobnych bryłach w jednej siatce każda dostanie własną zaślepkę.

## Źródło

Pomiar własny: kontrast 6,2% → 12,2%, profil 1 → 7 załamań [Z]. Skan „Epicurus and Metrodorus”: Three D Scans (Oliver Laric), wersja Keijiro Takahashiego [K].
