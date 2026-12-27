---
name: menu-ustawienia-minimum
description: Pięć ustawień wybranych z prawdziwych skarg graczy, z wartościami z telefonu i pamięcią odporną na zepsuty zapis. Sięgnij, gdy układasz ekran ustawień albo ktoś chce dopisać do niego kolejną opcję.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Najmniejsze ustawienia

## Problem

Wśród 1953 komentarzy pod 27 grami 3D w przeglądarce nikt nie poprosił o wybór jakości grafiki, a od niej zaczyna się dzisiejszy ekran. Nie ma na nim czułości steru, o którą upomina się 7 osób.

## Przepis

1. Dopisz opcję tylko wtedy, gdy ktoś się na coś skarży, a gra nie umie sama tego ustalić.
2. Pierwsza jest rzecz, od której robi się niedobrze: „Wstrząsy i błyski”. Potem „Ster”, „Dźwięk”, „Muzyka”, „Wibracje”.
3. Wartość domyślną weź z urządzenia, na przykład ograniczenie ruchu włączone w systemie.
4. Opcji, która tu nic nie zmienia, nie pokazuj. Wibracji nie ma na komputerze ani na iPhonie.
5. Klawisze czytaj po miejscu (`event.code`) i daj dwa zestawy, litery i strzałki. To załatwia 9 z 16 próśb o klawisze bez żadnego ekranu.
6. Płynność załatwia automat. Skarg na zacinanie było kilkanaście, ale nikt nie chciał ustawiać tego sam.
7. Zapisuj tylko to, co gracz zmienił. Nieznana wartość wraca do domyślnej.

## Kod

const u = new Ustawienia('przed-burza-2', { zmiana: (z) => { dzwiek.glos(z.glos); ster.moc = z.ster; } }); el.innerHTML = u.html(); u.podlacz(el, zamknij);

## Próba

Które ustawienia są naprawdę potrzebne i jak szybko gracz znajdzie to, którego szuka?

| Miara | zwykła wersja | wszystko, co się da | przepis | Warunek |
|---|--:|--:|--:|---|
| skargi bez odpowiedzi na ekranie i w samej grze (%) | 17,5 | 0 | 0 | < 5 |
| czytanie, zanim gracz trafi na swoją opcję (s) | 2,4 | 6,9 | 1,2 | < 2 |
| treść poza ekranem na najgorszym z trzech ekranów (px) | 0 | 504 | 0 | < 1 |
| opcji | 6 | 16 | 5 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-ustawienia-minimum`. Dzisiejszy panel z jakością obrazu na górze, lista szesnastu suwaków zasłaniająca grę i przepis: pięć wierszy na dole, z zaznaczoną wartością i podpisami, a nad nimi widoczna scena.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wszystko, co się da, szesnaście opcji: odpowiada na te same skargi, ale trzeba przeczytać siedem sekund tekstu, a 504 px listy leży poza ekranem.

## Odbiór

- [ ] Każda opcja ma za sobą policzoną skargę albo wymóg dostępności.
- [ ] Ekran mieści się bez przewijania na 360 × 640 i poziomo.
- [ ] Z zepsutym zapisem i w trybie prywatnym gra startuje z wartościami domyślnymi.

## Granice

Skargi pochodzą od czytelników Hacker News, czyli głównie z komputerów i od ludzi technicznych. Liczone ręcznie, z błędem jednej lub dwóch osób. Gracze, którzy potrzebują zmiany pojedynczych klawiszy (7 osób), dostają tylko drugi zestaw.

## Źródło

[Z] skargi bez odpowiedzi 17,5 → 0 → 0%, czytanie do właściwej opcji 2,4 → 6,9 → 1,2 s, poza ekranem 0 → 504 → 0 px. [Z] liczba osób: klawisze 16, mdłości 15, czułość steru 7, głośność 2, jakość grafiki 0. [K] „jeśli ustawień nie da się użyć, to jakby ich nie było”: K. Stevens, EA, GDC Summer 2020.
