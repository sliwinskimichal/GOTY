---
name: piasek-zaspa-za-obiektem
description: "Piasek ułożony przez wiatr wokół kamienia, posągu lub słupa: podkowa wymyta z przodu i długi klin z tyłu. Sięgnij, gdy obiekt wygląda na postawiony na piasku, a nie stojący tam od wieków."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Zaspa za obiektem

## Problem

Obiekt bez śladu wiatru wygląda na doklejony. Okrągły kopiec dookoła też, bo wiatr wieje z jednej strony.

## Przepis

1. Z przodu i po bokach rów w kształcie podkowy, głębokości ok. 27% połowy szerokości obiektu.
2. Z tyłu klin o przekroju trójkąta i ścianach pod kątem zsypu. Zwęża się do zera na 5–6 połowach szerokości.
3. Niska wydma dwie i pół połowy szerokości przed obiektem.
4. Wszystkie obiekty w okolicy mają klin w tę samą stronę: to darmowy kompas dla gracza.
5. Zmarszczki wygaś tam, gdzie zaspa zmienia wysokość o więcej niż 2–20 cm.

## Kod

`zaspa(p − środek, wiatr, połowaSzerokości, wysokość)` z [kod.mjs](kod.mjs). Wynik dodaj do wysokości terenu.

## Próba

Czy piasek układa się za obiektem w klin i wymywa rów z przodu, czy tylko robi kopiec dookoła?

| Miara | okrągły kopiec | przepis | Warunek |
|---|--:|--:|---|
| zasięg zaspy za obiektem względem zasięgu przed nim (×) | 0,99 | 1,9 | > 1,8 |
| głębokość rowu z przodu względem połowy szerokości (%) | 0 | 26,7 | > 15 |
| długość zaspy w szerokościach obiektu (×) | 1,1 | 3,1 | > 2,2 |
| najstromsza ściana (°) | 16,1 | 32,8 | < 37 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-zaspa-za-obiektem`. Po prawej klin z ostrą granią osadza słup w ziemi. W próbie „cały piasek” to on łączy cień obiektu z podłożem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Rów głębszy (26% × 1,3): ściana 40°, powyżej kąta zsypu.

## Odbiór

- [ ] zaspa sięga za obiekt co najmniej 1,8 raza dalej niż przed niego
- [ ] rów z przodu co najmniej 15% połowy szerokości
- [ ] ściany poniżej 37°

## Granice

Dla szerokiego muru daj dwa kliny, po jednym z każdego końca. Poniżej 0,5 m od obiektu dodaj ciemny styk.

## Źródło

Podkowa i ogon za przeszkodą: rozdział 04 **[S]**, rzeźba i wiatr na zdjęciach z 80.lv **[K]**. Kształt i liczby własne **[Z]**.
