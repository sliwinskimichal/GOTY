---
name: dzwiek-wiatr-predkosci
description: "Wiatr liczony z szumu, którego jasność, siła i gwizdy idą za prędkością. Sięgnij, gdy gracz ma czuć prędkość uchem: jazda, lot, spadanie, burza."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Wiatr, który mówi, jak szybko jedziesz

## Problem

Szum z samą zmianą głośności nie mówi nic o prędkości, a biały szum męczy sykiem.

## Przepis

1. Źródłem jest szum różowy, nie biały.
2. Pasmo główne: 170 + 720 · v Hz. Pasmo górne: 900 + 2600 · v² Hz, z siłą rosnącą z kwadratem.
3. Trzy wąskie gwizdy (dobroć 46) o częstotliwości proporcjonalnej do prędkości, jak wiatr na linie.
4. Podmuchy z trzech powolnych fal (0,23, 1,3 i 4,1 Hz), ale słabsze od wpływu prędkości: 0,68 + 0,42 + 0,18 + 0,08.

## Kod

`wiatr(sekundy, moc(t), ziarno, gwizdy, siła_gwizdów)` z [kod.mjs](kod.mjs). Na żywo: jeden bufor szumu różowego w pętli i trzy filtry WebAudio sterowane tymi samymi wzorami.

## Próba

Czy z samej barwy wiatru słychać prędkość, gdy jazda przyspiesza i zwalnia?

| Miara | biały szum, zmienna głośność | przepis | Warunek |
|---|--:|--:|---|
| zgodność jasności z prędkością | −0,36 | 0,83 | > 0,8 |
| syk powyżej 6 kHz (%) | 72,9 | 2,6 | < 15 |
| strata na telefonie (dB) | 2,9 | −0,61 | < 6 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-wiatr-predkosci`.

## Odrzucone

Mocniejsze podmuchy (0,45 + 0,75): zgodność jasności z prędkością spadła do 0,78, bo podmuch udawał przyspieszenie.

## Odbiór

- [ ] zgodność jasności z prędkością powyżej 0,8
- [ ] mniej niż 15% energii powyżej 6 kHz

## Granice

Gwizdy na wysokości muzyki będą z nią zgrzytać. Ich krotności dobieraj przez `dzwiek-wspolny-stroj`.

## Źródło

Pomysł na wiatr zależny od prędkości: Versant (MIT) **[K]**; głośność minus losowe powolne fale: Journey, S. Johnson **[K]**. Liczby własne **[Z]**.
