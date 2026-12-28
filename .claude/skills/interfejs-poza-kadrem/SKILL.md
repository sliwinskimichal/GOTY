---
name: interfejs-poza-kadrem
description: Strzałka na brzegu ekranu do rzeczy, której nie widać, z poprawnym kierunkiem także za kamerą, bez skoków i migania. Sięgnij, gdy cel leży z boku albo za graczem i trzeba go wskazać na wąskim ekranie telefonu.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-28
---

# Poza kadrem

## Problem

Zwykłe rzutowanie na ekran i przycięcie do krawędzi kłamie przez 32% czasu: za kamerą cel wychodzi po złej stronie, a w chwili mijania strzałka skacze przez cały ekran, o 940 px w jednej klatce.

## Przepis

1. Policz cel w układzie kamery: X w prawo, Y w górę, Z do przodu.
2. Kierunek strzałki to `(X, −Y)`. Nie dziel przez Z. Jest ciągły, gdy cel mija kamerę, i zgadza się z rzutem, gdy cel jest z przodu.
3. Miejsce to przecięcie tego kierunku z brzegiem wolnego pola: `pole(w, h)`, bez wycięć, wskaźników i kciuków.
4. Nie przycinaj osobno x i y. To przesuwa strzałkę w róg.
5. Pokaż po .15 s nieobecności, schowaj dopiero 26 px w głębi kadru.
6. Bliżej znaczy większa i pełniejsza. Najwyżej dwie strzałki naraz, z ikoną rzeczy w środku.

## Kod

const z = p.krok(X, Y, Z, h / 2 / Math.tan(pole_widzenia / 2), w / 2, h / 2, pole(w, h), dt); if (z) svg = znacznik(z, IKONA);

## Próba

Czy strzałka na brzegu ekranu zawsze pokazuje właściwą stronę i nie skacze, gdy cel zostaje z tyłu?

| Miara | zwykła wersja | z odwróceniem za kamerą | przepis | Warunek |
|---|--:|--:|--:|---|
| chwile ze strzałką obróconą o ponad 25° od właściwej strony (%) | 31,6 | 27,3 | 0 | < 1 |
| największy przeskok w jednej klatce (95 na 100 celów) (px) | 940 | 424 | 16 | < 60 |
| mignięcia krótsze niż 0,4 s na 100 celów | 10 | 10 | 2,2 | < 8 |
| chwile ze strzałką pod kciukiem albo na brzegu telefonu (%) | 11,1 | 11,9 | 0 | < 1 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-poza-kadrem`. Ten sam cel w trzech położeniach. Bursztynowy znacznik z dzwonem pokazuje właściwą stronę, dwa pozostałe to zwykła wersja i wersja z samym odwróceniem znaku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Odwrócenie znaku za kamerą bez zmiany reszty: wciąż 27% czasu w złą stronę i skoki o 424 px.

## Odbiór

- [ ] Przejazd obok celu: strzałka płynnie schodzi po boku w dół, bez skoku.
- [ ] Cel na samej krawędzi nie powoduje migania.
- [ ] Strzałka nie wchodzi pod kciuk ani pod wskaźniki.

## Granice

Cel dokładnie za graczem daje znacznik na postaci; dla pogoni jest pas odległości. Sprawdzone na kamerze odtworzonej z przejazdu, bez wstrząsów.

## Źródło

[Z] strzałka obrócona o ponad 25° przez 31,6 → 27,3 → 0% czasu, największy skok w klatce 940 → 424 → 16 px, mignięcia na 100 celów 10 → 10 → 2, pod kciukiem lub na brzegu 11 → 12 → 0%. [S] klin wskazuje dokładniej niż łuk, a strzałki stałej wielkości najgorzej: Gustafson i in., „Wedge”, CHI 2008.
