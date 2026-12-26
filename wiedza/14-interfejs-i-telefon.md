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
