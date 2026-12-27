---
name: dzwiek-start-po-dotknieciu
description: Uruchomienie dźwięku w przeglądarce po pierwszym geście i przywrócenie go po rozmowie telefonicznej. Sięgnij, gdy gra w przeglądarce milczy na telefonie albo zaczynasz obsługę dźwięku na stronie.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uklad, stabilnosc
  sprawdzony: 2026-12-27
---

# Start dźwięku po dotknięciu

## Problem

Kontekst utworzony przy wczytaniu strony śpi i nic go nie budzi. Na telefonie gra jest niema.

## Przepis

1. Twórz `AudioContext` dopiero w trakcie gestu, nie wcześniej.
2. Nasłuchuj czterech zdarzeń: `pointerup`, `touchend`, `keydown`, `click`.
3. Po `resume()` sprawdź `state`. Jeśli nie `running`, czekaj na następny gest.
4. Zagraj jedną pustą próbkę. Dopiero wtedy odepnij nasłuch.
5. Przed utworzeniem kontekstu `navigator.audioSession.type = 'playback'`: iPhone zagra mimo przełącznika ciszy.
6. Po powrocie do karty ze stanem `interrupted` podepnij nasłuch jeszcze raz.

## Kod

`odblokuj(() => new AudioContext(), gotowe)` z [kod.mjs](kod.mjs). Zwraca funkcję, która podaje kontekst.

## Próba

Czy na telefonie dźwięk rusza po pierwszym dotknięciu i wraca po rozmowie telefonicznej?

| Miara | kontekst tworzony przy wczytaniu strony | przepis | Warunek |
|---|--:|--:|---|
| gra po pierwszym dotknięciu (1 = tak) | 0 | 1 | > 0,5 |
| gra znowu po przerwaniu rozmową (1 = tak) | 0 | 1 | > 0,5 |
| ostrzeżenie przeglądarki o zbyt wczesnym starcie (1 = tak) | 1 | 0 | < 0,5 |
| błędy w konsoli | 0 | 0 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-start-po-dotknieciu`.

## Odrzucone

Kontekst przy wczytaniu i samo `start()` po dotknięciu: na telefonie cisza.

## Odbiór

- [ ] po pierwszym dotknięciu stan `running`
- [ ] po powrocie z rozmowy dźwięk wraca z następnym dotknięciem
- [ ] konsola bez ostrzeżeń

## Granice

Sprawdzone na modelu zachowania telefonu, bo przeglądarka w kontenerze nie stosuje tej blokady. Prawdziwy iPhone trzeba sprawdzić ręcznie.

## Źródło

`audioSession` i kolejność: Versant (MIT) **[K]**; zasady autoodtwarzania przeglądarek **[S]**.
