# Dźwięk

Gotowe przepisy z kodem i próbami: 34 skille `dzwiek-*` i 14 skilli `muzyka-*`. Ten rozdział mówi, **dlaczego** tak, i co robią inni. Agent nie słyszy: wszystko niżej oznaczone **[Z]** to pomiary, a nie wrażenia. Ostatnie słowo ma człowiek ze słuchawkami.

## Szyny i głośność **[K]**

- Układ: Master ← Muzyka ← szyna przyciszania, Efekty, Otoczenie, Interfejs, Głos. Każdy suwak do kwadratu przed zamianą na decybele, bo liniowy działa tylko w dolnej ćwiartce.
- Szczyt rzeczywisty najwyżej −1 dBTP. Średnia głośność na telefon ok. −18 LUFS (±2), na telewizor ok. −24. Mierzyć programem, nie uchem: `ffmpeg -i plik -af ebur128 -f null -`.
- Muzyka ok. jednej trzeciej głośności efektów. Dźwięk sukcesu ma być najgłośniejszy i najczystszy.
- Przyciszanie muzyki pod efekty: próg −30 dB, stosunek 4:1 do 8:1, powrót 300–500 ms.

## Muzyka, która reaguje **[K]**

- Warstwy pionowe: ten sam utwór w kilku ścieżkach, których głośność idzie za napięciem.
- Przejścia tylko na granicy taktu. Krótkie wstawki przykrywają zmianę.
- Rozpoczyna się dopiero po pierwszym dotknięciu ekranu, bo przeglądarka inaczej nie pozwoli.

## Projektowanie efektu dźwiękowego **[K]**

- Ruch efektu powiedzieć na głos. Rytm głosu jest rytmem efektu: „szszsz… **bum** …trr trr”. (rng-vfx)
- Wybrać dwa, trzy kanały odpowiedzi na zdarzenie: obraz, dźwięk, wibracja. Wszystkie naraz są szumem.

## Wiatr i jazda z samego szumu (Versant, MIT) **[K]**

- Wiatr: szum brązowy (`ostatni = ostatni·0,92 + biały·0,08`, ×3,2) → filtr dolnoprzepustowy 320 + 1200·prędkość Hz → podbicie 220 Hz o 6 dB. Głośność 0,035 + 0,13·prędkość, podmuchy z powolnego oscylatora 0,15 + 0,25·prędkość Hz.
- Skręt: szum przez filtr pasmowy 1800 + 1600·siła Hz, przesunięty w stronę skrętu o 0,6.
- Świst przy starcie: 700 → 3400 Hz w 0,22 s, a wiatr w tym czasie cichnie do 0,3.
- Lądowanie: sinus 95 → 48 Hz w 0,18 s i szum poniżej 1100 Hz.
- iPhone z przełącznikiem ciszy: przed utworzeniem kontekstu ustawić `navigator.audioSession.type = 'playback'`.
- Pauza: najpierw ściszyć całość, po 200 ms uśpić kontekst. Odwrotna kolejność trzaska.

## Journey: dźwięk, który opowiada (Steve Johnson) **[K]**

- Jeden przycisk, cztery wołania zależne od długości naciśnięcia. Zebranie jednego symbolu to jedna nuta, pięciu – średnia ozdoba, dziesięciu – duża.
- Wodospad piasku to dwie warstwy: daleka, rozmyta, i bliska, jasna z pomrukiem.
- Głosy latających stworzeń losowane co kilka sekund brzmiały „głupio i mechanicznie”. Pomogło dopiero szesnaście kategorii z powodem: pomruk, śmiech, pytanie, przebudzenie, „chodź tu”, „o-o”, „znalazłem coś”, jęk, świętowanie i inne. Stworzenia zaczęły wydawać się mądre.
- Szal ma osobne pętle środka i końca, sterowane prędkością, wiatrem i długością. 64 układy.
- Lewy krok brzmi inaczej niż prawy. Podmuchy na dźwiękach to głośność minus losowe powolne fale.
- Gwiżdżące kamienie nastrojono do tonacji muzyki. Śpiew rozstraja się, gdy postać słabnie.
- Niski ton niszczył małe głośniki telewizorów. Trzeba było go odciąć.

## Stworzenia i uderzenia **[K]**

- D. Philipp: najpierw charakter, potem odmiany, na końcu perspektywa (blisko i daleko to osobne nagrania). Warstwy dostrajać do siebie wysokością. Wdrożenie to połowa pracy.
- N. Fournel: dźwięk z kodu sprawdza się przy krokach, wietrze, stworzeniach i fizyce. Rozbić dźwięk na rozkład zdarzeń, model pojedynczego uderzenia i krzywe w czasie. Mało parametrów, ograniczony zakres.
- War Robots: dół, uderzenie, trzask i ogon przełączane losowo.
- Ryk z podręcznika: nagranie osiem półtonów niżej plus kopia trzynaście niżej, podbicie ok. 90 Hz.
- Avatar: wiatr w uszach mówi o prędkości, a ostry początek wyróżnia rzeczy ważne.

## Miks **[K]**

- Kolejność ważności (The Dark Pictures): wybuchy, dialogi, efekty, kroki, muzyka, tłum, otoczenie. Każda grupa odsuwa tylko następne.
- Panorama najwyżej w połowie, dźwięki spoza kadru cichsze i ciemniejsze.
- Kilka przyciszeń naraz mnoży się przez siebie. Potrzebne jest dno i pierwszeństwa (R. Bridgett).
- Ucho reaguje po ok. 50 ms, oko po 250–750 ms. Naraz da się śledzić dwie i pół grupy dźwięków (Z. Belica).
- GTA V: osiem ścieżek muzyki, nastroje i pojedyncze akcenty.

## Muzyka i cisza **[K]**

- G. Whitmore: przejścia na granicy taktu, odcinki 1–4 taktów, cisza jest jednym ze stanów muzyki.
- M. S. Andersen (Limbo): im mniej rozpoznawalne źródło, tym lepiej. Otoczenie jest orkiestrą, a jeden filtr nadaje podpis całości.
- O'Donnell i House: odbiór sceny idzie za muzyką częściej niż za obrazem.

## Czego nauczyły próby **[Z]**

1. **Telefon zjada wszystko poniżej 200 Hz.** Serce 52 Hz traciło 33 dB. Przesterowanie nie pomogło (24 dB), bo energia trafiała w 100–300 Hz. Pomogły dokładne wielokrotności 3–12: strata 5 dB.
2. **Gotowe „instrumenty” z pamięci były złe.** Bęben, chór, dzwon i struna nie przeszły pierwszej próby. Poprawki: kształty drgań skóry, wąskie formanty, krótsze górne składowe dzwonu, odjęcie opóźnienia filtra ze struny (błąd 7,2 → 0,18 centa).
3. **Pogłos bez rozpraszaczy to grad.** Cztery filtry wszechprzepustowe przed pogłosem obniżyły nierówność ogona z 12,7 do 3,6.
4. **Podmuch silniejszy od wpływu prędkości kłamie.** Gracz słyszy przyspieszenie, którego nie ma.
5. **Dociąganie efektów do całej skali prawie nic nie daje (8%).** Dopiero tonika, kwarta i kwinta zmniejszają zgrzyt o 35%.
6. **Opóźnianie dalszego ucha szkodzi na jednym głośniku.** Kopie się znoszą i ginie blisko 5 dB.
7. **Cisza jest głośniejsza niż głośność.** Pół sekundy zaniku tła przed uderzeniem zwiększa skok z 19 do 49 dB bez podnoszenia szczytu.
8. **Trzy przyciszenia to 32 dB w dół.** Jedna wspólna obwiednia z dnem −9 dB daje tę samą czytelność.
9. **Jednego nagrania nie uratuje losowy strój.** Średnio jest dobrze, ale zdarzają się pary podobne w 98%.
10. **Losowe okrzyki trafiają w zdarzenie w 22% przypadków.** Ten sam zestaw nagrań z powodami: 100%.

## Audyt dźwięku gry „Przed burzą”, wersja z grudnia 2026 **[Z]**

| Akt | LUFS | na telefonie | zakres LU | energia poniżej 80 Hz |
|---|---|---|---|---|
| 1 | −16,4 | −18,3 | 1,8 | 30% |
| 2 | −14,4 | −16,5 | 0,9 | 39% |
| 3 | −15,0 | −16,5 | 0,6 | 40% |
| 4 | −14,5 | −16,2 | 1,0 | 34% |
| 5 | −13,7 | −15,8 | 0,9 | 26% |

Wniosek: ściana dźwięku. Zakres powinien mieć 8–16 LU, jest 0,6–1,8. Jedna trzecia energii leci w pasmo, którego telefon nie gra. Ten sam ryk przy każdym skoku, dron bez przerwy, całość o 2–3 dB za głośna.

## Pomysł: pustynia śpiewa

Wszystko, co gra, istnieje w świecie: dron to śpiewająca wydma, flet to dziurawe skały, struny to liny na grzbiecie, grzechotki to łuski, bęben basowy to serce czerwia. Chór i dzwony dopiero przy Wrotach. Tonacja D, skala bayati.
