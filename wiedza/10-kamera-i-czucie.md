# Kamera i czucie gry: liczby

Większość liczb zebrał projekt `m4bwav/game-juice` (MIT) z książek i wykładów Swinka, Schella, Hodent, Rogersa, Nijmana i Eiserloha. **[K]**

## Reakcja

- Poniżej 100 ms gracz czuje „to zrobione przeze mnie”. Pętla korekty trwa ok. 240 ms i żaden efekt nie może jej blokować.
- Wybaczanie: skok jeszcze 80–150 ms po zejściu z krawędzi, dotyk zapamiętany na 100–150 ms.
- Kolejność pracy: reakcja → krzywe przyspieszeń → kontakt → kamera → dźwięk w tej samej klatce z losową wysokością ±6%.

## Uderzenie

| Rzecz | Lekkie | Ciężkie |
|---|---|---|
| Stop-klatka | 33–100 ms | 130–150 ms, cząstki jadą 15% prędkości, dotyk zapamiętywany |
| Wstrząs | trauma +0,2 | trauma +0,5, zanik 1,0–1,5 na sekundę, przesunięcie = max · trauma² · szum, obrót do 3° |

- Trzy stopnie wagi zdarzeń, największy dla najrzadszego. Ekran, który zawsze się trzęsie, nie ma wybuchów.
- Dwa, trzy zgodne kanały (obraz, dźwięk, kamera, wibracja) biją jeden mocny.
- Obrys uderzenia o ok. 0,08 m mniejszy niż rysunek: gracz ma czuć, że mu wybaczono.
- Bliskie minięcie (poniżej ok. ćwierci toru) nagrodzić dźwiękiem i krótkim poszerzeniem pola widzenia o 6–16°, zanik `exp(−4t)`.
- Zdobycz: powiększenie ×1,3 i zniknięcie w 150–250 ms. Seria sukcesów podnosi ton o półton od trzeciego, najwyżej o cztery.
- Liczniki odświeżać ok. 10 razy na sekundę, bo inaczej migoczą i nie da się ich przeczytać.
- Wibracja: 12 ms zwykły sukces, 15-30-15 najlepszy, 25 ms porażka. Tylko z przełącznikiem.

## Kamera

- Wygładzanie zawsze `1 − exp(−k·dt)`. Zwykłe `lerp(a, b, 0,1)` co klatkę zachowuje się inaczej przy 30 i 120 kl./s: opóźnienie ok. 90 px zamiast 19 px. **[K]** (awesome-gamedev-agent-skills)
- Kamera pościgowa: k = 6–7 na sekundę, przechył tylko 35% przechyłu pojazdu (pełny wywołuje mdłości), pole widzenia do +14° z prędkością.
- Wstrząs dodawać na samym końcu, do gotowej pozycji. Wpisany w cel śledzenia walczy z wygładzaniem.
- Po odrodzeniu twarde cięcie i zerowanie wygładzania, inaczej kamera strzela przez cały poziom.
- Kamerę zauważa się wtedy, gdy zawodzi. Bliska płaszczyzna nie może przecinać bohatera. **[S]** (John Nesky, Journey, GDC)

## Poczucie prędkości

- W Mass Effect bieg po Cytadeli zmieniał tylko pole widzenia, prędkość była ta sama. **[S]**
- Najmocniejsze są bliskie przedmioty mijane tuż obok i niska kamera nad ziemią. **[S]**
- Rozmycie ruchu nie jest pewnym środkiem: jedno badanie wykazało, że silne **zmniejsza** odczuwaną prędkość, inne nie widzą różnicy. Ma służyć gładkości, nie prędkości. **[S]**

## Sterowanie na telefonie

- W pionie gra ma działać jednym kciukiem. Ważne rzeczy w zasięgu kciuka, ustawienia i rzadkie przyciski u góry. **[S]**
- Najwyżej 5–6 aktywnych elementów na ekranie naraz. **[S]** (Fortnite)
- Interfejs odsuwać od wcięcia ekranu i paska gestów wartościami systemowymi (`env(safe-area-inset-*)`), a nie stałą liczbą pikseli. **[S]** (Apple)
- Tryb dla leworęcznych: lustrzane odbicie. **[S]**

## Trzy stopnie odpowiedzi (awesome-gamedev-agent-skills) **[K]**

| Zdarzenie | Wstrząs | Zatrzymanie | Cząstki |
|---|---|---|---|
| Małe | 0,10–0,20 | brak | 0–4 |
| Średnie | 0,30–0,50 | 0,04–0,06 s | 6–12 |
| Duże | 0,70–1,0 | 0,10–0,15 s | 20–40 |

- Wstrząs = uraz² × siła, uraz maleje o 1,2 na sekundę.
- Zatrzymanie liczyć osobno dla postaci: bohater 0,06–0,09 s, uderzony 0,10–0,13 s. Uderzony drga, a nie stoi. Wciśnięcia z tego czasu trafiają do bufora. (guizang)
- Film ma skończyć się **dokładnie** w ujęciu gry i rozpędzać się stopniowo. Cięcie na końcu odbiera wrażenie, że to ten sam świat. (guizang)
- Smycz kamery najwyżej 3–4 m, zbliżenie w granicach 0,95–1,3. Przeszkoda między kamerą a bohaterem robi się przezroczysta. (guizang)

## Kontakt z terenem przy szybkiej jeździe (Versant, narty) **[K]**

- Stopa to punkt, narta to dwa metry sztywnej deski. Próbkuj teren **wzdłuż całej długości**, posadź na najwyższym styku i pochyl do tego, co jest pod spodem. Inaczej czubki wbijają się w śnieg albo tyły wiszą, a oko od razu widzi zabawkę. To samo dotyczy wszystkiego, co długie i jedzie po wydmach.
- Noga liczona wstecz od stopy wzorem cosinusów, bez iteracji.
- Nachylenie stoku dryfuje powolnym szumem między łagodnym a stromym. Stałe nachylenie po minucie przestaje być czuć.
- Dźwięk robi połowę roboty: wiatr to szum z filtrem otwieranym prędkością, a zgrzyt krawędzi zależy od tego, **jak mocno krawędź naprawdę trzyma**, nie od wychylenia gałki.
- Fizyka w stałych podkrokach, zderzenia sprawdzane po torze ruchu, a nie w punktach.
