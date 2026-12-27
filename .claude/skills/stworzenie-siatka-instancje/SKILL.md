---
name: stworzenie-siatka-instancje
description: "Tysiąc łusek w kilku rysowaniach i 12 kB danych na klatkę: stały bufor z miejscem na ciele, krzywa ciała w teksturze, trzy poziomy siatki. Użyj, gdy długie ciało, wąż, lina lub kolumna wozów składa się z setek kopii i dławi telefon."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Łuski jako kopie na krzywej

## Problem

Macierz dla każdej łuski liczona co klatkę kosztuje procesor 8 ms i 104 kB wysyłki, a cały pancerz ma 184 tysiące trójkątów, choć trzy czwarte ciała leży za kamerą.

## Przepis

1. Raz, przy ładowaniu, zapisz dla łuski osiem liczb: miejsce na ciele, rozmiar, pochylenie, promień skóry i odmianę (`instancje`). Ułóż je od głowy do ogona.
2. Co klatkę wyślij tylko krzywą ciała: 256 próbek po trzy wiersze (`krzywa`). Oddech i falę łusek dołóż w wolnych kanałach.
3. W shaderze złóż osie łuski z krzywej (`luskaNaCiele`). Próbki łącz przez `mix`, bo nie każdy telefon filtruje tekstury 32-bitowe.
4. Rysuj tylko zakresy, które widać (`zakresy`): z kamery jazdy to pierwsze 34 metry.
5. Łuski dalej niż 15 m od kamery rysuj siatką 50 trójkątów, bardzo dalekie siatką 20 (`POZIOMY`).
6. Kolce, pasażerów i cień prowadź po tej samej krzywej. Jedna tekstura obsługuje wszystko.

## Kod

gl.texSubImage2D(…, 256, 3, gl.RGBA, gl.FLOAT, krzywa(rama)); for (const z of zakresy(F.lista)) rysuj(z.od, z.ile, POZIOMY[z.poziom]);

## Próba

Czy cały pancerz da się narysować tanio, nie zmieniając obrazu?

| Miara | macierz dla każdej łuski w JS | krzywa w teksturze, wszystko pełne | przepis | Warunek |
|---|--:|--:|--:|---|
| trójkąty pancerza w kadrze gry (tys.) | 184 | 184 | 34,5 | < 40 |
| dane wysyłane co klatkę (kB) | 104 | 12 | 12 | < 16 |
| praca procesora na klatkę (ms) | 8,3 | 0,52 | 0,67 |  |
| największe przesunięcie łuski względem wzoru (mm) | 0 | 6,7 | 6,7 | < 40 |
| kadr widocznie zmieniony przez poziomy szczegółu (%) | 0 | 0 | 1,2 | < 3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-siatka-instancje`. Dwa kadry z kamery gry obok siebie: pełne łuski (184 tys. trójkątów) i przepis (35 tys.). Bez przełączania w tę i z powrotem nie widać różnicy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Promień skóry w teksturze krzywej: na fałdach skacze, a próbki co pół metra go rozmywały, więc łuski odjeżdżały o 84 cm. Promień i pochylenie trafiły do stałego bufora i błąd spadł do 7 mm.

## Odbiór

- [ ] Wysyłka na klatkę nie rośnie z liczbą łusek.
- [ ] Przy spojrzeniu wstecz (`wstecz: true`) widać całe ciało.
- [ ] Przełączenie poziomu siatki nie miga na zakręcie.

## Granice

Czas 0,7 ms zmierzono na procesorze stanowiska, nie na telefonie. WebGL2 nie ma rysowania od wybranej kopii, więc każdy zakres potrzebuje przesuniętych wskaźników atrybutów. Cień rysuj tymi samymi zakresami, ale o 10 m dłuższymi, bo ciało za kamerą też rzuca cień w kadr.

## Źródło

[Z] trójkąty 184 → 184 → 35 tys.; dane na klatkę 104 → 12 → 12 kB; procesor 8,3 → 0,5 → 0,7 ms; największe przesunięcie łuski 6,7 mm; kadr widocznie zmieniony przez poziomy 1,2%.
