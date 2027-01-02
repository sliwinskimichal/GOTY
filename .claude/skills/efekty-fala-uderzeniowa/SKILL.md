---
name: efekty-fala-uderzeniowa
description: "Fala uderzeniowa w pustyni: jasno-ciemna kreska biegnąca po ziemi, drgnięcie konturów murów i kurz za nią. Sięgnij, gdy wielkie uderzenie ma być czuć daleko od środka albo gdy samo zniekształcenie obrazu niczego nie pokazuje."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, szlif
  sprawdzony: 2027-01-02
---

# Fala uderzeniowa

## Problem

Przepis z poradników to koło, które wygina obraz. W pustyni nie ma czego wyginać: piasek i niebo są gładkie, więc takiej fali nie widać wcale. Wygina za to głaz, który stoi przed nią.

## Przepis

1. Promień rośnie jak czas do potęgi 0,4: w 0,42 s dochodzi do 42 m. Najpierw skok, potem coraz wolniej.
2. Licz w świecie, a nie na ekranie. Dla każdego piksela znasz odległość sceny, więc wiesz, gdzie kula fali przecina ziemię i mury.
3. W tym miejscu połóż cienką jasną kreskę (+46%), a tuż za nią ciemną. To ona robi całą widoczność na piasku.
4. Obraz wyginaj tylko przy brzegu kuli i tylko tam, gdzie scena jest za jej przednią ścianą. Inaczej drgnie głaz przy kamerze.
5. Próbkę pobraną z boku odrzuć, jeśli należy do czegoś bliższego. Bez tego przed falą ciągnie się kawałek pierwszego planu.
6. Siła gaśnie jak (1 − czas) do potęgi 0,7, a szerokość rośnie.
7. Za falą puść kurz z `efekty-pyl-uderzenia` z tym samym czasem. Kreska znika po 0,42 s, a kurz zostaje.

## Kod

const f = { ...DOMYSLNE, R: 42, T: .42 }; // tylko dla największych uderzeń
przebiegKoncowy(GLSL, wektory(t, [x, y, z], f)); // w zwykłym przebiegu obrazu: vec3 po(vec2 p); scena(p) → barwa i odległość, promien(p) → kierunek

## Próba

Coś wielkiego uderza w pustynię. Jak pokazać falę, która biegnie po ziemi, skoro piasek i niebo nie mają wzoru, który mogłaby wygiąć?

| Miara | zwykła wersja | koło na ekranie | samo załamanie, z głębią | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| front fali widoczny we właściwym miejscu (% okręgu, pierwsze 0,25 s) | 59 | 0 | 0 | 83,2 | > 80 |
| głaz przy kamerze, przed falą: zmieniony choć nie powinien (% pikseli) | 0 | 0,16 | 0 | 0 | < 2 |
| kadr zmieniony pół sekundy po uderzeniu (%) | 23,8 | 0 | 0 | 17,2 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-fala-uderzeniowa`. Górny rząd po 0,1 s: dziś pyłowy pierścień, koło na ekranie i samo załamanie bez żadnej fali na piasku. Dolny, przepis: po 0,05 s jasno-ciemny łuk na ziemi i drgnięcie murów, po 0,1 s i 0,25 s front dalej, a za nim rośnie kurz.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Koło wyginające obraz na ekranie i to samo z głębią: front niewidoczny na piasku. Dzisiejszy pyłowy pierścień: widać 59% okręgu, ale pół sekundy później dalej zasłania prawie ćwierć kadru.

## Odbiór

- [ ] Na stopklatce 0,1 s po uderzeniu widać na piasku łuk.
- [ ] Przedmiot przed falą, bliżej kamery, nie drga, dopóki fala do niego nie dojdzie.
- [ ] Pół sekundy po uderzeniu z fali został tylko kurz.

## Granice

To stylizacja. Prawdziwą falę w powietrzu widać tylko przy potężnych wybuchach. Próba to jedna kamera 45 metrów od uderzenia, płaska ziemia i akt III; w burzy kreska może zginąć. Przebieg wymaga odczytu głębi i dodatkowej próbki, więc włączaj go tylko na czas trwania fali.

## Źródło

[Z] zwykła wersja → koło na ekranie → załamanie z głębią → przepis: front widoczny we właściwym miejscu 59 → 0 → 0 → 83% okręgu; głaz przed falą zmieniony 0 → 0,2 → 0 → 0% pikseli; kadr zmieniony po 0,5 s 24 → 0 → 0 → 17%. [K] Potęga 0,4 i kurz zamiast samej fali: rng-vfx (MRRengi, MIT).
