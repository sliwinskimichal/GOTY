---
name: postac-poza-dosiadu
description: "Poza jeźdźca liczona z sił: tułów odchyla się dokładnie tyle, żeby ciąg lin i ciężar przeszły przez stopy. Sięgnij, gdy postać ciągnie, holuje, trzyma wodze albo stoi na czymś ruchomym i wygląda, jakby liny nic nie ważyły."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: uklad, tresc
  sprawdzony: 2026-12-27
---

# Poza z równowagi sił

## Problem

Zwykła poza „na oko” mija środek stóp o 45 cm. Człowiek przewraca się już przy 13 cm, więc widz czuje, że ciąg jest udawany, choć nie umie powiedzieć dlaczego.

## Przepis

1. Policz środek masy ciała z odcinków (`srodekMasy`): miednica z tułowiem 50% masy, głowa 8%, reszta w kończynach, do tego 6 kg sprzętu na plecach.
2. Do ciężaru dodaj siły lin i siłę bezwładności od przyspieszenia zwierzęcia. Wypadkowa trafia w podłoże w środku nacisku (`nacisk`).
3. `dosiad()` przesuwa biodra i odchyla tułów, aż środek nacisku wypadnie między stopami.
4. Stopy ustaw szeroko, jedną z tyłu. Kolana zostają zgięte od 64 do 135 stopni, nigdy proste.
5. Przedramię leży w jednej linii z liną. Zgięty łokieć przy napiętej linie oznacza, że nikt nie ciągnie.
6. Siła w grze steruje pozą, a nie odwrotnie: 10 N to luz, 120 N jazda, 230 N mocny ciąg.

## Kod

const w=dosiad(J,{haki:{L,P},sila:120,kuc:.3,skret:0,a:[0,0,0],m:86}); // w.K kości, w.r środek nacisku, w.blad w metrach

## Próba

Czy jeździec wygląda, jakby naprawdę trzymał ciągnące go liny, czyli czy siły przechodzą przez jego stopy w każdej sytuacji?

| Miara | zwykła wersja | przechył wprost od siły | przepis | Warunek |
|---|--:|--:|--:|---|
| o ile środek nacisku mija środek stóp, najgorsza z siedmiu sytuacji (powyżej 13 cm człowiek upada) (cm) | 44,7 | 24,5 | 0,0089 | < 5 |
| najmniejszy kąt w kolanie (°) | 0 | 0 | 64,3 |  |
| największy kąt w kolanie (°) | 0 | 0 | 135 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-poza-dosiadu`. Stała poza i sztywny przechył od siły, a potem przepis w czterech sytuacjach: luz, jazda, mocny ciąg i nurkowanie. W przepisie biodra siadają, a ręce leżą w linii z liną.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Przechył wprost proporcjonalny do siły: przy małym ciągu za duży, przy dużym za mały, błąd 24,5 cm. Pozy narysowane ręcznie dla każdej sytuacji: siedem póz nie pokrywa wszystkich kierunków ciągu.

## Odbiór

- [ ] Środek nacisku leży mniej niż 5 cm od środka stóp w każdej z siedmiu sytuacji.
- [ ] Kolana zgięte od 60 do 140 stopni.
- [ ] Po wyłączeniu lin na obrazku nadal widać, w którą stronę postać ciągnie.

## Granice

To równowaga chwilowa. Uderzenia i opóźnienie tułowia dodaje `cialo-reaguje`. Powyżej 250 N na linę człowiek 86 kg nie utrzyma się na stopach i musi puścić albo uklęknąć.

## Źródło

[Z] siedem sytuacji: 44,7 → 24,5 → 0,01 cm. [K] ciężar pokazuje to, jak postać przygotowuje się do ruchu: Jungbluth, Game Developer. [K] jeźdźcem prowadzą dwie warstwy danych z ruchu konia, a nie kopia jego ruchu: Kleanthous, konie z RDR2, GDC 2021.
