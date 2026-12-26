# Obraz i światło

Zdanie, od którego warto zacząć: wygląd mieszka w świetle i obróbce obrazu, a nie w wielokątach. Najpierw cały łańcuch obrazu, potem detale. **[K]** (michaelheina/threejs-cinematic-skill-for-agents)

## Słońce i pora dnia

- Złota godzina: słońce 12–15° nad horyzontem i **za** bohaterem. Daje światło krawędziowe, promienie i świecący pył. **[K]**
- Kolor słońca z wysokości: 13° ≈ (1; 0,76; 0,47), 34° ≈ (1; 0,93; 0,80). **[K]**
- Stosunek światła do cienia w pełnym słońcu 5–8 : 1 w wartościach liniowych. Mierzyć na całym pasie gruntu, nie na dwóch pikselach. **[K]** (Leonxlnx)
- Grunt odbija ciepłe światło w cienie. Bez tego cień pod samym niebem wychodzi turkusowy. **[K]**

## Ekspozycja

- Klucz 18% szarości robi z pustyni pochmurny dzień, bo średnia klatki to piasek. Klucz 0,38: piasek 118 → 141, p99 196 → 209, prawie zero czerni. **[K]** (Leonxlnx)
- Zawsze dithering przed zapisem do 8 bitów (szum trójkątny). Niebo bez niego robi schodki po 40–60 px. **[K]**
- Automatyczna ekspozycja nie może mierzyć jasnego nieba, bo zaciemni ziemię. Oko rozjaśnia się wolno, a ściemnia szybko, więc adaptacja ma być niesymetryczna. **[K]** (mshumer)
- Odbicie własne materiałów trzymać w zakresie 0,05–0,7 i rozjaśniać **światło**, a nie materiał. **[K]** (gokayfem)

## Barwa: największa pułapka to jedna sepia

- Ciepło tylko w światłach, cienie chłodne, mgła szaroniebieska z dala od słońca (0,60; 0,67; 0,75) i ciepła tylko w jego stronę. **[K]**
- Przepis korekcji: światła ×(1,045; 1; 0,91), cienie ×(0,90; 0,985; 1,10) z wagą 0,65 poniżej luminancji 0,38; krzywa S 0,5; nasycenie ×1,1; odrobina uniesionej czerni. **[K]**
- Jeden kolor to jedno znaczenie. Barwa niebezpieczeństwa i barwa celu są zarezerwowane i nie pojawiają się nigdzie indziej. **[K]** (gamedev-craft)
- **Dlaczego jasna powierzchnia robi się brudna.** Krzywa AgX odbarwia światła dopiero blisko szczytu. Pół stopnia ciemniej ten sam ciepły promień na tej samej jasnej powierzchni wraca jako brąz. Dlatego szerokie, łagodne przyciemnienie (typowa okluzja) nie wygląda jak cień, tylko jak brud. Ciemnić tylko to, co naprawdę zamknięte, a razem z ciemnieniem przesuwać odcień w stronę koloru cienia. **[K]** (Noniv/snowflow_demo)

## Mgła i powietrze

- Kolor mgły musi zależeć od kąta do słońca. **[K]** (mshumer, volumetrics)
- Dwa osobne pokrętła: rozpraszanie (widoczne smugi światła) i tłumienie (zanik z odległością). Jedno pokrętło zawsze psuje któreś z nich. **[K]**
- Smugi słońca liczone w połowie rozdzielczości, 24–56 kroków, rozrzucony start promienia, potem wygładzanie w czasie. **[K]**
- Smugi potrzebują jasnego nieba tuż przy słońcu i czegoś, co je zasłania: wieży, chmury, potwora. Gdy mgła przy słońcu ciemnieje, smugi znikają. **[K]**

## Kontakt z ziemią i cienie

- Okluzja działająca tylko na świetle otoczenia jest niewidoczna w pełnym słońcu. Potrzebny też człon kontaktowy na świetle bezpośrednim. **[K]**
- Przedmiot musi dotykać ziemi: pas brudu lub piasku przy styku i cień kontaktowy. **[K]**
- Cienie chmur na ziemi z **tej samej** mapy co widoczne chmury, kolor cienia (0,46; 0,52; 0,60), siła 0,85. Plamy światła dają głębię pustej równinie. **[K]**
- Okluzja z ekranu (GTAO): kroki rozłożone **kwadratowo**, gęsto przy pikselu. Przy liniowych pierwsza próbka lądowała 16 px dalej i wszystkie styki z ziemią znikały. **[K]** (mshumer)
- Wyniku pojedynczego przekroju nie obcinać do 1. Obcinanie przyciemnia cały obraz i to jest klasyczne „moje SSAO wygląda jak brud”. **[K]**
- Krótki promień po buforze głębi w stronę słońca (0,3–1 m) przywraca cień ostatnich centymetrów, których mapa cieni nie widzi. Bez niego każdy przedmiot jest naklejką. **[K]**

## Połysk, metal, poświata

- Złoto bez białych pasków: ograniczyć szczyt odblasku `s/(1+s/3,2)`, przygasić go na sylwetce (N·V 0,04–0,30), wzmocnić odbicie nieba ×1,9. **[K]**
- Wariancję mapy normalnych przenieść do szorstkości, inaczej daleki połysk migocze. **[K]** (marginsystems)
- Poświata tylko dla wartości powyżej 1 w HDR i wąski promień. Poświata słońca nie może ucinać czerwieni do płaskiej plamy. **[K]**
- „Podłoga iskrzy, gdy się ruszam” to nie efekt, tylko aliasing: za ostre normalne, brak filtrowania, krawędzie mniejsze od piksela. **[K]** (game-visuals)

## Obiektyw

- Aberracja chromatyczna zero w środku i najwyżej 0,4 px na brzegu; długość rozmycia ruchu ograniczona. **[K]**
- Falę uderzeniową, drżenie gorącego powietrza i klatkę uderzenia połączyć w jeden przebieg optyczny, który przy bezczynności od razu się kończy. **[K]** (majidmanzarpour)
- Poświatę **dodawać**, a nie mieszać. `mix()` z nieprogowaną piramidą to mleczna mgiełka na całym obrazie. **[K]** (mshumer)
- Winieta w świetle liniowym, przed krzywą tonalną. Nałożona po niej ustawia twardy sufit jasności nieba. **[K]**
- Wyostrzać tylko jasność, i to z próbki bez aberracji. Wyostrzanie kanałów przesuniętych przez aberrację daje różowo-zielone obwódki. **[K]**
- Kolejność: ekspozycja → krzywa tonalna → jednokrotne kodowanie sRGB → dithering. Wyblakły obraz zwykle oznacza podwójne kodowanie. **[K]** (gokayfem)
- AgX dla scen 3D, nieba i ognia: światła schodzą do bieli bez zmiany odcienia. ACES jest ciemniejszy, potrzebuje ok. 1,6× większej ekspozycji. **[K]**

## Bezpieczne shadery

- `pow(x, y)` z ujemnym `x` daje NaN na Metalu (iPhone, Mac), a na innych kartach często działa. Zamiast `pow(x,2.0)` pisać `x*x`. **[K]**
- `normalize(v + 1e-5)`, sufit HDR 4–6 na efektach. Jeden NaN przechodzi przez poświatę i gasi cały ekran. **[K]**
- Nigdy piły (`fract`) w wysokości ani w normalnych: na dalekich górach rysuje cegiełki. Sinus i zanik według śladu piksela. **[K]**

## Lokalna krzywa tonów

Sposób z Ghost of Tsushima (Patry, SIGGRAPH 2021) na kadr z jasnym niebem i ciemnym pierwszym planem, przeczytany w kodzie ponlai (MIT). **[K]**

- Rozdzielić jasność na **bazę** (duże plamy) i **szczegół**. Ściskać tylko bazę, a szczegół zostawić nietknięty. Zwykła krzywa zjada kontrast lokalny.
- Baza to w 40% siatka dwustronna (64×32×64 przedziały jasności) i w 60% szerokie rozmycie. Sama siatka dzwoni na gładkich przejściach, samo rozmycie robi aureole przy krawędziach.
- Wzmocnienie w stopniach przysłony: nachylenie powyżej zawiasu −0,2 do −0,3, poniżej od −0,2 (wyciąga cienie) do +0,2 (dociska je). O złotej godzinie i w nocy cienie **dociska się**, a w południe lekko wyciąga.
- Jasny piasek o świcie wymagał dodatkowego ściśnięcia świateł (−0,3), inaczej był zimną bielą zamiast ciepłego kremu.
- Tania wersja na telefon: tylko szerokie rozmycie jasności z istniejącej piramidy poświaty zamiast siatki. **[S]** własny wniosek, do sprawdzenia próbą.

## Ekspozycja mierzona padającym światłem

Światłomierz czyta światło **padające** na poziomą białą kartę, a nie odbite od kadru. Ciemna łąka zostaje ciemna przy jasnej plaży, a ekspozycja nie skacze przy obrocie kamery, tylko idzie za porą dnia i pogodą. **[K]** (ponlai)

## Krzywa tonów z warunków zamiast z gotowca

Funkcja wymierna trzeciego stopnia rozwiązana z sześciu warunków: nachylenie w czerni, miejsce środkowej szarości, nachylenie 1 w środku, punkt bieli, prawie płasko przy bieli, wartość dla jedynki. Każdy parametr ma nazwę i widoczny skutek. **[K]** (ponlai)

## Tablica barw (LUT)

- 32³, indeksowana **pierwiastkiem** z jasności, bo inaczej większość komórek idzie na światła, a cienie się paskują.
- Trzy strefy (cienie, środek, światła), każda z własnym zabarwieniem, jasnością i nasyceniem, a do tego kontrast wokół środka i korekta pasm odcienia.
- Dwie tablice naraz z wagą, żeby płynnie przechodzić między aktami lub porami dnia.
- Używać oszczędnie: mocne ruchy zostawić balansowi bieli i ekspozycji. **[K]** (ponlai, za Patry)
- **Balans bieli zadany kolorem**: osoba od obrazu wskazuje barwę, którą ma się stać biel, a przeliczenie robi się w przestrzeni czopków (von Kries, macierz Bradforda). Prostsze i pewniejsze niż suwaki „temperatura” i „odcień” (Ghost of Tsushima, 2021). **[K]**
- **Widzenie nocne**: gdy jasność spada, pręciki przesuwają barwy ku błękitowi. `lmsr = M·rgb; wzmocnienie = 1/sqrt(1 + lmsr.xyz); rgb += (N·wzmocnienie)·lmsr.w`. Noc robi się niebieska sama, bez osobnej tablicy (Ghost of Tsushima). **[K]**

## Poświata bez migotania

- Pierwszy poziom: 13 próbek ważonych przez `1/(1+jasność)`, żeby pojedynczy gorący piksel nie rozlał się w świecący krążek.
- Miękkie kolano progu i ta sama skala dla wszystkich kanałów, czyli odcień zostaje.
- Górna granica miękka: `y·m/√(m²+y²)`. Słaba poświata przechodzi w całości, mocna nie przekracza m.
- **Niebo ma osobny, wyższy próg**, dzięki czemu w dzień świeci tylko słońce i skraj chmur, a nie całe niebo. **[K]** (ponlai)

## Blask słońca bez flar i duchów

Krzywa Lorentza w przestrzeni ekranu, `C/(1+r²/w²)`, r w wysokościach kadru, w ok. 0,045. Skalowana przez widoczną część tarczy (kilkanaście odczytów głębi) i przez mgłę. Dodawana do pierwszego poziomu poświaty, a nie wprost do obrazu. **[K]** (ponlai)

## Okluzja otoczenia na WebGL2

CORTAO (MIT), pomiary autorów na M1 Pro w 1280×720: 4 próbki 1,08 ms (błąd 0,0232), 8 próbek 1,34 ms (0,0171), 16 próbek 2,16 ms (0,0132). GTAO z three.js: 16 próbek 4,32 ms (0,0271). Przepis: głębia z normalną w połowie rozdzielczości, 16 przeplatanych wzorów w bloku 4×4, dwa rozmycia ważone odległością od płaszczyzny, powiększenie z czterech najbliższych punktów. **[K]**

## Promienie słońca zza wydm (snowflow, MIT) **[K]**

- Mają sens przy niskim słońcu: każdy grzbiet jest wtedy przesłoną. W południe efekt sam ma znikać.
- Ćwierć rozdzielczości, 24 kroki w stronę słońca, zasięg 0,82 drogi (nie do samego słońca, bo wyjdzie gwiazda), osłabienie 0,955 na krok.
- Pytanie w każdym kroku: czy w głębi jest niebo. Osobny przebieg zasłon jest zbędny.
- **Wynik do kwadratu**. Liniowo każdy grzbiet daje tę samą mgiełkę i promienie tracą kształt.
- Zanik z odległością od słońca na ekranie: 0,03–0,68 wysokości. Sięganie do rogów robi z całego kadru rozmycie promieniste i to wygląda tanio.
- Początek każdego promienia przesunięty stałym szumem na piksel, inaczej widać 24 pierścienie.

## Zestaw świateł na dwór (Inigo Quilez) **[K]**

Trzy światła w przestrzeni liniowej, materiał o odbiciu ok. 0,2:

- słońce (1,64; 1,27; 0,99) · `pow(vec3(cień), vec3(1; 1,2; 1,5))`. Różne wykładniki barwią **półcień** na ciepło;
- niebo (0,16; 0,20; 0,28) · `(0,5 + 0,5·n.y)` · zasłonięcie;
- odbicie od ziemi (0,40; 0,28; 0,20) z poziomego kierunku przeciwnego do słońca · zasłonięcie.

Zasłonięcia **nigdy** nie mnożyć przez słońce. Światła otoczenia mają być małe, inaczej obraz robi się płaski.

## Światło pośrednie, które przeżyje zmianę pory dnia (Ghost of Tsushima, Patry 2021) **[K]**

- Wypiekać nie światło, tylko **widoczność**: ile nieba widać z danego miejsca i ile nieba widać po jednym odbiciu. W grze mnoży się to przez bieżący kolor nieba. Jeden wypiek obsługuje świt, południe i noc.
- Odbicie słońca udaje się dwoma kierunkami: słońce odbite w wyobrażonej podłodze i w wyobrażonej ścianie.
- Światło otoczenia podkręcić o 25 % w kierunku, z którego przychodzi. Bez tego mapy normalnych w cieniu są płaskie.
- Przedmioty, które da się przesunąć lub zniszczyć, wyłączyć z wypieku.
- Tył wypukłości z mapy normalnych nie może łapać odbić (zasłonięcie horyzontem).
- Zabarwienie czerwieni w krzywej tonów: czerwony wierzchołek przestrzeni barw przesunięty z 0,713 na 0,75 zatrzymał żółknięcie zachodów słońca.
- Noc: `wzmocnienie = 1/√(1 + pobudzenie)`, ciemne tony jaśnieją i niebieszczeją. Najprostszy zastępca (Far Cry 5): księżyc od razu pomalowany na niebiesko, jak w filmie. Łatwiej wtedy oddzielić go od ciepłych ognisk.

## Kontrast sceny bez aureoli (Far Cry 5, 2018) **[K]**

- Rozmycie jasności w małej rozdzielczości było szybkie, ale dawało aureole przy oknach i drzwiach. Wersja bez aureol była za droga. Obie odrzucono.
- Zadziałało coś innego: współczynnik jasności liczony z **uśrednionego światła pośredniego w danym miejscu** (światło nieba po zasłonięciach, bez kierunku i bez słońca). Podąża za geometrią, więc nie ma aureol.
- Ekspozycję mierzyć z samego światła, bez koloru materiałów.
- Świecące efekty kalibrować w jednej porze dnia i odejmować poprawkę zależną od ekspozycji. Inaczej w nocy oślepiają, a w dzień ich nie widać.
- Lekcja warsztatowa: graficy przychodzą z rozwiązaniem („przyciemnij słońce”). Trzeba znaleźć powód, dla którego o nie proszą.

## Wygładzanie w dwóch klatkach (Decima 2017) **[K]**

- Kamera przesuwana o pół piksela: raz w poziomie, raz w pionie. Historią jest tylko **poprzednia surowa klatka**, a nie jej wynik, więc smugi nie mogą się ciągnąć.
- Na każdej klatce najpierw zwykłe wygładzanie krawędzi, potem uśrednienie z lekkim wyostrzeniem. Gdy historia odpada, piksel idzie **bez** wyostrzania, żeby nie podkreślić schodków.
- Całość do 1 ms na PS4 w 1080p. Najwięcej zyskują cienkie i daleko położone rzeczy: trawa, liny, włosy.
- Wniosek o ostrości: przy ograniczonym budżecie lepiej zachować więcej szczegółu kosztem ostrości niż odwrotnie. Szczegół widać z każdej odległości.

## Trzy różne rzeczy nazywane światłem (wolffe/three.js-skills, MIT) **[K]**

- Oświetlenie sceny, świecąca powierzchnia i oprawa lampy to trzy osobne sprawy. Świecąca tekstura niczego nie oświetla, a światło bez widocznego źródła wygląda na błąd.
- Myśleć stosunkami: niebo w pogodny dzień to 0,2–0,4 słońca, przy pełnym zachmurzeniu 1:1.
- Tego samego światła nie liczyć dwa razy (zapieczone w teksturze i jeszcze raz z sondy).
- Płomień: `jasność·(0,55 + 0,45·sin²(2,5t + 2φ))`, każda lampa z inną fazą.
- Krzywa tonów wybrana przed ustawianiem świateł, bo zmienia wszystkie stosunki.

## Droga słońca na wodzie i na piasku bez migotania (Tides of Fortune) **[K]** (tylko wniosek, licencja niekomercyjna)

- Iskry losowane od nowa sześć razy na sekundę skokiem dawały migotanie. Pomogły dwie warstwy czasu przenikające się 2,5 raza na sekundę.
- Komórki iskier przyczepione do powierzchni. Numer komórki liczony z przesunięciem od drobnej normalnej skacze co klatkę.
- Kolumna odblasku budowana z normalnej spłaszczonej do 45 %, drobne fale tylko ją strzępią.
- Pod księżycem droga węższa (wykładnik ×2,2) i słabsza (0,32 dziennej).
- Noc podnosić osobno dla świata (trochę) i dla bohatera (dużo). Punkty lamp nigdy mniejsze niż 3,5 piksela.
