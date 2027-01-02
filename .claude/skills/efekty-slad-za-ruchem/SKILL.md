---
name: efekty-slad-za-ruchem
description: Gładka wstęga za szybkim końcem szala, kosturem albo odłamkiem, tej samej długości na wolnym i szybkim telefonie. Sięgnij, gdy ślad ma kanty, skraca się przy spadku klatek albo skręca się w ostrym zakręcie.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Wstęga za ruchem

## Problem

Zwykła wstęga łączy ostatnie 12 klatek prostymi odcinkami. Na telefonie z 30 klatkami jest ponad trzy razy dłuższa niż na telefonie ze 120.

## Przepis

1. Zapisuj punkty z godziną, a nie klatki. Długość wstęgi to czas, na przykład 0,32 s.
2. Ostatni punkt zawsze leży w bieżącym miejscu. Na stałe zapisz go dopiero, gdy minie jedna dwudziesta długości wstęgi.
3. Między punktami prowadź krzywą przez miejsce i prędkość (Hermite) z prawdziwych odstępów czasu. Na końcach niech zgina się jak obok, ale o połowę słabiej.
4. Podziel czas na 24 równe kawałki i dopiero z nich zrób siatkę.
5. Szerokość i krycie maleją z wiekiem. Poniżej 4 m/s wstęgi nie ma, pełna jest od 12 m/s.
6. W ostrym zakręcie przytnij wewnętrzny brzeg do promienia łuku. Inaczej wstęga się wywija.
7. Po przeniesieniu postaci do punktu kontrolnego wywołaj `urwij()`.
8. Dodaj ciemną obwódkę. Jasna wstęga na jasnym piasku bez niej znika.

## Kod

const w = new Wstega({ zyje: .32, szer: .3, prog: [4, 12] }); // raz
w.dodaj(t, x, y, z); const g = w.siatka(t, oko); // co klatkę: g.v, g.w po 4 liczby na wierzchołek, g.i trójkąty; bok zamiast oka = wstęga ustawiona jak ostrze

## Próba

Jak pociągnąć za szybkim przedmiotem wstęgę, która jest gładka i tak samo długa na wolnym i szybkim telefonie?

| Miara | zwykła wersja | punkty z godziną, proste odcinki | przepis | Warunek |
|---|--:|--:|--:|---|
| długość wstęgi przy 30 i 120 klatkach na sekundę różni się o (%) | 233 | 3 | 0,18 | < 5 |
| najdalej od prawdziwego toru (część szerokości wstęgi, 30–120 klatek na sekundę) (%) | 17,8 | 17,8 | 9,7 | < 15 |
| najgorsze wywinięcie w zakręcie (część pola) (%) | 3,2 | 1,3 | 0,22 | < 2 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-slad-za-ruchem`. Trzy ruchy przy 30 klatkach na sekundę: cięcie, koniec szala, odłamek. U góry zwykła wstęga z kantami i cienkim ogonem, na dole przepis: równy łuk z zaokrąglonym końcem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Punkty z godziną połączone prostymi: długość dobra, ale kanty zostają. Pełne dopasowanie zgięcia na końcach: koniec wstęgi wyprzedzał przedmiot.

## Odbiór

- [ ] Przy 30 i 120 klatkach na sekundę wstęga ma tę samą długość.
- [ ] Po wczytaniu punktu kontrolnego nie ma kreski przez cały ekran.
- [ ] Wolny ruch nie zostawia śladu.

## Granice

Jedna wstęga na przedmiot. Przy setkach odłamków wystarczy krótka kreska z `efekty-iskry-i-okruchy`. W zakrętach ciaśniejszych niż szerokość wstęgi zostaje ślad wywinięcia (0,2% pola).

## Źródło

[Z] 12 klatek i proste odcinki → punkty z godziną, proste odcinki → przepis: długość przy 30 i 120 klatkach na sekundę różni się o 233 → 3 → 0,2%; najdalej od prawdziwego toru 17,8 → 17,8 → 9,7% szerokości wstęgi; najgorsze wywinięcie 3,2 → 1,3 → 0,2%. [K] Cięcie: najszersze tuż za czołem, ostry brzeg zewnętrzny, gaśnie od ogona: rng-vfx (MRRengi, MIT).
