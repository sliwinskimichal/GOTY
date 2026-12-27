---
name: dzwiek-glos-potwora
description: Ryk, pomruk, wydech i jęk stworzenia liczone z krtani i gardła zamiast z próbki lwa. Sięgnij, gdy potwór ma reagować głosem na to, co się dzieje, a nie odtwarzać plik.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Głos z krtani i gardła

## Problem

Piła przez filtr brzmi jak syntezator, a nagranie zwierzęcia jest zawsze takie samo i rozpoznawalne.

## Przepis

1. Krtań: niedomknięta fala, w której co drugi cykl jest słabszy (parametr `pod`), z drżeniem okresu (`chryp`).
2. Szum oddechu wpuszczany tylko wtedy, gdy krtań jest otwarta.
3. Gardło: rura o zmiennym przekroju liczona falowodem. Długość 1,5–2,3 m daje olbrzyma.
4. Otwieranie pyska (`pasz` 0–1) zmienia ostatnie 20% rury i samo rozjaśnia głos.
5. Zestawy: ryk 34→62→27 Hz, dl 1,7, oddech 0,55; pomruk 26–31 Hz, dl 2,3, pasz do 0,16; wydech oddech 1,9; jęk 52→88→61 Hz, chryp 0,015.

## Kod

`glos({sek, f(t), sila(t), pasz(t), chryp, oddech, pod, dl, z})` z [kod.mjs](kod.mjs).

## Próba

Czy ryk brzmi jak gardło, które się otwiera, i czy słychać go na telefonie?

| Miara | piła przez filtr dolnoprzepustowy | przepis | Warunek |
|---|--:|--:|---|
| jasność: pysk otwarty do zamkniętego (razy) | 1 | 1,6 | > 1,5 |
| zmienność barwy w trakcie (%) | 3,5 | 9,4 | > 8 |
| strata na telefonie (dB) | 10,2 | 0,063 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-glos-potwora`.

## Odrzucone

Szum oddechu bez filtra: 94–97% energii powyżej 6 kHz, czyli syk zamiast ryku. Impuls krtani bez wygładzenia: metaliczny brzęk.

## Odbiór

- [ ] otwarty pysk jest co najmniej 1,5 raza jaśniejszy od zamkniętego
- [ ] strata na telefonie poniżej 5 dB

## Granice

Ryk liczy się ok. 0,2 s, więc przygotuj warianty przy wczytywaniu. Brzmienia nie da się ocenić bez słuchu człowieka: przed użyciem odsłuchaj.

## Źródło

Oscylator krtaniowy i rura Kelly’ego–Lochbauma do głosów stworzeń: N. Fournel (GDC 2010) **[K]**; charakter, odmiany i perspektywa: D. Philipp (GDC 2017) **[K]**. Liczby własne **[Z]**.
