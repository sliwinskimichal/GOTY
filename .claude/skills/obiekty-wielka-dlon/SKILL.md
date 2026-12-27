---
name: obiekty-wielka-dlon
description: Kamienna dłoń kolosa z poprawną anatomią, gestem i rzędami ciosów. Brama lub punkt orientacyjny na pustyni. Sięgnij, gdy potrzebny jest znak czytelny z kilometra i zrozumiały bez słów albo gdy dłoń z walców wygląda jak rękawica.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Wielka dłoń

## Problem

Dłoń z pudełka i pięciu walców rozpoznaje każdy, ale nikt jej nie wierzy. Palce mają jedną długość, a między nimi nie ma nieba.

## Przepis

1. Długości palców względem środkowego: wskazujący 0,90, serdeczny 0,93, mały 0,74. Paliczki dzielą palec na 44, 31 i 25%.
2. Kciuk wychodzi z nasady dłoni, nie z jej boku, i jest o jedną trzecią grubszy.
3. Rozchyl palce jak wachlarz: −15°, −4°, +7°, +21°. Bez szczelin nieba dłoń z daleka jest łopatą.
4. Każdy palec zegnij trochę inaczej, mały najmocniej. Równy gest wygląda na wydruk.
5. Wnętrze: poduszka kciuka, poduszka małego palca, wgłębienie, dwie linie. Grzbiet: ścięgna i paznokcie.
6. Połóż rzędy ciosów co 1,7 m, jeden palec ułam, nadgarstek zakop, całość przechyl o 7–8°.
7. Postaw obok człowieka. To on robi z dłoni kolosa.

## Kod

`kod.mjs`: `dlon({gest,L,detal,zlam})` → pole odległości, gesty `otwarta`, `blaga`, `stoj`; `zlamanie` łamie mały palec. Materiał: `CIOSY` z `obiekty-posag-kolos`.

## Próba

Czy dłoń czyta się jako dłoń z daleka i jako kamienna budowla z bliska?

| Miara | pudełko i pięć walców | anatomia bez detalu | przepis | Warunek |
|---|--:|--:|--:|---|
| drobny szczegół w świetle (pp) | 1,7 | 1,9 | 3,6 | > 2,5 |
| palce widoczne osobno przy 40 pikselach | 3 | 5 | 5 | > 3 |
| bogactwo obrysu (×) | 1,1 | 1,6 | 1,7 | > 1,3 |
| trójkątów | 13 310 | 16 250 | 16 670 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-wielka-dlon`. Po prawej dłoń, z której czyta się i gest, i to, że ktoś ją zbudował z bloków, i że stoi tu od wieków.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Palce rozchylone o połowę mniej: przy 40 pikselach zlewały się po dwa. Sama anatomia bez ciosów: ładna, ale jak z gipsu i bez skali.

## Odbiór

- [ ] Przy 40 pikselach wysokości widać osobno co najmniej 4 palce.
- [ ] Drobny szczegół w świetle przekracza 2,5 punktu.
- [ ] Gest da się nazwać jednym słowem.

## Granice

Dłoń pokazuj wnętrzem albo grzbietem do drogi. Z boku jest cienką płytą i traci cały sens.

## Źródło

Pomiar własny: palce 3 → 5, szczegół 1,7 → 3,6 punktu [Z]. Błąd proporcji 10–15% niszczy podobieństwo, dodatki oceniaj jako czarną plamę: img2threejs [K].
