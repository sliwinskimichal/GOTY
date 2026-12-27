---
name: postac-spojrzenie
description: "Głowa wyprzedza skręt o ponad pół sekundy i wraca do ważnych miejsc: wież, przeciwnika, burzy. Sięgnij, gdy gracz ma wyczytać z postaci, co zaraz się stanie, albo gdy postać wygląda na nieprzytomną."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Spojrzenie

## Problem

Głowa przyklejona do tułowia nic nie zapowiada, a zwykła sprężyna za skrętem spóźnia się o 167 ms. Gracz dostaje informację po fakcie.

## Przepis

1. Patrz w punkt trasy położony o 0,65–1,15 s do przodu (w ciasnym zakręcie bliżej), a nie w kierunek ruchu. `naTrasie(trasa,s,v,krzywizna)` go wyznacza.
2. Z kamery gry nie licz na samą głowę: żeby widać było z tyłu, dokąd patrzy, postać musiałaby mieć co najmniej 141 px, a ma około 110. Skręt zapowiadaj całym tułowiem razem z głową, wtedy wystarcza 74 px. W zbliżeniu przesadź obrót głowy 1,7 raza, ale nie dalej niż 66 stopni.
3. Dodaj punkty ważniejsze od trasy, z wagą malejącą z odległością: przeszkoda, przeciwnik, cel. Wzrok nie przeskakuje częściej niż co 0,35 s, a na prostej dodaje drobne zerknięcia co 1,4–3,6 s.
4. Ruch głowy to szybki skok i zatrzymanie, a nie ciągłe płynięcie. W zbliżeniu barki idą za nią wolniej i z czwartą częścią kąta. Z kamery gry daj tułowiowi pełny skręt: połowa skrętu potrzebuje już 109 px.
5. Skręt głowy pokaż czymś niesymetrycznym: paskiem gogli z klamrą i wiszącym końcem na tyle kaptura.

## Kod

const w=new Wzrok(7), s=w.krok(naTrasie(trasa,s0,v,krz),[{x,y,z,waga}],dt); // s.glowa=[góra-dół, lewo-prawo]

## Próba

Czy po samej głowie jeźdźca widać, dokąd za chwilę skręci?

| Miara | zwykła wersja | sprężyna za skrętem | przepis | Warunek |
|---|--:|--:|--:|---|
| o ile głowa wyprzedza skręt ciała (ms) | 0 | −167 | 650 | > 350 |
| największe przyspieszenie kątowe głowy (°/s²) | 0 | 8,2 | 1162 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-spojrzenie`. Widok od tyłu przed zakrętem: głowa przybita do ciała, a potem przepis przed skrętem w lewo i w prawo. Obrót pokazuje klamra i koniec paska.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sprężyna za bieżącym skrętem: spóźnia się. Patrzenie w najbliższą przeszkodę bez wag: głowa skacze między słupami. Znak malowany na tyle kaptura, żeby z kamery gry było widać kierunek głowy: najlepszy wariant potrzebuje 141 px, zwykły kaptur ponad 170.

## Odbiór

- [ ] Głowa wyprzedza skręt ciała o 350 do 800 ms.
- [ ] Przyspieszenie kątowe głowy poniżej 1500°/s².
- [ ] Z kamery gry skręt zapowiada tułów, a nie sama głowa.
- [ ] Na prostej głowa nigdy nie stoi nieruchomo dłużej niż 4 s.

## Granice

To zapowiedź, a nie wskaźnik. Kierunek zagrożenia musi mieć też dźwięk i znak na ekranie.

## Źródło

[Z] próba na trasie z zakrętami: 0 → −167 → 650 ms. [K] zachowania zależne od sytuacji z kolejnością ważności: Colin, Guerrilla, 80.lv. [K] ta sama informacja podana kilkoma drogami: ten sam tekst.
