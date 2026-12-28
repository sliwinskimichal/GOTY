---
name: interfejs-uklad-poziomy
description: Cały interfejs jazdy na jednej siatce miejsc, która po obróceniu telefonu przenosi wskaźniki, a przyciski zostawia pod kciukiem. Sięgnij, gdy gra ma działać w pionie i w poziomie albo elementy nachodzą na siebie na małym telefonie.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: uklad, stabilnosc
  sprawdzony: 2026-12-28
---

# Układ w poziomie

## Problem

Układ z pionu po obróceniu telefonu ma 18% elementów uciętych, nałożonych albo pod kciukiem. Dzisiejsza gra, z osobnymi regułami dla poziomu, ma ich 32%: komunikat wchodzi na punkty, a karta aktu poza ekran.

## Przepis

1. Weź `html` i `css`. Zawierają gotowe paski, serię, punkty, komunikat, kartę aktu i trzy przyciski z poprzednich przepisów.
2. Przyciski mają stałe miejsce liczone od prawego dolnego rogu, w obu położeniach telefonu to samo. Pamięta je kciuk, nie oko.
3. Lewy dół zostaje pusty, bo tam pojawia się ster.
4. W poziomie burza i chwyt schodzą się w jeden rząd na środku góry, 6,5 stopnia od miejsca, na które patrzy gracz. W rogu byłoby 11.
5. Pod nimi, zawsze w tej kolejności: seria, komunikat. Karta aktu stoi w tym samym pasie co komunikat, więc nigdy nie widać obu.
6. Na starcie i z `pilnuj()` wołaj `miejsca(u, teksty, karty)`. Kładzie łuk bursztynu przy ostrodze i zwraca wolny prostokąt. Ostrzeżenia, strzałki i punkty przy rzeczach trzymaj tylko w nim.
7. Każdą zmianę sprawdź na pięciu telefonach z wcięciami z próby. Najczęściej psuje się 667 × 375.

## Kod

document.body.insertAdjacentHTML('beforeend', html); let M; const uloz = () => { M = miejsca(u, teksty, karty); }; uloz(); pilnuj(u, uloz); // potem: y = clamp(y, M.gora.napis, M.y1). Gotowa klasa: wiedza/proby/pary/interfejs/hud.mjs

## Próba

Czy interfejs w poziomie jest tak samo czytelny i nic nie leży pod kciukiem ani wycięciem?

| Miara | zwykła wersja (układ z pionu) | dziś w grze | wskaźniki na dole pośrodku | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| elementy ucięte, nałożone albo pod kciukiem (pięć telefonów) (%) | 20 | 32 | 0 | 0 | < 1 |
| burza i chwyt odczytane naraz jednym spojrzeniem (11 = zgadywanie) (%) | 100 | 59,8 | 100 | 100 | > 95 |
| ile razy mniejsze mogłyby być wskaźniki, żeby dalej było 90% (×) | 3,3 | 0,42 | 6,1 | 5,7 |  |
| trasa i jeździec pod interfejsem (%) | 0,067 | 0 | 0,067 | 0,067 | < 5 |
| wskaźniki od miejsca, na które patrzy gracz (stopni) | 11 | 10,4 | 5,7 | 6,5 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-uklad-poziomy`. Ten sam kadr jazdy w poziomie w czterech układach. W układzie z pionu seria leży na komunikacie, w dzisiejszym jest osiem małych napisów, w przepisie wskaźniki stoją w jednym rzędzie u góry.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wskaźniki na dole pośrodku: tak samo czytelne i bez kolizji. Wybrana jest góra, bo w pionie też są u góry, a dół zasłaniałby grzbiet czerwia. To wybór, a nie wynik pomiaru. Karta aktu niżej niż komunikat: wchodziła na nią seria i punkty.

## Odbiór

- [ ] Na ekranie 667 × 375 z otwartym komunikatem i serią nic na sobie nie leży.
- [ ] Po obróceniu telefonu w czasie jazdy przyciski są w tym samym miejscu względem rogu.
- [ ] Wycięcie aparatu po lewej i po prawej niczego nie zasłania.

## Granice

Paski są tak grube, że model oka czyta je także w rogu; przeniesienie daje zapas, a nie ratuje odczyt. Tablety i telefony składane nie były sprawdzane.

## Źródło

[Z] pięć telefonów z wcięciami w Chromium: kłopoty 20 → 32 (dziś) → 0 → 0%, burza i chwyt naraz 100 → 60 → 100 → 100%, wskaźniki mogłyby być mniejsze 3,3 → 0,4 → 6,1 → 5,7 raza, trasa zasłonięta najwyżej w 0,1%. Cały interfejs na sześciu przejazdach: bez wolnego prostokąta złe chwile w 1–19% czasu, z nim 0%.
