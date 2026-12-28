# Interfejs i telefon

## Układ na telefonie **[K]**

- Pionowo: życie i postęp u góry, dół pusty dla kciuków. (guizang-game-skill)
- Pionowo poszerzyć kąt widzenia z ok. 36 do ok. 50° i cofnąć kamerę, bo bohater zasłania drogę. (guizang)
- Marginesy bezpieczne (`env(safe-area-inset-*)`) liczyć ponownie przy każdym obrocie. Nie pisać `var(--x, env(...))`, starsze silniki tego nie rozumieją.
- Ekrany jako stos. Wskaźniki słuchają zdarzeń gry, a nie odpytują jej co klatkę. (awesome-gamedev-agent-skills)
- Wyłączniki wstrząsów, błysków i ruchu w ustawieniach.

## Interfejs, który nie wygląda jak interfejs **[K]** (ponlai, projekt „światło mirażu”)

- Żadnych ramek ani paneli. Tekst odcina się od sceny miękkim cieniem w barwie mgły, a scena pod nim lekko przygasa.
- Każda linia ma kształt pociągnięcia pędzla: ostre wejście, pełny środek, zwężone wyjście.
- **Jedna barwa to jedna waga sprawy wszędzie**: czerwień oznacza niebezpieczeństwo teraz, złoto osiągnięcie, biel resztę.
- W spoczynku widać tylko to, co pilne. Reszta wychodzi po dotknięciu.
- Ozdobne pismo tylko na wielkie chwile. Reszta zwykłym krojem.
- Rzecz wskazana rozjaśnia się od krawędzi. Na jasnym piasku nic nie może być jaśniejsze od podłoża, więc przyciemnia się otoczenie.

## Pierwsza klatka

- Żywy obraz ok. sekundy przed końcem ładowania, ciężkie zasoby dociągane później. (guizang) **[K]**
- Bufor rysowania: `min(dpr, 1,5, √(budżet/(szer·wys)))`. Przy spadku tempa najpierw rozdzielczość, potem cienie, poświata, na końcu drobiazgi. (guizang) **[K]**

## Skargi z telefonów (wątki o grach w przeglądarce) **[K]**

- Podpowiedź „obróć telefon” na środku ekranu, która nie znika po obróceniu, czyni grę niegrywalną. Belka przeglądarki w poziomie zjada połowę pola (Shepherd's Dog, iPhone 13 mini).
- Gałka, która nic nie robi, przy działającej reszcie dotyku (Saltline). Test: każdy element dotyku osobno, na wąskim i szerokim ekranie.
- Składany telefon: zmiana rozmiaru w locie bez przeładowania i bez skoku kamery. Chwalone jako „najlepsze, co widziano na składanym”.
- Funkcja dostępna tylko z klawiatury jest na telefonie niewidoczna. Przycisk pojawia się w chwili, gdy ma sens.
- Zapis stanu w `visibilitychange`, bo na telefonie nikt nie „zamyka” gry.

## Napisy na żywym obrazie (Tides of Fortune) **[K]**

- **Przezroczystość pojemnika z tekstem zawsze 1.** Stan nieaktywny pokazuje kolor i kropkowana ramka, a nie wyblakły napis.
- Tekst na scenie 3D leży na ciemnej płytce o kryciu 0,85 z cienkim obrzeżem. Krycie 0,5–0,72 zawodziło na jasnym niebie.
- Kontrast mierzyć na **prawdziwym tle**, w dzień, w nocy i w burzy: 4,5:1, a od 24 pikseli 3:1. Skrypt sprawdza każdy widoczny napis i przerywa budowę poniżej progu.
- Najmniejszy tekst 13 px, najmniejszy znak klawisza 12 px. Ognisko klawiatury ma własny obrys.
- Jedna klasa przycisku działania w całej grze, druga tylko na decyzje bez powrotu, najwyżej jedna taka na ekran.
- Napis przycisku: czasownik i krótki dopełniacz, bez kropki. Cena po znaku „·”.

## Dotyk w grze z widokiem z oczu (Hushfall) **[K]**

- Gałka pływająca: pojawia się tam, gdzie palec dotknie lewej połowy. Prawa strona: przeciąganie wszędzie, gdzie nie ma przycisku.
- Kciuk, który strzela, nie może się rozglądać. Drugi przycisk strzału po stronie gałki to najprostszy ratunek.
- Przyciski znikają po użyciu myszy, klawiatury albo pada.
- iPhone nie ma pełnego ekranu w karcie. Zamiast przycisku pokazać krótką podpowiedź „dodaj do ekranu początkowego” i mieć plik manifestu.
- Blokada obrotu działa tylko w pełnym ekranie i nie wszędzie, więc gra musi przeżyć obrót.

## Menu jako część gry (rozmowy, wykłady, artykuły)

- Menu to pierwszy rozdział. W „Mega Man X” wybór zatwierdza strzał bohatera, w „Dragon Age: Inquisition” nowa gra wysadza samo menu, w „Chest Quest” kamera odrywa się od menu i leci w tunel. (Pears 2016) **[K]**
- Cięcia i wygaszanie między menu a grą dezorientują. „Lost Odyssey” pokazuje menu wewnątrz ruchu kamery, a Rockstar przestał ściemniać obraz między sceną a grą. (Koncewicz 2010, GamesBeat) **[K]**
- Tablice z logo trwają: w „Dishonored” i „Borderlands 2” do gry dochodzi się po około 40 s, w „Volgarr the Viking” po 5 s. Loga należą do napisów końcowych. (2016) **[K]**
- Pierwsze uruchomienie bez warstw menu. W „Limbo” wystarczy jedno wciśnięcie. (Lovato 2015) **[K]**
- Przy ładowaniu dłuższym niż 4 s potrzebny jest wskaźnik postępu. Bez porad i bez urywanych zdań. Pięć sekund bez reakcji po „Nowa gra” wszyscy testujący uznali za awarię. (2009, 2021) **[K]**
- Ekran wyniku, który opóźnia następny mecz, gracze opuszczają. (152 osoby w 16 meczach „Overwatch”, 2018) **[K]**
- Pole uwagi: na skraju wzroku działa jasność i duży kształt, a nie szczegół. Kolejność spostrzegania: kształt, barwa, treść. Najwyżej 7 pozycji i 3 poziomy w głąb, margines 10%, najwyżej dwa kroje, 60–120 znaków w wierszu, 40% zapasu na tłumaczenia. Dźwięk to połowa wrażenia z interfejsu. (Younas, GDC 2018) **[K]**
- Gracze, którzy skończyli „Prince of Persia: The Lost Crown”: poziom domyślny 44%, łatwy 19%, własny 19%, trudny 15%, bardzo trudny 3%. Niedoskonałe ułatwienie jest lepsze niż żadne. (Boutin, GDC 2025) **[K]**
- Największa skarga na dostępność to nieczytelny tekst. Ustawienia, których nie da się użyć, nie istnieją, a najważniejsze mają być dostępne przed startem. (Stevens, GDC Summer 2020) **[K]**

## Menu „Przed burzą” w liczbach **[Z]**

- Jedyny napis poniżej progu to rekord na tytule: kontrast 3,4 zamiast 4,5. Panele mają powyżej 8.
- Do przeczytania: tytuł 7 s, pauza 4 s, ustawienia 7,5 s, upadek 7 s, wynik 13 s (37 słów).
- Od nasady kciuka: „Jedź dalej” 82 mm, a „Zakończ przejazd” jest najbliżej. Po zmianie układu 10 mm.
- Ekran tytułowy: grę zaczyna 6% powierzchni. Steruje się po 2,6 s od startu, a można po 1,2 s.
- Po pauzie gra rusza natychmiast. Kosztuje to 8,8% dodatkowych zderzeń w 160 próbach. Gdy gra czeka na palec i pamięta trzymane przyciski, 0%.
- Po upadku ster wraca po 3,6 s, ale do miejsca upadku trzeba jechać 32 s, bo gra cofa na początek aktu. Pamięć chwil skraca to do 7 s.
- Napis zmieniający treść („Włącz”, „Wyłącz”) wymaga czterokrotnie większego wiersza niż zwykły przełącznik, żeby oko odróżniło stan.
- Główny przycisk przeskakuje dziś między ekranami o 402 px. Po ustawieniu jednej linii nie rusza się wcale, a co czwarte przypadkowe drugie stuknięcie przestaje cokolwiek uruchamiać.
- Trzy ekrany mają siedem wielkości pisma, a i tak w 29% porównań rzecz mniej ważna ciągnie wzrok mocniej. Trzy wielkości (72, 20, 16) dają 6%.
- Ręczny wybór jakości wyłącza automat: 42% wyborów na trzech modelach telefonów kończy się zacinaniem. Automat działający w każdym trybie: 0%. „Auto” i „Płynny” dają ten sam obraz, więc w tej grze opcja jest zbędna.
- Ekran tytułowy rusza się dobrze już dziś: poza postacią wyraźnie zmienia się 0,95% obrazu, w typowym ożywionym menu 31%.
- Jeden gest „wstecz” kasuje dziś cały przejazd. Karta ubita przez telefon też. Zapis co 5 s jazdy ma 29 KB i zajmuje 0,8 ms.
- Zdania z liczbą sklejane w kodzie są po polsku błędne w 22% przypadków. „Brakuje” łączy się zawsze z dopełniaczem: „brakuje 3 punktów”.
- Licencja obu krojów pisma każe pokazać prawa autorskie i jej treść. W samej grze nie ma dziś ani jednego, ani drugiego.

## O co proszą gracze gier 3D w przeglądarce (policzone ręcznie) **[Z]**

27 wątków Hacker News, 1953 komentarze, 1320 osób. Liczba osób, z błędem jednej lub dwóch:

| Skarga albo prośba | Osób |
|---|---|
| klawisze: inny układ liter (9), własne klawisze (7) | 16 |
| mdłości i zawroty głowy, z tego 11 w jednej grze z kamerą, która się spóźnia, a potem skacze | 15 |
| zacinanie się obrazu | około 14 |
| za czuły albo za tępy ster | 7 |
| pełny ekran i ekran poziomy | 5 |
| odwrócona oś | 3 |
| głośność, natrętna muzyka | 2 |
| cofnięcie po porażce w miejscu porażki | 2 |
| wybór jakości grafiki | 0 |

- Automatyczne liczenie słów myliło się w połowie trafień, dlatego każde zdanie zostało przeczytane.
- To głównie komputery i ludzie techniczni. Na telefonie prośba o klawisze znika, a zostają ster, mdłości i zacinanie.

## Dotyk w liczbach

- Bez istotnej różnicy w błędach od 9,6 mm przy pojedynczym celu i 7,7 mm przy serii. (Parhi 2006) **[S]**
- 120 milionów dotknięć z 91 tysięcy instalacji: poprawka na stałe przesunięcie palca usuwa 7,8% błędów. (Henze 2011) **[S]**
- 49% ludzi trzyma telefon jedną ręką, 36% podpiera drugą, 15% używa obu kciuków. Bez wysiłku sięga się około jednej trzeciej ekranu, na dole. (Hoober 2013) **[S]**
- Model używany w próbach: rozrzut palca 1,9 mm w spokoju i 2,8 mm w pośpiechu, 1 px CSS = 0,165 mm. To założenie zgodne z powyższym, a nie pomiar. **[Z]**
- `pointerdown` nie pozwala włączyć dźwięku, `pointerup` pozwala. Test automatyczny sam daje takie pozwolenie na 5 s, więc trzeba odczekać. **[Z]**
- Czytanie po polsku: 173–176 słów na minutę, czyli około 345 ms na słowo. (Moździerz) **[S]**

## Strona, karta i „wstecz” **[S]**

- Przeglądarka pomija przy „wstecz” wpisy historii dołożone bez dotknięcia. Wpis trzeba dodać w odpowiedzi na dotknięcie i trzymać najwyżej jeden.
- `CloseWatcher` łączy gest „wstecz” na Androidzie i Esc na komputerze. Zamyka od ostatnio otwartego, ma ograniczenia przeciw zamykaniu gracza w stronie i nie wszędzie działa.
- Wyrzucenie karty z pamięci nie wysyła żadnego zdarzenia. Pewne chwile na zapis to `visibilitychange` z ukrytą stroną i `pagehide`. `unload` psuje szybki powrót do strony.
- Krój na licencji OFL wolno dołączyć do programu, jeśli razem z nim idą prawa autorskie i treść licencji.

## Co wychodzi dopiero po złożeniu menu **[Z]**

Trzynaście przepisów działało osobno, a razem dawało 13 dobrych sytuacji na 37. Kolizje, których szukaj w każdej grze:

- Warstwa menu na cały ekran zabiera grze dotyk także wtedy, gdy nic nie pokazuje. `pointer-events: none` na warstwie, `auto` na ekranach.
- Jeden element słucha puszczenia palca, drugi kliknięcia. Blokada drugiego stuknięcia musi łapać przyłożenie.
- `history.back()` działa z opóźnieniem. „Zamknij” i zaraz „otwórz” trzeba złożyć w jedną zmianę.
- Esc idzie najpierw do strony, a potem do systemowego „wstecz”. `preventDefault()` w `keydown` zatrzymuje drugi krok.
- Napisy bez podkładu na jasnym piasku mają kontrast poniżej 2,5.

## Interfejs jazdy „Przed burzą” w liczbach **[Z]**

Czyta model oka (rozmycie i szum kątem wzroku), a nie ludzie. Kolumna „dziś” to gra przed zmianami.

| Pytanie | dziś | przepis |
|---|--:|--:|
| burza i chwyt odczytane jednym spojrzeniem | 92% | 100% |
| odległość burzy odczytana z dobrym zakresem | 65% (liczba) | 99% (pasek) |
| zauważona nagła strata chwytu | 50% (zgadywanie) | 98% |
| punkty zauważone 80 ms po zdarzeniu | 71% | 94% |
| ile zostało z serii | 41% | 100% |
| ikona przycisku rozpoznana kątem oka | 39% | 94% |
| znaczenie odgadnięte z samej barwy | 64% | 90% |
| najtrudniejsza para barw przy czterech typach widzenia | 50% (zgadywanie) | 98% |
| napisy poniżej progu kontrastu | 26% | 0% |
| komunikat przeczytany na czas | 45% | 100% |
| wskaźnik widoczny, choć nic nie znaczy | 84% czasu | 15% |
| dotknięcia bez skutku albo ze złym skutkiem | 8,6% | 0,4% |
| elementy ucięte lub nałożone w poziomie | 32% | 0% |
| napisy, które rosną z tekstem telefonu | 28% | 100% |
| koszt na klatkę | 54 µs | 29 µs |

- Ostatnia chwila na reakcję zależy od przeszkody: bazalt 0,35 s, płyta 0,6 s, próg 2 s. Jedna odległość ostrzeżenia dla wszystkiego jest zawsze zła.
- Regularne zmarszczki piasku przy 60 m/s pokazują prawdziwy ruch tylko na 16% gruntu. Wzór musi być nieregularny.
- Bursztynowa barwa znaczyła pięć rzeczy naraz. Cztery barwy z jednym znaczeniem każda wystarczają na całą grę.

## Co wychodzi dopiero po złożeniu interfejsu **[Z]**

Dwadzieścia jeden przepisów, które osobno zdały próbę, po złożeniu miało w 4–21% czasu coś nałożonego albo uciętego. Sześć całych przejazdów dwóch botów, pion i poziom. Wystarczyły trzy umowy:

- Rzeczy ze świata (ostrzeżenie, strzałka, punkty przy rozbitej rzeczy) żyją tylko w wolnym prostokącie. Prostokąt liczy się z prawdziwych rozmiarów napisów, na starcie, przy obrocie i przy zmianie wielkości tekstu.
- Karta aktu i komunikat mają jeden wspólny pas i nigdy nie są w nim razem. Komunikat z terminem idzie cały przed kartą.
- Ostrzeżenie ma pierwszeństwo przed strzałką, a strzałka przed punktami. Punkty szukają najbliższego wolnego miejsca, zamiast znikać.

Dwa błędy, których żadna próba osobna nie mogła pokazać:

- Komunikat o kręgach piorunów nie pokazał się ani razu, bo czekał za kartą aktu, a potem było za późno.
- Znak ostrzeżenia postawiony na środku płyty długiej na 270 m stał w 5% chwil ponad 500 px od miejsca, w które jedzie czerw. Znak należy się punktowi, w którym przejdzie tor.

Licz nie tylko to, co się nakłada, ale też to, co dotarło: czy komunikat wisiał dość długo przed terminem, czy punkty było widać co najmniej 0,35 s. Pierwsza wersja miała 0% kolizji, bo chowała 28% punktów nowicjusza.

## Wzrok kątem oka

- Poza 2° od środka wzroku działają duże, ostre kształty i zmiany jasności. Szczegół, barwa i ciągi cyfr nie działają. Ruch i krótki błysk przyciągają uwagę, ale dopiero gdy gracz zna już ten element. (Tilford, 2016) **[K]**
- Cztery rodzaje interfejsu: w świecie gry i dla postaci, na ekranie, w przestrzeni świata, jako efekt obrazu (Fagerholt i Lorentzon, 2009). Far Cry 2 nie zmieścił wszystkiego w świecie, a trójwymiarowa mapa Dead Space przegrała z linią na ziemi. **[K]**
- Trzy pytania z „Off With Their HUDs” (2006): czy to niezbędne, czy może to powiedzieć obraz, czy może to powiedzieć dźwięk. **[K]**
- Zdrowie czyta się lepiej na ekranie, amunicję lepiej w świecie, drogę najlepiej z linii na ziemi (York University, 2018). **[S]**
- Zniknięcie interfejsu pogłębia wejście w grę głównie u ekspertów (Battlefield 3, 2015). **[S]**

## Znaki w świecie gry

- Za dużo znaków i gracz czuje, że ktoś zdecydował za niego. Żółta farba stała się językiem, więc musi mieć sens w tym świecie. Stały kierunek deszczu i wiatru też prowadzi. (twórcy Control Resonant, 2026) **[K]**
- Na drodze litery i strzałki są wydłużone od 2,5 do 10 razy, żeby kierowca czytał je wcześniej. **[S]** W naszej kamerze pomaga to mało, bo znak na piasku zasłaniają wydmy: 2,5 s wcześniej czyta się 40% znaków, a znaków na samej przeszkodzie 84%. **[Z]**
- „W dół” i „w górę” na ziemi nic nie znaczą. Na piasku tylko lewo i prawo, reszta na samej rzeczy. **[Z]**
- Jasny znak na jasnym kamieniu znika w pełnym słońcu. Potrzebuje ciemnej tablicy pod sobą. **[Z]**

## Wielkość tekstu z telefonu

- Chrome od niedawna słucha wielkości tekstu ustawionej w telefonie, jeśli strona ma `<meta name="text-scale" content="scale">`, a pismo jest w `rem`. Zmiana dochodzi na żywo. Sprawdzone w Chromium 159, nie w Safari. **[Z]**
- `px` na `html` kasuje to ustawienie. `@media` w `rem` słucha tylko telefonu, `@container` w `rem` także własnej opcji gry. **[Z]**
- Powiększona strona w pionie ma małą wysokość, więc reguły dla poziomu trzeba wiązać z `orientation`, a nie z samym `max-height`. **[Z]**
- Trzy pułapki przewijanych ekranów: wiersze z `min-height` kurczą się i nakładają (daj `flex: none`), `justify-content: flex-end` ucina górę (daj `margin-top: auto` pierwszemu), przyklejony przycisk musi mieć nieprzezroczyste tło. **[Z]**
- Około jednej trzeciej ludzi zmieniło wielkość tekstu w telefonie. **[S]**
- WCAG 1.4.4: tekst powiększalny do 200% bez utraty treści. WCAG 1.4.10: bez przewijania w dwie strony przy szerokości 320 px. WCAG 2.3.1: najwyżej trzy błyski w dowolnej sekundzie. Trzy na sekundę nie dają gwarancji, bo część ludzi reaguje na rzadsze. **[S]**

## Dostępność w produkcji (Prince of Persia: The Lost Crown, GDC 2025) **[K]**

- „Jeśli nie ma problemu z dostępnością, nie trzeba budować rozwiązania”: najpierw dobry projekt, potem opcje.
- Zaplanowane trzy lata przed premierą, małe zadania w każdym sprincie, jedna osoba, która tego pilnuje, i poparcie producenta.
- Niedoskonała funkcja jest lepsza niż żadna. Wysoki kontrast był trudny, bo dane i narzędzia nie były na to gotowe.
- Trudność wybrana przez tych, którzy skończyli grę: najwyższa 3%, wysoka 15%, domyślna 44%, łatwa 19%, własna 19%.
