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
