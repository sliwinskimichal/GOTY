---
name: interfejs-strefa-kciuka
description: "Układ przycisków i danych wobec prawdziwych kciuków: główna akcja w rogu, następna po łuku, zasób jako łuk nad przyciskiem. Sięgnij, gdy rozstawiasz sterowanie dotykowe w pionie albo gdy gracz mówi, że nie widzi czegoś spod palca."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: wycinek, uklad
  sprawdzony: 2026-12-28
---

# Strefa kciuka

## Problem

Kciuk ma 18 mm szerokości i zasłania to, co stoi obok przycisku. Pierścień zasobu wokół przycisku, częsty w grach, jest w 92% zakryty dokładnie wtedy, gdy zasób się zużywa.

## Przepis

1. Licz w milimetrach od nasady kciuka, nie w procentach ekranu: `nasada(w, h, strona)`.
2. Najczęstsza akcja w rogu, następne po łuku wokół niej: `rozloz(w, h, [{ id, r }])`. Kciuk wtedy się obraca, a nie sięga.
3. Dane stale czytane daj na górę, w jednym rogu. Pod kciukami nie stawiaj niczego, co trzeba przeczytać.
4. Zasób przycisku pokaż jako `luk(b, w, h)`: ćwierć okręgu nad przyciskiem, 28 px poza szerokością kciuka.
5. Sprawdź kadr funkcją `zaslania(w, h, strona, x, y)`: jeździec i trasa przed głową muszą zostać odkryte.

## Kod

const P = rozloz(w, h, [{ id: 'nurkuj', r: 58 }, { id: 'ostroga', r: 44 }]), L = luk(P[1], w, h); // L.x, L.y, L.r, L.od, L.do

## Próba

Czego nie widać spod kciuków, gdy gra się dwiema rękami w pionie?

| Miara | zwykła wersja | dziś w grze | przepis | Warunek |
|---|--:|--:|--:|---|
| wskaźniki zasłonięte kciukami (średnio w czasie jazdy) (%) | 6,3 | 0 | 0,76 | < 3 |
| zapas bursztynu zasłonięty, gdy palec trzyma ostrogę (%) | 92,3 | 0 | 5,3 | < 10 |
| jeździec i trasa pod kciukami w najgorszych 5% chwil (%) | 0 | 0 | 0 | < 8 |
| droga kciuka między nurkowaniem a ostrogą (mm) | 14,3 | 19,1 | 19,1 | < 20 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-strefa-kciuka`. Trzy układy na tym samym kadrze, kciuki zaznaczone różowo. W zwykłej wersji lewy kciuk leży na danych u dołu, a prawy na pierścieniu. W przepisie łuk zostaje widoczny nad palcem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pierścień wokół przycisku: 92% zakryte. Łuk odchylony w bok, na promieniu większym od kciuka o 20 px: 12,5% zakryte, bo sięga tam lewy kciuk.

## Odbiór

- [ ] Zasób widać, gdy palec trzyma przycisk, który go zużywa.
- [ ] Kciuk przechodzi między dwiema głównymi akcjami o najwyżej 20 mm.
- [ ] Postać i droga przed nią nigdy nie leżą pod kciukiem.

## Granice

Policzone dla dwóch rąk w pionie, 412 × 915, i średniej dłoni. W poziomie i dla lewej ręki użyj tych samych funkcji z innymi danymi. Nikt jeszcze nie sprawdził tego palcem.

## Źródło

[Z] zapas zakryty przy wciśniętej ostrodze 92,3 → 0 (dziś, pasek u góry) → 5,3%, wszystkie wskaźniki 6,3 → 0 → 0,8%, droga kciuka 14,3 → 19,1 → 19,1 mm. [S] rozmiar kciuka i zasięg jednej ręki: Karlson i Bederson, Microsoft Research.
