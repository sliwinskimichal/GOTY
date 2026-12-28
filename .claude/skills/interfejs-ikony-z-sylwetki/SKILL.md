---
name: interfejs-ikony-z-sylwetki
description: Dziewięć pełnych znaków na ciemnej płytce, które widać kątem oka od 24 px, z tym samym kształtem na przeszkodzie i na przycisku. Sięgnij, gdy potrzebujesz ikon przycisków, znaczników albo ostrzeżeń w grze.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc
  sprawdzony: 2026-12-28
---

# Ikony z sylwetki

## Problem

Cienkie kontury z popularnych zestawów kątem oka zlewają się w jedną plamę: 20% rozpoznanych przy 24 px. Do tego błyskawica na przycisku ostrogi znaczy w tej grze co innego, bo pioruny zabijają.

## Przepis

1. Rysuj pełny kształt, nie obrys. Najcieńsza część i najwęższa przerwa mają co najmniej 2 z 24 jednostek.
2. Pod znak daj ciemną płytkę z zaokrąglonymi rogami. Bez niej ten sam kształt gubi się na chmurach i piasku.
3. Najmniejszy znak to 24 px razem z płytką. Wszystko, co mniejsze, wymaga patrzenia wprost.
4. Jedna czynność, jeden kształt: podwójny grot w dół jest i na płycie, i na przycisku „Nurkuj”.
5. Nie używaj znaku, który w świecie gry już coś znaczy. Ostroga to płomień, bo spala bursztyn.
6. W pierwszych minutach obok znaku stoi słowo. Znika, gdy gracz użyje przycisku kilka razy.

## Kod

przycisk.innerHTML = ikona('nurkuj', 44, { plytka: 0, podpis: 'Nurkuj' }); znacznik(z, IKONY.dzwon);

## Próba

Czy znak o wielkości 24 px da się kątem oka odróżnić od pozostałych?

| Miara | zwykła wersja (kontur 1,5) | dziś w grze (kontur 2 na ciemnym kole) | przepis | Warunek |
|---|--:|--:|--:|---|
| dobrze rozpoznane znaki 24 px, 9° od środka wzroku (11 = zgadywanie) (%) | 19,7 | 39,2 | 94,2 | > 90 |
| najmniejszy znak rozpoznany w 80% spojrzeń (px) | 63,9 | 33,9 | 20,6 | < 24 |
| najczęstsza pomyłka dwóch znaków (%) | 32,5 | 25 | 7,5 | < 15 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-ikony-z-sylwetki`. Dziewięć znaków w trzech stylach i trzech wielkościach na niebie z gry. Kontury bledną już przy 24 px, pełne znaki na płytkach czyta się także przy 16.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pełna sylwetka z cienkim ciemnym rantem, bez płytki: 50%. Z grubym rantem: 79%. Koło zamiast kwadratu: 84%, bo znak musi być mniejszy.

## Odbiór

- [ ] Znaki zamienione na czarne plamy nadal da się od siebie odróżnić.
- [ ] Ta sama czynność ma wszędzie ten sam znak.
- [ ] Żaden znak nie powtarza kształtu groźnej rzeczy ze świata.

## Granice

Próba mówi, czy znaki da się odróżnić, a nie, czy ktoś rozumie je bez podpisu. To sprawdzi tylko człowiek, który widzi grę pierwszy raz.

## Źródło

[Z] rozpoznane znaki 24 px, 9° od środka wzroku 20 → 39 (dziś) → 94%, najmniejszy czytelny 64 → 34 → 21 px, najczęstsza pomyłka 33 → 25 → 8%.
