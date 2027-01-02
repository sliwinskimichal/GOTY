# Pokój 10: Stabilność

**W jednym zdaniu:** Zamykasz zmiany i pilnujesz, żeby gra działała wszędzie, zawsze i długo.

**Drzwi dalej:** Kandydat: pełne przejście bez błędu na każdym docelowym urządzeniu, wydajność trzymana przez dziesięć minut, lista odbioru odhaczona dowodami.

## Wchodzisz, gdy

- Szlif się skończył.
- Pojawia się błąd, zacięcie albo skarga z konkretnego telefonu.

## Co tu powstaje

- Poprawki błędów, wydajność, pamięć, wczytywanie.
- Sprawdzenie dostępności, tekstów i ekranów.
- Ostateczny miks na stabilnej wersji.

## Jak działasz

- Przy każdej poprawce ważysz ryzyko: naprawa też wprowadza błędy.
- Po każdej zmianie pełna próba na botach i zrzuty wzorcowe.
- Najpierw to, co blokuje, potem to, co wielu widzi, na końcu rzadkie przypadki.

## Czego tu nie robisz

- Nowych rzeczy, nawet małych.
- Zmian w fizyce. Skutki uboczne potrafią się dobrze schować.
- Przebudowy kodu dla porządku.

## Półki

<!-- auto: początek -->
Gotowe: 37 z 114. Pełna nazwa skilla to `dziedzina-nazwa`, plik leży w `.claude/skills/<pełna nazwa>/SKILL.md`.

- **[Dźwięk](../regaly/dzwiek.md)** (5): limiter-z-wyprzedzeniem, glosnosc-docelowa, pomiar-telefonu, start-po-dotknieciu, pauza-bez-trzasku
- **[Piasek](../regaly/piasek.md)** (4): klocki-wzorow, zanikanie-zmarszczek, daleka-powierzchnia, lamanie-powtarzalnosci
- **[Obiekty, skały, architektura](../regaly/obiekty.md)** (4): skala-do-gry, uproszczenie-siatki, pakowanie-siatek, poziomy-szczegolu
- **[Postać: jeździec](../regaly/postac.md)** (1): poziomy-szczegolu-postaci
- **[Stworzenie: czerw](../regaly/stworzenie.md)** (1): siatka-instancje
- **[Animacja](../regaly/animacja.md)** (2): ruch-w-shaderze, ruch-z-tekstury
- **[Menu i ekrany](../regaly/menu.md)** (6): pierwsza-klatka, ladowanie-szczere, wybor-jakosci, gest-wstecz, powrot-z-tla, jezyk-i-teksty
- **[Interfejs w czasie gry](../regaly/interfejs.md)** (9): pole-dotyku, bezpieczne-krawedzie, czytelnosc-na-jasnym, cyfry-stalej-szerokosci, odswiezanie-oszczedne, uklad-poziomy, odroznianie-barw, wielkosc-pisma, mniej-ruchu
- **[Pierwsze minuty](../regaly/samouczek.md)** (1): pomiar-nauki
- **[Teren i wydmy](../regaly/teren.md)** (3): siatka-wachlarz, szwy-bez-dziur, szum-bez-kratki
- **[Efekty](../regaly/efekty.md)** (1): czastki-miekkie

**Puste miejsca** (nie zgaduj; najpierw nauka albo rozdział z `wiedza/`): efekty (czas-zycia, kolejnosc-przezroczystych, budzet-przykrycia, dym-w-malym-buforze, czastki-na-karcie, powtarzalnosc-z-ziarna); swiatlo (cienie-kaskadowe, zaglebienia-w-ekranie, swiatlo-lokalne, wypiek-swiatla, cienie-bez-drzenia); obraz (ziarno-filmowe, pasy-na-niebie, ostrzenie, skalowanie-w-gore, wygladzanie-krawedzi, cztery-liczby-kadru, bufor-jasnosci); niebo (panorama-bez-szwu); burza (detal-z-bliska); kompozycja (mapa-spojrzenia); kamera (kadr-pionowy, bez-przenikania, priorytety-kamery, komfort, niezaleznosc-od-klatek); sterowanie (martwa-strefa, klawiatura-i-pad, zmiana-przypisan, gesty-systemowe, wiele-palcow, zapis-i-odtworzenie, opoznienie-zmierzone); czucie (suma-efektow); fizyka (wygladzanie-stanu, zderzenia-szybkich, powtarzalnosc); przeciwnicy (blad-jak-czlowiek); poziom (sprawdzenie-przejezdnosci, mapa-ciepla); zasady (opcje-pomocy, balans-botami); sceny (pominiecie); wydajnosc (pomiar-klatki, budzet-na-uklad, jakosc-automatyczna, rozdzielczosc-zmienna, mniej-rysowan, zaslanianie, przykrycie-pikseli, tekstury-lekkie, pamiec-na-telefonie, kompilacja-bez-zaciecia, bez-odsmiecania, szybkie-wczytanie, rozmiar-pliku, przegrzanie, karta-w-tle, utrata-kontekstu, pulapki-iphone, kafelkowy-procesor, dokladnosc-liczb, wyprzedzanie-glebi, polowa-klatek); testy (bot-przechodzi-gre, zrzut-wzorcowy, test-sterowania, dwadziescia-startow, rozne-ekrany, lista-odbioru, zgloszenie-bledu, numer-wersji); produkcja (zamkniecie-zmian); agent (liczby-zamiast-wrazen, stan-na-dysku, zapis-co-krok, dlugie-zadania).

**Dodatkowi kandydaci przy grze na Robloksa:** [roblox-triage](../../../../biblioteka/roblox/skills/roblox-triage/SKILL.md) (produkcja, testy); [roblox-datastore-persistence](../../../../biblioteka/roblox/skills/roblox-datastore-persistence/SKILL.md) (brak); [roblox-debugging-bugfix](../../../../biblioteka/roblox/skills/roblox-debugging-bugfix/SKILL.md) (testy); [roblox-localization-accessibility](../../../../biblioteka/roblox/skills/roblox-localization-accessibility/SKILL.md) (interfejs, menu); [roblox-security-economy](../../../../biblioteka/roblox/skills/roblox-security-economy/SKILL.md) (brak); [roblox-performance-optimization](../../../../biblioteka/roblox/skills/roblox-performance-optimization/SKILL.md) (wydajnosc); [roblox-mobile-playtest](../../../../biblioteka/roblox/skills/roblox-mobile-playtest/SKILL.md) (testy, interfejs); [roblox-playtest-qa](../../../../biblioteka/roblox/skills/roblox-playtest-qa/SKILL.md) (testy); [handoff](../../../../biblioteka/roblox/skills/handoff/SKILL.md) (agent); [zoom-out](../../../../biblioteka/roblox/skills/zoom-out/SKILL.md) (brak). W nawiasie nasz regał do porównania. Zacznij od [zapisu porównań](../../../../biblioteka/porownania.md).
<!-- auto: koniec -->

## Skąd to wiadomo

„The Art of Game Polish”; Bridgett 2008 (miks potrzebuje stabilnej bety); Hoyt 2022 (20–25% czasu po becie).
