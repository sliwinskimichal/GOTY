---
name: interfejs-wielkosc-pisma
description: Pismo w grze rośnie razem z ustawieniem telefonu i z powiększeniem strony, a ekran się przebudowuje, zamiast ucinać napisy. Sięgnij, gdy budujesz jakikolwiek ekran z tekstem albo ktoś zgłasza, że litery są za małe.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: stabilnosc
  sprawdzony: 2026-12-28
---

# Wielkość pisma

## Problem

Pismo zapisane w px nie reaguje na ustawienie telefonu, a po powiększeniu strony układ się rozjeżdża. Przy tekście 130–200% dobrze widać tylko 24% napisów w stylach z px i 28% w dzisiejszej grze, w której do tego w co czwartym przypadku znika główny przycisk.

## Przepis

1. Wstaw `META` do `<head>`. Bez tego znacznika telefon nie ruszy pisma na stronie. Działa także w ramce.
2. Przepuść gotowe style przez `naRem()`, a style ekranu jazdy najpierw przez `wReku()`: przyciski i paski zostają tej samej wielkości w ręku, rośnie tylko pismo.
3. Na końcu dopisz `css`: menu przewija się w pionie, główny przycisk zostaje na dole, a opcje schodzą jedna pod drugą.
4. Warunki przebudowy pisz jako `@container (max-width: … rem)`. Liczą, ile liter się mieści, więc działają przy każdym sposobie powiększenia.
5. Nigdy nie ustawiaj `html{font-size}` w px, bo kasuje to wybór gracza. Własna opcja mnoży procenty: `ustaw(1.3)`.
6. Pismo od 40 px nie rośnie dalej. Sufit pilnuje, żeby komunikat nie wszedł na drogę.
7. Poziom rozpoznawaj po `orientation:landscape`, nie po samej wysokości: powiększona strona w pionie też jest niska.

## Kod

styl.textContent = naRem(wReku(jazda)) + naRem(menu) + css; if (zapis.pismo) ustaw(zapis.pismo);

## Próba

Czy gracz, który ma w telefonie duże litery, dostaje w grze duże litery i cały ekran?

| Miara | zwykła wersja (px) | dziś w grze | samo rem | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| napisy, które urosły tyle, ile trzeba, i są w całości widoczne (4 ekrany, 3 telefony, 5 powiększeń) (%) | 23,6 | 28,3 | 81,9 | 100 | > 97 |
| główny przycisk na ekranie bez przewijania (%) | 100 | 76,7 | 100 | 100 | > 99 |
| największe przesunięcie napisu, gdy nikt niczego nie powiększył (px) | 0 | null | 0 | 2 | < 4 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-wielkosc-pisma`. Telefon 360 × 640 z tekstem ustawionym na 200%, jazda i ustawienia. W px i w dzisiejszej grze litery zostają małe, przy samym rem punkty wchodzą na pasek, a opcje na siebie; w przepisie wszystko jest duże i osobne.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Samo rem bez przebudowy: 82%, bo napisy rosną, ale nachodzą na siebie. Jednostki vw dla pisma: nie reagują na ustawienie telefonu.

## Odbiór

- [ ] Telefon z największym tekstem w systemie: jazda, pauza, ustawienia i wynik bez uciętego słowa.
- [ ] Główny przycisk widać bez przewijania, także przy stronie powiększonej dwa razy.
- [ ] Przy zwykłym tekście ekrany wyglądają tak samo jak przedtem.

## Granice

Sprawdzone w Chromium 159, który przyjmuje wielkości 1, 1,15, 1,3, 1,5, 1,8 i 2. Safari na iPhonie nie było sprawdzane: tam licz na powiększenie strony i własną opcję. Napisy 26 px rosną do 40, czyli 1,5 raza, a nie 2.

## Źródło

[Z] 4 ekrany, 3 telefony, 5 powiększeń: dobre napisy 24 → 28 (dziś) → 82 (samo rem) → 100%, główny przycisk na ekranie 100 → 77 → 100 → 100%, zmiana układu przy zwykłym tekście 2 px. [S] Wytyczne Xbox i WCAG: tekst powiększany do 200%; wielkość liter zmienia około jednej trzeciej użytkowników telefonów.
