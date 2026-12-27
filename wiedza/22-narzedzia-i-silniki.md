# Gotowe narzędzia i silniki: co wziąć, kiedy i dlaczego

Lista bibliotek i programów przejrzanych u źródła (README, dokumentacja, kod) w grudniu 2026. Przy każdym: do czego służy, licencja, gdzie działa i co z nim zrobiono tutaj. Są trzy stany:

- **w użyciu**: pracuje w tym repozytorium,
- **sprawdzone na żywo**: uruchomione i zmierzone tutaj, ale gra go nie potrzebuje,
- **na później**: przeczytane, nieuruchomione. Punkt wyjścia dla innego projektu.

## Tabela: jedno spojrzenie

| Narzędzie | Do czego | Licencja | Gdzie działa | Stan tutaj |
|---|---|---|---|---|
| [Jolt Physics](https://github.com/jrouwe/JoltPhysics) | fizyka brył, pojazdów, szmat, lalek | MIT | C++ na wszystko; [wersja do przeglądarki](https://github.com/jrouwe/JoltPhysics.js) | **w użyciu**: piec na stole warsztatowym, nie w grze |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | upraszczanie, układanie i pakowanie siatek | MIT | C++ i gotowe pliki do przeglądarki | **sprawdzone na żywo** |
| [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) | szum w jednym pliku | MIT | 16 języków, w tym JS i GLSL | **sprawdzone na żywo** |
| [FastNoise2](https://github.com/Auburn/FastNoise2) | szybki szum z edytorem węzłów | MIT | C++17, także WebAssembly | na później |
| [Effekseer](https://github.com/effekseer/Effekseer) | edytor efektów i odtwarzacz | MIT | Unity, Godot, przeglądarka i inne | **sprawdzone na żywo** |
| [Recast Navigation](https://github.com/recastnavigation/recastnavigation) | szukanie drogi dla postaci | Zlib | C++; [port do przeglądarki](https://github.com/isaac-mason/recast-navigation-js) (MIT), [navcat](https://github.com/isaac-mason/navcat) w czystym JS (MIT) | na później |
| [ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | odtwarzanie i mieszanie animacji szkieletu | MIT | C++17, także WebAssembly | na później |
| [Material Maker](https://github.com/RodZill4/material-maker) | tekstury z wzorów, malowanie modeli | MIT | program na komputer | na później; wzory do czytania od razu |
| [Terrain3D](https://github.com/TokisanGames/Terrain3D) | duży teren | MIT | tylko Godot 4 | na później |
| [Voxel Tools](https://github.com/Zylann/godot_voxel) | teren, który da się kopać | MIT | tylko Godot 4 | na później |
| [antialgorithm](https://github.com/mankidev/antialgorithm), [feature-dev i claude-md-management](https://github.com/anthropics/claude-plugins-official) | praca z agentem | MIT, Apache-2.0 | Claude Code | w [bibliotece](../biblioteka/README.md) |

## Jak wybierać

1. **Najpierw pytanie, czy narzędzie musi być w grze.** Silnik fizyki albo generator może pracować na komputerze twórcy, a gra dostaje sam wynik. Tak użyto tu Jolta: 143 pliki C++ zostają na stole, do gry idzie nagranie 22 KB. **[Z]**
2. **Biblioteka wygrywa z własnym kodem dopiero po pomiarze.** Własne upraszczanie siatek okazało się dokładniejsze od meshoptimizera, a jego odpakowywanie szybsze od własnego. Bez próby oba wybory byłyby zgadywaniem. **[Z]**
3. **Licz cały koszt:** rozmiar w pobranym pliku, czas startu, pamięć, blokada głównego wątku, drugi format plików do pilnowania.
4. **Dodatek do silnika to decyzja o silniku.** Terrain3D i Voxel Tools oznaczają Godota. Eksport Godota do przeglądarki jest możliwy, ale autorzy obu dodatków piszą o nim ostrożnie.
5. **Licencja przed kodem.** Wszystkie pozycje z tabeli wolno użyć w grze komercyjnej pod warunkiem zachowania noty autora. Tekst licencji idzie do repozytorium razem z kodem.

## Jolt Physics

- Silnik brył sztywnych z Horizon Forbidden West i Death Stranding 2, od Godota 4.4 dostępny w samym Godocie. **[K]** Umie też miękkie ciała, pojazdy na kołach i gąsienicach, motocykle, lalki dopasowujące się do pozy i dwa rodzaje kontrolera postaci. **[K]**
- **Tutaj:** zbudowany ze źródeł w 40–45 s na 4 rdzeniach. Zawalenie 60 kawałków kolosa (2789 t, 9 s ruchu) policzył w 0,33 s. Powtórzenie po czystej budowie dało plik identyczny co do bajtu. **[Z]** Przepis: skill `fizyka-rozpad-z-podporami`.
- Skala ma znaczenie: obiekty ruchome 0,1–10 m, nieruchome 0,1–2000 m, prędkość do 500 m/s. Dokładność trzyma się do ok. 5 km od środka świata, dalej potrzebny jest tryb podwójnej precyzji (5–10 % wolniejszy). **[K]**
- Wynik jest powtarzalny, gdy program i kolejność wywołań są te same. Między różnymi komputerami trzeba włączyć osobną opcję (ok. 8 % wolniej). **[K]**
- Sił w połączeniach nie da się czytać jako „obciążenia muru”: przy 244 sztywnych spoinach wychodziły wartości do 195 razy za duże już od samego ciężaru. Pękanie trzeba oprzeć na uderzeniach. **[Z]**
- Do gry w jednym pliku HTML jest odmiana `wasm-compat`, która ma WebAssembly wklejone do skryptu. **[K]** Rozmiaru nie zmierzono: gotowe pliki leżą tylko w npm, który jest tu wyłączony.
- **Weź, gdy:** wiele brył zderza się naraz, w świecie są pojazdy albo gracz popycha rzeczy. **Nie bierz, gdy:** bohater jedzie po wzniesieniu ze wzoru, a zderzenia to kilka walców. Tu wystarcza krótki własny kod, w którym każdy wynik da się przewidzieć.

## meshoptimizer

- Zadania: kolejność trójkątów pod pamięć karty, upraszczanie, podział na małe porcje, pakowanie zgodne z glTF. Moduły do przeglądarki: rozpakowywanie 29 KB, upraszczanie 70 KB, pakowanie 24 KB. **[Z]**
- **Upraszczanie, próba na dłoni kolosa (15 424 → 1800 trójkątów)** **[Z]**:

| | różnica obrysu | średni błąd | czas |
|---|---|---|---|
| `meshopt simplify` | 1,35 % | 2,7 cm | 14 ms |
| najlepsza odmiana meshoptimizera | 1,21 % | 2,0 cm | 7 ms |
| `obiekty-uproszczenie-siatki` | **1,05 %** | **1,5 cm** | 428 ms |

- **Pakowanie tej samej dłoni (7999 trójkątów)** **[Z]**: własne 4,14 bajtu na trójkąt, meshoptimizer z kompresją 4,01. Rozmiar ten sam, za to rozpakowanie 100 tys. trójkątów trwa ok. 3 ms zamiast 27 ms.
- **Weź, gdy:** modele wczytują się w trakcie gry, jest ich dużo albo przychodzą w glTF. **Zostań przy własnym, gdy:** wszystko siedzi w jednym małym pliku i wczytuje się raz.

## FastNoise Lite i FastNoise2

- Lite to jeden plik na język. JS ma 114 KB, GLSL 98 KB, więc do gry kopiuje się jedną potrzebną funkcję, a nie całość. **[Z]**
- FastNoise2 liczy na raz po kilka próbek i składa węzły w jeden przebieg. Według autora szum Perlina w 3D na AVX2: 261 mln punktów na sekundę wobec 48 mln w Lite. **[K]** Ma edytor węzłów, który działa też w przeglądarce, i zapis całego przepisu jako krótkiego tekstu. **[K]**
- **Próba: czy szum zdradza kratkę?** Miara to udział czwartej harmonicznej kąta w widmie; 0 znaczy „jednakowo w każdą stronę”. **[Z]**

| Szum | pasmo główne | pasmo 1,2–2,2× | ns na próbkę (JS) |
|---|---|---|---|
| własny (`obiekty-pole-odleglosci`) | 0,05 | **0,41** | 90 |
| Perlin z Lite | 0,05 | 0,41 | 134 |
| **OpenSimplex2 z Lite** | −0,01 | **0,00** | 111 |
| Value z Lite | −0,07 | 0,64 | 84 |
| własny w shaderze (`piasek-klocki-wzorow`, 2D) | −0,09 | 0,64 | – |

- Wniosek: przy zwykłej wysokości terenu różnicy nie widać, bo w górnym paśmie jest mało energii. Tam, gdzie liczy się **nachylenie** (światło na wydmach, zniekształcanie współrzędnych), kratka wychodzi na wierzch. OpenSimplex2 jest do sprawdzenia w dziale „Teren”.

## Effekseer

- Darmowy edytor efektów cząsteczkowych z podglądem na żywo i odtwarzacz do silników. Dawne wydanie dla przeglądarki to [EffekseerForWebGL](https://github.com/effekseer/EffekseerForWebGL), następcą jest [EffekseerForWeb](https://github.com/effekseer/EffekseerForWeb) z obsługą WebGL i WebGPU. **[K]**
- **Próba: jedna strona HTML bez serwera, bez sieci i bez three.js, własny kontekst WebGL2.** Działa. **[Z]**
  - Rozmiar po kompresji: 301 KB WebAssembly i 43 KB skryptu.
  - Start 100–120 ms. Ruch efektu 0,03–0,5 ms na klatkę.
  - Odtwarzacz rozpoznaje rodzaj pliku po rozszerzeniu. Adres `blob:` go nie ma, więc trzeba dopisać `#nazwa.png`, inaczej obraz wczyta się jako surowe bajty.
  - Jeden z dziewięciu efektów przykładowych (`Simple_Ring_Shape2`) rzuca wyjątek przy wczytaniu i przerywa resztę. Każdy efekt wczytuj w osobnym `try`.
  - Warstwa JS zapamiętuje i przywraca tylko 8 pierwszych jednostek tekstur. Gra, która używa wszystkich 16, sprawdza to po każdym rysowaniu.
- Efekty powstają w edytorze na komputerze. Druga droga to [effekseer-vfx-skill](https://github.com/kanaworksai-hue/effekseer-vfx-skill) (MIT): agent pisze przepis w Pythonie, a oficjalny kompilator robi z niego plik. Budowanie sprawdzone przez autorów na macOS i Windows, na Linuksie tylko pisanie przepisów. **[K]**
- **Weź, gdy:** efektów jest dużo, rysuje je człowiek w edytorze, a ta sama gra wychodzi na kilka silników. **Nie bierz, gdy:** potrzeba kilku efektów związanych z piaskiem, wiatrem i światłem sceny. Tam własny shader zna teren i słońce, a odtwarzacz nie.

## Recast Navigation, recast-navigation-js, navcat

- Z dowolnej siatki trójkątów robi mapę miejsc, po których da się chodzić: rasteryzacja do kratek, odrzucenie miejsc niedostępnych, podział na obszary, wielokąty. Używają go Unity, Unreal i Godot. **[K]**
- Części: Recast (budowa mapy), Detour (droga), DetourTileCache (kafle i przeszkody w ruchu), DetourCrowd (tłum, który się omija). **[K]**
- W przeglądarce są dwie drogi tego samego autora: port WebAssembly z obsługą three.js i PlayCanvas albo `navcat`, czysty JavaScript, z którego do paczki trafia tylko to, czego się używa. **[K]**
- Trzy układy pracy **[K]**: mapa liczona w grze; mapa policzona wcześniej, a w grze tylko szukanie drogi; mapa policzona wcześniej i własne szukanie drogi, gdy liczy się każdy kilobajt.
- **Weź, gdy:** postacie sterowane przez komputer chodzą po budynkach i schodach. **„Przed burzą” go nie potrzebuje:** nikt tam nie szuka drogi, a przeciwnicy lecą po torach.

## ozz-animation

- Biblioteka do odtwarzania nagranych animacji: próbkowanie, mieszanie, warstwy dodawane, dogięcie ręki i nogi do celu, patrzenie na cel, przeniesienie ruchu z animacji na postać. Zestaw narzędzi zamienia glTF i FBX na mały format. Testowana także w WebAssembly. **[K]**
- Nie rysuje i nie trzyma sceny: dostaje szkielet i czas, oddaje macierze kości. Dlatego pasuje do własnego silnika. **[K]**
- Autorzy testują ją na zbiorze [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) (licencję zbioru sprawdzić przed użyciem). **[K]**
- **Weź, gdy:** są nagrane ruchy i trzeba je mieszać. **Tutaj zbędna:** poza jeźdźca wychodzi z równowagi sił (`postac-poza-dosiadu`), a nie z nagrania.

## Material Maker

- Program do układania tekstur z klocków, podobny w pracy do Substance Designera. Umie też malować model. W folderze klocków są szablony eksportu do Godota i Unity. **[K]**
- **Od razu przydatna jest jego biblioteka wzorów:** folder `addons/material_maker/nodes` to 399 plików JSON, w większości ze zwykłym GLSL w środku na licencji MIT: cegły nierówne, zadrapania, kryształ, splot, plamy, pola odległości w 2D i 3D. **[Z]**
- Jak czytać taki plik: `shader_model.global` to gotowe funkcje do skopiowania, `outputs[].f` pokazuje wywołanie z nazwami parametrów w `$( )`. Funkcje `rand` i `rand2` trzeba dopisać własne. Pliki `"type": "graph"` nie mają kodu, tylko połączenia innych klocków. **[Z]**
- Szumy z tej biblioteki powtarzają się bez szwu (`mod(o, size)`), więc nadają się do wypiekania kafelków. **[Z]**

## Terrain3D (Godot)

- Teren z mapy wysokości z malowaniem w edytorze: od 64 × 64 m do 65,5 × 65,5 km w osobnych regionach, 32 tekstury, 10 poziomów szczegółu, rośliny jako powielane kopie. **[K]**
- Telefon: ograniczyć liczbę regionów do 64–256 i użyć tekstur skompresowanych pod Androida. Eksport do przeglądarki autorzy nazywają bardzo eksperymentalnym. **[K]** Tuneli nie robi, sam odsyła po nie do Voxel Tools. **[K]**
- **Do przeniesienia w każde inne miejsce [K]:**
  - Siatka terenu powstaje raz i jeździ za kamerą, a wysokości bierze z tekstury w shaderze. Tak samo robił Wiedźmin 3.
  - Normalne licz w pikselu z mapy wysokości, a nie w wierzchołku. Z daleka wierzchołki stoją za rzadko i światło się psuje.
  - Czytaj mapę przez `texelFetch` i mieszaj cztery punkty własnym kodem. Oszczędza to odczyty i nie robi szwów na brzegach regionów.
  - Zamiast wagi każdej tekstury (16 bajtów na punkt przy 16 teksturach) zapisz numer dwóch tekstur i ich proporcję. To 5 + 5 + 8 bitów.
  - Tam, gdzie całe oczko siatki mieści się w pikselu, pomiń mieszanie sąsiadów: zostaje jedna czwarta odczytów.
  - Śnieg, piasek i błoto mogą być jedną teksturą z inną barwą i wilgotnością.

## Voxel Tools (Godot)

- Teren przestrzenny, w którym gracz kopie: nawisy, tunele, jaskinie, świat bez końca. Wersja kanciasta (jak Minecraft) i gładka, ta druga z poziomami szczegółu bez dziur (algorytm Transvoxel). **[K]**
- Dwie postacie: osobna kompilacja Godota (główna, starsza) albo dodatek do zwykłego Godota 4.4.1 i nowszych (mniej przetestowany). Wymaga wątków, więc eksport do przeglądarki nie wszędzie ruszy. **[K]**
- Koszt, o którym trzeba wiedzieć: każdy blok to osobna siatka, czyli wiele wywołań rysowania. Pomaga blok 32 zamiast 16. **[K]**
- **Do przeniesienia [K]:**
  - Pole odległości nie musi być dokładne daleko od powierzchni. Po obcięciu do stałej cały blok bywa jednakowy i nie zajmuje miejsca.
  - Zapis w 16 bitach: zakres ±500, krok 0,015. W 8 bitach: ±10, krok 0,078, a przy dalekich poziomach wychodzą schody.
  - Jaskinie jak korytarze: szum 2D podniesiony do kwadratu i próg zależny od wysokości według paraboli. Drugi szum przesuwa je w pionie, trzeci zamyka ślepe końce.
  - Przedmioty na granicy bloków: losuj z numeru bloku, dzięki temu sąsiad odgadnie je bez pytania.

## Praca z agentem: antialgorithm, feature-dev, claude-md-management

- **antialgorithm** (MIT): zmusza do odejścia od pierwszego, przeciętnego pomysłu. Przydatny przy koncepcji gry i wyglądzie interfejsu.
- **feature-dev** (Apache-2.0): siedem kroków dodawania funkcji: rozpoznanie, przegląd kodu, pytania, kilka projektów rozwiązania, budowa, przegląd, podsumowanie.
- **claude-md-management** (Apache-2.0): ocena pliku z instrukcjami dla agenta i dopisywanie do niego wniosków z sesji. Jego lista kontrolna została tu użyta do poprawy `AGENTS.md`. **[Z]**
- Wszystkie trzy leżą w `biblioteka/agent/` z licencjami. Nie wczytują się same.

## Czego nie udało się sprawdzić

- Rozmiaru i szybkości Jolta w przeglądarce (paczka npm jest tu niedostępna).
- Terrain3D, Voxel Tools i Material Makera w działaniu: wymagają Godota i ekranu.
- Żadnego z nich na prawdziwym telefonie. Czasy w tym rozdziale pochodzą z serwera bez karty graficznej.
