---
name: interfejs-mniej-ruchu
description: Jedna brama dla wstrząsów, błysków i kołysania kamery, która pilnuje normy błysków i słucha ustawienia „mniej ruchu” w telefonie. Sięgnij, gdy dodajesz pioruny, wybuchy, drżenie ekranu albo ruch kamery.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-28
---

# Mniej ruchu

## Problem

Naturalny piorun miga kilka razy. Przy uderzeniach co 50 m daje to 6 błysków całego ekranu na sekundę, a norma bezpieczeństwa dla osób z padaczką pozwala na 3. Dzisiejsza gra zna ustawienie telefonu tylko przy pierwszym uruchomieniu i obsługuje 3 sytuacje z 6.

## Przepis

1. Wszystko idzie przez `Ruch`: `wstrzasnij(a)`, `blysnij(moc, t)` i raz na klatkę `krok(dt, t)`.
2. `blysnij()` zapala ekran najwyżej 2 razy na sekundę i gaśnie .35 s. Ponad limit zwraca `false`: piorun na niebie rysuj zawsze, tylko bez rozjaśniania kadru.
3. Wstrząsy dodają się jak energia i nigdy nie przesuną obrazu o więcej niż 14 px.
4. Przechył kamery i zmianę kąta widzenia mnóż przez `kamera` z wyniku. To one ruszają brzegiem obrazu, gdy wstrząsy są już wyłączone.
5. Wybór gracza ma trzy stany: jak w telefonie, pełny, spokojny. Zapisuj tylko ręczny wybór.
6. Animacje strony gasi jedna reguła z `css`, zależna od `data-ruch`, a nie od samego zapytania o system.

## Kod

const r = new Ruch({ wybor: zapis.ruch ?? null }); if (piorun) r.blysnij(.55, czas); const q = r.krok(dt, czas); kamera.x += q.x; kadr.jasnosc += q.blysk;

## Próba

Czy gra nie błyska za często i naprawdę uspokaja się na życzenie?

| Miara | zwykła wersja | dziś w grze | bez wstrząsów i błysków dla wszystkich | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| błyski całego ekranu w najgorszej sekundzie burzy (norma: do 3) | 6 | 2 | 0 | 1 | < 2,5 |
| ruch brzegu obrazu po włączeniu „mniej ruchu” (px/s) | 114 | 54,8 | 0 | 11,1 | < 25 |
| dobrze obsłużone sytuacje z ustawieniem (z 6) | 2 | 3 | 4 | 6 | > 5,5 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-mniej-ruchu`.

## Odrzucone

Wyłączenie wszystkiego u wszystkich: spokojnie, ale uderzenie nie ma siły, a wybór gracza nic nie znaczy. Pojedynczy błysk na piorun, jak dziś: w normie, lecz bez zabezpieczenia na przyszłe efekty.

## Odbiór

- [ ] Przełączenie „mniej ruchu” w telefonie działa bez zamykania gry.
- [ ] W trybie spokojnym horyzont stoi, a o uderzeniu mówią pasek, dźwięk i pył.
- [ ] W najgorszej sekundzie burzy ekran błyska najwyżej 2 razy.

## Granice

Jasność błysku przeliczona ze wzoru gry na średnią jasność kadru z burzy, bez renderowania całej sceny. Nie zastępuje badania programem do analizy błysków.

## Źródło

[Z] błyski w najgorszej sekundzie 6 → 2 (dziś) → 0 → 1, ruch brzegu obrazu w trybie spokojnym 114 → 55 → 0 → 11 px/s, sytuacje 2 → 3 → 4 → 6 z 6. [S] WCAG 2.3.1: najwyżej trzy błyski na sekundę.
