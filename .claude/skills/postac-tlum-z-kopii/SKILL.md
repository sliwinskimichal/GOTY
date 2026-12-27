---
name: postac-tlum-z-kopii
description: Kilkadziesiąt osób dwoma rysowaniami, bez liczenia póz na procesorze i bez wrażenia klonów. Sięgnij, gdy scena potrzebuje tłumu, karawany lub widowni albo gdy wszystkie postacie w tle stoją tak samo.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Tłum z kopii

## Problem

Każda osoba liczona osobno kosztuje: 48 osób to 12–18 ms procesora i 48 rysowań na klatkę. Losowy obrót i wzrost nie wystarczają, bo obok siebie dalej trafiają się dwa takie same obrysy.

## Przepis

1. Weź daleką siatkę z `postac-poziomy-szczegolu-postaci` (około 1000 trójkątów). Dopisz owijki nadgarstków, bo w tłumie ręce się prostują.
2. Zapisz pozy raz w teksturze (`doTekstury`): 3 × 15 tekseli na pozę. W zbiorze `POZY` jest osiem: stoi, czeka, wskazuje, wypatruje, niesie, idzie, siedzi, kleczy.
3. Rysuj powielaniem. Każda osoba ma swoje dane: miejsce, obrót, wzrost, numer pozy, drugą pozę i jej udział, numer barwy.
4. Kości składa shader (`tlZegnij`). Przejście między dwiema pozami to jedna liczba, więc oddech i kołysanie nic nie kosztują.
5. Zrób dwa stroje, czyli dwa rysowania: z ładunkiem i hakiem oraz lekki, krępy.
6. Obsadę dobieraj, nie losuj (`obsada`). Dla każdego miejsca bierz z 40 propozycji tę, której obrys najbardziej różni się od sąsiadów do 6 m.
7. Barwy ubrań trzymaj stonowane. Kolor gracza jest zakazany: najbliższa barwa tłumu jest o 19,7 ΔE od karminu szala.

## Kod

const O = obsada(ile, kandydat, rozni, odl, { prob: 40 }); // raz, przy ładowaniu; potem tylko drawElementsInstanced

## Próba

Czy 48 osób może być dwoma rysowaniami i nie wyglądać jak 48 kopii?

| Miara | klony | losowy obrót i wzrost | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica obrysów najbardziej podobnej pary sąsiadów (%) | 0 | 0 | 33,5 | > 25 |
| czas procesora na klatkę (ms) | 18,1 | 11,6 | 0,0022 | < 1 |
| liczba rysowań | 48 | 48 | 2 | < 5 |
| poza w shaderze wobec procesora (cm) | 0 | 0 | 0,000025 | < 0,5 |
| najmniejszy odstęp barw tłumu od szala gracza (ΔE) | 19,7 | 19,7 | 19,7 | > 15 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-tlum-z-kopii`. Plac z 48 osobami: klony, losowy obrót i przepis. W przepisie ktoś siedzi, ktoś klęczy, ktoś unosi ręce, a rzędy przestają wyglądać jak wojsko.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam losowy obrót i wzrost: najbardziej podobna para sąsiadów ma ten sam obrys (0% różnicy).

## Odbiór

- [ ] Najbardziej podobna para sąsiadów różni się obrysem o ponad 25%.
- [ ] Mniej niż 5 rysowań i mniej niż 1 ms procesora na klatkę.
- [ ] Nikt w tłumie nie ma koloru gracza.
- [ ] Osoby na pierwszym planie mają pełny model, nie daleki.

## Granice

Pozy są nieruchome, z płynnym przejściem między dwiema. Chód potrzebuje cyklu z działu „animacja”. Przy pozach z rękami nad głową peleryna rozciąga się na boki.

## Źródło

[Z] różnica obrysów 0 → 0 → 33,5%; procesor 18,1 → 11,6 → 0,002 ms; rysowań 48 → 48 → 2; poza w shaderze zgodna z procesorem co do ułamka milimetra.
