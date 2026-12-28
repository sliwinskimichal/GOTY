---
name: menu-wybor-jakosci
description: Ustawienie grafiki nazwane skutkiem (Auto, Płynny, Ładny), w którym żaden wybór nie wyłącza automatu, więc nie da się zepsuć gry. Sięgnij, gdy gracze proszą o jakość grafiki albo gdy wybór „Wysoka” kończy się zacinaniem.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-28
---

# Wybór jakości

## Problem

Dziś ręczny wybór „Niska”, „Średnia”, „Wysoka” wyłącza automat. Na modelach trzech telefonów 42% takich wyborów daje grę, w której spóźnia się więcej niż co dziesiąta klatka, a w najgorszym przypadku 97%.

## Przepis

1. Najpierw zapytaj, czy ta opcja jest potrzebna. „Auto” i „Płynny” dały na wszystkich trzech telefonach ten sam obraz, a w 1953 komentarzach o grach 3D nikt o nią nie prosił.
2. Jeśli zostaje, nazwij skutek: „Płynny” pilnuje 60 klatek, „Ładny” równych 30 i bogatszego obrazu.
3. Automat działa w każdym trybie. Wybór zmienia tylko cel i zakres.
4. Decyzja raz na sekundę: gdy spóźnia się więcej niż co dziesiąta klatka, zmniejsz obraz, a dopiero na dnie skali poziom efektów.
5. W górę idź wolno i zapamiętaj nieudaną próbę: wróć do ostatniego dobrego stanu i dwa razy dłużej czekaj z następną.
6. Pod „Auto” napisz, co wybrał: „teraz: płynny”.

## Kod

const j = new Jakosc({ wybor, start: poziomZUkladu }); if (j.krok(odstepKlatek)) ustawObraz(j.skala, j.poziom);

## Próba

Czy gracz może w ustawieniach wybrać coś, po czym gra się tnie?

| Miara | zwykła wersja | suwak rozdzielczości i cienie | przepis | Warunek |
|---|--:|--:|--:|---|
| wybory, po których więcej niż co dziesiąta klatka się spóźnia (telefon × opcja) (%) | 41,7 | 46,7 | 0 | < 1 |
| spóźnione klatki w najgorszym przypadku (%) | 97,5 | 97,5 | 0,88 | < 10 |
| zmiany obrazu na minutę w najgorszym przypadku | 5,5 | 0 | 3,3 | < 4 |
| megapiksele × poziom na mocnym telefonie | 4,5 | 4,5 | 4,5 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-wybor-jakosci`.

## Odrzucone

Suwaki rozdzielczości i cieni jak w grach na komputer: 47% złych wyborów. Pierwsza wersja automatu próbowała wspinać się co kilka sekund i zmieniała obraz osiem razy na minutę.

## Odbiór

- [ ] Po każdym wyborze na najsłabszym telefonie spóźnia się mniej niż co dziesiąta klatka.
- [ ] Obraz zmienia się najwyżej cztery razy na minutę, także gdy telefon się nagrzeje.
- [ ] W napisach nie ma słów „rozdzielczość”, „MSAA” ani „cienie”.

## Granice

Koszt klatki i grzanie telefonu to założenia, a nie pomiar na telefonie. Sprawdź próg na prawdziwym słabym urządzeniu.

## Źródło

[Z] złe wybory 42 → 47 → 0%, spóźnione klatki w najgorszym przypadku 97 → 97 → 0,9%, zmiany obrazu 5,5 → 0 → 3,3 na minutę, ten sam obraz na mocnym telefonie. Liczenie próśb graczy: rozdział 14.
