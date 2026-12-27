---
name: postac-material-skory
description: Skóra na pasach, butach i bukłaku z ziarnem, jaśniejszymi suchymi pęknięciami i wypolerowanymi wypukłościami. Sięgnij, gdy skóra wygląda jak brązowy plastik, czekolada albo błoto.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Skóra wyprawiona

## Problem

Brąz z szumem różni się od skanu skóry o 98, komórki z ciemnymi pęknięciami o 72. Oba robi się z pamięci i oba zgadują źle.

## Przepis

1. Ziarno zrób z komórek wydłużonych w jedną stronę (2,8 : 1) i lekko powyginanych, a w środku każdej dołóż mniejsze.
2. Pęknięcia mają być jaśniejsze i suche, a nie ciemne. Tak mówi skan: niżej znaczy jaśniej i szorściej.
3. Wypukłości są ciemne i wypolerowane: szorstkość .58 plus poprawka od wysokości.
4. Na krawędziach pasów (`wyp`) farba jest starta do surowej barwy.
5. W zagłębieniach (`ao`) zostaje brud, a tam, gdzie trzyma dłoń (`chwyt`), skóra jest ciemniejsza i gładsza.
6. Ziarno: .005 m na pasie, .008 m na bukłaku. Ze wzrostem odległości samo znika.

## Kod

vec2 g; skora(u, .005, px, vec3(.10,.05,.025), e.y, m.ao, 0., m.alb, m.szor, g); m.N = normalize(m.N - T*g.x - B*g.y);

## Próba

Czy skóra z kodu odpowiada na światło jak skan prawdziwej?

| Miara | zwykła wersja | komórki z ciemnymi pęknięciami | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica od skanu w czterech światłach (budowa + jasność) | 97,7 | 72 | 41,6 | < 45 |
| sama budowa | 48,5 | 42,5 | 32,9 |  |
| sama jasność (%) | 49,3 | 29,5 | 8,7 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-material-skory`. Sakwa z pasem i but w trzech wersjach: szum wygląda jak rdza, ciemne pęknięcia jak czekolada, przepis ma jaśniejsze przetarcia na krawędziach i połysk na wypukłościach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ciemne pęknięcia z pamięci: w skanie zależność jest odwrotna. Nachylenie pomnożone dwa razy przez skalę: ziarno wyglądało jak żwir.

## Odbiór

- [ ] Różnica od skanu w czterech światłach poniżej 45.
- [ ] Krawędzie pasów są jaśniejsze od środka.
- [ ] W ruchu połysk przesuwa się po wypukłościach, a nie po pęknięciach.
- [ ] Z odległości gry nie widać kropek ani migotania.

## Granice

Budowa dalej różni się od skanu (33 przy 4,6–11,5 dla dwóch części tego samego skanu). Z odległości gry liczy się głównie jasność i połysk, a te zgadzają się co do 9%. Zamszu i futra nie obejmuje.

## Źródło

[Z] różnica od skanu brown_leather (Poly Haven, CC0) w czterech światłach: 97,7 → 72,0 → 41,6; sama jasność: 49 → 29 → 9%. W pliku są tylko liczby policzone ze skanu.
