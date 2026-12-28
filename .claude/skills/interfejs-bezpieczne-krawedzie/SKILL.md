---
name: interfejs-bezpieczne-krawedzie
description: Odstęp od krawędzi telefonu jako większa z dwóch liczb, z ochroną rogów, wycięcia, paska gestów i skrętu przy samym brzegu. Sięgnij, gdy gra ma działać na cały ekran telefonu w pionie i w poziomie.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: uklad, stabilnosc
  sprawdzony: 2026-12-28
---

# Bezpieczne krawędzie

## Problem

Samo `env(safe-area-inset-*)` nie zna zaokrąglonych rogów: na telefonach bez wcięcia zwraca zero i 10% elementów wciąż jest ucięte. Dodawanie go do własnego odstępu marnuje 18 px z każdej strony.

## Przepis

1. Wstaw `css` i ustawiaj interfejs tylko przez `--gor`, `--pra`, `--dol`, `--lew`. To `max(16px, env(…))`, a u dołu `max(24px, env(…))`.
2. Element w samym rogu odsuń o `rog(promień)`, czyli 29% promienia. 16 px wystarcza dla rogu do 55 px.
3. W nagłówku strony potrzebne jest `viewport-fit=cover`, inaczej `env()` zawsze daje zero.
4. Gałka steru blisko brzegu: `zasieg(x, w)` skraca drogę do pełnego skrętu po stronie, po której brakuje miejsca.
5. Przycisków nie stawiaj bliżej niż 32 px od bocznej krawędzi: dotyk, który się tam zaczyna, zabiera systemowe „wstecz”. `wPasieGestu` to sprawdza.

## Kod

const z = zasieg(startX, innerWidth), dx = x - startX, ster = Math.max(-1, Math.min(1, dx < 0 ? dx / z.lewo : dx / z.prawo));

## Próba

Czy na każdym telefonie widać cały interfejs, a palec nie trafia w gesty systemu?

| Miara | zwykła wersja | samo env() | dziś w grze (stała + env()) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| elementy ucięte rogiem lub wycięciem (8 telefonów, pion i poziom) (%) | 11,5 | 10,4 | 0 | 0 | < 2 |
| przyciski na pasku gestów u dołu (%) | 25 | 4,2 | 0 | 0 | < 2 |
| niepotrzebnie stracona odległość od krawędzi (px) | 0 | 0 | 18 | 1,8 | < 6 |
| miejsca startu steru, z których palec schodzi z ekranu przed pełnym skrętem (%) | 20 | 20 | 20 | 0 | < 2 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-bezpieczne-krawedzie`.

## Odrzucone

Przesuwanie podstawy gałki w głąb ekranu: palec w tej samej chwili znaczy już skręt, więc czerw szarpie. Suma `calc(16px + env())`: 18 px straty na telefonach z wycięciem.

## Odbiór

- [ ] Na ośmiu wymiarach telefonów, w pionie i w poziomie, nic nie jest ucięte.
- [ ] Gałka chwycona 20 px od brzegu daje pełny skręt w obie strony.
- [ ] W poziomie z wycięciem po lewej i po prawej układ wygląda tak samo dobrze.

## Granice

Wcięcia podane przez narzędzia Chromium, zgodne z opublikowanymi wymiarami iPhone 15 i 16 Pro. Prawdziwego telefonu tu nie było. Pas gestu na Androidzie gracz może poszerzyć w ustawieniach.

## Źródło

[Z] ucięte elementy 11,5 → 10,4 (samo env) → 0 (dziś) → 0%, przyciski na pasku gestów 25 → 4,2 → 0 → 0%, strata miejsca 0 → 0 → 18 → 1,8 px, miejsca startu bez pełnego skrętu 20 → 20 → 20 → 0%. [S] wymiary wcięć: useyourloaf.com; pas gestu 20 dp: dokumentacja Androida.
