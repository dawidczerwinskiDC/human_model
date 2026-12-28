export interface NodeSatellite {
  id: string;
  parentId: string;
  label: string;
  tag: string;
  color: string;
  summary: string;
  signal: string;
  mechanism: string;
  protocol: string;
}

export interface NodeConstellation {
  parentId: string;
  title: string;
  subtitle: string;
  orbitColor: string;
  satellites: NodeSatellite[];
}

export const NODE_CONSTELLATIONS: Record<string, NodeConstellation> = {
  m4: {
    parentId: 'm4',
    title: 'Koło Afektu',
    subtitle: 'CBT · EFT · Plutchik',
    orbitColor: '#ff2e93',
    satellites: [
      {
        id: 'sat_m4_fear',
        parentId: 'm4',
        label: 'Strach / Lęk',
        tag: 'Sygnał zagrożenia',
        color: '#a855f7',
        summary: 'Mobilizacja obronna wobec bezpośredniego niebezpieczeństwa (strach) lub niepewnej prognozy przyszłej straty (lęk).',
        signal: 'Przyspieszone tętno, płytki oddech, zawężenie uwagi na źródle zagrożenia, chęć ucieczki lub unikania.',
        mechanism: 'Aktywacja ciała migdałowatego i osi współczulno-nadnerczowej; w lęku podtrzymywana przez katastroficzne predykcje w korze przedczołowej.',
        protocol: 'Oddziel realne zagrożenie od prognozy: nazwij konkretny fakt tu i teraz oraz wykonaj 3 wydłużone wydechy.'
      },
      {
        id: 'sat_m4_anger',
        parentId: 'm4',
        label: 'Gniew',
        tag: 'Ochrona granic',
        color: '#f43f5e',
        summary: 'Energetyzujący afekt informujący o naruszeniu granic, niesprawiedliwości lub blokadzie ważnego celu.',
        signal: 'Napięcie szczęki i barków, uczucie gorąca, przyspieszona mowa, impuls do ataku lub konfrontacji.',
        mechanism: 'Wysokie pobudzenie współczulne i noradrenergiczne sprzężone z oceną krzywdy lub przeszkody (EFT Greenberga; rewizja Berkowitza).',
        protocol: 'Zatrzymaj reakcję na 10 sekund, obniż głośność głosu i przełóż energię gniewu na rzeczowe nazwanie granicy.'
      },
      {
        id: 'sat_m4_sadness',
        parentId: 'm4',
        label: 'Smutek',
        tag: 'Integracja straty',
        color: '#3b82f6',
        summary: 'Stan obniżonego napędu sygnalizujący stratę, niespełnioną potrzebę więzi lub konieczność wycofania w celu regeneracji.',
        signal: 'Ciężkość w klatce piersiowej, spowolnienie ruchowe, spadek motywacji, potrzeba odosobnienia lub wsparcia.',
        mechanism: 'Spadek pobudzenia autonomicznego i aktywacja obszarów przetwarzania straty (przednia kora obręczy, wyspa); funkcja adaptacyjna to sygnalizacja potrzeby opieki.',
        protocol: 'Zamiast tłumić lub pogłębiać izolację, nazwij konkretną stratę i zaplanuj jedną drobną aktywność kontaktową lub ruchową.'
      },
      {
        id: 'sat_m4_shame',
        parentId: 'm4',
        label: 'Wstyd',
        tag: 'Lęk przed wykluczeniem',
        color: '#ec4899',
        summary: 'Bolesna ocena globalnego „ja” („jestem wadliwy”), uruchamiająca silny impuls ukrycia się przed oceną społeczną.',
        signal: 'Spuszczony wzrok, zaczerwienienie, zapadnięta postawa, chęć zniknięcia lub gwałtownej obrony atakiem.',
        mechanism: 'Ból społeczny angażujący dACC i przednią korę wyspy; w odróżnieniu od poczucia winy dotyczy tożsamości, a nie pojedynczego czynu (Tangney).',
        protocol: 'Przeformułuj ocenę globalną („jestem zły”) na opis konkretnego zachowania („popełniony błąd w zadaniu X”), zdejmując ciężar z tożsamości.'
      },
      {
        id: 'sat_m4_guilt',
        parentId: 'm4',
        label: 'Poczucie winy',
        tag: 'Naruszenie wartości',
        color: '#f97316',
        summary: 'Sygnał dysonansu między własnym czynem a wyznawanymi wartościami, motywujący do zadośćuczynienia.',
        signal: 'Napięcie wewnętrzne, nawracające myśli o konkretnym czynie, chęć naprawy relacji lub przeproszenia.',
        mechanism: 'Wykrycie rozbieżności między zachowaniem a normą moralną (mPFC, dACC); adaptacyjna wina wspiera zachowania prospołeczne, nadmierna zamienia się w ruminację.',
        protocol: 'Sprawdź adekwatność odpowiedzialności: jeśli błąd jest realny, wykonaj konkretny krok naprawczy zamiast samobiczowania.'
      },
      {
        id: 'sat_m4_disgust',
        parentId: 'm4',
        label: 'Wstręt',
        tag: 'Odrzucenie / Granica',
        color: '#10b981',
        summary: 'Pierwotna reakcja odpychania wobec skażenia fizycznego lub rażącego naruszenia norm moralnych i estetycznych.',
        signal: 'Skurcz żołądka, grymas twarzy (uniesienie górnej wargi), natychmiastowe odsuwanie się od obiektu.',
        mechanism: 'Silna aktywacja przedniej kory wyspy (insula) i jąder podstawy; w sferze społecznej wstręt bywa źródłem stygmatyzacji i pogardy.',
        protocol: 'W relacjach rozróżnij uzasadnioną granicę etyczną od pogardy (czwartego jeźdźca Gottmana), która niszczy dialog.'
      },
      {
        id: 'sat_m4_joy',
        parentId: 'm4',
        label: 'Radość',
        tag: 'Zysk / Więź',
        color: '#eab308',
        summary: 'Afekt potwierdzający spełnienie ważnej potrzeby, bezpieczeństwo lub bliskość; poszerza repertuar poznawczy.',
        signal: 'Rozluźnienie mięśni twarzy, wyższy poziom energii, otwartość na kontakt i dzielenie się doświadczeniem.',
        mechanism: 'Aktywacja obwodów nagrody i pozytywnego afektu; wg teorii poszerzania i budowania (Fredrickson) zwiększa elastyczność poznawczą i zasoby odporności.',
        protocol: 'Zatrzymaj uwagę na pozytywnym zdarzeniu przez 20 sekund (savoring), aby wzmocnić jego zapis w pamięci.'
      },
      {
        id: 'sat_m4_curiosity',
        parentId: 'm4',
        label: 'Ciekawość',
        tag: 'Eksploracja',
        color: '#06b6d4',
        summary: 'Stan ukierunkowanego zainteresowania nowością lub luką informacyjną, przeciwdziałający sztywności i lękowemu unikaniu.',
        signal: 'Pochylenie uwagi ku obiektowi, otwarte pytania, gotowość do testowania hipotez bez lęku przed oceną.',
        mechanism: 'Układ dopaminergiczny (VTA) i hipokamp wzmacniają kodowanie pamięciowe w stanach wysokiej ciekawości (Gruber i in., 2014).',
        protocol: 'W napięciu zamień pytanie oceniające („Dlaczego to się dzieje?”) na badawcze („Co dokładnie uruchomiło tę reakcję?”).'
      }
    ]
  },

  m11: {
    parentId: 'm11',
    title: 'Kompas Neuroendokrynny',
    subtitle: 'Homeostaza · HPA · Metabolizm',
    orbitColor: '#00ffaa',
    satellites: [
      {
        id: 'sat_m11_cortisol',
        parentId: 'm11',
        label: 'Kortyzol / Oś HPA',
        tag: 'Mobilizacja stresowa',
        color: '#f97316',
        summary: 'Hormon mobilizujący energię rano (CAR) i w odpowiedzi na stres; przewlekle podwyższony obciąża hipokamp i sen.',
        signal: 'Poranny zastrzyk pobudzenia (norma) lub przewlekłe roztrzęsienie, wybudzanie o 3-4 rano i spadek odporności.',
        mechanism: 'Oś podwzgórze-przysadka-nadnercza (HPA); ostry wysiłek powyżej 60% VO2max chwilowo go podnosi, a regularny ruch obniża bazową reaktywność.',
        protocol: 'Zsynchronizuj poranny pik kortyzolu światłem dziennym i wprowadź wieczorne wyciszenie bez intensywnych stresorów.'
      },
      {
        id: 'sat_m11_dopamine',
        parentId: 'm11',
        label: 'Dopamina (RPE)',
        tag: 'Motywacja / Predykcja',
        color: '#ec4899',
        summary: 'Neuroprzekaźnik kodujący atrakcyjność celu, napęd do wysiłku oraz błąd predykcji nagrody (RPE), nie samą przyjemność.',
        signal: 'Silne dążenie do nowości i nagród (wanting); przy rozregulowaniu zjazd napędu po wysokobodźcowych stymulantach.',
        mechanism: 'Szlak mezolimbiczny (VTA -> jądro półleżące) uczy wartości bodźców (Schultz i in., 1997; Berridge).',
        protocol: 'Ogranicz szybkie, zmienne bodźce nagrody (scrolling) na rzecz zadań o klarownym, stopniowym postępie.'
      },
      {
        id: 'sat_m11_adenosine',
        parentId: 'm11',
        label: 'Adenozyna / Sen',
        tag: 'Ciśnienie snu',
        color: '#6366f1',
        summary: 'Produkt metabolizmu neuronalnego narastający w ciągu czuwania; blokowany chwilowo przez kofeinę i usuwany w głębokim śnie.',
        signal: 'Ciężkość powiek, spadek precyzji decyzji, wzrost drażliwości i skłonność do impulsywnych skrótów.',
        mechanism: 'Wiązanie adenozyny z receptorami A1/A2A hamuje obwody czuwania; jej akumulacja z glutaminianem w lPFC obniża kontrolę wykonawczą.',
        protocol: 'Zakończ kofeinę minimum 8-10 godzin przed snem i utrzymuj stałą porę pobudki.'
      },
      {
        id: 'sat_m11_serotonin',
        parentId: 'm11',
        label: 'Serotonina / SCN',
        tag: 'Rytm i stabilność',
        color: '#22d3ee',
        summary: 'Modulator stabilności nastroju, cierpliwości i rytmu dobowego, ściśle sprzężony z poranną ekspozycją na światło dzienne.',
        signal: 'Stabilniejszy ton emocjonalny w sezonie jasnym; spadek napędu i nastroju przy wielodniowym deficycie słońca.',
        mechanism: 'Komórki ipRGC siatkówki synchronizują jądro nadskrzyżowaniowe (SCN), a jasne światło dzienne zwiększa obrót serotoniny (Lambert i in., 2002).',
        protocol: 'Zapewnij 10-15 minut naturalnego światła dziennego rano oraz regularny rytm posiłków i snu.'
      },
      {
        id: 'sat_m11_glucose',
        parentId: 'm11',
        label: 'Glikemia i Woda',
        tag: 'Stabilność paliwa',
        color: '#10b981',
        summary: 'Podstawowe parametry metaboliczne i nawodnienie decydujące o stabilności pobudzenia autonomicznego i jasności uwagi.',
        signal: 'Drażliwość, drżenie rąk, ból głowy, senność poposiłkowa często błędnie odczytywane jako lęk lub spadek motywacji.',
        mechanism: 'Gwałtowne wahania glikemii i odwodnienie uruchamiają kompensacyjny wyrzut katecholamin i sygnały alarmowe w korze wyspy.',
        protocol: 'Przed oceną złego nastroju wypij szklankę wody i zadbaj o posiłek bogaty w białko oraz błonnik.'
      },
      {
        id: 'sat_m11_cytokines',
        parentId: 'm11',
        label: 'Cytokiny / Zapalenie',
        tag: 'Szlak kinureninowy',
        color: '#eab308',
        summary: 'Sygnały immunologiczne wywołujące zachowanie chorobowe (sickness behavior): wycofanie, zmęczenie i anhedonię.',
        signal: 'Mgła poznawcza, znużenie niewspółmierne do wysiłku, obniżony nastrój przy infekcji lub przewlekłym stresie.',
        mechanism: 'IL-1beta, IL-6 i TNF-alfa aktywują mikroglej i enzym IDO, przekierowując tryptofan z serotoniny na szlak kinureninowy (Dantzer i in., 2008).',
        protocol: 'Przy utrzymującej się mgle poznawczej i zmęczeniu wykonaj podstawowe badania (morfologia, CRP, tarczyca, D3) zamiast forsować dyscyplinę.'
      }
    ]
  },

  m3: {
    parentId: 'm3',
    title: 'Mapa Zniekształceń i Predykcji',
    subtitle: 'CBT Becka · Predictive Processing',
    orbitColor: '#00e5ff',
    satellites: [
      {
        id: 'sat_m3_catastrophizing',
        parentId: 'm3',
        label: 'Katastrofizacja',
        tag: 'Zniekształcenie CBT',
        color: '#f43f5e',
        summary: 'Automatyczne zakładanie najczarniejszego scenariusza i zaniżanie własnej zdolności poradzenia sobie z nim.',
        signal: 'Ciąg myśli „Jeśli wydarzy się X, to wszystko runie”, natychmiastowy skok lęku i paraliż decyzyjny.',
        mechanism: 'Przeszacowanie prawdopodobieństwa i kosztu zagrożenia w obwodach predykcyjnych pod wpływem pobudzenia limbicznego.',
        protocol: 'Zapisz trzy scenariusze: najgorszy, najlepszy i najbardziej realistyczny wraz z konkretnym planem awaryjnym.'
      },
      {
        id: 'sat_m3_dichotomous',
        parentId: 'm3',
        label: 'Czarno-białe',
        tag: 'Dychotomia',
        color: '#a855f7',
        summary: 'Ocena zdarzeń w skrajnych kategoriach „wszystko albo nic”, pomijająca stany pośrednie i stopniowy postęp.',
        signal: 'Słowa absolutystyczne („zawsze”, „nigdy”, „kompletna klęska”) prowadzące do rezygnacji po jednym potknięciu.',
        mechanism: 'Uproszczenie poznawcze redukujące niepewność kosztem trafności oceny i elastyczności behawioralnej.',
        protocol: 'Oceń wynik w skali 0-100% zamiast binarnie (sukces/porażka) i wskaż elementy, które zadziałały.'
      },
      {
        id: 'sat_m3_mindreading',
        parentId: 'm3',
        label: 'Czytanie w myślach',
        tag: 'Projekcja intencji',
        color: '#ec4899',
        summary: 'Traktowanie domysłów na temat negatywnych intencji lub ocen innych ludzi jako potwierdzonego faktu.',
        signal: 'Pewność co do cudzej niechęci na podstawie neutralnego wyrazu twarzy, krótkiego maila lub milczenia.',
        mechanism: 'Nadaktywna mentalizacja (mPFC/TPJ) uzupełniająca luki informacyjne lękowymi schematami z pamięci.',
        protocol: 'Wymień co najmniej dwa neutralne wyjaśnienia zachowania tej osoby niezwiązane z Twoją osobą.'
      },
      {
        id: 'sat_m3_rumination',
        parentId: 'm3',
        label: 'Ruminacja (DMN)',
        tag: 'Pętla wsteczna',
        color: '#f97316',
        summary: 'Powtarzalne, bierne przeżuwanie minionych błędów lub krzywd bez przechodzenia do konkretnego rozwiązania.',
        signal: 'Wielokrotne odtwarzanie tych samych rozmów w głowie, zmęczenie poznawcze i podwyższone napięcie.',
        mechanism: 'Utrwalona aktywność sieci trybu domyślnego (DMN) i brak przełączenia na zadaniową sieć wykonawczą (CEN).',
        protocol: 'Odróżnij analizę (kończy się działaniem) od ruminacji (kręci się w kółko); przerwij ją zadaniem wymagającym koordynacji.'
      },
      {
        id: 'sat_m3_filter',
        parentId: 'm3',
        label: 'Filtr mentalny',
        tag: 'Selektywność negatywna',
        color: '#3b82f6',
        summary: 'Wychwytywanie jednego detalu krytycznego lub błędu przy jednoczesnym unieważnianiu dziesięciu sygnałów pozytywnych.',
        signal: 'Skupienie na pojedynczej uwadze krytycznej po udanej prezentacji i zniekształcenie całego bilansu.',
        mechanism: 'Asymetria negatywności (negativity bias) wzmacniana przez utrwalone schematy poznawcze.',
        protocol: 'Spisz pełny bilans faktów z całego zdarzenia przed wyciągnięciem końcowej oceny.'
      },
      {
        id: 'sat_m3_hypothesis',
        parentId: 'm3',
        label: 'Test hipotez',
        tag: 'Tryb adaptacyjny',
        color: '#10b981',
        summary: 'Traktowanie własnych interpretacji jako wstępnych modeli podlegających weryfikacji empirycznej, a nie prawd absolutnych.',
        signal: 'Gotowość do zadania pytania „Skąd to wiem?” i sprawdzenia przypuszczenia w działaniu.',
        mechanism: 'Współpraca dlPFC z aktualizacją błędów predykcji; rdzeń kolaboratywnego empiryzmu w CBT Becka.',
        protocol: 'Zaprojektuj mały eksperyment behawioralny sprawdzający słuszność kluczowej obawy w ciągu 24 godzin.'
      }
    ]
  },

  m2: {
    parentId: 'm2',
    title: 'Architektura Funkcji Wykonawczych',
    subtitle: 'Miyake · Diamond · dlPFC',
    orbitColor: '#ffaa00',
    satellites: [
      {
        id: 'sat_m2_inhibition',
        parentId: 'm2',
        label: 'Hamowanie reakcji',
        tag: 'Stop impulsowi',
        color: '#f43f5e',
        summary: 'Zdolność do wstrzymania dominującego odruchu ruchowego, słownego lub poznawczego na rzecz celu nadrzędnego.',
        signal: 'Chwilowe powstrzymanie się od natychmiastowej odpowiedzi lub sięgnięcia po dystraktor.',
        mechanism: 'Prawa dolna kora czołowa (rIFG/vlPFC) i dACC rekrutują obwody hamujące w jądrach podstawy.',
        protocol: 'Wprowadź fizyczną pauzę (odłożenie dłoni od klawiatury, 1 spokojny wydech) przed każdą reakcją w napięciu.'
      },
      {
        id: 'sat_m2_working_mem',
        parentId: 'm2',
        label: 'Pamięć robocza',
        tag: 'Bufor celu',
        color: '#38bdf8',
        summary: 'Aktywne utrzymywanie i aktualizowanie ograniczonej liczby informacji potrzebnych do bieżącej decyzji.',
        signal: 'Utrata wątku po przerwaniu zadania; poprawa jasności po przeniesieniu danych na zewnętrzną listę.',
        mechanism: 'Sieć czołowo-ciemieniowa (dlPFC, kora ciemieniowa) o ścisłym limicie pojemności (~3-5 elementów).',
        protocol: 'Odciąż pamięć roboczą: zapisz otwarte wątki na kartce przed rozpoczęciem pracy głębokiej.'
      },
      {
        id: 'sat_m2_flexibility',
        parentId: 'm2',
        label: 'Elastyczność',
        tag: 'Przełączanie reguł',
        color: '#10b981',
        summary: 'Umiejętność porzucenia nieskutecznej strategii i sprawnego przyjęcia nowej perspektywy lub reguły działania.',
        signal: 'Zdolność do korekty planu przy zmianie warunków bez sztywnego trwania przy błędzie.',
        mechanism: 'Współpraca dlPFC, dACC i prążkowia umożliwiająca aktualizację reguł zadania (task-set shifting).',
        protocol: 'Przy impasie zadaj pytanie: „Gdyby ten cel realizowała inna osoba od zera, co zrobiłaby inaczej?”.'
      },
      {
        id: 'sat_m2_planning',
        parentId: 'm2',
        label: 'Planowanie celowe',
        tag: 'Sekwencja kroków',
        color: '#eab308',
        summary: 'Przekładanie ogólnej intencji na konkretną kolejność wykonalnych kroków osadzonych w czasie.',
        signal: 'Klarowny pierwszy krok redukujący prokrastynację i tarcie decyzyjne.',
        mechanism: 'Biegun czołowy (BA10) i dlPFC symulują przyszłe stany oraz podcele wykonawcze.',
        protocol: 'Sformułuj wyłącznie pierwszy wykonalny krok o czasie trwania poniżej 5 minut.'
      },
      {
        id: 'sat_m2_effort',
        parentId: 'm2',
        label: 'Koszt wysiłku',
        tag: 'Alokacja lPFC',
        color: '#a855f7',
        summary: 'Bieżąca kalkulacja relacji między kosztem dalszej kontroli poznawczej a wartością nagrody za cel.',
        signal: 'Narastająca niechęć do wysiłku umysłowego po kilku godzinach pracy bez przerw.',
        mechanism: 'dACC integruje wartość celu z kosztem (EVC, Shenhav), a akumulacja glutaminianu w lPFC sygnalizuje zmęczenie (Wiehler 2022).',
        protocol: 'Najbardziej wymagające decyzje umieszczaj w pierwszych 3 godzinach aktywności i planuj realne przerwy regeneracyjne.'
      }
    ]
  },

  m7: {
    parentId: 'm7',
    title: 'Mapa Interocepcji',
    subtitle: 'Kora wyspy · Układ autonomiczny',
    orbitColor: '#00ffaa',
    satellites: [
      {
        id: 'sat_m7_breath',
        parentId: 'm7',
        label: 'Oddech i przepona',
        tag: 'Dźwignia autonomiczna',
        color: '#22d3ee',
        summary: 'Jedyny parametr układu autonomicznego dostępny zarówno automatycznie, jak i pod bezpośrednią kontrolą świadomą.',
        signal: 'Płytki, szybki oddech piersiowy w napięciu lub bezdech podczas koncentracji przed ekranem.',
        mechanism: 'Wydłużony wydech pobudza aktywność przywspółczulną nerwu błędnego (respiratory sinus arrhythmia), zwalniając tętno.',
        protocol: 'Wykonaj 3-5 cykli westchnienia fizjologicznego (podwójny wdech nosem, powolny wydech ustami; Balban 2023).'
      },
      {
        id: 'sat_m7_hrv',
        parentId: 'm7',
        label: 'Tętno i HRV',
        tag: 'Elastyczność AUN',
        color: '#f43f5e',
        summary: 'Zmienność odstępów między uderzeniami serca (HRV) odzwierciedlająca równowagę współczulno-przywspółczulną.',
        signal: 'Kołatanie serca przy stresie; spadek spoczynkowego HRV przy niedoborze snu, alkoholu lub przeciążeniu.',
        mechanism: 'Regulacja sercowo-błędna z jądra dwuznacznego pnia mózgu oraz baroreceptory tętnicze.',
        protocol: 'Traktuj spadek regeneracji i podwyższone tętno spoczynkowe jako sygnał do zmniejszenia obciążeń.'
      },
      {
        id: 'sat_m7_muscle',
        parentId: 'm7',
        label: 'Tonus mięśniowy',
        tag: 'Zbroja napięciowa',
        color: '#f59e0b',
        summary: 'Przewlekłe przykurcze szczęki, karku, barków i przepony utrzymujące organizm w sygnale gotowości obronnej.',
        signal: 'Zaciśnięte zęby, uniesione barki, napięciowe bóle głowy pod koniec dnia.',
        mechanism: 'Wstępujące sygnały proprioceptywne z wrzecion mięśniowych podtrzymują ocenę zagrożenia w korze wyspy.',
        protocol: 'Zastosuj skróconą relaksację Jacobsona: napnij barki na 5 sekund i całkowicie puść na wydechu.'
      },
      {
        id: 'sat_m7_gut',
        parentId: 'm7',
        label: 'Oś jelito-mózg',
        tag: 'Sygnały trzewne',
        color: '#10b981',
        summary: 'Dwukierunkowa komunikacja nerwowa i hormonalna między jelitowym układem nerwowym a ośrodkowym układem nerwowym.',
        signal: 'Ścisk w żołądku, mdłości przed stresorem, pogorszenie nastroju przy zaburzeniach trawiennych.',
        mechanism: 'Włókna aferentne nerwu błędnego (ok. 80% włókien przekazuje dane z ciała do mózgu) oraz metabolity mikrobioty.',
        protocol: 'Unikaj jedzenia w pośpiechu i silnym stresie; dbaj o regularność posiłków i błonnik.'
      },
      {
        id: 'sat_m7_pain',
        parentId: 'm7',
        label: 'Ból i temperatura',
        tag: 'Priorytet alarmowy',
        color: '#a855f7',
        summary: 'Sygnały nocyceptywne i termiczne informujące o zagrożeniu integralności tkanek lub przeciążeniu.',
        signal: 'Ostry ból lub chłód natychmiast odciągający uwagę i obniżający tolerancję na frustrację.',
        mechanism: 'Szlaki rdzeniowo-wzgórzowe docierające do kory czuciowej S1, przedniej wyspy i dACC.',
        protocol: 'Nie ignoruj utrzymującego się bólu siłą woli; zapewnij regenerację i w razie potrzeby konsultację medyczną.'
      }
    ]
  },

  m12: {
    parentId: 'm12',
    title: 'Bramka Uwagi (Salience)',
    subtitle: 'Menon · Gross · Friston',
    orbitColor: '#38bdf8',
    satellites: [
      {
        id: 'sat_m12_exo',
        parentId: 'm12',
        label: 'Wychwyt bodźca',
        tag: 'Uwaga egzogenna',
        color: '#f43f5e',
        summary: 'Automatyczne, oddolne przechwycenie uwagi przez nagły dźwięk, ruch lub powiadomienie.',
        signal: 'Natychmiastowe oderwanie wzroku od pracy przy mignięciu ekranu lub dźwięku komunikatora.',
        mechanism: 'Brzuszna sieć uwagi (VAN) reaguje na bodźce niespodziewane i kontrastowe przed udziałem woli.',
        protocol: 'Eliminuj dystraktory u źródła (tryb skupienia, wyłączone banery) zamiast ćwiczyć ignorowanie.'
      },
      {
        id: 'sat_m12_endo',
        parentId: 'm12',
        label: 'Skupienie celowe',
        tag: 'Uwaga endogenna',
        color: '#22d3ee',
        summary: 'Świadome utrzymywanie fokusu na wybranym zadaniu lub obiekcie zgodnie z bieżącym celem.',
        signal: 'Ciągłość myśli przy złożonym zadaniu bez ciągłego przełączania kontekstu.',
        mechanism: 'Grzbietowa sieć uwagi (DAN) współpracująca z dlPFC wzmacnia sygnał celowy i tłumi tło.',
        protocol: 'Pracuj w pojedynczych blokach 45-60 min z jednym otwartym oknem zadania.'
      },
      {
        id: 'sat_m12_switch',
        parentId: 'm12',
        label: 'Przełączanie DMN↔CEN',
        tag: 'Sieć Istotności',
        color: '#a855f7',
        summary: 'Dynamiczne przełączanie mózgu między trybem autorefleksji/błądzenia (DMN) a trybem zadaniowym (CEN).',
        signal: 'Moment powrotu z zamyślenia do realnego działania lub z pośpiechu do refleksji.',
        mechanism: 'Przednia kora wyspy i dACC (Salience Network; Menon) koordynują równowagę obu wielkoskalowych sieci.',
        protocol: 'Po zauważeniu odpłynięcia uwagi nazwij rozproszenie jednym słowem i łagodnie wróć do punktu odniesienia.'
      },
      {
        id: 'sat_m12_hyper',
        parentId: 'm12',
        label: 'Hiperczujność',
        tag: 'Skanowanie zagrożeń',
        color: '#f97316',
        summary: 'Przewlekle podniesiona czułość uwagi na potencjalne błędy, odrzucenie lub objawy z ciała.',
        signal: 'Ciągłe wyłapywanie drobnych sygnałów zagrożenia, wyczerpanie nerwowe po kontaktach społecznych.',
        mechanism: 'Zawyżona waga precyzji (precision weighting) przypisana błędom predykcji zagrażających (Friston).',
        protocol: 'Poszerz pole widzenia na panoramę otoczenia (wzrok peryferyjny) i zwolnij wydech, obniżając stan alarmowy.'
      }
    ]
  },

  m1: {
    parentId: 'm1',
    title: 'Tryby Metauważności',
    subtitle: 'ACT · Sati · Epoché',
    orbitColor: '#ffffff',
    satellites: [
      {
        id: 'sat_m1_defusion',
        parentId: 'm1',
        label: 'Defuzja poznawcza',
        tag: 'Dystans do myśli',
        color: '#38bdf8',
        summary: 'Rozpoznanie myśli jako ciągu słów i obrazów w umyśle, a nie niepodważalnego faktu o rzeczywistości.',
        signal: 'Osłabienie przymusu natychmiastowego reagowania na natrętną ocenę.',
        mechanism: 'Proces kluczowy w ACT (Hayes): zmniejszenie literalnej kontroli zachowania przez bodźce werbalne.',
        protocol: 'Dodaj przed trudną myślą ramę: „Umysł podsuwa teraz scenariusz, że...”.'
      },
      {
        id: 'sat_m1_decentering',
        parentId: 'm1',
        label: 'Decentracja',
        tag: 'Ja-jako-kontekst',
        color: '#e2e8f0',
        summary: 'Przyjęcie szerszej perspektywy, w której emocje i myśli pojawiają się oraz mijają bez definiowania całej tożsamości.',
        signal: 'Poczucie przestrzeni i stabilności mimo przeżywania trudnego stanu.',
        mechanism: 'Osłabienie nadaktywnej samoodnoszącej sieci DMN i spadek reaktywności emocjonalnej (MBCT, ACT).',
        protocol: 'Spojrzyj na bieżącą sytuację z perspektywy za 6 miesięcy: co pozostanie wtedy istotne?'
      },
      {
        id: 'sat_m1_sati',
        parentId: 'm1',
        label: 'Uważność (Sati)',
        tag: 'Obecność procesualna',
        color: '#34d399',
        summary: 'Bieżące, nieoceniające rejestrowanie zmieniających się wrażeń, emocji i impulsów bez tworzenia trwałego „ja”.',
        signal: 'Wyraźne zauważenie początku narastania napięcia zanim przejmie kontrolę.',
        mechanism: 'Trening monitorowania otwartego (open monitoring) zwiększający rozdzielczość interocepcji i uwagi.',
        protocol: 'Przez 60 sekund rejestruj w myślach etykiety bieżących zjawisk: „dźwięk”, „napięcie”, „myśl”.'
      },
      {
        id: 'sat_m1_epoche',
        parentId: 'm1',
        label: 'Epoché',
        tag: 'Zawieszenie sądu',
        color: '#c084fc',
        summary: 'Metodyczne wstrzymanie pochopnego osądu i nawykowych założeń, by obejrzeć samo doświadczenie bez uprzedzeń.',
        signal: 'Chwilowe odroczenie oceny „dobre/złe” w obliczu niejasnej sytuacji.',
        mechanism: 'Fenomenologiczna redukcja Husserla przełożona na praktykę poznawczej powściągliwości.',
        protocol: 'W sporze opisz najpierw same obserwowalne fakty bez przymiotników oceniających.'
      }
    ]
  },

  m5: {
    parentId: 'm5',
    title: 'Anatomia Popędu i Nawyku',
    subtitle: 'Berridge · Marlatt · Prążkowie',
    orbitColor: '#ff007f',
    satellites: [
      {
        id: 'sat_m5_salience',
        parentId: 'm5',
        label: 'Chcenie vs Lubienie',
        tag: 'Incentive Salience',
        color: '#f43f5e',
        summary: 'Układ dopaminergiczny napędza intensywne „chcenie” (wanting) nawet wtedy, gdy samo doświadczenie nie daje już przyjemności (liking).',
        signal: 'Kompulsywne powtarzanie nawyku mimo braku realnej satysfakcji po jego wykonaniu.',
        mechanism: 'Rozdzielenie szlaków dopaminergicznych (wanting) od opioidowo-endokannabinoidowych (liking; Berridge i Robinson).',
        protocol: 'Podczas ulegania nawykowi sprawdź z pełną uwagą, ile realnej satysfakcji faktycznie przynosi.'
      },
      {
        id: 'sat_m5_wave',
        parentId: 'm5',
        label: 'Fala głodu (15-30m)',
        tag: 'Urge Surfing',
        color: '#a855f7',
        summary: 'Niepodtrzymywane pragnienie narasta, osiąga szczyt i samoistnie wygasa zazwyczaj w horyzoncie 15-30 minut.',
        signal: 'Złudzenie, że napięcie będzie rosło w nieskończoność, jeśli nie zostanie natychmiast rozładowane.',
        mechanism: 'Habituacja warunkowej odpowiedzi na wyzwalacz (Marlatt; Bowen i in., 2011).',
        protocol: 'Odłóż decyzję o 20 minut, obserwując fizyczne objawy pragnienia bez dokarmiania go wyobraźnią.'
      },
      {
        id: 'sat_m5_avoidance',
        parentId: 'm5',
        label: 'Unikanie dyskomfortu',
        tag: 'Wzmocnienie negatywne',
        color: '#f97316',
        summary: 'Impuls do szybkiej ucieczki od nudy, lęku lub wstydu poprzez prokrastynację, jedzenie lub bodźce cyfrowe.',
        signal: 'Chwilowa ulga po ucieczce, po której następuje silniejszy nawrót napięcia.',
        mechanism: 'Wzmocnienie negatywne: mózg zapamiętuje ucieczkę jako skuteczną metodę gaszenia dyskomfortu.',
        protocol: 'Wytrzymaj pierwsze 3 minuty dyskomfortu przy trudnym zadaniu bez przełączania okna.'
      },
      {
        id: 'sat_m5_cue',
        parentId: 'm5',
        label: 'Pętla bodziec-rutyna',
        tag: 'Automatyzm',
        color: '#eab308',
        summary: 'Szybkie odpalenie utartego zachowania pod wpływem konkretnej pory, miejsca lub stanu emocjonalnego.',
        signal: 'Wykonanie nawyku zanim jeszcze pojawi się świadoma decyzja.',
        mechanism: 'Przeniesienie kontroli z prążkowia brzusznego do grzbietowo-bocznego (DLS).',
        protocol: 'Zmapuj dokładny wyzwalacz (godzina, miejsce, stan) i podmień samą rutynę lub usuń bodziec.'
      }
    ]
  },

  m6: {
    parentId: 'm6',
    title: 'Wektory Działania',
    subtitle: 'ACT · COM-B · Behawioryzm',
    orbitColor: '#ffaa00',
    satellites: [
      {
        id: 'sat_m6_committed',
        parentId: 'm6',
        label: 'Działanie zaangażowane',
        tag: 'Spójność z wartością',
        color: '#10b981',
        summary: 'Konkretny krok podejmowany w zgodzie z obranym kierunkiem mimo towarzyszącego dyskomfortu czy niepewności.',
        signal: 'Poczucie sprawczości i integralności nawet przy trudnym wyniku.',
        mechanism: 'Filar ACT (Hayes): zmiana zachowania buduje elastyczność psychologiczną skuteczniej niż czekanie na idealny nastrój.',
        protocol: 'Wybierz jedno 15-minutowe działanie na dziś, które bezpośrednio realizuje ważną wartość.'
      },
      {
        id: 'sat_m6_avoid',
        parentId: 'm6',
        label: 'Unikanie / Wycofanie',
        tag: 'Pułapka ulgi',
        color: '#f43f5e',
        summary: 'Odkładanie konfrontacji lub wycofanie z aktywności obniżające chwilowy lęk kosztem długofalowego zawężenia życia.',
        signal: 'Rosnąca lista niedomkniętych spraw i narastające napięcie antycypacyjne.',
        mechanism: 'Brak korekcyjnego doświadczenia utrwala ocenę zagrożenia i obniża poczucie skuteczności.',
        protocol: 'Zastosuj stopniowaną ekspozycję: wykonaj najmniejszy krok zbliżający do odkładanej sprawy.'
      },
      {
        id: 'sat_m6_experiment',
        parentId: 'm6',
        label: 'Eksperyment CBT',
        tag: 'Zbieranie danych',
        color: '#38bdf8',
        summary: 'Traktowanie działania jako empirycznego testu sprawdzającego trafność lękowych lub sztywnych przekonań.',
        signal: 'Spadek napięcia, gdy cel przesuwa się z „muszę wypaść idealnie” na „sprawdzę, co się stanie”.',
        mechanism: 'Generuje realny błąd predykcji aktualizujący schematy poznawcze skuteczniej niż dyskusja w myślach.',
        protocol: 'Zapisz przed działaniem: „Spodziewam się X”, a po nim: „Faktycznie wydarzyło się Y”.'
      },
      {
        id: 'sat_m6_ifthen',
        parentId: 'm6',
        label: 'Plan Jeśli-To',
        tag: 'Intencja implementacyjna',
        color: '#eab308',
        summary: 'Powiązanie konkretnej sytuacji wyzwalającej z z góry zaplanowaną, jednoznaczną reakcją.',
        signal: 'Mniejsze wahanie w momencie próby, ponieważ decyzja zapadła wcześniej.',
        mechanism: 'Intencje implementacyjne (Gollwitzer): automatyzują wykrywanie wyzwalacza i obniżają obciążenie dlPFC.',
        protocol: 'Zapisz jeden konkretny skrypt na dzisiejszy dzień: „Jeśli o 17:00 poczuję spadek energii, to wyjdę na 15 min spaceru”.'
      }
    ]
  },

  m8: {
    parentId: 'm8',
    title: 'Warstwy Schematu',
    subtitle: 'REBT Ellisa · Young · Bandura',
    orbitColor: '#00e5ff',
    satellites: [
      {
        id: 'sat_m8_core',
        parentId: 'm8',
        label: 'Przekonania kluczowe',
        tag: 'Rdzeń schematu',
        color: '#a855f7',
        summary: 'Głębokie, często nieuświadomione założenia dotyczące własnej wartości, bezpieczeństwa i intencji innych ludzi.',
        signal: 'Powtarzające się silne reakcje emocjonalne w pozornie różnych sytuacjach życiowych.',
        mechanism: 'Wczesne nieadaptacyjne schematy (Young) i głębokie modele predykcyjne (priors) kory czołowej.',
        protocol: 'Przy silnym zranieniu zadaj technikę strzałki w dół: „Co to zdarzenie miałoby rzekomo znaczyć o mnie?”.'
      },
      {
        id: 'sat_m8_musts',
        parentId: 'm8',
        label: 'Sztywne „muszę”',
        tag: 'REBT Ellisa',
        color: '#f43f5e',
        summary: 'Dogmatyczne żądania wobec siebie, innych lub świata („muszę być bezbłędny”, „oni powinni się domyślić”).',
        signal: 'Skrajna frustracja, gniew lub lęk przy każdym odstępstwie od sztywnego standardu.',
        mechanism: 'W REBT Alberta Ellisa przekształcenie preferencji w absolutne żądanie generuje dysfunkcyjny dystres.',
        protocol: 'Przeformułuj sztywne „muszę” na elastyczną preferencję: „Zależy mi na X, ale zniosę sytuację, gdy pójdzie inaczej”.'
      },
      {
        id: 'sat_m8_efficacy',
        parentId: 'm8',
        label: 'Sprawczość',
        tag: 'Self-Efficacy',
        color: '#10b981',
        summary: 'Oparta na doświadczeniu ocena własnej zdolności do poradzenia sobie z konkretną klasą zadań.',
        signal: 'Gotowość do podjęcia trudnego wyzwania i utrzymania wysiłku po pierwszym niepowodzeniu.',
        mechanism: 'Teoria społeczno-poznawcza Bandury + rewizja Maiera i Seligmana (2016): wyuczona kontrola aktywuje vmPFC.',
        protocol: 'Buduj sprawczość na mierzalnych dowodach (seria małych domkniętych zadań), nie na pustych afirmacjach.'
      },
      {
        id: 'sat_m8_bias',
        parentId: 'm8',
        label: 'Błąd potwierdzenia',
        tag: 'Ochrona modelu',
        color: '#f59e0b',
        summary: 'Tendencja do wyszukiwania i zapamiętywania dowodów zgodnych z obecnym przekonaniem przy ignorowaniu kontrprzykładów.',
        signal: 'Odrzucanie komplementów lub sukcesów jako „przypadku” przy natychmiastowym akceptowaniu krytyki.',
        mechanism: 'Selektywna filtracja danych minimalizująca krótkoterminowy dysonans poznawczy kosztem aktualizacji modelu.',
        protocol: 'Celowo zanotuj w tygodniu trzy zdarzenia, które podważają dominujące negatywne założenie.'
      }
    ]
  },

  m9: {
    parentId: 'm9',
    title: 'Ekologia Bodźców',
    subtitle: 'Lewin · Gibson · Kaplan',
    orbitColor: '#8888ff',
    satellites: [
      {
        id: 'sat_m9_affordance',
        parentId: 'm9',
        label: 'Afordancje',
        tag: 'Architektura wyboru',
        color: '#818cf8',
        summary: 'Widoczne możliwości działania wbudowane w układ przedmiotów, które uruchamiają nawyki bez wysiłku woli.',
        signal: 'Odruchowe sięganie po telefon leżący na biurku lub łatwiejszy start czytania przy książce na wierzchu.',
        mechanism: 'Teoria afordancji Gibsona oraz architektura wyboru Thalera i Sunsteina.',
        protocol: 'Zmień położenie jednego przedmiotu dziś wieczorem tak, aby ułatwić jutrzejszy nawyk priorytetowy.'
      },
      {
        id: 'sat_m9_light',
        parentId: 'm9',
        label: 'Światło i rytm',
        tag: 'Fotoperiod SCN',
        color: '#eab308',
        summary: 'Natężenie i widmo światła wyznaczające fazę zegara biologicznego, czuwania oraz wieczornej senności.',
        signal: 'Trudności z zaśnięciem po późnej ekspozycji na jasne ekrany; spadek energii w ciemnych pomieszczeniach.',
        mechanism: 'Światło krótkofalowe hamuje melatoninę przez szlak ipRGC → SCN; światło dzienne podnosi obrót serotoniny.',
        protocol: 'Rano wyjdź na światło dzienne (10-15 min), a na 2 godziny przed snem przygaś górne oświetlenie.'
      },
      {
        id: 'sat_m9_acoustics',
        parentId: 'm9',
        label: 'Akustyka i bodźce',
        tag: 'Obciążenie sensoryczne',
        color: '#f43f5e',
        summary: 'Hałas, nieuporządkowane pole widzenia i przerywane dźwięki drenujące zasoby uwagi wykonawczej.',
        signal: 'Szybsze zmęczenie i rozdrażnienie w głośnym open space lub przy ciągłych sygnałach powiadomień.',
        mechanism: 'Hałas >65 dB podnosi kortyzol i zwiększa koszt utrzymania pamięci roboczej i uwagi selektywnej.',
        protocol: 'W blokach pracy umysłowej użyj wyciszenia akustycznego i usuń wizualny szum z pola widzenia.'
      },
      {
        id: 'sat_m9_nature',
        parentId: 'm9',
        label: 'Kontakt z naturą',
        tag: 'Regeneracja ART',
        color: '#10b981',
        summary: 'Ekspozycja na zieleń, naturalne fraktale i otwarty horyzont przywracająca zmęczoną uwagę ukierunkowaną.',
        signal: 'Wyraźne obniżenie napięcia i klarowność myśli po krótkim pobycie w parku lub lesie.',
        mechanism: 'Teoria Przywracania Uwagi (Kaplan) oraz badania środowiskowe (Ulrich): łagodna fascynacja odciąża obwody wykonawcze.',
        protocol: 'Wprowadź codzienny 15-20-minutowy spacer w otoczeniu zieleni bez telefonu w dłoni.'
      }
    ]
  },

  m10: {
    parentId: 'm10',
    title: 'Narzędzia Językowe',
    subtitle: 'Wygotski · Lieberman · Barrett',
    orbitColor: '#00e5ff',
    satellites: [
      {
        id: 'sat_m10_granularity',
        parentId: 'm10',
        label: 'Granularność',
        tag: 'Precyzja pojęć',
        color: '#22d3ee',
        summary: 'Zdolność do precyzyjnego odróżniania subtelnych stanów (np. rozczarowanie vs zazdrość vs zmęczenie) zamiast ogólnika „źle”.',
        signal: 'Łatwiejszy dobór adekwatnej reakcji po dokładnym określeniu przeżywanego stanu.',
        mechanism: 'Wysoka granularność emocjonalna (Lisa Feldman Barrett) koreluje z mniejszą impulsywnością i lepszą regulacją.',
        protocol: 'Unikaj słowa „stres” jako worka na wszystko; dobierz dwa dokładniejsze określenia swojego stanu.'
      },
      {
        id: 'sat_m10_labeling',
        parentId: 'm10',
        label: 'Affect Labeling',
        tag: 'Hamowanie rVLPFC',
        color: '#38bdf8',
        summary: 'Samo zwerbalizowanie przeżywanej emocji obniża fizjologiczną aktywność struktur alarmowych mózgu.',
        signal: 'Odczuwalne zmniejszenie chaosu wewnętrznego po wypowiedzeniu lub zapisaniu dokładnej nazwy uczucia.',
        mechanism: 'Aktywacja prawej brzuszno-bocznej kory przedczołowej (rVLPFC) i mPFC hamująca ciało migdałowate (Lieberman 2007).',
        protocol: 'Zapisz jednym zdaniem: „W tej chwili pojawia się [dokładna emocja] w związku z [konkretny fakt]”.'
      },
      {
        id: 'sat_m10_selftalk',
        parentId: 'm10',
        label: 'Mowa wewnętrzna',
        tag: 'Regulator Wygotskiego',
        color: '#a855f7',
        summary: 'Wewnętrzny komentarz porządkujący kolejne kroki działania lub przeciwnie — eskalujący samokrytykę.',
        signal: 'Wyraźny wpływ tonu wewnętrznego dialogu na opanowanie pod presją czasu.',
        mechanism: 'Mowa wewnętrzna (Wygotski) i zdystansowany autokomentarz (Ethan Kross) stabilizują funkcje wykonawcze.',
        protocol: 'W silnym stresie użyj rzeczowej instrukcji w trzeciej osobie lub bezokoliczniku, redukując emocjonalne utożsamienie.'
      },
      {
        id: 'sat_m10_reframe',
        parentId: 'm10',
        label: 'Przeramowanie CBT',
        tag: 'Zmiana narracji',
        color: '#10b981',
        summary: 'Zastąpienie sztywnego, obciążającego opisu zdarzenia bardziej realistycznym i funkcjonalnym ujęciem.',
        signal: 'Otwarcie nowych opcji działania bez zaprzeczania trudności samej sytuacji.',
        mechanism: 'Restrukturyzacja poznawcza (CBT) i terapia narracyjna modyfikujące poznawczą ocenę znaczenia.',
        protocol: 'Przepisz opis trudnego zdarzenia tak, jakby relacjonował go życzliwy, bezstronny kronikarz.'
      }
    ]
  },

  m13: {
    parentId: 'm13',
    title: 'Dynamika Relacji',
    subtitle: 'Bowlby · Gottman · Holt-Lunstad',
    orbitColor: '#8888ff',
    satellites: [
      {
        id: 'sat_m13_coreg',
        parentId: 'm13',
        label: 'Koregulacja',
        tag: 'Buforowanie stresu',
        color: '#10b981',
        summary: 'Obecność spokojnej, zaufanej osoby realnie obniża pobudzenie osi stresu i ułatwia odzyskanie równowagi.',
        signal: 'Szybsze wyciszenie tętna i gonitwy myśli po żywej rozmowie z bliskim.',
        mechanism: 'Społeczne buforowanie osi HPA i aktywacja układu przywspółczulnego w odpowiedzi na sygnały bezpieczeństwa.',
        protocol: 'W dużym przeciążeniu sięgnij po krótki telefon głosowy lub spotkanie zamiast zamykać się w izolacji.'
      },
      {
        id: 'sat_m13_prosody',
        parentId: 'm13',
        label: 'Prozodia i głos',
        tag: 'Sygnał paralingwistyczny',
        color: '#38bdf8',
        summary: 'Tembr, tempo i melodia głosu przekazują bezpieczeństwo lub zagrożenie szybciej niż sama treść słów.',
        signal: 'Zupełnie inna reakcja ciała na rozmowę głosową niż na suchą wiadomość tekstową o tej samej treści.',
        mechanism: 'Rozmowa głosowa wspiera wydzielanie oksytocyny i spadek kortyzolu, czego nie robi sam tekst (Seltzer i in., 2012).',
        protocol: 'Trudne tematy omawiaj głosem lub na żywo; świadomie zwolnij tempo mówienia o 15%.'
      },
      {
        id: 'sat_m13_attachment',
        parentId: 'm13',
        label: 'Styl przywiązania',
        tag: 'Wzorzec bliskości',
        color: '#a855f7',
        summary: 'Utrwalony styl reagowania na dystans i konflikt (bezpieczny, lękowy, unikający) kształtujący dynamikę więzi.',
        signal: 'Powtarzający się odruch gwałtownego gonienia za potwierdzeniem albo nagłego zamykania się w ciszy.',
        mechanism: 'Wewnętrzne modele operacyjne (Bowlby) kalibrujące próg alarmu na odrzucenie lub utratę autonomii.',
        protocol: 'Nazwij swój typowy odruch w konflikcie („zamykam się” / „eskaluję”) i zakomunikuj potrzebę przerwy lub rozmowy wprost.'
      },
      {
        id: 'sat_m13_isolation',
        parentId: 'm13',
        label: 'Izolacja i pogarda',
        tag: 'Czynniki ryzyka',
        color: '#f43f5e',
        summary: 'Przewlekła samotność obciąża zdrowie jak silny czynnik somatyczny, a pogarda stanowi najsilniejszy destruktor relacji.',
        signal: 'Sarkazm, przewracanie oczami, wycofanie z kontaktów i narastające poczucie odcięcia.',
        mechanism: 'Metaanalizy Holt-Lunstad (2010): izolacja zwiększa ryzyko śmiertelności (skala do 15 papierosów/dzień); badania Gottmana nad pogardą.',
        protocol: 'Eliminuj sarkazm i pogardę w sporach; utrzymuj stały rytm spotkań z co najmniej 2-3 bliskimi osobami.'
      }
    ]
  }
};
