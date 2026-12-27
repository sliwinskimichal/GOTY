---
name: animacja-krzywe-ruchu
description: "Siedem krzywych i pytanie, które wybiera właściwą: co jest przyczyną ruchu (ciężar, tarcie, powietrze, ciało, palec gracza). Zawiera zgodne zapisy CSS. Użyj, gdy piszesz przejście, spadanie, wjazd panelu albo ruch kamery między dwoma punktami."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Krzywe ruchu

## Problem

Jedna „ładna” krzywa z miękkim początkiem i końcem mija się z prawdziwym ruchem średnio o 29% drogi, czyli bardziej niż zwykły ruch jednostajny. Kamień hamuje przed ziemią, a panel czeka, zanim ruszy.

## Przepis

1. Zapytaj, co porusza rzecz, i wybierz krzywą przez `dobierz`.
2. Ciężar: `spada`. Rusza wolno i uderza z pełną prędkością. Po uderzeniu zawsze coś się dzieje: kurz, wstrząs, dźwięk.
3. Tarcie i rzut w górę: `hamuje`. Pył i dym w powietrzu: `osiada`.
4. Ręka, głowa, kamera między dwoma kadrami: `siega`, wolno na obu końcach.
5. Odpowiedź na palec: `odpowiada`. Połowa drogi jest widoczna po 40 ms z 250, a nie po 125.
6. Coś znika z ekranu: `znika`, w 60–70% czasu wejścia. Nikt nie ogląda wyjścia.
7. W CSS używaj zapisów z tabeli `CSS`. Różnią się od kodu o mniej niż 1% drogi.

## Kod

el.style.transition = `transform .25s ${CSS.odpowiada}`; const y = h * (1 - KRZYWE.spada(t / CZAS.spada(h)));

## Próba

Czy jedna ładna krzywa wystarczy do wszystkiego, czy trzeba ją dobierać do przyczyny ruchu?

| Miara | wszystko równo | wszystko miękko na obu końcach | przepis: krzywa z przyczyny | Warunek |
|---|--:|--:|--:|---|
| największa niezgodność z fizyką i ciałem, średnio z 5 ruchów (% drogi) | 26,8 | 29,4 | 0,69 | < 3 |
| najgorszy z pięciu (% drogi) | 41,8 | 49,6 | 2,9 | < 5 |
| panel po dotknięciu: połowa drogi widoczna po (ms z 250) | 125 | 125 | 40 | < 60 |
| największa różnica między CSS a kodem (% drogi) | 0 | 0 | 0,96 | < 3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-krzywe-ruchu`.

## Odrzucone

Znane z internetu zapisy `cubic-bezier` dla krzywych czwartego i piątego stopnia: mijają się z prawdziwą krzywą o 4% i 7% drogi, więc element z CSS i element z kodu rozjeżdżałyby się w połowie ruchu.

## Odbiór

- [ ] Nic, co spada, nie zwalnia przed ziemią.
- [ ] Panel po dotknięciu widać w ruchu w pierwszej klatce.
- [ ] Gdy ruch może zostać przerwany, zamiast krzywej jest `animacja-sprezyna-tlumiona`.

## Granice

Krzywa ma z góry ustalony czas i nie umie zmienić zdania. Wszystko, czym gracz steruje na bieżąco, prowadź sprężyną. Wzorzec ręki to ruch o najmniejszym szarpnięciu policzony numerycznie, a nie nagranie człowieka.

## Źródło

[Z] niezgodność z pięcioma ruchami policzonymi z fizyki 26,8 → 29,4 → 0,7% drogi, najgorszy 41,8 → 49,6 → 2,9%; CSS sprawdzone w Chromium. [K] wolny start i koniec nie są do wszystkiego: J. Cooper, „Game Anim”, rozdział 3.
