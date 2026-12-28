export interface DomainNode {
  id: string;
  title: string;
  description: string;
  psychology: string;
  philosophy: string;
  science: string;
  lifehack: string;
  group?: string;
  relatedCrossScale?: string[];
}

export interface DomainLink {
  id: string;
  from: string;
  to: string;
  type: 'flow' | 'awareness' | 'override' | 'conflict';
  label: string;
  direction?: 'to' | 'from' | 'both';
  description: string;
  psychology: string;
  philosophy: string;
  science: string;
  lifehack: string;
}

export const MIKRO_NODES: DomainNode[] = [
  {
    id: "m1",
    title: "Jaźń / Obserwator",
    description: "Zdolność do metauważności: obserwowania własnych myśli, emocji i stanów fizjologicznych bez automatycznego utożsamiania się z nimi.",
    psychology: "Terapia Akceptacji i Zaangażowania (ACT) definiuje ten stan jako „Ja-jako-kontekst” (decentracja). Stabilna perspektywa obserwatora oddziela tożsamość od przemijających treści psychicznych.",
    philosophy: "Trzy odrębne tradycje: Advaita Vedanta opisuje niezmiennego świadka (Sakshi), buddyjska Anatta dekonstruuje trwałe „ja” na rzecz procesualnego strumienia uważności (sati), a epoché Edmunda Husserla zawiesza nastawienie naturalne, by badać same akty świadomości.",
    science: "Metauważność wiąże się z wyciszeniem sieci trybu domyślnego (DMN) oraz skoordynowaną pracą sieci istotności (przednia kora wyspy, dACC) i grzbietowo-bocznej kory przedczołowej.",
    lifehack: "Defuzja poznawcza: zamień sformułowanie „Jestem wściekły” na „Pojawia się we mnie myśl i pobudzenie złości”, tworząc dystans poznawczy.",
    group: 'awareness',
    relatedCrossScale: ['ma3', 'ma9']
  },
  {
    id: "m2",
    title: "Wola / Funkcja Wykonawcza",
    description: "Zdolność do hamowania odruchów podkorowych, utrzymywania celu w pamięci roboczej i świadomego kierowania działaniem.",
    psychology: "Psychologia poznawcza wyróżnia trzy rdzeniowe funkcje wykonawcze: hamowanie reakcji, pamięć roboczą i elastyczność poznawczą (Miyake, Diamond). Współczesne modele ujmują samokontrolę jako kalkulację kosztu alternatywnego (Inzlicht, Kurzban).",
    philosophy: "Stoickie pojęcie prohairesis (Epiktet, Diatryby): wewnętrzna dyspozycja wyboru moralnego i kierowania własnym osądem.",
    science: "Grzbietowo-boczna kora przedczołowa (dlPFC) i dACC wysyłają projekcje glutaminergiczne aktywujące lokalne interneurony hamujące (GABA) w strukturach limbicznych i prążkowiu.",
    lifehack: "Pauza bodziec-reakcja: przed odpowiedzią w napięciu wykonaj jeden pełny, wydłużony wydech, dając korze przedczołowej czas na przejęcie kontroli.",
    group: 'executive',
    relatedCrossScale: ['ma9', 'ma7']
  },
  {
    id: "m3",
    title: "Myśli",
    description: "Strumień wewnętrznych reprezentacji, interpretacji i prognoz generowanych przez mózg w celu redukcji niepewności.",
    psychology: "Terapia Poznawczo-Behawioralna (Aaron Beck) ujmuje myśli automatyczne jako hipotezy podatne na zniekształcenia poznawcze (katastrofizacja, myślenie dychotomiczne, czytanie w myślach).",
    philosophy: "Epistemologia krytyczna Immanuela Kanta: doświadczenie dociera zawsze przez struktury poznawcze podmiotu, nigdy jako bezpośredni wgląd w rzecz samą w sobie.",
    science: "Przetwarzanie predykcyjne (Friston, Clark): kora mózgowa nieustannie generuje modele predykcyjne i aktualizuje je pod wpływem błędów predykcji z narządów zmysłów.",
    lifehack: "Testowanie hipotezy: potraktuj natrętną myśl jak hipotezę roboczą i wypisz dwa dowody potwierdzające oraz dwa podważające ten scenariusz.",
    group: 'cognitive',
    relatedCrossScale: ['ma6', 'ma3']
  },
  {
    id: "m4",
    title: "Uczucia",
    description: "Zintegrowana odpowiedź psychofizjologiczna na bodźce zewnętrzne lub wyobrażeniowe, informująca o potrzebach, zagrożeniach i wartościach.",
    psychology: "Terapia Skoncentrowana na Emocjach (EFT Greenberga) i DBT traktują afekt jako sygnał adaptacyjny o potrzebach i granicach. Przewlekłe tłumienie emocji nasila pobudzenie autonomiczne.",
    philosophy: "David Hume wskazywał na motywacyjne pierwszeństwo namiętności wobec rozumu; Baruch Spinoza definiował afekt jako zmianę mocy działania ciała i umysłu.",
    science: "Szybkie szlaki podkorowe (wzgórze, ciało migdałowate) współdziałają z korą wyspy i przedczołową, konstruując doświadczenie emocjonalne z sygnałów interoceptywnych i kontekstu (Feldman Barrett).",
    lifehack: "Lokalizacja somatyczna: wskaż dokładne miejsce odczuwania emocji w ciele (klatka piersiowa, gardło, brzuch) i nazwij ją jednym precyzyjnym słowem.",
    group: 'emotional',
    relatedCrossScale: ['ma4', 'ma3']
  },
  {
    id: "m5",
    title: "Impulsy",
    description: "Pierwotne stany motywacyjne popychające organizm do natychmiastowej gratyfikacji lub szybkiej ucieczki od dyskomfortu.",
    psychology: "W psychologii uzależnień i behawioryzmie analizowane jako reaktywność na bodźce (cue-reactivity) oraz stany głodu nawykowego (craving).",
    philosophy: "Thomas Hobbes (Lewiatan): mechanika ludzkich dążeń (conatus) oparta na pożądaniu (appetite) i awersji (aversion). Stoicka ostrożność wobec pierwszych poruszeń (propatheia).",
    science: "Sygnalizacja dopaminergiczna w szlaku mezolimbicznym (VTA do jądra półleżącego) koduje atrakcyjność bodźca (incentive salience wg Berridge'a) oraz błąd predykcji nagrody (RPE).",
    lifehack: "Urge Surfing (Alan Marlatt): obserwuj falę pragnienia bez ulegania i bez tłumienia. Niepodtrzymywana fala głodu zwykle narasta i wygasa samoistnie w ciągu 15-30 minut.",
    group: 'emotional',
    relatedCrossScale: ['ma1', 'ma11']
  },
  {
    id: "m6",
    title: "Zachowania",
    description: "Obserwowalne działania motoryczne i komunikacyjne organizmu: jedyny punkt bezpośredniej sprawczości w świecie zewnętrznym.",
    psychology: "Behawioryzm (Skinner) wyjaśnia utrwalanie nawyków przez wzmocnienia, a model COM-B (Michie) wiąże działanie z kompetencją, sposobnością i motywacją. ACT akcentuje działanie zaangażowane.",
    philosophy: "Pragmatyzm (C.S. Peirce, William James): wartość hipotez i przekonań weryfikuje się poprzez ich realne konsekwencje w działaniu.",
    science: "Pętle korowo-prążkowiowo-wzgórzowe (zwoje podstawy) automatyzują powtarzane sekwencje ruchowe w energooszczędne nawyki (chunking).",
    lifehack: "Intencja implementacyjna (Gollwitzer): zapisz konkretny plan w formule „Jeśli [wyzwalacz], to [jedno działanie]”, obniżając próg inicjacji.",
    group: 'executive',
    relatedCrossScale: ['ma1', 'ma5']
  },
  {
    id: "m7",
    title: "Wrażenia z ciała",
    description: "Ciągły strumień sygnałów czuciowych, proprioceptywnych i wisceralnych z mięśni, oddechu oraz narządów wewnętrznych.",
    psychology: "Interocepcja stanowi fizjologiczne tło nastroju; przewlekły stres utrwala napięcie mięśniowe i płytki oddech (z zastrzeżeniem, że warunkowanie autonomiczne nie oznacza dosłownego magazynowania wspomnień w tkankach).",
    philosophy: "Maurice Merleau-Ponty (Fenomenologia percepcji): ciało własne (corps propre) stanowi pierwotny punkt zakorzenienia podmiotu w świecie.",
    science: "Tylna i przednia kora wyspy (A.D. Craig) integrują sygnały z receptorów wisceralnych oraz aktywność układu autonomicznego (nerw błędny, zmienność rytmu serca HRV).",
    lifehack: "Westchnienie fizjologiczne (Balban, Spiegel, Huberman, 2023): dwa szybkie wdechy nosem z dopełnieniem płuc i długi, spokojny wydech ustami obniżają pobudzenie autonomiczne.",
    group: 'physiological',
    relatedCrossScale: ['ma4', 'ma1']
  },
  {
    id: "m8",
    title: "Bieżące Przekonania",
    description: "Utrwalone schematy poznawcze, reguły pośrednie i założenia o sobie oraz świecie, porządkujące ocenę sytuacji.",
    psychology: "REBT Alberta Ellisa wykazuje, że dogmatyczne powinności („muszę”, „zawsze”) nasilają dystres; terapia schematów Jeffreya Younga mapuje głębsze wzorce ukształtowane w historii życia.",
    philosophy: "Konstruktywizm epistemologiczny oraz teoria konstruktów osobistych (G. Kelly): umysł operuje aktywnymi modelami świata, podlegającymi falsyfikacji w doświadczeniu.",
    science: "Długotrwałe wzmocnienie synaptyczne (LTP) i hierarchiczne modele predykcyjne (priors) utrwalają powtarzane interpretacje, oszczędzając zasoby poznawcze.",
    lifehack: "Rewizja sokratejska: przy nieproporcjonalnej reakcji zapisz ukryte założenie, które musiało zadziałać, i sprawdź jego absolutystyczne słowa („zawsze”, „nigdy”, „muszę”).",
    group: 'cognitive',
    relatedCrossScale: ['ma3', 'ma6', 'ma9']
  },
  {
    id: "m9",
    title: "Czynniki Zewnętrzne",
    description: "Środowisko fizyczne, bodźce sensoryczne, ergonomia przestrzeni i architektura wyboru w bezpośrednim otoczeniu.",
    psychology: "Teoria pola Kurta Lewina (B = f(P, E)) oraz architektura wyboru (Thaler, Sunstein) wykazują, że układ bodźców otoczenia silnie determinuje zachowanie przed udziałem refleksji.",
    philosophy: "Ekologia umysłu (Gregory Bateson): jednostka i środowisko tworzą sprzężony układ informacyjny.",
    science: "Parametry fizyczne (natężenie światła dziennego, hałas powyżej 65 dB, stężenie CO2, temperatura) bezpośrednio modulują zegar biologiczny, kortyzol i sprawność wykonawczą.",
    lifehack: "Inżynieria tarcia: zwiększ fizyczną barierę dla nawyków niepożądanych (telefon poza sypialnią) i usuń tarcie z działań priorytetowych.",
    group: 'environmental',
    relatedCrossScale: ['ma2', 'ma11', 'ma10']
  },
  {
    id: "m10",
    title: "Język i Dialog",
    description: "Aparat pojęciowy, mowa wewnętrzna i sposób nazywania doświadczeń regulujący przetwarzanie myśli i emocji.",
    psychology: "Mowa wewnętrzna (Lew Wygotski) pełni funkcję narzędzia samoregulacji wykonawczej, a wysoka granularność emocjonalna (Lisa Feldman Barrett) ułatwia precyzyjne różnicowanie stanów.",
    philosophy: "Hermeneutyka (H.-G. Gadamer) i tożsamość narracyjna (P. Ricoeur): rozumienie doświadczenia dokonuje się w medium języka i opowieści.",
    science: "Nazywanie emocji (Affect Labeling; Lieberman i in., 2007) aktywuje prawą brzuszno-boczną korę przedczołową (rVLPFC) i poprzez mPFC obniża reaktywność ciała migdałowatego.",
    lifehack: "Doprecyzowanie słownictwa: zastąp ogólnik „jest źle” parą precyzyjnych określeń (np. „rozczarowanie i zmęczenie”), uruchamiając hamowanie korowe.",
    group: 'cognitive',
    relatedCrossScale: ['ma6', 'ma8']
  },
  {
    id: "m11",
    title: "Biochemia i Zasoby Metaboliczne",
    description: "Stan homeostazy fizjologicznej: jakość snu, nawodnienie, glikemia, markery zapalne oraz profil neuroendokrynny.",
    psychology: "Deprywacja snu i obciążenie fizjologiczne obniżają elastyczność poznawczą, wzmagają reaktywność lękową i przesuwają budżet decyzji w stronę reakcji impulsywnych.",
    philosophy: "Materializm biologiczny: procesy umysłowe i racjonalność są bezwzględnie uwarunkowane wydolnością nośnika fizjologicznego.",
    science: "Obciążenie allostatyczne (McEwen), akumulacja adenozyny i glutaminianu w lPFC podczas zmęczenia (Wiehler i in., 2022) oraz wpływ cytokin prozapalnych na szlak kinureninowy.",
    lifehack: "Audyt HALT: przed analizą trudnych dylematów wyklucz podstawowe deficyty biologiczne (sen, nawodnienie, głód, przewlekłe przeciążenie).",
    group: 'physiological',
    relatedCrossScale: ['ma1', 'ma2']
  },
  {
    id: "m12",
    title: "Uwaga i Istotność",
    description: "Bramka selekcji decydująca, które bodźce zewnętrzne, myśli lub sygnały z ciała zyskują priorytet i wchodzą w pole świadomości.",
    psychology: "W rozszerzonym modelu regulacji emocji Jamesa Grossa alokacja uwagi (Attentional Deployment) kształtuje reakcję afektywną jeszcze przed jej oceną poznawczą.",
    philosophy: "William James (Zasady psychologii, rozdz. XI): dobrowolne przywracanie błądzącej uwagi stanowi korzeń osądu, charakteru i woli.",
    science: "Sieć Istotności (Salience Network: przednia kora wyspy, dACC; model trzech sieci Menona) przełącza mózg między DMN a siecią wykonawczą CEN i nadaje wagi precyzji błędom predykcji (Friston).",
    lifehack: "Przełączenie fokusu na zewnątrz: przy narastającej ruminacji nazwij w myślach trzy konkretne detale fizyczne w otoczeniu, przerywając pętlę uwagi wewnętrznej.",
    group: 'cognitive',
    relatedCrossScale: ['ma11', 'ma8']
  },
  {
    id: "m13",
    title: "Rezonans Interpersonalny",
    description: "Dwukierunkowa modulacja stanu układu nerwowego w relacji z drugim człowiekiem poprzez głos, mimikę, bliskość i normy grupy.",
    psychology: "Teoria przywiązania (Bowlby) i badania nad społecznym buforowaniem stresu (Holt-Lunstad, Cacioppo) wykazują, że bezpieczna relacja stabilizuje oś stresu i zdrowie somatyczne.",
    philosophy: "Ontologia spotkania „Ja-Ty” Martina Bubera oraz etyka odpowiedzialności wobec Drugiego u Emmanuela Lévinasa.",
    science: "Sieci percepcji społecznej (STS, kora wyspy, mPFC) oraz regulacja przywspółczulna (jądro dwuznaczne, nerw błędny) reagują na prozodię głosu i kontakt, modulując kortyzol i oksytocynę.",
    lifehack: "Kalibracja prozodii: w napiętej rozmowie świadomie obniż ton i spowolnij tempo mowy, dostarczając rozmówcy fizjologicznych sygnałów bezpieczeństwa.",
    group: 'environmental',
    relatedCrossScale: ['ma5', 'ma8']
  }
];

export const MIKRO_LINKS: DomainLink[] = [
  // === M1: JAŹŃ / OBSERWATOR ===
  {
    id: 'm1-m2-override',
    from: 'm1',
    to: 'm2',
    type: 'override',
    direction: 'to',
    label: 'Świadomy wybór woli',
    description: 'Dystans obserwatora przerywa automatyzm i przekazuje sterowanie funkcjom wykonawczym.',
    psychology: 'Przejście z reaktywności nawykowej do celowej regulacji poznawczej (ACT, funkcje wykonawcze).',
    philosophy: 'Epiktet (Diatryby): prohairesis jako zdolność kierowania własnym osądem wobec napływających wyobrażeń.',
    science: 'Przełączenie z sieci trybu domyślnego (DMN) na grzbietowo-boczną korę przedczołową (dlPFC).',
    lifehack: 'Zatrzymaj działanie na 3 sekundy i nazwij intencję przed kolejnym ruchem.'
  },
  {
    id: 'm1-m3-awareness',
    from: 'm1',
    to: 'm3',
    type: 'awareness',
    direction: 'to',
    label: 'Defuzja poznawcza',
    description: 'Obserwowanie myśli jako przejściowego zdarzenia mentalnego bez traktowania jej jak faktu.',
    psychology: 'Defuzja poznawcza w terapii ACT oddziela podmiot od treści strumienia myśli.',
    philosophy: 'Epoché Edmunda Husserla: zawieszenie naiwnej wiary w treść przedstawienia.',
    science: 'Osłabienie samoodnoszącej aktywności przyśrodkowej kory przedczołowej i DMN.',
    lifehack: 'Poprzedź natrętną myśl formułą: „Pojawia się myśl, że...”.'
  },
  {
    id: 'm1-m4-awareness',
    from: 'm1',
    to: 'm4',
    type: 'awareness',
    direction: 'to',
    label: 'Obserwacja afektu',
    description: 'Uważna akceptacja obecności emocji bez ucieczki i bez automatycznego wyładowania.',
    psychology: 'Radykalna akceptacja i uważność emocjonalna w DBT (Linehan).',
    philosophy: 'Baruch Spinoza (Etyka V): klarowne rozpoznanie afektu zmniejsza jego bierną władzę nad umysłem.',
    science: 'Rekrutacja kory przedczołowej redukuje reaktywność ciała migdałowatego i pozwala na wygasanie pobudzenia.',
    lifehack: 'Obserwuj natężenie emocji przez 60 sekund jak falę bez podejmowania reakcji.'
  },
  {
    id: 'm1-m12-awareness',
    from: 'm1',
    to: 'm12',
    type: 'awareness',
    direction: 'to',
    label: 'Meta-monitorowanie uwagi',
    description: 'Zauważenie momentu, w którym uwaga została przechwycona przez rozpraszacz lub ruminację.',
    psychology: 'Meta-świadomość (meta-awareness; Schooler): zdolność wykrycia błądzenia myśli w trakcie jego trwania.',
    philosophy: 'Buddyjska praktyka sati: bieżące rozpoznawanie kierunku strumienia uwagi.',
    science: 'Współpraca przedniej kory wyspy i dACC wykrywająca rozbieżność między zadaniem a błądzeniem DMN.',
    lifehack: 'Ustaw dyskretny sygnał co 2 godziny z pytaniem kontrolnym: „Na czym skupia się teraz uwaga?”.'
  },

  // === M2: WOLA / FUNKCJA WYKONAWCZA ===
  {
    id: 'm2-m5-override',
    from: 'm2',
    to: 'm5',
    type: 'override',
    direction: 'to',
    label: 'Hamowanie impulsu',
    description: 'Powstrzymanie automatycznego sięgnięcia po natychmiastową nagrodę w imię celu długoterminowego.',
    psychology: 'Hamowanie reakcji (Response Inhibition) stanowiące kluczowy filar samoregulacji.',
    philosophy: 'Stoicka wstrzemięźliwość wobec pierwszych poruszeń popędowych.',
    science: 'Prawa brzuszno-boczna kora przedczołowa (rIFG/vlPFC) wysyła sygnał hamujący do szlaków prążkowia.',
    lifehack: 'Zastosuj regułę odroczenia: przełóż ulegnięcie impulsowi o 15 minut i sprawdź, czy napięcie opadło.'
  },
  {
    id: 'm2-m6-override',
    from: 'm2',
    to: 'm6',
    type: 'override',
    direction: 'to',
    label: 'Inicjacja działania celowego',
    description: 'Uruchomienie zaplanowanej czynności mimo niskiej motywacji chwilowej lub oporu poznawczego.',
    psychology: 'Aktywacja behawioralna (Behavioral Activation): działanie wyprzedza pojawienie się nastroju motywacyjnego.',
    philosophy: 'Henri Bergson: wolny czyn wyrasta ze spójnej decyzji podmiotu, przełamując bezwład nawyku.',
    science: 'Projekcje z dlPFC do dodatkowej kory ruchowej (SMA) inicjują sekwencję motoryczną.',
    lifehack: 'Rozbij czynność na pierwszy krok trwający poniżej 2 minut (np. otwarcie dokumentu i napisanie jednego zdania).'
  },
  {
    id: 'm2-m7-override',
    from: 'm2',
    to: 'm7',
    type: 'override',
    direction: 'to',
    label: 'Regulacja oddechu top-down',
    description: 'Świadome wydłużenie wydechu i rozluźnienie mięśni w celu obniżenia pobudzenia układu nerwowego.',
    psychology: 'Celowa modulacja somatyczna obniżająca fizjologiczną bazę lęku i napięcia.',
    philosophy: 'Kartezjusz (Namiętności duszy, art. 45-50): pośrednie oddziaływanie woli na ciało przez zmianę nawyków somatycznych.',
    science: 'Wydłużony wydech stymuluje aktywność przywspółczulną nerwu błędnego i obniża częstość akcji serca.',
    lifehack: 'Wykonaj 5 cykli westchnienia fizjologicznego (podwójny wdech nosem, powolny wydech ustami).'
  },
  {
    id: 'm2-m11-flow',
    from: 'm2',
    to: 'm11',
    type: 'flow',
    direction: 'to',
    label: 'Koszt wysiłku poznawczego',
    description: 'Wielogodzinne utrzymywanie intensywnej kontroli poznawczej generuje zmęczenie neuro-metaboliczne.',
    psychology: 'Model kosztu alternatywnego (Inzlicht, Kurzban): narastające zmęczenie kieruje układ w stronę tańszych reakcji nawykowych.',
    philosophy: 'Ekonomia sił życiowych: uwaga i wysiłek podlegają biologicznym ograniczeniom organizmu.',
    science: 'Akumulacja glutaminianu w bocznej korze przedczołowej (Wiehler i in., 2022) oraz narastanie adenozyny sygnalizują potrzebę regeneracji.',
    lifehack: 'Zredukuj liczbę drobnych decyzji na początku dnia i zaplanuj 10-minutowe przerwy bez ekranów co 90 minut.'
  },
  {
    id: 'm2-m12-override',
    from: 'm2',
    to: 'm12',
    type: 'override',
    direction: 'to',
    label: 'Skupienie endogenne',
    description: 'Celowe utrzymywanie lub przekierowywanie uwagi na wybrany obiekt mimo obecności dystraktorów.',
    psychology: 'Kontrola uwagi top-down (Attentional Control) w funkcjach wykonawczych.',
    philosophy: 'William James (Zasady psychologii, rozdz. XI): powracanie błądzącej uwagi jako rdzeń charakteru i woli.',
    science: 'Grzbietowa sieć uwagi (DAN) i dlPFC modulują czułość kory sensorycznej na bodźce zgodne z celem.',
    lifehack: 'Gdy uwaga odpływa, zapisz rozpraszającą myśl na bocznej kartce „na później” i natychmiast wróć do zadania.'
  },

  // === M3: MYŚLI ===
  {
    id: 'm3-m1-conflict',
    from: 'm3',
    to: 'm1',
    type: 'conflict',
    direction: 'to',
    label: 'Fuzja poznawcza',
    description: 'Zlewanie się tożsamości z treścią natrętnych myśli, znoszące dystans obserwatora.',
    psychology: 'Fuzja poznawcza (Cognitive Fusion) w modelu ACT: traktowanie interpretacji jako obiektywnego faktu.',
    philosophy: 'Spinoza: uwikłanie umysłu w nieadekwatne idee wyobraźniowe.',
    science: 'Nadaktywność sieci trybu domyślnego (DMN) utrudniająca przełączenie na sieci zadaniowe (CEN/DAN) i odbiór bieżących bodźców.',
    lifehack: 'Zapisz powracającą myśl na papierze w trzeciej osobie, oddzielając ją od bieżącego doświadczenia.'
  },
  {
    id: 'm3-m2-conflict',
    from: 'm3',
    to: 'm2',
    type: 'conflict',
    direction: 'to',
    label: 'Paraliż analityczny',
    description: 'Nadmiarowa symulacja scenariuszy i przewidywanych ryzyk blokuje podjęcie decyzji wykonawczej.',
    psychology: 'Ruminacyjna blokada decyzyjna zwiększająca subiektywny koszt każdej opcji.',
    philosophy: 'Paradoks Buridana: impas decyzyjny wynikający z niemożności rozstrzygnięcia między równoważnymi wariantami.',
    science: 'Przewlekłe przetwarzanie konfliktowych wartości w vmPFC/dACC opóźnia inicjację motoryczną w SMA.',
    lifehack: 'Ogranicz wybór do dwóch wariantów i wyznacz sztywny 5-minutowy limit czasu na decyzję.'
  },
  {
    id: 'm3-m4-flow',
    from: 'm3',
    to: 'm4',
    type: 'flow',
    direction: 'to',
    label: 'Ocena poznawcza afektu',
    description: 'Katastroficzna lub zagrażająca interpretacja zdarzenia uruchamia natychmiastową reakcję emocjonalną.',
    psychology: 'Model poznawczy Aarona Becka oraz model A-B-C Alberta Ellisa (REBT): ocena zdarzenia kształtuje afekt.',
    philosophy: 'Epiktet (Encheiridion V): niepokój budzą mniemania o rzeczach, nie same rzeczy.',
    science: 'Projekcje z kory przedczołowej do ciała migdałowatego modulują pobudzenie emocjonalne na podstawie oceny znaczenia.',
    lifehack: 'Zadaj pytanie weryfikujące: „Jakie inne, mniej skrajne wyjaśnienie tej sytuacji jest równie prawdopodobne?”.'
  },
  {
    id: 'm3-m8-flow',
    from: 'm3',
    to: 'm8',
    type: 'flow',
    direction: 'to',
    label: 'Krystalizacja schematu',
    description: 'Wielokrotnie powtarzane myśli automatyczne utrwalają się jako stabilne przekonania o sobie.',
    psychology: 'Ruminacja oraz wyuczona bezradność w rewizji Maiera i Seligmana (2016): brak doświadczenia sprawczości utrzymuje domyślną bierność (DRN).',
    philosophy: 'Arystoteles: utrwalony nawyk myślowy staje się trwałą dyspozycją charakteru.',
    science: 'Długotrwałe wzmocnienie synaptyczne (LTP) zwiększa dostępność często aktywowanych ścieżek poznawczych.',
    lifehack: 'Wychwytuj powtarzające się uogólnienia w dzienniku myśli i testuj je drobnym działaniem sprawdzającym.'
  },
  {
    id: 'm3-m10-flow',
    from: 'm3',
    to: 'm10',
    type: 'flow',
    direction: 'to',
    label: 'Werbalizacja reprezentacji',
    description: 'Niejasne intuicje i obrazy myślowe uzyskują strukturę logiczną w procesie ubierania ich w słowa.',
    psychology: 'Eksternalizacja poznawcza: formułowanie myśli w zdania odsłania ukryte luki i sprzeczności.',
    philosophy: 'Hermeneutyka Gadamera: rozumienie krystalizuje się dopiero w językowym wyrazie.',
    science: 'Współpraca kory przedczołowej z lewopółkulowymi sieciami językowymi (ośrodki Broki i Wernickego).',
    lifehack: 'Zapisz problem w trzech prostych zdaniach na kartce bez używania ogólników.'
  },

  // === M4: UCZUCIA ===
  {
    id: 'm4-m1-conflict',
    from: 'm4',
    to: 'm1',
    type: 'conflict',
    direction: 'to',
    label: 'Fuzja afektywna',
    description: 'Gwałtowne pobudzenie emocjonalne zawęża pole uwagi i znosi dystans obserwatora.',
    psychology: 'Przeciążenie afektywne (emotional flooding): intensywny afekt czasowo wypiera zdolność mentalizacji.',
    philosophy: 'Spinoza (Etyka IV, O niewoli ludzkiej): dominacja silnego biernego afektu nad refleksją.',
    science: 'Wysoka reaktywność ciała migdałowatego i wyrzut katecholamin osłabiają funkcjonalne sprzężenie z korą przedczołową.',
    lifehack: 'Zastosuj gwałtowną zmianę bodźca termicznego (chłodna woda na twarz, odruch nurkowania z DBT TIPP), aby obniżyć tętno.'
  },
  {
    id: 'm4-m3-flow',
    from: 'm4',
    to: 'm3',
    type: 'flow',
    direction: 'to',
    label: 'Uzasadnienie emocjonalne',
    description: 'Dominujący stan emocjonalny podpowiada umysłowi zgodne z nim, selektywne myśli i prognozy.',
    psychology: 'Zniekształcenie emotional reasoning (Beck) oraz przetwarzanie zgodne z nastrojem (mood-congruent cognition).',
    philosophy: 'David Hume (Traktat 2.3.3): afekt ukierunkowuje oceny, którym rozum wtórnie nadaje uzasadnienie.',
    science: 'Stan układu limbicznego moduluje dostępność wspomnień i prognoz w przyśrodkowej korze przedczołowej.',
    lifehack: 'Oddziel uczucie od faktu: „Odczuwany lęk informuje o napięciu, ale sam w sobie nie dowodzi realnego zagrożenia”.'
  },
  {
    id: 'm4-m5-flow',
    from: 'm4',
    to: 'm5',
    type: 'flow',
    direction: 'to',
    label: 'Zasilanie impulsu',
    description: 'Silna złość, wstyd lub lęk błyskawicznie przekształcają się w impuls ataku, ucieczki albo ukojenia.',
    psychology: 'Regulacja afektu przez zachowania impulsywne (negative urgency): dążenie do natychmiastowej ulgi od dystresu.',
    philosophy: 'Spinozjański conatus ukierunkowany przez afekt ku natychmiastowemu zmniejszeniu cierpienia.',
    science: 'Współaktywacja ciała migdałowatego i jądra półleżącego napędza gotowość motoryczną do szybkiej redukcji napięcia.',
    lifehack: 'Zastosuj działanie przeciwne z DBT: przy impulsie ataku celowo obniż głos i rozluźnij postawę.'
  },
  {
    id: 'm4-m7-flow',
    from: 'm4',
    to: 'm7',
    type: 'flow',
    direction: 'to',
    label: 'Ekspresja somatyczna afektu',
    description: 'Stany emocjonalne manifestują się zmianą rytmu oddechu, napięciem mięśni i odczuciami trzewnymi.',
    psychology: 'Współwystępowanie wzorców somatycznych z emocjami (Nummenmaa i in., mapy cielesne emocji).',
    philosophy: 'Merleau-Ponty: afekt jest bezpośrednio ucieleśniony w postawie i tonusie organizmu.',
    science: 'Autonomiczna gałąź współczulna i przywspółczulna zmieniają tonus naczyniowy, tętno i perystaltykę.',
    lifehack: 'Zamiast analizować emocję w głowie, rozluźnij świadomie najbardziej napiętą grupę mięśni.'
  },
  {
    id: 'm4-m11-flow',
    from: 'm4',
    to: 'm11',
    type: 'flow',
    direction: 'to',
    label: 'Kaskada neuroendokrynna',
    description: 'Ostry lęk lub gniew uruchamiają szybki wyrzut adrenaliny, noradrenaliny i kortyzolu do krwiobiegu.',
    psychology: 'Psychofizjologiczna reakcja walki, ucieczki lub zamrożenia (Cannon, Selye).',
    philosophy: 'Cielesna jedność reakcji afektywnej i metabolicznej mobilizacji organizmu.',
    science: 'Jądro środkowe ciała migdałowatego pobudza podwzgórze i układ współczulno-nadnerczowy (SAM) oraz oś HPA.',
    lifehack: 'Po ostrym wyrzucie stresu wykonaj 10 minut umiarkowanego marszu, ułatwiając powrót tętna do normy.'
  },

  // === M5: IMPULSY ===
  {
    id: 'm5-m2-conflict',
    from: 'm5',
    to: 'm2',
    type: 'conflict',
    direction: 'to',
    label: 'Presja pokusy na wolę',
    description: 'Gwałtowna atrakcyjność bodźca obniża skuteczność hamowania wykonawczego i faworyzuje szybką nagrodę.',
    psychology: 'Dyskontowanie hiperboliczne: nadmierna wycena natychmiastowej gratyfikacji względem zysku odroczonego.',
    philosophy: 'Arthur Schopenhauer: ślepy popęd woli wygrywający z kalkulacją intelektu.',
    science: 'Silna sygnalizacja dopaminergiczna w jądrze półleżącym obniża względną wagę kontroli przedczołowej.',
    lifehack: 'Usuń bodziec z zasięgu wzroku i dłoni; zmiana otoczenia jest skuteczniejsza niż walka z pokusą.'
  },
  {
    id: 'm5-m3-flow',
    from: 'm5',
    to: 'm3',
    type: 'flow',
    direction: 'to',
    label: 'Racjonalizacja impulsu',
    description: 'Silne pragnienie uruchamia wtórne generowanie argumentów uzasadniających ulegnięcie pokusie.',
    psychology: 'Rozumowanie motywowane (Motivated Reasoning; Kunda, 1990): dobór przesłanek wspierających pożądany wniosek.',
    philosophy: 'David Hume (Traktat 2.3.3): rozum pracuje na usługach namiętności, często konstruując uzasadnienia po fakcie.',
    science: 'Sygnały wartości nagradzającej w pętlach korowo-prążkowiowych ukierunkowują selekcję argumentów w korze przedczołowej.',
    lifehack: 'Sprawdź kolejność zdarzeń: czy dany argument istniał przed pojawieniem się ochoty, czy powstał dopiero po niej.'
  },
  {
    id: 'm5-m6-flow',
    from: 'm5',
    to: 'm6',
    type: 'flow',
    direction: 'to',
    label: 'Działanie impulsywne',
    description: 'Bezpośrednie przejście od bodźca i napięcia popędowego do odruchowego ruchu z pominięciem namysłu.',
    psychology: 'Automatyzm nawykowy (habitual action): odruch wyzwolony bezpośrednio przez wyzwalacz kontekstowy.',
    philosophy: 'Akrazja (Arystoteles): działanie wbrew własnemu lepszemu osądowi pod naporem impulsu.',
    science: 'Dominacja szlaku prążkowia grzbietowo-bocznego (DLS) nad kontrolą celową kory przedczołowej.',
    lifehack: 'Wprowadź 20-sekundowe tarcie (np. wylogowanie aplikacji, odłożenie urządzenia do innego pokoju).'
  },

  // === M6: ZACHOWANIA ===
  {
    id: 'm6-m5-flow',
    from: 'm6',
    to: 'm5',
    type: 'flow',
    direction: 'to',
    label: 'Utrwalenie pętli nawyku',
    description: 'Każde powtórzenie reakcji nagradzającej wzmacnia siłę przyszłego impulsu wobec tego samego wyzwalacza.',
    psychology: 'Warunkowanie sprawcze (Skinner) oraz mechanizm wzmocnienia negatywnego (ulga po unikaniu wzmacnia nałóg).',
    philosophy: 'Nawyk jako samowzmacniający się automatyzm zawężający pole wolności wyboru.',
    science: 'Sensytyzacja bodźców w prążkowiu i utrwalanie synaptyczne pętli wyzwalacz-rutyna-nagroda.',
    lifehack: 'Przerwij pętlę na etapie bodźca lub zastąp rutynę bezpiecznym zamiennikiem o zbliżonej funkcji ulgi.'
  },
  {
    id: 'm6-m8-flow',
    from: 'm6',
    to: 'm8',
    type: 'flow',
    direction: 'to',
    label: 'Weryfikacja empiryczna',
    description: 'Konkretny wynik działania koryguje dotychczasowe przekonania skuteczniej niż sama analiza myślowa.',
    psychology: 'Eksperymenty behawioralne w CBT: bezpośrednie sprawdzenie katastroficznej prognozy w rzeczywistości.',
    philosophy: "Pragmatyzm C.S. Peirce'a: doświadczenie praktyczne stanowi ostateczny test hipotezy.",
    science: 'Błąd predykcji nagrody (RPE; Schultz i in., 1997) aktualizuje wagi modelu predykcyjnego w korze czołowej.',
    lifehack: 'Zapisz przewidywaną obawę przed działaniem, wykonaj mały test i porównaj wynik z prognozą.'
  },
  {
    id: 'm6-m9-flow',
    from: 'm6',
    to: 'm9',
    type: 'flow',
    direction: 'to',
    label: 'Modyfikacja otoczenia',
    description: 'Działania fizyczne przekształcają przestrzeń, zmieniając przyszły profil bodźców docierających do organizmu.',
    psychology: 'Aktywna selekcja i modyfikacja sytuacji (pierwsze dwa etapy modelu regulacji emocji Grossa).',
    philosophy: 'Koncepcja praxis: podmiot współtworzy warunki własnego funkcjonowania poprzez przekształcanie materii.',
    science: 'Redukcja chaosu wizualnego obniża obciążenie poznawcze i koszt selekcji uwagi w korze czołowej.',
    lifehack: 'Oczyść bezpośrednie pole widzenia przy stanowisku pracy z przedmiotów niezwiązanych z bieżącym zadaniem.'
  },
  {
    id: 'm6-m11-flow',
    from: 'm6',
    to: 'm11',
    type: 'flow',
    direction: 'to',
    label: 'Modulacja biochemii czynem',
    description: 'Ruch, sen, odżywianie i substancje psychoaktywne bezpośrednio przestrajają chemię organizmu.',
    psychology: 'Aktywacja behawioralna i higiena stylu życia jako filary regulacji nastroju i napędu.',
    philosophy: 'Materializm praktyczny: zmiana stanu psychicznego często wymaga fizycznej ingerencji w tryb życia.',
    science: 'Umiarkowany wysiłek tlenowy (20-30+ min) podnosi BDNF i endokannabinoidy (anandamid; Siebers i in., 2021), a regularny trening obniża bazową reaktywność osi HPA (choć ostry wysiłek powyżej 60% VO2max chwilowo podnosi kortyzol; Hill i in., 2008).',
    lifehack: 'Przy obniżonym napędzie zacznij od 20-minutowego żwawego spaceru, nawodnienia lub pełnowartościowego posiłku.'
  },
  {
    id: 'm6-m13-flow',
    from: 'm6',
    to: 'm13',
    type: 'flow',
    direction: 'to',
    label: 'Akt relacyjny',
    description: 'Konkretne gesty responsywności, obecności lub wycofania budują albo osłabiają więź międzyludzką.',
    psychology: "Teoria przywiązania Bowlby'ego: poczucie bezpieczeństwa relacyjnego wyrasta z powtarzalnych, przewidywalnych działań.",
    philosophy: 'Martin Buber: relacja Ja-Ty urzeczywistnia się w konkretnym czynie spotkania, wykraczając poza samą deklarację.',
    science: 'Bezpieczny kontakt fizyczny i responsywność stymulują układ oksytocynergiczny i obniżają reaktywność stresową.',
    lifehack: 'W kluczowych rozmowach odłóż telefon poza zasięg wzroku i utrzymaj pełną obecność niewerbalną.'
  },

  // === M7: WRAŻENIA Z CIAŁA ===
  {
    id: 'm7-m4-flow',
    from: 'm7',
    to: 'm4',
    type: 'flow',
    direction: 'to',
    label: 'Interocepcja afektywna',
    description: 'Mózg interpretuje surowe sygnały trzewne i napięciowe jako elementy przeżywanego stanu emocjonalnego.',
    psychology: 'Teoria konstruowanych emocji (Lisa Feldman Barrett): sygnały ciała z kontekstem tworzą konkretne uczucie.',
    philosophy: 'Friedrich Nietzsche (Tako rzecze Zaratustra): ciało stanowi „wielki rozum” wyprzedzający świadome sądy.',
    science: 'Przednia kora wyspy integruje dane interoceptywne z predykcjami korowymi, kształtując walencję i pobudzenie.',
    lifehack: 'Przy nagłym niepokoju sprawdź najpierw stan fizjologiczny (głód, kofeina, napięcie barków), zanim przypiszesz go psychice.'
  },
  {
    id: 'm7-m12-flow',
    from: 'm7',
    to: 'm12',
    type: 'flow',
    direction: 'to',
    label: 'Alarm somatyczny uwagi',
    description: 'Nagły ból, kołatanie serca lub ucisk w klatce piersiowej natychmiast przechwytują priorytet uwagi.',
    psychology: 'Hiperczujność interoceptywna: wzmożone skanowanie objawów cielesnych utrzymuje spiralę lękową.',
    philosophy: 'Doświadczenie graniczne ciała przerywające codzienne nastawienie poznawcze.',
    science: 'Wstępujące szlaki interoceptywne aktywują Sieć Istotności (przednia wyspa, dACC), przełączając fokus do wnętrza.',
    lifehack: 'Po sprawdzeniu, że stan nie wymaga pilnej pomocy, świadomie poszerz uwagę z jednego objawu na całe otoczenie.'
  },

  // === M8: BIEŻĄCE PRZEKONANIA ===
  {
    id: 'm8-m3-flow',
    from: 'm8',
    to: 'm3',
    type: 'flow',
    direction: 'to',
    label: 'Filtr poznawczy schematu',
    description: 'Ukryte przekonania generują spójne z nimi myśli automatyczne i zniekształcają ocenę neutralnych zdarzeń.',
    psychology: 'Terapia schematów (Jeffrey Young) oraz hierarchiczny model przekonań w CBT (Beck).',
    philosophy: 'Obciążenie obserwacji założeniami teoretycznymi (N.R. Hanson, T. Kuhn): przyjęte ramy kształtują interpretację danych.',
    science: 'Silne modele predykcyjne (priors) w korze czołowej faworyzują hipotezy zgodne z utrwaloną siecią synaptyczną.',
    lifehack: 'Przy silnym osądzie zapytaj: „Jaka ukryta reguła sprawiła, że właśnie ta interpretacja pojawiła się jako pierwsza?”.'
  },
  {
    id: 'm8-m12-flow',
    from: 'm8',
    to: 'm12',
    type: 'flow',
    direction: 'to',
    label: 'Błąd potwierdzenia uwagi',
    description: 'Przyjęte przekonania selekcjonują bodźce z otoczenia, wyostrzając sygnały zgodne ze schematem i pomijając sprzeczne.',
    psychology: 'Uwaga selektywna i błąd potwierdzenia (Confirmation Bias) utrwalające dotychczasowy obraz rzeczywistości.',
    philosophy: 'Psychologia konstruktów osobistych (George Kelly): jednostka testuje świat przez własną siatkę pojęć.',
    science: 'Odgórne sygnały predykcyjne z kory przedczołowej modulują czułość kory sensorycznej i wzgórza.',
    lifehack: 'Celowo poszukaj w bieżącej sytuacji dwóch szczegółów, które zaprzeczają pierwszej hipotezie.'
  },
  {
    id: 'm8-m13-flow',
    from: 'm8',
    to: 'm13',
    type: 'flow',
    direction: 'to',
    label: 'Modele operacyjne relacji',
    description: 'Przekonania o zaufaniu i własnej wartości kształtują oczekiwania, dystans i odczyt sygnałów u innych ludzi.',
    psychology: 'Wewnętrzne modele operacyjne przywiązania (Bowlby, Bartholomew) regulujące bliskość i obronność w relacji.',
    philosophy: 'Hermeneutyka uprzedzeń (Gadamer): przed-sądy współtworzą sposób odbioru drugiego człowieka.',
    science: 'Oczekiwania społeczne zakodowane w mPFC modulują ocenę wiarygodności i zagrożenia w ciele migdałowatym.',
    lifehack: 'Sprawdź wprost u rozmówcy intencję jego komunikatu, zamiast opierać się na domyślnym założeniu.'
  },

  // === M9: CZYNNIKI ZEWNĘTRZNE ===
  {
    id: 'm9-m11-flow',
    from: 'm9',
    to: 'm11',
    type: 'flow',
    direction: 'to',
    label: 'Fotoperiod i środowisko',
    description: 'Ekspozycja na światło dzienne, temperaturę i jakość powietrza bezpośrednio reguluje zegar biologiczny i hormony.',
    psychology: 'Psychologia środowiskowa i sezonowe zaburzenia nastroju (SAD) powiązane z niedoborem naturalnego światła.',
    philosophy: 'Osadzenie organizmu w cyklach przyrody wyprzedzające świadome planowanie.',
    science: 'Światło dociera przez melanopsynowe komórki zwojowe siatkówki (ipRGC) do jądra nadskrzyżowaniowego (SCN), regulując melatoninę, kortyzol i obrót serotoniny (Lambert i in., 2002).',
    lifehack: 'Zapewnij 10-15 minut naturalnego światła dziennego w pierwszej godzinie po przebudzeniu.'
  },
  {
    id: 'm9-m12-conflict',
    from: 'm9',
    to: 'm12',
    type: 'conflict',
    direction: 'to',
    label: 'Przechwycenie uwagi bodźcem',
    description: 'Hałas, powiadomienia i ruch w polu widzenia wymuszają automatyczny odruch orientacyjny, rozbijając koncentrację.',
    psychology: 'Obciążenie poznawcze ze środowiska oraz koszt przełączania zadań (task-switching penalty).',
    philosophy: 'Fizyczna presja przestrzeni i bodźców ograniczająca autonomię skupienia.',
    science: 'Nagłe bodźce aktywują brzuszną sieć uwagi (VAN); hałas powyżej 65 dB podnosi kortyzol i koszt utrzymania uwagi selektywnej.',
    lifehack: 'Wycisz powiadomienia i ogranicz zmienne bodźce akustyczne podczas bloków pracy wymagającej skupienia.'
  },
  {
    id: 'm9-m6-flow',
    from: 'm9',
    to: 'm6',
    type: 'flow',
    direction: 'to',
    label: 'Afordancje przestrzenne',
    description: 'Układ przedmiotów w otoczeniu bezpośrednio podpowiada i ułatwia określone nawyki ruchowe.',
    psychology: 'Teoria afordancji Jamesa Gibsona i architektura wyboru (Thaler, Sunstein).',
    philosophy: 'Materialne uwarunkowanie sprawczości: przestrzeń współdecyduje o dostępnym repertuarze czynów.',
    science: 'Bodźce wzrokowe znanych narzędzi automatycznie aktywują odpowiadające im reprezentacje motoryczne w korze przedruchowej.',
    lifehack: 'Umieść narzędzia wspierające nawyk na linii wzroku, a wyzwalacze nawyków niepożądanych schowaj poza zasięgiem ręki.'
  },

  // === M10: JĘZYK I DIALOG ===
  {
    id: 'm10-m2-override',
    from: 'm10',
    to: 'm2',
    type: 'override',
    direction: 'to',
    label: 'Samoregulacja werbalna',
    description: 'Precyzyjna instrukcja w mowie wewnętrznej stabilizuje pamięć roboczą i wspiera hamowanie odruchów.',
    psychology: 'Koncepcja mowy wewnętrznej Lwa Wygotskiego oraz zdystansowany dialog ze sobą (Ethan Kross) wzmacniające kontrolę wykonawczą.',
    philosophy: 'Zinternalizowany dialog sokratejski jako narzędzie porządkowania woli.',
    science: 'Współpraca lewopółkulowych sieci językowych z grzbietowo-boczną korą przedczołową wspiera utrzymanie celu w zadaniach konfliktowych.',
    lifehack: 'Sformułuj w trudnym momencie krótką, konkretną instrukcję zadaniową w drugiej osobie lub bezokoliczniku (np. „Zwolnić tempo i zadać pytanie”).'
  },
  {
    id: 'm10-m4-override',
    from: 'm10',
    to: 'm4',
    type: 'override',
    direction: 'to',
    label: 'Affect Labeling',
    description: 'Precyzyjne nazwanie przeżywanego stanu emocjonalnego obniża jego natężenie fizjologiczne.',
    psychology: 'Granularność emocjonalna (Barrett) i etykietowanie afektu (Lieberman) jako nieinwazyjna regulacja emocji.',
    philosophy: 'Hermeneutyczne przyswojenie doświadczenia poprzez adekwatne pojęcie.',
    science: 'Nazwanie emocji aktywuje prawą brzuszno-boczną korę przedczołową (rVLPFC) współpracującą z mPFC, hamując ciało migdałowate (Lieberman i in., 2007).',
    lifehack: 'Dobierz dokładne słowo opisujące stan (np. „irytacja”, „bezradność”, „zawód”) zamiast ogólnego „stres”.'
  },
  {
    id: 'm10-m8-override',
    from: 'm10',
    to: 'm8',
    type: 'override',
    direction: 'to',
    label: 'Restrukturyzacja językowa',
    description: 'Zmiana metafor i języka opisu doświadczenia stopniowo przekształca sztywne schematy poznawcze.',
    psychology: 'Restrukturyzacja poznawcza (CBT) i terapia narracyjna: rewizja opowieści zmienia sposób oceniania zdarzeń.',
    philosophy: 'Paul Ricoeur: tożsamość narracyjna podlega ciągłej reinterpretacji poprzez język.',
    science: 'Powtarzane alternatywne schematy werbalne wzmacniają konkurencyjne ścieżki asocjacyjne w korze przedczołowej.',
    lifehack: 'Zastąp absolutystyczne etykiety („porażka”) opisem procesu („błąd w etapie X wymagający korekty”).'
  },
  {
    id: 'm10-m13-flow',
    from: 'm10',
    to: 'm13',
    type: 'flow',
    direction: 'to',
    label: 'Komunikacja relacyjna',
    description: 'Dobór słów, ton i styl komunikacji wzmacniają zaufanie albo eskalują obronność i dystans w relacji.',
    psychology: 'Czterej Jeźdźcy Apokalipsy (Gottman: krytyka, pogarda, defensywność, wycofanie) jako silne wskaźniki ryzyka kryzysu relacji (przy zastrzeżeniu ograniczeń wczesnych predykcji bez walidacji krzyżowej; Heyman i Smith Slep, 2001).',
    philosophy: 'Etyka dyskursu Habermasa (komunikacja wolna od panowania) oraz Porozumienie bez Przemocy Marshalla Rosenberga.',
    science: 'Komunikaty nacechowane pogardą i wrogą prozodii podnoszą reaktywność ciała migdałowatego i kortyzol u odbiorcy.',
    lifehack: 'Zamień komunikaty oskarżające („zawsze...”) na opis faktu, wpływu i konkretnej prośby.'
  },

  // === M11: BIOCHEMIA I ZASOBY METABOLICZNE ===
  {
    id: 'm11-m2-conflict',
    from: 'm11',
    to: 'm2',
    type: 'conflict',
    direction: 'to',
    label: 'Zmęczenie wykonawcze',
    description: 'Deprywacja snu i przeciążenie fizjologiczne istotnie obniżają wydolność samokontroli i planowania.',
    psychology: 'Deprywacja snu pogarsza metapoznanie i hamowanie reakcji; zmęczenie przesuwa kalkulację wysiłku w stronę automatyzmów.',
    philosophy: 'Biologiczne uwarunkowanie wolności wyboru: sprawność decyzji zależy od stanu organizmu.',
    science: 'Akumulacja adenozyny oraz glutaminianu w bocznej korze przedczołowej (Wiehler i in., 2022) osłabia łączność funkcjonalną obwodów wykonawczych.',
    lifehack: 'Kluczowe decyzje i trudne negocjacje planuj po regeneracji snem, unikając rozstrzygnięć w stanie deficytu (HALT).'
  },
  {
    id: 'm11-m3-flow',
    from: 'm11',
    to: 'm3',
    type: 'flow',
    direction: 'to',
    label: 'Mgła poznawcza i szlak zapalny',
    description: 'Stan zapalny, niedobór snu lub wahania metaboliczne spowalniają myślenie i nasilają negatywne scenariusze.',
    psychology: 'Obniżona elastyczność poznawcza w stanie obciążenia fizjologicznego sprzyja sztywnym ruminacjom.',
    philosophy: 'Spinozjańska jedność porządku ciała i porządku idei.',
    science: 'Cytokiny prozapalne (IL-1beta, IL-6, TNF-alfa) aktywują mikroglej i enzym IDO, przekierowując tryptofan na szlak kinureninowy (Dantzer i in., 2008; Miller i Raison, 2016).',
    lifehack: 'Przy przewlekłym spadku jasności myślenia rozważ diagnostykę stanu zdrowia i regenerację zamiast samego forsowania analizy.'
  },
  {
    id: 'm11-m7-flow',
    from: 'm11',
    to: 'm7',
    type: 'flow',
    direction: 'to',
    label: 'Sygnały metaboliczne w ciele',
    description: 'Wahania glikemii, odwodnienie lub nadmiar stymulantów wywołują drżenie, kołatanie serca i ciężkość somatyczną.',
    psychology: 'Interocepcja przekłada zmiany parametrów biochemicznych na surowe odczucia fizyczne, często mylone z lękiem.',
    philosophy: 'Monizm biologiczny: proces metaboliczny i wrażenie cielesne to dwa opisy tej samej zmiany stanu.',
    science: 'Kora wyspy oraz pień mózgu monitorują glikemię, osmolarność, pH i poziom katecholamin.',
    lifehack: 'Przy nagłym roztrzęsieniu lub osłabieniu w pierwszej kolejności uzupełnij wodę i zjedz zbilansowany posiłek.'
  },

  // === M12: UWAGA I ISTOTNOŚĆ ===
  {
    id: 'm12-m3-flow',
    from: 'm12',
    to: 'm3',
    type: 'flow',
    direction: 'to',
    label: 'Karmienie strumienia myśli',
    description: 'Bodziec lub wspomnienie, które zyskały priorytet uwagi, wyznaczają temat bieżących interpretacji i narracji.',
    psychology: 'Selekcja uwagi decyduje o zawartości pamięci roboczej i kierunku skojarzeń poznawczych.',
    philosophy: 'Fenomenologia intencjonalności (Brentano, Husserl): świadomość jest zawsze skierowana ku konkretnemu obiektowi.',
    science: 'Sieć Istotności przekazuje priorytetowe reprezentacje do kory przedczołowej i sieci skojarzeniowych.',
    lifehack: 'Zmień źródło bodźców wejściowych (wyłącz strumień wiadomości), aby odciąć paliwo dla nieproduktywnych myśli.'
  },
  {
    id: 'm12-m5-flow',
    from: 'm12',
    to: 'm5',
    type: 'flow',
    direction: 'to',
    label: 'Uwaga na bodźcu nagrody',
    description: 'Zatrzymanie wzroku i uwagi na atrakcyjnym wyzwalaczu gwałtownie nasila pragnienie jego zdobycia.',
    psychology: 'Błąd uwagi na bodźcach nałogowych (Attentional Bias) jako kluczowy mechanizm podtrzymujący głód.',
    philosophy: 'Epikurejska analiza pragnień: wzrok i wyobraźnia nieustannie rozbudzają potrzeby zbędne.',
    science: 'Skupienie uwagi na wyzwalaczu nagrody zwiększa sygnalizację w brzusznej części prążkowia i VTA.',
    lifehack: 'Natychmiast przerwij kontakt wzrokowy z wyzwalaczem i zmień pomieszczenie lub aktywność.'
  },

  // === M13: REZONANS INTERPERSONALNY ===
  {
    id: 'm13-m1-awareness',
    from: 'm13',
    to: 'm1',
    type: 'awareness',
    direction: 'to',
    label: 'Lustro dialogiczne',
    description: 'Rozmowa z uważnym świadkiem pozwala dostrzec własne schematy niewidoczne w izolacji.',
    psychology: 'Funkcja relacyjnego świadkowania i mentalizacji w psychoterapii: dialog otwiera dostęp do metapoznania.',
    philosophy: 'Interakcjonizm symboliczny (G.H. Mead) i relacyjność dialogiczna (M. Buber) budujące samoświadomość (w odróżnieniu od uprzedmiotawiającego spojrzenia le regard u Sartre\'a).',
    science: 'Interakcja społeczna aktywuje przyśrodkową korę przedczołową (mPFC) oraz połączenie skroniowo-ciemieniowe (TPJ).',
    lifehack: 'W impasie opowiedz problem zaufanej osobie na głos z prośbą o pytania doprecyzowujące zamiast gotowych rad.'
  },
  {
    id: 'm13-m6-override',
    from: 'm13',
    to: 'm6',
    type: 'override',
    direction: 'to',
    label: 'Presja normy grupowej',
    description: 'Obecność grupy i oczekiwania otoczenia potrafią nadpisać indywidualne nawyki i decyzje.',
    psychology: 'Konformizm normatywny i informacyjny (Solomon Asch) oraz uczenie społeczne (Bandura).',
    philosophy: 'Martin Heidegger (Bycie i czas): tryb „Się” (das Man), w którym zachowanie dyktuje anonimowy obyczaj.',
    science: 'Uczenie społeczne i mapowanie sensomotoryczne w korze przedruchowej sprzyjają dostosowaniu zachowania do grupy (Heyes i Catmur, 2022).',
    lifehack: 'Świadomie dobieraj środowiska zawodowe i towarzyskie zgodne z nawykami, które mają się utrwalić.'
  },
  {
    id: 'm13-m7-flow',
    from: 'm13',
    to: 'm7',
    type: 'flow',
    direction: 'to',
    label: 'Koregulacja somatyczna',
    description: 'Spokojny głos, kontakt i obecność zaufanej osoby fizjologicznie wyciszają tętno i napięcie mięśni.',
    psychology: 'Społeczne buforowanie stresu i teoria przywiązania (przy odrzuceniu neuroanatomicznych tez teorii poliwagalnej; Grossman i in., 2026).',
    philosophy: 'Martin Buber: bezpieczne spotkanie Ja-Ty stabilizuje podmiot także w wymiarze ucieleśnionym.',
    science: 'Regulacja przywspółczulna (jądro dwuznaczne, nerw błędny) i hamowanie osi HPA obniżają napięcie współczulne.',
    lifehack: 'W silnym napięciu skorzystaj z rozmowy głosowej lub osobistej z bliską osobą zamiast samej wymiany tekstowej (Seltzer i in., 2012).'
  },
  {
    id: 'm13-m10-flow',
    from: 'm13',
    to: 'm10',
    type: 'flow',
    direction: 'to',
    label: 'Internalizacja dialogu',
    description: 'Sposób, w jaki ważne osoby mówią do jednostki, staje się wzorcem jej przyszłej mowy wewnętrznej.',
    psychology: 'Teoria rozwoju kulturowo-historycznego Lwa Wygotskiego: dialog zewnętrzny ulega internalizacji jako wewnętrzny regulator.',
    philosophy: 'Michaił Bachtin (dialogiczność): ludzki język wewnętrzny jest zawsze wielogłosowy i zakorzeniony w relacjach.',
    science: 'Powtarzane wzorce komunikacji opiekunów i grupy kształtują sieci semantyczne oraz styl autokomentarza w korze czołowej.',
    lifehack: 'Zwróć uwagę na ton własnej mowy wewnętrznej: sprawdź, czy powiela krytyczny styl konkretnych relacji z przeszłości.'
  },
  {
    id: 'm13-m11-flow',
    from: 'm13',
    to: 'm11',
    type: 'flow',
    direction: 'to',
    label: 'Biologia więzi i izolacji',
    description: 'Długotrwałe wsparcie relacyjne obniża stan zapalny i kortyzol, natomiast przewlekła samotność obciąża układ odpornościowy.',
    psychology: 'Metaanalizy Julianne Holt-Lunstad i wsp. (2010, PLOS Medicine) wykazały wzrost ryzyka śmiertelności przy izolacji porównywalny do palenia do 15 papierosów dziennie; John Cacioppo opisał jej mechanizmy zapalne.',
    philosophy: 'Arystoteles (Polityka): człowiek jest z natury istotą społeczną (zoon politikon).',
    science: 'Bezpieczna bliskość i rozmowa głosowa wspierają wydzielanie oksytocyny i obniżają markery zapalne (CRP, IL-6).',
    lifehack: 'Traktuj regularny, żywy kontakt z bliskimi jako podstawowy filar higieny biologicznej na równi ze snem.'
  }
];

export const MAKRO_NODES: DomainNode[] = [
  {
    id: "ma1",
    title: "Fundament Biologiczny",
    description: "Genetyczny i fizjologiczny punkt wyjścia organizmu: struktura neuroanatomiczna, wrażliwość receptorowa i wrodzone uwarunkowania zdrowotne.",
    psychology: "Niedopasowanie ewolucyjne (evolutionary mismatch): archaiczne mechanizmy adaptacyjne łowców-zbieraczy w starciu ze środowiskiem cyfrowym i przetworzoną żywnością.",
    philosophy: "Cielesność jako pierwotna kondycja ludzka: egzystencja osadzona w granicach biologii, podatności na urazy i skończoności czasu.",
    science: "Polimorfizmy genetyczne modulujące oś HPA i transport neuroprzekaźników; biologia telomerów i tempo starzenia komórkowego.",
    lifehack: "Audyt fizjologiczny: przed modyfikacją narracji psychologicznej wykonaj regularne badania krwi (profil tarczycowy, witamina D3, glikemia, parametry zapalne).",
    group: 'physiological',
    relatedCrossScale: ['m11', 'm7', 'm5']
  },
  {
    id: "ma2",
    title: "Środowisko Geograficzne",
    description: "Fizyczne warunki bytowe: klimat, ekspozycja na światło słoneczne, poziom hałasu, jakość powietrza i dostęp do natury.",
    psychology: "Teoria Przywracania Uwagi (ART, Kaplan) oraz hipoteza biofilii (Wilson): brak kontaktu z naturą i przeciążenie bodźcami miejskimi nasilają chroniczne zmęczenie poznawcze.",
    philosophy: "Ekofilozofia i determinizm przestrzenny: ukształtowanie krajobrazu współtworzy nawyki, kulturę oraz schematy percepcyjne człowieka.",
    science: "Zanieczyszczenie powietrza i brak naturalnego światła modulują układ odpornościowy, neurogenezę oraz synchronizację rytmu okołodobowego w jądrze nadskrzyżowaniowym (SCN).",
    lifehack: "Ekspozycja fotonowa: rano spędź 10-15 minut na świetle dziennym, aby zestroić zegar biologiczny i rytm kortyzolu.",
    group: 'environmental',
    relatedCrossScale: ['m9', 'm11']
  },
  {
    id: "ma3",
    title: "Nieświadomość i Obrona",
    description: "Zestaw wypartych treści afektywnych, nieuświadomionych schematów oraz mechanizmów obronnych chroniących spójność ego.",
    psychology: "Psychologia analityczna C.G. Junga (archetyp Cienia, projekcja) oraz taksonomia mechanizmów obronnych (Anna Freud, George Vaillant).",
    philosophy: "Krytyka iluzji pełnej przejrzystości podmiotu kartezjańskiego (Nietzsche, Freud, Ricoeur).",
    science: "Nieuświadomione przetwarzanie w strukturach podkorowych; potencjał gotowości Libeta wyjaśniany jest dziś jako stochastyczna akumulacja fluktuacji szumu neuronalnego (Schurger i in., 2012; 2021).",
    lifehack: "Analiza projekcji: przy gwałtownej, nieproporcjonalnej irytacji cudzym zachowaniem sprawdź, jaki wyparty lub tłumiony aspekt własnego doświadczenia został tu poruszony.",
    group: 'cognitive',
    relatedCrossScale: ['m8', 'm4', 'm1']
  },
  {
    id: "ma4",
    title: "Pamięć Somatyczna (Trauma)",
    description: "Utrwalone wzorce nadreaktywności autonomicznej i warunkowania stresowego po nierozwiązanych przeciążeniach z przeszłości.",
    psychology: "Współczesna traumatologia bada przewlekłą nadreaktywność układu autonomicznego i warunkowanie lękowe (metody pierwszego rzutu w PTSD to TF-CBT, PE i CPT; podejścia somatyczne jak SE pełnią funkcję pomocniczą, a dosłowny zapis wspomnień w tkankach budzi krytykę m.in. R. McNally'ego).",
    philosophy: "Henri Bergson i koncepcja trwania (durée): przeszłość przenika teraźniejszość i aktywnie koloryzuje bieżące doświadczenie.",
    science: "Przewlekły stres rozregulowuje oś HPA, nasila reaktywność ciała migdałowatego i osłabia integrację kontekstową w hipokampie.",
    lifehack: "Łącz regulację autonomiczną (oddech, ruch) z terapią opartą na dowodach (TF-CBT, ekspozycja) przy przewlekłych objawach pourazowych.",
    group: 'physiological',
    relatedCrossScale: ['m7', 'm4']
  },
  {
    id: "ma5",
    title: "Matryca Systemowa",
    description: "Wielopokoleniowy układ relacji rodzinnych, niepisane reguły, lojalności oraz przypisane role społeczne.",
    psychology: "Psychoterapia systemowa (Bowen: przekaz międzypokoleniowy; Minuchin: granice i podsystemy rodzinne): objaw jednostki bywa odzwierciedleniem dynamiki całej struktury.",
    philosophy: "Relacyjność i strukturalizm: tożsamość jednostki jest zakorzeniona w sieci więzi i pozycji w układzie społecznym.",
    science: "Wczesnodziecięce wzorce przywiązania kalibrują wrażliwość osi stresu, układu nagrody oraz odpowiedzi oksytocynergicznej.",
    lifehack: "Rozrysuj genogram powtarzających się ról i wzorców w rodzinie, oddzielając dziedziczone lojalności od własnych wartości.",
    group: 'environmental',
    relatedCrossScale: ['m13', 'm6']
  },
  {
    id: "ma6",
    title: "Matryca Językowa (Membrana)",
    description: "Siatka pojęciowa, metafory i narracje kulturowe, przez które jednostka filtruje i artykułuje swoje doświadczenie.",
    psychology: "Psychologia narracyjna (Jerome Bruner): struktura opowieści o własnym życiu współkształtuje poczucie sprawczości i dobrostanu.",
    philosophy: "Martin Heidegger (List o humanizmie): „Język jest domem bycia” — siatka pojęciowa wyznacza horyzont rozumienia świata.",
    science: "Neurolingwistyka ucieleśniona (Lakoff, Johnson): metafory pojęciowe rekrutują obszary kory czuciowo-ruchowej powiązane z doświadczeniem fizycznym.",
    lifehack: "Przeprowadź audyt dominujących metafor (np. zamień ramę „wiecznej walki” na ramę „długofalowego treningu kompetencji”).",
    group: 'cognitive',
    relatedCrossScale: ['m10', 'm3', 'm8']
  },
  {
    id: "ma7",
    title: "Kryzysy Rozwojowe",
    description: "Przełomowe progi w cyklu życia wymuszające reorganizację dotychczasowych schematów tożsamościowych i ról społecznych.",
    psychology: "Teoria rozwoju psychospołecznego Erika Eriksona (8 stadiów) oraz teoria dezintegracji pozytywnej Kazimierza Dąbrowskiego.",
    philosophy: "Dialektyka rozwoju (Hegel): rozpad niewystarczającej struktury otwiera drogę do integracji na wyższym poziomie złożoności.",
    science: "Neuroplastyczność rozwojowa, przycinanie synaptyczne (synaptic pruning) i dojrzewanie sieci przedczołowych w kluczowych fazach życia.",
    lifehack: "Traktuj załamanie dotychczasowej roli jako sygnał konieczności aktualizacji celów i metod, zamiast powrotu do starego skryptu.",
    group: 'cognitive',
    relatedCrossScale: ['m2', 'm8']
  },
  {
    id: "ma8",
    title: "Zeitgeist (Duch Czasu)",
    description: "Dominujące narracje epoki, normy ekonomiczne, trendy technologiczne oraz zbiorowe lęki i aspiracje społeczeństwa.",
    psychology: "Socjologia emocji i psychologia społeczna: presja optymalizacyjna, FOMO i kultura porównań społecznych w mediach.",
    philosophy: "Michel Foucault: biopolityka, episteme i reżimy prawdy wyznaczające historyczne granice normy oraz racjonalności.",
    science: "Dynamika rozprzestrzeniania się narracji i zarażenia afektywnego w złożonych sieciach społecznych i cyfrowych.",
    lifehack: "Ogranicz strumień wiadomości i mediów porównawczych, odzyskując niezależność kryteriów oceny własnego życia.",
    group: 'environmental',
    relatedCrossScale: ['m12', 'm13', 'm10']
  },
  {
    id: "ma9",
    title: "Wektor Egzystencjalny (Atraktor)",
    description: "Nadrzędne poczucie sensu, hierarchia wartości i długofalowy kierunek integrujący codzienne wybory jednostki.",
    psychology: "Logoterapia Viktora Frankla: wola sensu i odpowiedzialności jako kluczowy zasób rezyliencji psychicznej i zdrowotnej.",
    philosophy: "Egzystencjalizm i logoterapia: Jean-Paul Sartre akcentował projektowanie sensu w wolności, Albert Camus konfrontację z absurdem, a Viktor Frankl odkrywanie sensu wobec konkretnych zadań życia.",
    science: "Silne poczucie celu wiąże się z niższą ekspresją genów prozapalnych, lepszą regulacją stresu i niższym ryzykiem spadku poznawczego w starszym wieku.",
    lifehack: "Zapisz trzy fundamentalne wartości operacyjne i sprawdź, ile realnego czasu w minionym tygodniu faktycznie im poświęcono.",
    group: 'executive',
    relatedCrossScale: ['m2', 'm8', 'm1']
  },
  {
    id: "ma10",
    title: "Czynnik Chaosu",
    description: "Nieprzewidywalne zdarzenia losowe, wstrząsy zewnętrzne i zjawiska typu Czarny Łabędź burzące ustalone plany.",
    psychology: "Pole zewnętrzne (External Field, Borsboom) i wzrost potraumatyczny (PTG; Tedeschi, Calhoun) jako możliwa reorganizacja po wstrząsie.",
    philosophy: "Stoicka akceptacja zdarzeń niezależnych od woli (Amor Fati) i rozróżnienie sfery kontroli u Epikteta.",
    science: "Teoria układów złożonych i termodynamika nierównowagowa: perturbacje testują bufory adaptacyjne systemu.",
    lifehack: "Buduj realne marginesy bezpieczeństwa (czasowe, zdrowotne, finansowe i relacyjne), aby wstrząsy zewnętrzne nie paraliżowały całego układu.",
    group: 'awareness',
    relatedCrossScale: ['m9']
  },
  {
    id: "ma11",
    title: "Technosfera i Sieć",
    description: "Środowisko cyfrowe: urządzenia, algorytmy rekomendacyjne i sieci informacyjne pośredniczące w kontakcie z rzeczywistością.",
    psychology: "Fragmentacja uwagi, ciągła częściowa uwaga (continuous partial attention) oraz zmienne harmonogramy wzmocnień w aplikacjach.",
    philosophy: "Teoria rozszerzonego umysłu (Andy Clark, David Chalmers): narzędzia cyfrowe stanowią funkcjonalne przedłużenie procesów poznawczych.",
    science: "Koszt przełączania zadań (task-switching penalty) oraz supresja melatoniny pod wpływem wieczornej ekspozycji na światło niebieskie.",
    lifehack: "Wprowadź strefy bez smartfona (sypialnia oraz pierwsze 45 minut po przebudzeniu) i wyłącz powiadomienia niekrytyczne.",
    group: 'environmental',
    relatedCrossScale: ['m9', 'm12', 'm5']
  }
];

export const MAKRO_LINKS: DomainLink[] = [
  {
    id: 'ma2-ma1-flow',
    from: 'ma2',
    to: 'ma1',
    type: 'flow',
    direction: 'to',
    label: 'Wektor adaptacyjny środowiska',
    description: 'Klimat, ekspozycja słoneczna i jakość powietrza długofalowo modulują biologię organizmu.',
    psychology: 'Długotrwały wpływ warunków geograficznych i miejskiego przeciążenia na dobrostan psychiczny.',
    philosophy: 'Ekologiczne zakorzenienie egzystencji w warunkach fizycznych otoczenia.',
    science: 'Synteza witaminy D3, synchronizacja SCN przez światło oraz wpływ zanieczyszczeń (PM2.5) na układ odpornościowy.',
    lifehack: 'Zapewnij minimum 20 minut codziennej ekspozycji na światło dzienne i przestrzeń zieloną.'
  },
  {
    id: 'ma2-ma5-flow',
    from: 'ma2',
    to: 'ma5',
    type: 'flow',
    direction: 'to',
    label: 'Ekologia więzi społecznych',
    description: 'Warunki przestrzenne, urbanistyka i zasoby terytorium kształtują strukturę rodzin i wspólnot.',
    psychology: 'Model bioekologiczny Bronfenbrennera: warunki środowiska fizycznego i ekonomicznego przekładają się na zasoby opiekuńcze rodziny.',
    philosophy: 'Geografia społeczna: materialne otoczenie współtworzy formy współżycia i wzajemnego wsparcia.',
    science: 'Przewlekły stres środowiskowy (hałas, ciasnota, brak zieleni) podnosi poziom stresu rodzicielskiego i napięć relacyjnych.',
    lifehack: 'Projektując miejsce życia, uwzględnij bliskość realnej sieci wsparcia społecznego i dostęp do natury.'
  },
  {
    id: 'ma1-ma4-flow',
    from: 'ma1',
    to: 'ma4',
    type: 'flow',
    direction: 'to',
    label: 'Obciążenie allostatyczne i podatność',
    description: 'Podłoże biologiczne i przewlekły stres współkształtują wrażliwość osi HPA na urazy.',
    psychology: 'Model podatność-stres (diathesis-stress): wrodzona reaktywność wchodzi w interakcję z obciążeniem życiowym.',
    philosophy: 'Ciało jako biologiczna historia adaptacji i ograniczeń jednostki.',
    science: 'Przewlekły stres nasila obciążenie allostatyczne i modyfikuje ekspresję genów stresu (dziedziczenie epigenetyczne traumy w linii zarodkowej u ludzi pozostaje nieudowodnione; Horsthemke, 2018).',
    lifehack: 'Wspieraj regenerację fizjologiczną (sen, diagnostyka niedoborów) jako bazę dla terapii stresu pourazowego.'
  },
  {
    id: 'ma1-ma7-flow',
    from: 'ma1',
    to: 'ma7',
    type: 'flow',
    direction: 'to',
    label: 'Biologiczne progi cyklu życia',
    description: 'Dojrzewanie, zmiany hormonalne i starzenie wyznaczają naturalne punkty zwrotne w rozwoju tożsamości.',
    psychology: 'Biopsychospołeczne przejścia rozwojowe wymagające redefinicji ról i granic własnych możliwości.',
    philosophy: 'Skończoność i zmienność cielesna jako rama ludzkiego dojrzewania.',
    science: 'Fale mielinizacji i przycinania synaptycznego w dorastaniu oraz zmiany neuroendokrynne w kolejnych dekadach życia.',
    lifehack: 'Dostosuj styl pracy, obciążenia i rytm regeneracji do aktualnego etapu biologicznego zamiast kopiować normy sprzed dekady.'
  },
  {
    id: 'ma5-ma4-flow',
    from: 'ma5',
    to: 'ma4',
    type: 'flow',
    direction: 'to',
    label: 'Przekaz międzypokoleniowy',
    description: 'Nierozwiązane przeciążenia rodziców przenoszą się na dzieci przez styl przywiązania, stres rodzinny i środowisko prenatalne.',
    psychology: 'Przekaz międzypokoleniowy traumy w ujęciu systemowym (Bowen) oraz teorii przywiązania (Bowlby).',
    philosophy: 'Ciągłość historii rodzinnej przekazywana w niepisanych wzorcach obecności i lęku.',
    science: 'Stres prenatalny i wczesnodziecięca nieprzewidywalność opieki kalibrują wrażliwość osi HPA oraz układu limbicznego.',
    lifehack: 'Zidentyfikuj powtarzający się w rodzinie wzorzec reakcji na stres i wprowadź świadomie inną odpowiedź w kolejnych relacjach.'
  },
  {
    id: 'ma5-ma3-conflict',
    from: 'ma5',
    to: 'ma3',
    type: 'conflict',
    direction: 'both',
    label: 'Współdzielony cień i tabu',
    description: 'Rodzinne tematy zakazane i przemilczenia zasilają indywidualne mechanizmy obronne i wyparcia.',
    psychology: 'Cień rodzinny i nieuświadomione lojalności w psychologii analitycznej oraz systemowej.',
    philosophy: 'Niewidzialne zobowiązania wspólnoty ograniczające samopoznanie jednostki.',
    science: 'Wczesne warunkowanie emocjonalne uczy unikania określonych afektów i skojarzeń jako zagrażających więzi.',
    lifehack: 'Nazwij wprost tematy, które w rodzinie pochodzenia były objęte milczeniem lub wstydem.'
  },
  {
    id: 'ma5-ma6-flow',
    from: 'ma5',
    to: 'ma6',
    type: 'flow',
    direction: 'to',
    label: 'Skrypty narracyjne rodziny',
    description: 'Rodzina przekazuje pierwszy słownik emocji, definicje sukcesu i narracyjne wzorce tłumaczenia świata.',
    psychology: 'Socjalizacja emocjonalna i przekazywane skrypty rodzinne (Berne, Bruner).',
    philosophy: 'Tradycja jako pierwsza siatka pojęciowa, w której jednostka uczy się nazywać własne doświadczenie.',
    science: 'Wczesne środowisko językowe opiekunów determinuje późniejszą granularność pojęciową i styl regulacji emocji.',
    lifehack: 'Sprawdź, które powiedzenia i definicje wyniesione z domu nadal automatycznie kierują oceną własnych wyborów.'
  },
  {
    id: 'ma3-ma4-conflict',
    from: 'ma3',
    to: 'ma4',
    type: 'conflict',
    direction: 'both',
    label: 'Obrona psychiczna i somatyka',
    description: 'Przewlekłe wypieranie i dysocjacja podtrzymują napięcie autonomiczne, a reakcje somatyczne wzmacniają obronność.',
    psychology: 'Sprzężenie unikania doświadczeniowego (ACT) i przewlekłego pobudzenia pourazowego.',
    philosophy: 'Napięcie między racjonalizującą świadomością a ucieleśnionym śladem minionego przeciążenia.',
    science: 'Tłumienie ekspresji emocjonalnej podnosi aktywność współczulną i obciążenie układu krążenia przy utrzymanej reaktywności ciała migdałowatego.',
    lifehack: 'Zastępuj unikanie stopniową, bezpieczną ekspozycją i nazywaniem odczuć w kontrolowanych warunkach.'
  },
  {
    id: 'ma6-ma3-conflict',
    from: 'ma6',
    to: 'ma3',
    type: 'conflict',
    direction: 'both',
    label: 'Granice symbolizacji',
    description: 'Treści, dla których kultura i język nie dostarczają pojęć, pozostają rozproszone w nieświadomych obronach.',
    psychology: 'Symbolizacja nieuświadomionych konfliktów w psychoterapii psychodynamicznej i narracyjnej.',
    philosophy: 'Ludwig Wittgenstein (Tractatus 7): granica artykułowalności wyznacza obszar tego, co poddaje się refleksji.',
    science: 'Integracja sieci językowych lewej półkuli z obszarami limbicznymi umożliwia poznawcze opracowanie trudnych wspomnień.',
    lifehack: 'Poszerzaj język opisu własnych doświadczeń poprzez literaturę, pisanie ekspresywne lub dialog terapeutyczny.'
  },
  {
    id: 'ma8-ma5-flow',
    from: 'ma8',
    to: 'ma5',
    type: 'flow',
    direction: 'to',
    label: 'Ewolucja ról społecznych',
    description: 'Normy ekonomiczne i kulturowe epoki redefiniują podział ról, modele rodziny i oczekiwania wobec grup.',
    psychology: 'Wpływ dyskursu kulturowego na tożsamość i przypisane role społeczne.',
    philosophy: 'Michel Foucault: reżimy dyskursywne epoki kształtują uznawane wzorce normalności.',
    science: 'Zmiany struktury wspólnotowej i tempa życia przekładają się na dostępność wsparcia społecznego i bazowy stres.',
    lifehack: 'Oddziel role przyjęte bezrefleksyjnie z presji epoki od tych, które wynikają ze świadomego wyboru.'
  },
  {
    id: 'ma8-ma11-flow',
    from: 'ma8',
    to: 'ma11',
    type: 'flow',
    direction: 'both',
    label: 'Infostruktura epoki',
    description: 'Duch czasu napędza rozwój technologii, a algorytmy sieciowe zwrotnie przekształcają kulturę i normy społeczne.',
    psychology: 'Ekonomia uwagi i sprzężenie zwrotne między potrzebami społecznymi a projektowaniem bodźców cyfrowych.',
    philosophy: 'Marshall McLuhan: medium przekształca skalę i wzorce ludzkich relacji niezależnie od samej treści.',
    science: 'Zmienne harmonogramy wzmocnień w mediach cyfrowych silnie angażują układy motywacyjne i uwagę egzogenną.',
    lifehack: 'Wprowadź regularny, zaplanowany dzień o niskiej ekspozycji cyfrowej raz w tygodniu.'
  },
  {
    id: 'ma11-ma6-flow',
    from: 'ma11',
    to: 'ma6',
    type: 'flow',
    direction: 'to',
    label: 'Algorytmiczna membrana językowa',
    description: 'Formaty cyfrowe i algorytmy rekomendacji skracają, polaryzują i ujednolicają język opisu rzeczywistości.',
    psychology: 'Wpływ krótkich form medialnych i baniek filtrujących na uproszczenie kategorii myślowych.',
    philosophy: 'Neil Postman (Zabawić się na śmierć): forma dominującego medium redefiniuje standardy racjonalnego dyskursu.',
    science: 'Ekspozycja na krótkie, wysokoafektywne bodźce sprzyja szybkim ocenom heurystycznym kosztem głębokiego czytania.',
    lifehack: 'Równoważ krótkie formaty sieciowe regularnym czytaniem długich, pogłębionych tekstów źródłowych.'
  },
  {
    id: 'ma11-ma5-flow',
    from: 'ma11',
    to: 'ma5',
    type: 'flow',
    direction: 'to',
    label: 'Transformacja więzi przez sieć',
    description: 'Komunikacja zapośredniczona ekranami zmienia częstotliwość i jakość bezpośrednich relacji rodzinnych oraz społecznych.',
    psychology: 'Zjawisko phubbingu i zastępowania głębokich więzi powierzchowną wymianą tekstową.',
    philosophy: 'Rozszerzenie zasięgu kontaktu przy ryzyku osłabienia autentycznej obecności w spotkaniu.',
    science: 'Komunikacja wyłącznie tekstowa nie uruchamia prozodii i koregulacji oksytocynergicznej typowej dla głosu i kontaktu na żywo (Seltzer i in., 2012).',
    lifehack: 'Ustanów wspólne strefy bez ekranów przy posiłkach i w kluczowych rozmowach z bliskimi.'
  },
  {
    id: 'ma7-ma5-conflict',
    from: 'ma7',
    to: 'ma5',
    type: 'conflict',
    direction: 'both',
    label: 'Indywiduacja i rozpad lojalności',
    description: 'Kryzys rozwojowy zmusza do zakwestionowania sztywnych reguł systemu rodzinnego w imię własnej autonomii.',
    psychology: 'Indywiduacja (Jung) i różnicowanie Ja (differentiation of self; Murray Bowen).',
    philosophy: 'Egzystencjalne usamodzielnienie podmiotu wobec odziedziczonej tradycji.',
    science: 'Dojrzewanie integracji czołowo-limbicznej wspiera budowanie autonomicznych standardów oceny.',
    lifehack: 'Rozróżniaj zdrową lojalność i szacunek wobec rodziny od powielania niesłużących już skryptów.'
  },
  {
    id: 'ma10-ma7-conflict',
    from: 'ma10',
    to: 'ma7',
    type: 'conflict',
    direction: 'to',
    label: 'Wstrząs losowy jako katalizator kryzysu',
    description: 'Nagła utrata, choroba lub kryzys zewnętrzny gwałtownie przerywają dotychczasowy etap rozwojowy.',
    psychology: 'Zdarzenia krytyczne (External Field, Borsboom) wymuszające dezintegrację dotychczasowej struktury ról (Dąbrowski).',
    philosophy: 'Sytuacje graniczne (Karl Jaspers): momenty wstrząsu odsłaniające kruchość pozornych pewników.',
    science: 'Ostry stres życiowy przejściowo destabilizuje równowagę neuroendokrynną i sieci nawykowe, otwierając okno reorganizacji.',
    lifehack: 'W sytuacji nagłego wstrząsu najpierw zabezpiecz podstawową stabilność codzienną, zanim zaczniesz szukać dalekosiężnych wniosków.'
  },
  {
    id: 'ma10-ma4-conflict',
    from: 'ma10',
    to: 'ma4',
    type: 'conflict',
    direction: 'to',
    label: 'Ostry uraz i destabilizacja',
    description: 'Gwałtowne, niekontrolowalne zdarzenie losowe może utrwalić nadreaktywność układu nerwowego i ślad pourazowy.',
    psychology: 'Etiologia PTSD: konfrontacja z nagłym zagrożeniem przekraczającym bieżące zasoby radzenia sobie.',
    philosophy: 'Kruchość ludzkiego bytu wobec nieprzewidywalnej przygodności świata.',
    science: 'Skrajny wyrzut katecholamin i kortyzolu podczas urazu utrwala warunkowanie lękowe w ciele migdałowatym.',
    lifehack: 'Po doświadczeniu ostrego zdarzenia urazowego sięgnij wcześnie po wsparcie społeczne i profesjonalną konsultację (TF-CBT).'
  },
  {
    id: 'ma10-ma2-flow',
    from: 'ma10',
    to: 'ma2',
    type: 'flow',
    direction: 'to',
    label: 'Anomalia środowiskowa',
    description: 'Wstrząsy klimatyczne, gospodarcze lub geopolityczne nagle przekształcają fizyczne warunki życia.',
    psychology: 'Chronosystem Bronfenbrennera: gwałtowne zmiany historyczne i środowiskowe przekładają się na stabilność codzienną.',
    philosophy: 'Zależność ludzkiego projektu od niestabilnego podłoża materialnego.',
    science: 'Nagła zmiana warunków bytowych podnosi przewlekłe obciążenie allostatyczne populacji.',
    lifehack: 'Dywersyfikuj kluczowe zasoby i utrzymuj elastyczność kompetencji na wypadek zmian zewnętrznych.'
  },
  {
    id: 'ma10-ma8-flow',
    from: 'ma10',
    to: 'ma8',
    type: 'flow',
    direction: 'to',
    label: 'Zwrot epokowy',
    description: 'Zjawiska typu Czarny Łabędź (pandemie, przełomy technologiczne, wojny) gwałtownie przestawiają ducha czasu.',
    psychology: 'Zbiorowa rekalibracja poczucia bezpieczeństwa, norm społecznych i priorytetów pokoleniowych.',
    philosophy: 'Przerwanie ciągłości episteme (Foucault) wymuszające nową narrację zbiorową.',
    science: 'Gwałtowne zmiany w dynamice sieci społecznych przyspieszają dyfuzję nowych norm i zachowań.',
    lifehack: 'W okresach gwałtownych zmian makro oddziel sygnały strukturalne od chwilowego szumu medialnego.'
  },
  {
    id: 'ma7-ma9-flow',
    from: 'ma7',
    to: 'ma9',
    type: 'flow',
    direction: 'to',
    label: 'Krystalizacja lub kryzys sensu',
    description: 'Przejście przez kryzys rozwojowy weryfikuje dotychczasową hierarchię wartości i wyłania nowy kierunek życia.',
    psychology: 'Reorganizacja tożsamości (Erikson) i wzrost potraumatyczny (Tedeschi, Calhoun) przekładające się na jaśniejsze cele.',
    philosophy: 'Przewartościowanie wartości i świadome podjęcie odpowiedzialności za kierunek egzystencji (Frankl).',
    science: 'Przebudowa długofalowych priorytetów angażuje sieci wartościowania w przyśrodkowej korze przedczołowej.',
    lifehack: 'Po każdym dużym przełomie życiowym zapisz na nowo trzy priorytety na kolejne 3 lata.'
  },
  {
    id: 'ma6-ma9-flow',
    from: 'ma6',
    to: 'ma9',
    type: 'flow',
    direction: 'to',
    label: 'Narracyjne ramowanie sensu',
    description: 'Dostępne pojęcia i opowieści kulturowe wyznaczają sposób, w jaki jednostka formułuje sens i powołanie.',
    psychology: 'Tożsamość narracyjna (McAdams): spójna opowieść o własnej drodze integruje przeszłość z przyszłym celem.',
    philosophy: 'Paul Ricoeur i Charles Taylor: poczucie sensu wymaga artykułowanego horyzontu znaczeń w języku.',
    science: 'Integracja pamięci autobiograficznej z planowaniem przyszłości zachodzi w sieci przyśrodkowo-skroniowej i mPFC.',
    lifehack: 'Zapisz swój długofalowy cel prostym, własnym językiem, rezygnując z pożyczonych haseł.'
  },
  {
    id: 'ma8-ma9-flow',
    from: 'ma8',
    to: 'ma9',
    type: 'flow',
    direction: 'to',
    label: 'Kulturowe wzorce sensu',
    description: 'Epoka podsuwa gotowe definicje udanego życia, które mogą inspirować albo zastępować własny kompas.',
    psychology: 'Teoria autodeterminacji (Deci, Ryan): cele zewnętrzne (status, wizerunek) dają słabszy dobrostan niż cele wewnętrzne.',
    philosophy: 'Konfrontacja autentycznego wyboru z konformistycznymi wzorcami epoki (Kierkegaard, Heidegger).',
    science: 'Wewnętrzna motywacja celowa wiąże się ze stabilniejszym układem nagrody i niższym stresem porównań społecznych.',
    lifehack: 'Przetestuj główne cele pytaniem: „Czy ten kierunek pozostałby ważny, gdyby nikt z otoczenia o nim nie wiedział?”.'
  },
  {
    id: 'ma9-ma7-override',
    from: 'ma9',
    to: 'ma7',
    type: 'override',
    direction: 'to',
    label: 'Bufor rezyliencji w kryzysie',
    description: 'Wyraźne poczucie sensu i wartości pozwala zachować spójność i przejść przez kryzys bez trwałego załamania.',
    psychology: 'Logoterapia Viktora Frankla oraz badania nad sensem życia jako buforem przeciw depresji i wypaleniu.',
    philosophy: 'Nietzsche (cytowany przez Frankla): świadome „dlaczego” pozwala unieść niemal każde „jak”.',
    science: 'Wyższe poczucie sensu wiąże się z szybszym powrotem kortyzolu do normy po stresorach i niższą aktywnością zapalną.',
    lifehack: 'W trakcie kryzysu zakotwicz codzienny plan w jednym konkretnym zadaniu służącym nadrzędnej wartości.'
  },
  {
    id: 'ma9-ma5-override',
    from: 'ma9',
    to: 'ma5',
    type: 'override',
    direction: 'to',
    label: 'Dyferencjacja od skryptu',
    description: 'Własna hierarchia wartości umożliwia świadome oddzielenie się od dysfunkcyjnych wzorców rodzinnych bez zrywania więzi.',
    psychology: 'Różnicowanie Ja (Murray Bowen): zdolność utrzymania własnego stanowiska przy zachowaniu kontaktu emocjonalnego z systemem.',
    philosophy: 'Autonomia moralna: przejście od bezrefleksyjnego dziedziczenia norm do odpowiedzialnego wyboru.',
    science: 'Stabilna reprezentacja własnych wartości w mPFC obniża podatność na presję konformistyczną.',
    lifehack: 'Sformułuj jasne, spokojne granice wobec oczekiwań otoczenia, odwołując się do własnych priorytetów zamiast obwiniania.'
  }
];
