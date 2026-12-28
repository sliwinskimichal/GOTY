---
name: menu-start-jednym-dotknieciem
description: Cały ekran tytułowy zaczyna grę, małe przyciski mają zapas na niecelny palec, a dotknięcie przed końcem ładowania jest pamiętane. Sięgnij, gdy od otwarcia gry do ruchu ma dzielić jedno dotknięcie i gdy dźwięk musi ruszyć razem z grą.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: uklad, tresc
  sprawdzony: 2026-12-28
---

# Start jednym dotknięciem

## Problem

Dziś grę zaczyna tylko przycisk, czyli 6% ekranu. Z czterech rodzajów naturalnych dotknięć trzy nic nie robią, a co dwudzieste dotknięcie Ustawień uruchamia grę.

## Przepis

1. Słuchaj całego ekranu tytułowego, a nie przycisku. Przycisk zostaje, bo mówi, co się stanie.
2. Reaguj na przyłożenie palca obrazem i dźwiękiem interfejsu, ale grę zacznij przy puszczeniu. Przy samym przyłożeniu palca przeglądarka nie pozwala włączyć dźwięku.
3. Dotknięcie do 14 px od małego przycisku należy do niego. Pomyłka w tę stronę kosztuje jedno dotknięcie, w drugą cały ekran tytułowy.
4. Gdy gra jeszcze się ładuje, zapamiętaj chęć i odblokuj dźwięk od razu. `gotowa()` ruszy sama.
5. Pomiń drugi palec, przeciągnięcie dłuższe niż 28 px i gest przerwany przez system.
6. Klawiatura: Enter i spacja zaczynają grę także wtedy, gdy zaznaczony jest główny przycisk. Tylko małe przyciski mają własny Enter.

## Kod

const s = new Start(tytul, { male: [ustawienia, sterowanie], gest: () => dzwiek.resume(), rusz: () => wejscie() }); wczytaj().then(() => s.gotowa());

## Próba

Ile dotknięć ekranu tytułowego naprawdę zaczyna grę, bez pomyłek przy małych przyciskach i z działającym dźwiękiem?

| Miara | zwykła wersja | cały ekran od przyłożenia | przepis | Warunek |
|---|--:|--:|--:|---|
| dotknięcia bez skutku (w przycisk, w przycisk przed końcem ładowania, w obraz, tam gdzie leży kciuk) (%) | 76,3 | 25 | 0,63 | < 5 |
| gra rusza, choć palec celował w Ustawienia lub Sterowanie (%) | 5 | 100 | 0 | < 2 |
| przy pierwszym dotknięciu wolno włączyć dźwięk (100 = tak) | 100 | 0 | 100 | > 99 |
| nietrafione Ustawienia i Sterowanie (%) | 6,3 | 6,3 | 0 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-start-jednym-dotknieciem`.

## Odrzucone

Start przy przyłożeniu palca, na całym dokumencie: ćwierć dotknięć przepada, każde dotknięcie Ustawień uruchamia grę, a dźwięk milczy.

## Odbiór

- [ ] Na świeżej karcie pierwsze dotknięcie uruchamia grę i dźwięk.
- [ ] Dotknięcie w trakcie ładowania działa, gdy tylko gra jest gotowa.
- [ ] Trzydzieści szybkich dotknięć w Ustawienia ani razu nie zaczyna gry.

## Granice

Podział dotknięć na cztery równe rodzaje jest założeniem, a nie pomiarem ludzi. Zgodę na dźwięk sprawdzono w Chromium. Safari i Firefox wymagają próby na urządzeniu.

## Źródło

[Z] dotknięcia bez skutku 76 → 25 → 0,6%, pomyłkowy start 5 → 100 → 0%, zgoda na dźwięk przy pierwszym dotknięciu: tak, nie, tak. [K] bez warstw menu przed pierwszą grą, „Limbo” rusza po jednym naciśnięciu: Lovato, 2015. [S] rozrzut palca: Parhi i in. 2006.
