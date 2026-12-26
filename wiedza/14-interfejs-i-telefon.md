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
