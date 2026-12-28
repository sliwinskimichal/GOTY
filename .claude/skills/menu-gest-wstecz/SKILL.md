---
name: menu-gest-wstecz
description: "Systemowe „wstecz” idzie w grze o jeden ekran na zewnątrz: ustawienia, pauza, tytuł, dopiero potem wyjście ze strony. Sięgnij, gdy gra w przeglądarce ma więcej niż jeden ekran i chodzi na telefonie, bo tam jeden gest potrafi skasować cały przejazd."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: stabilnosc
  sprawdzony: 2026-12-28
---

# Gest „wstecz”

## Problem

Dziś gra nie wie o geście „wstecz”. Jeden ruch palcem od krawędzi zamyka stronę i przejazd przepada. Częsta naprawa, czyli zatrzymywanie każdego gestu, zamyka gracza w grze: po dziesięciu gestach nadal nie da się wyjść.

## Przepis

1. Trzymaj jeden stos ekranów. Każde otwarcie ekranu i start przejazdu to `w.otworz(coZrobićPrzyWstecz)`, wołane w odpowiedzi na dotknięcie.
2. Zamknięcie przyciskiem w grze to `w.zamknij()`. Gest woła zapisaną funkcję sam.
3. W czasie jazdy „wstecz” otwiera pauzę, a nie tytuł.
4. Na tytule nie zatrzymuj niczego: drugi gest wychodzi ze strony.
5. W historii przeglądarki trzymaj najwyżej jeden dodatkowy wpis. Kod sam go dokłada i zdejmuje, i to dopiero na końcu zadania: `zamknij()` i zaraz `otworz()` nie rusza historii.
6. Gdzie jest `CloseWatcher`, kod używa jego zamiast historii. Ten sam mechanizm obsługuje Esc na komputerze.

## Kod

const w = new Wstecz(); w.otworz(() => pokazPauze()); // start przejazdu, w obsłudze dotknięcia

## Próba

Czy systemowe „wstecz” zamyka to, co jest na wierzchu, i nigdy nie kasuje przejazdu?

| Miara | zwykła wersja | pułapka: każdy gest zatrzymany | przepis | Warunek |
|---|--:|--:|--:|---|
| „wstecz” robi to, co w aplikacji (6 sytuacji, zwykła strona i ramka) (%) | 33,3 | 33,3 | 100 | > 99 |
| przejazd zgubiony jednym gestem (%) | 100 | 0 | 0 | < 1 |
| gestów, żeby wyjść z gry w trakcie jazdy (10 = nie da się) | 1 | 10 | 3 | < 4 |
| dodatkowe wpisy w historii po pięciu otwarciach ustawień | 0 | 0 | 1 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-gest-wstecz`.

## Odrzucone

Dokładanie wpisu przy każdym geście: przejazd nie ginie, ale z gry nie da się wyjść, a dobrze działa tylko jedna trzecia sytuacji. Przeglądarki i tak pomijają wpisy dołożone bez dotknięcia.

## Odbiór

- [ ] Gest w czasie jazdy pokazuje pauzę, a przejazd trwa dalej.
- [ ] Z jazdy da się wyjść ze strony trzema gestami.
- [ ] Pięć razy otwarte i zamknięte ustawienia nie dokładają pięciu wpisów historii.

## Granice

Sprawdzone w Chromium przez historię i klawisz Esc, na zwykłej stronie i w ramce bez własnego adresu. Prawdziwego gestu na Androidzie i Safari nie było jak sprawdzić.

## Źródło

[Z] dobre działanie w 12 przypadkach 33 → 33 → 100%, przejazd zgubiony jednym gestem 100 → 0 → 0%, gestów do wyjścia 1 → brak → 3. [S] pomijanie wpisów bez dotknięcia: dokumentacja Chromium, „history manipulation intervention”; `CloseWatcher`: MDN.
