# Piasek, teren i skały

## Piasek

- Piasek z daleka jest **gładki**. Zdjęcie ziarna nałożone na wydmę wygląda jak beton. Detal robią zmarszczki (siła ok. 0,55), ostre dalekie cienie i ciepłe światło odbite w cieniach. **[K]** (directed-games/directed-desert, MIT)
- Malowane plamy koloru czyta się jak grochy na sukience. Zmienność ma pochodzić z kształtu i światła. **[K]**
- Brokat: liczyć liczbę błyszczących ziaren w śladzie piksela, skalować światłem i wycinać cieniem. Inaczej iskry migoczą albo znikają z odległością. **[K]**
- Styl Journey: kontrast światła mocniejszy niż w naturze, w przybliżeniu `saturate(4·dot(N·(1; 0,3; 1), L))`, do tego światło krawędziowe, odblask jak na oceanie i brokat. Studio pracowało nad piaskiem trzy lata. **[S]**
- Pióropusze zrywane z grani: małe pudełka z objętością, w których warstwa piasku grubieje z wiatrem, zakorzenione na krawędzi, nitki we współrzędnych świata, kolor o 15% bliższy bieli, rozpraszanie HG g ≈ 0,7, przycięte cieniem wydmy. 2900 pióropuszy to ok. 0,25 ms na karcie komputera. Paski i płaskie prostokąty się nie sprawdziły. **[K]**
- Piasek płynący przy ziemi widać najlepiej pod płaskim kątem. **[K]**
- Przekątne siatki terenu obracać wzdłuż grani, inaczej ostrze wydmy ma zęby. **[K]**
- Zachód słońca z grani, gdy zmarszczki łapią złoto pod światło, to gotowa pocztówka. **[K]** (Mirage-of-Solara, zrzuty)
- **Brokat, gotowe liczby** (snowflow, śnieg, do przeniesienia na piasek): dwie siatki komórek 5,2 cm i 18,5 cm, iskra w 62% komórek, odchylenie lustereczka 0,10–0,36, wykładniki 780 i 1500. Każda siatka gaśnie, gdy komórka spada poniżej kilku pikseli. Najważniejsza bramka: iskry widać tylko, patrząc **wzdłuż** powierzchni pod słońce. Bez niej robi się brokat do paznokci. **[K]**

## Skały

- **Jedna sekwencja warstw dla całego świata.** Warstwy na różnych klifach pasują do siebie jak w prawdziwej geologii. **[K]** (worm-rider, MIT)
- Twarde ławice wystają i mają pionowe spękania, miękkie są cofnięte. Do tego ciemne zacieki lakieru pustynnego i stożek piasku u podnóża. **[K]**
- Warstwy w trzech tonach z pasmem ok. 120 m czyta się z daleka. Drobne pasma mają być słabe (0,07 i 0,04), bo po korekcji kontrastu wyglądają jak poziomice. **[K]** (michaelheina)
- Ściana bez reliefu średniej wielkości „czyta się jak malowany karton, gdy padnie na nią słońce”. **[K]** (Leonxlnx)
- Kafel tekstury rozbić stochastycznie: losowe przesunięcia i ostre wagi. Do tego zmienność w skali świata i kurz na powierzchniach poziomych. **[K]**
- Ta sama wielkość plam na 2 m i na 40 m zdradza generator. Potrzebne trzy skale odcieni. **[K]**

## Ślady, które żyją (snowflow, MIT) **[K]**

- Bufor stanu gruntu wokół gracza, adresowany w kółko (`fract(pozycja / rozmiar)`), więc nic się nie kopiuje, gdy gracz jedzie.
- Cztery kanały: głębokość wgniecenia, **wysypany nadmiar**, ubicie, stan powierzchni. Drugi kanał odróżnia bruzdę z wałami od płaskiej naklejki.
- Wały osuwają się trzy razy szybciej niż ubite dno, więc ślad mięknie od brzegów do środka.
- Wiatr zasypuje z jednej strony. Zasypywanie równo z obu stron wygląda jak rozmycie, z jednej jak pogoda.
- **Pułapka dokładności:** w buforze 16-bitowym powolny zanik liczony co klatkę jest mniejszy od najmniejszej różnicy i zaokrągla się zawsze w dół, więc ślad znika w 10 s zamiast w minuty, i to zależnie od liczby klatek. Czas zaniku zbierać i odejmować większymi porcjami co kilkanaście klatek.

## Skąd się bierze ruch piasku

- W filmowej „Diunie” zadziałały tylko punkty. Objętości i siatki nie dały wrażenia piasku. Ruch potwora uruchamiał zapadanie się pola wysokości wydmy, a zbocza osiadały do kąta ok. 32°. **[S]** (SideFX, DNEG)
- Na planie pod piaskiem stała wibrująca blacha i to było źródło drżenia, które potem powiększono cyfrowo. **[S]**
- Uncharted 3: osypujące się hałdy to wypieczone symulacje z Houdiniego i cząstki, które stopniowo się od nich odrywają. Pustynia była dla zespołu pierwszym poziomem „bez tłoku” i najdłużej szukano, co czyni ją ciekawą. **[S]**

## Składanie powierzchni sypkiej z kilku skal (snowflow, MIT) **[K]**

- **Dodawać nachylenia, nie normalne.** Rzeźba terenu, zmarszczki i ślady są polami wysokości, więc sumuje się ich pochodne, a normalną liczy raz na końcu. Dodawanie normalnych gubi wydmę pod detalem. Tylko ziarno z tekstury dokłada się na końcu osobno.
- Cztery źródła: wydma (dziesiątki metrów do 1 m), zmarszczki (2 m do 10 cm), ziarno (10 cm do 5 mm), ślady gracza.
- Każda skala gaśnie, gdy piksel robi się od niej większy. Dla zmarszczek liczyć szerokość piksela jako średnią, a dla **śladów wąską oś piksela**, bo inaczej ślad zmienia kształt przy pochyleniu kamery.
- Daleki ślad: zamiast go wygaszać, poszerzać krok różnicowania razem z pikselem. Zostaje jako kreska tonu, gdy przestaje być kształtem.
- Normalną do odczytu cienia brać z tej samej powierzchni, którą rysował przebieg cienia, bez ziarna. Inaczej wraca szum.
- Okluzja z ekranu na otwartym piasku nic nie daje: daje szerokie ciemne plamy, które ślizgają się z ruchem kamery. Lepsza okluzja policzona z samych śladów.
- Świeżo wyrzucony materiał jest **jaśniejszy i bardziej szorstki** niż ubity. Bez tej różnicy ślad zlewa się w szarą smugę. Kolor ma się jednak trzymać odcienia podłoża, bo wyszarzony wygląda jak goła ziemia.
- Biel nigdy na 1,0. Śnieg 0,86/0,89/0,95, a piasek odpowiednio niżej. Wypalone światła czytają się jako brak tekstury.
