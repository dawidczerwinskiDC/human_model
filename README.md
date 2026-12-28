# Human Model: Mapa Poznawczo-Biologiczna Człowieka

Systematyczna, interaktywna mapa procesów neurobiologicznych, psychologicznych i filozoficznych służąca do analizy ludzkich zachowań, emocji i decyzji.

## Architektura i Skale Czasowe

System integruje dwie sprzężone skale funkcjonowania organizmu:

1. **Mikro (Tu i teraz):** 13 węzłów obejmujących procesy w horyzoncie milisekund, sekund i minut: metauważność Obserwatora (`m1`), wola wykonawcza (`m2`), strumień myśli (`m3`), uczucia (`m4`), impulsy (`m5`), zachowania (`m6`), wrażenia z ciała (`m7`), bieżące przekonania (`m8`), czynniki zewnętrzne (`m9`), język i dialog (`m10`), biochemia i zasoby metaboliczne (`m11`), uwaga i istotność (`m12`) oraz rezonans interpersonalny (`m13`), połączonych skierowaną topologią rdzeniowych relacji przyczynowych.
2. **Makro (Fundament życiowy):** 11 węzłów długoterminowych uwarunkowań biologicznych i kulturowych (`ma1`-`ma11`): fundament biologiczny, środowisko geograficzne, nieświadomość i obrona, pamięć somatyczna, matryca systemowa, matryca językowa, kryzysy rozwojowe, Zeitgeist, wektor egzystencjalny (`ma9`), czynnik chaosu (`ma10`) oraz technosfera (`ma11`).

## Cztery Filary Analityczne

Każdy węzeł oraz relacja w grafie opiera się na 4 filarach wiedzy:
- **Psychologia:** Nurty oparte na dowodach (CBT, ACT, DBT, EFT, psychologia poznawcza, systemowa i rozwojowa).
- **Filozofia:** Fenomenologia, epistemologia, stoicyzm, pragmatyzm, hermeneutyka i egzystencjalizm.
- **Neurobiologia i fizjologia:** Sieci neuronalne (DMN, CEN, Salience Network), układ autonomiczny, interocepcja i neuroendokrynologia.
- **Protokół operacyjny:** Zwięzła, wykonalna procedura poznawcza, behawioralna lub somatyczna.

## Analiza Sytuacji (AI Tracer)

Moduł analityczny odwzorowuje opis sytuacji, tekstu literackiego lub idei filozoficznej na skierowaną ścieżkę w grafie MIKRO (z detekcją pętli zwrotnych i bez przymusowego wstawiania Obserwatora przy reakcjach automatycznych). Narzędzie ma charakter wyłącznie edukacyjny i nie stanowi diagnozy ani psychoterapii.

## Weryfikacja Techniczna

- Editorial CI (spójność grafu, rejestr, zakazane mity): `npm run audit:content`
- Sprawdzenie typów: `npx tsc --noEmit`
- Budowa produkcyjna: `npm run build`
