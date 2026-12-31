import { WorkoutDay, DayOfWeekId } from '../types/workout';

export const WORKOUT_DAYS: WorkoutDay[] = [
  {
    id: 1,
    dayName: 'Lunedì',
    dayNumber: 1,
    title: 'Giorno 1: Push, Spalle & Core',
    subtitle: 'Petto, Deltoidi, Tricipiti, Addome & Camminata Finale',
    estimatedDuration: '95 - 105 min',
    accentColor: '#ef4444',
    exercises: [
      {
        id: 'g1_ex1',
        name: 'Riscaldamento: Tapis Roulant',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Mobilità generale'],
        prescription: "5' Tapis Roulant (Pend. 2)",
        isTimeBased: true,
        timeDurationSeconds: 300, // 5 min
        setsCount: 1,
        defaultReps: '5 min',
        weightNote: '5 min • Pendenza 2 graduale',
        defaultRestSeconds: 60,
        gripType: 'Nessuna / Oscillazione libera delle braccia (appoggio leggero solo se necessario)',
        setupDescription: '5 minuti di camminata su tapis roulant aumentando la pendenza gradualmente fino al 2% per attivare circolazione, articolazioni e muscolatura prima della scheda.',
        executionSteps: [
          '1. Parti a passo sciolto con pendenza 0-1% nel primo minuto per sciogliere caviglie e ginocchia.',
          '2. Aumenta la pendenza gradualmente fino al 2% entro il 2°-3° minuto mantenendo una camminata attiva e fluida.',
          '3. Completa i 5 minuti con spalle rilassate e braccia che oscillano naturalmente per scaldare anche la parte superiore.'
        ],
        keyTips: [
          '5 minuti con pendenza 2 graduale attivano cuore e muscoli senza stancarti prima dei pesi.',
          'Postura eretta, sguardo avanti e niente appoggio pesante sui corrimano.'
        ],
        commonMistakes: [
          'Iniziare subito a ritmo troppo alto o correre a freddo.',
          'Restare aggrappato alle maniglie con le spalle incassate.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Tutorial Riscaldamento Tapis Roulant',
        illustrationKey: 'treadmill'
      },
      {
        id: 'g1_ex2',
        name: 'Chest Press',
        category: 'Petto',
        targetMuscles: ['Gran Pettorale (Bersaglio principale)', 'Tricipiti', 'Deltoidi Anteriori', 'Core (Stabilizzatore)'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultRestSeconds: 90,
        gripType: 'Impugnature all\'altezza media del petto (non verso il collo né troppo in basso), polsi allineati e gomiti raccolti a circa 45° rispetto al busto.',
        setupDescription: 'Regola il sedile in modo che le impugnature si trovino all\'altezza media del petto. Appoggia bene i piedi a terra, tieni glutei e bassa schiena a contatto con sedile e schienale e porta le scapole leggermente indietro e in basso ("addotte e depresse").',
        executionSteps: [
          '1. Regola il sedile & Assetto: Impugnature all\'altezza media del petto. Piedi ben piantati a terra, glutei e bassa schiena a contatto con sedile e schienale, scapole indietro e in basso ("addotte e depresse").',
          '2. Angolo dei gomiti (~45°): Non spalancare i gomiti a 90° rispetto al busto; tienili leggermente raccolti intorno ai 45°.',
          '3. Spinta in avanti: Spingi le impugnature in avanti espirando fino a quasi distendere le braccia, senza bloccare bruscamente i gomiti e senza scollare le spalle dallo schienale.',
          '4. Ritorno controllato (2–3 sec): Riporta indietro il peso accompagnandolo in 2–3 secondi fino a sentire un allungamento controllato sul petto, senza far sbattere il pacco pesi.'
        ],
        keyTips: [
          'Tieni le scapole "incollate" allo schienale: se quando spingi le spalle scappano in avanti e si chiudono, perdi tensione sul petto e carichi la parte anteriore della spalla.',
          'Ritorno frenato: è nella fase in cui il peso torna verso il petto che il muscolo si allunga sotto carico — non lasciar cadere le leve.',
          'Angolo gomiti ~45° per proteggere la spalla e massimizzare la spinta dei pettorali.'
        ],
        commonMistakes: [
          'Inarcare la schiena o sollevare il bacino/glutei dallo schienale pur di spingere di più (scarica sulla zona lombare).',
          'Spalancare i gomiti a 90° all\'altezza delle spalle o far scattare le spalle in avanti in chiusura.',
          'Lasciar cadere il pacco pesi nella fase di ritorno senza frenare 2–3 secondi.'
        ],
        detailedSections: [
          {
            title: 'Trucchi & Accortezze per far Lavorare Bene il Petto',
            items: [
              'Scapole "incollate" allo schienale: se scappano in avanti, perdi tensione sul petto e sovraccarichi la spalla anteriore.',
              'Schiena & bacino fermi: non sollevare i glutei e non inarcare la zona lombare per spingere.',
              'Ritorno frenato (2–3 sec): controlla il peso mentre torna verso il petto per stimolare al massimo il muscolo in allungamento.'
            ]
          },
          {
            title: 'Quali Muscoli Lavorano',
            items: [
              'Pettorali (bersaglio principale): attivi durante tutta la spinta in avanti e nel ritorno controllato.',
              'Tricipiti e Deltoidi anteriori: lavorano insieme ai pettorali per distendere le braccia e accompagnare la spinta.',
              'Core: stabilizza e tiene fermo il tronco sullo schienale.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/chest_press.jpg',
            label: 'Chest Press — Partenza in Allungamento & Spinta con Scapole Incollate'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/09UyUSSzEIE',
        videoTitle: 'Chest Press — Esecuzione Corretta & Scapole',
        illustrationKey: 'chest_press'
      },
      {
        id: 'g1_ex3',
        name: 'Pec Fly (Pectoral Machine)',
        category: 'Petto',
        targetMuscles: ['Gran Pettorale (fasci sternocostali)', 'Deltoide Anteriore (stabilizzatore)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 75,
        gripType: 'Impugnature all\'altezza del centro del petto (capezzoli), gomiti leggermente flessi/morbidi a 10–15° fissi per tutto il movimento.',
        setupDescription: 'Regola il sedile in modo che le impugnature stiano al centro del petto (non a livello di spalle o collo). Siediti bene indietro appoggiando glutei, schiena e nuca, piedi piantati saldi a terra e scapole incollate allo schienale con petto alto e fiero.',
        executionSteps: [
          '1. Sedile & Assetto: Impugnature all\'altezza del centro del petto (capezzoli). Glutei, schiena e nuca aderenti allo schienale, piedi saldi a terra, scapole indietro e in basso e gomiti sbloccati (10–15°, mai rigidi a bastone).',
          '2. Fase di chiusura (concentrica): Espira e porta le mani verso il centro seguendo un arco ampio (come abbracciare un grosso tronco d\'albero) fino a quasi sfiorare le maniglie davanti allo sterno.',
          '3. Squeeze di 1 secondo: Fermati 1 secondo in chiusura stringendo attivamente i due lati del petto tra loro.',
          '4. Fase di apertura (eccentrica): Inspira e riapri lentamente in 2–3 secondi fino a poco oltre la linea del busto dove senti un buon allungamento piacevole, sosta un istante e riparti senza rimbalzi.'
        ],
        keyTips: [
          'Il trucco dei gomiti: quando chiudi non pensare a "portare le mani vicine", immagina di voler avvicinare bicipiti e gomiti tra loro (movimento ad abbraccio circolare).',
          'Il trucco della "moneta" tra le scapole: tieni stretta una moneta immaginaria tra le scapole contro lo schienale per tutta la serie.',
          'Segnali che funziona: bruciore al centro/esterno del petto vicino all\'ascella, strizzata centrale, postura invariata fino alla 10ª rep e pump caldo sul petto.'
        ],
        commonMistakes: [
          'Sedile troppo basso: mani all\'altezza di clavicole/collo -> brucia solo il davanti delle spalle e rischi infiammazioni ai tendini.',
          'Spalle che scappano in avanti curvarendosi a guscio per far toccare le maniglie (disattiva il pettorale).',
          'Piegare e stendere i gomiti durante la serie (diventa un esercizio di tricipiti) o lasciar sbattere le braccia indietro di rimbalzo.'
        ],
        detailedSections: [
          {
            title: 'Trucchi Pratici per Attivare al Massimo il Petto',
            items: [
              'Pensa ai gomiti, non alle mani: immagina di avvicinare bicipiti e gomiti tra loro al centro del corpo.',
              'L\'abbraccio all\'albero: movimento circolare ampio, mai una spinta in avanti tipo chest press.',
              'La "moneta" tra le scapole: tienila stretta contro lo schienale per tutta la serie con 1 sec di pausa in chiusura e sosta breve in apertura.'
            ]
          },
          {
            title: 'Come Capire se Sta Funzionando Davvero',
            items: [
              'Punto del bruciore: fatica concentrata sul petto (centro e vicino all\'ascella in allungamento), non davanti alla spalla o sui bicipiti.',
              'Strizzata al centro: a mani vicine senti i due lati del petto indurirsi come se si toccassero.',
              'Postura invariata & Pump: alla fine della serie scapole ancora incollate, petto fuori, gonfio e caldo.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/pec_fly.jpg',
            label: 'Pec Fly (Pectoral Machine) — Apertura Controllata & Chiusura al Centro'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/09UyUSSzEIE',
        videoTitle: 'Pec Fly (Pectoral Machine) — Esecuzione & Trucchi',
        illustrationKey: 'pec_fly'
      },
      {
        id: 'g1_ex4',
        name: 'Shoulder Press',
        category: 'Spalle',
        targetMuscles: ['Deltoide Anteriore', 'Deltoide Laterale', 'Tricipiti', 'Petto Alto (supporto leggero)'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultRestSeconds: 90,
        gripType: 'Impugnature all\'altezza delle spalle / parte alta del petto o orecchie; preferisci la presa neutra (palmi che si guardano) se hai fastidio alle spalle.',
        setupDescription: 'Siediti con glutei e schiena aderenti allo schienale, testa appoggiata o naturale, piedi saldi a terra o sulla pedana per fare perno. Gomiti leggermente proiettati in avanti (~30° rispetto al busto) sotto la linea dei polsi, mai spalancati a 90° di lato.',
        executionSteps: [
          '1. Sedile & Gomiti sotto le mani: Maniglie alla partenza ad altezza spalle/orecchie. Gomiti sotto la linea dei polsi e proiettati ~30° in avanti (non a 90°).',
          '2. Spinta verticale (concentrica): Pianta i piedi a terra, espira e spingi le impugnature verso l\'alto con traiettoria fluida fino a quasi distendere le braccia (gomiti morbidi, niente blocco a scatto).',
          '3. Discesa frenata (eccentrica 2–3 sec): Inspira e frena la discesa lentamente fino a riportare le mani all\'altezza di spalle/orecchie sfiorando il pacco pesi senza far sbattere le piastre.'
        ],
        keyTips: [
          'Usa la presa neutra (maniglie verticali, palmi che si guardano) se senti pizzicare le spalle: protegge la cuffia dei rotatori.',
          'Spingi i piedi contro il pavimento: stabilizza il bacino e impedisce al sedere di scivolare in avanti.',
          'Spalle sempre basse e lontane dalle orecchie: non "scrollare" i trapezi mentre spingi.'
        ],
        commonMistakes: [
          'Bruciore su trapezi e collo (zona cervicale): stai alzando le spalle verso le orecchie — abbassa il peso e deprimi le scapole.',
          'Inarcare la bassa schiena spingendo il bacino in avanti come su panca inclinata: contrai gli addominali e premi la schiena allo schienale.',
          'Dolore articolare acuto dentro la spalla o far sbattere le piastre a fine discesa.'
        ],
        detailedSections: [
          {
            title: 'Segnali di Successo & Cosa DEVE Bruciare',
            items: [
              'Traiettoria dritta e fluida, sedere incollato allo schienale, piastre che non sbattono e collo completamente rilassato.',
              'DEVE bruciare: Deltoidi (davanti e di lato) e Tricipiti (parte alta della spinta); leggero supporto della parte alta del petto è normale.'
            ]
          },
          {
            title: 'Campanelli d\'Allarme (Cosa NON deve Bruciare)',
            items: [
              'Trapezi e collo: stai "scrollando" le spalle verso le orecchie -> abbassa il carico e tieni le spalle giù.',
              'Bassa schiena (lombare): ti stai inarcando troppo -> addome contratto e schiena premuta contro lo schienale.',
              'Articolazione della spalla (fitte): allinea meglio i gomiti in avanti (~30°), passa a presa neutra o riduci il peso.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/shoulder_press.jpg',
            label: 'Shoulder Press alla Macchina — Assetto Schiena, Gomiti & Spinta Verticale'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/S_FFF7w8pVQ',
        videoTitle: 'Shoulder Press alla Macchina — Tecnica & Sicurezza',
        illustrationKey: 'shoulder_press'
      },
      {
        id: 'g1_ex5',
        name: 'Alzate Laterali + Alzate Frontali',
        category: 'Spalle',
        targetMuscles: ['Deltoide Laterale (Spalla "in larghezza")', 'Deltoide Anteriore (Spalla davanti)'],
        prescription: '12 + 12 (in Superset, 3 serie)',
        isSuperset: true,
        supersetNote: 'Esegui subito 12 Alzate Laterali, poi SENZA pausa 12 Alzate Frontali con manubri. Poi recupera 90".',
        setsCount: 3,
        defaultReps: '12 + 12',
        defaultWeightKg: '5',
        weightNote: 'Attuale: 5 kg (un po’ pesanti)',
        defaultRestSeconds: 90,
        gripType: 'Laterali: manubri paralleli al suolo (mignolo impercettibilmente più alto, mai pollice giù a "versare acqua"); Frontali: presa neutra a martello (consigliata) o prona.',
        setupDescription: 'In piedi, piedi larghezza spalle, ginocchia leggermente sbloccate, addome attivo e busto fermo come una roccia. Per le Alzate Laterali inclina il busto in avanti di soli 5–10° e lavora sul piano scapolare (20–30° in avanti, non a croce rigida a 180°).',
        executionSteps: [
          'PARTE 1 — ALZATE LATERALI (x12): Gomiti flessi a 10–15°, busto inclinato di 5–10°. Spingi i manubri in fuori lungo il piano scapolare (~20–30° in avanti) fino a braccia parallele al pavimento (altezza spalle, mano mai sopra il gomito). Frena la discesa in 2–3 sec senza toccare le cosce.',
          'PARTE 2 — ALZATE FRONTALI (x12): Busto dritto e compatto, presa neutra (a martello) o prona davanti alle cosce. Solleva i manubri davanti a te (alternati o simultanei) con gomiti morbidi fino all\'altezza di occhi o spalle.',
          'Discesa controllata: Accompagna lentamente il peso verso il basso senza farlo crollare sulle cosce e senza inarcare la schiena.'
        ],
        keyTips: [
          'Piano scapolare (~20–30° avanti) e "spingi verso le pareti laterali", mai oltre i 90° (oltre attiva solo il trapezio).',
          'Evita di ruotare il pollice verso il basso ("versare acqua"): tieni mano neutra o mignolo appena più alto per salvare i tendini.',
          'Nelle Frontali la presa neutra (martello) riduce il rischio di impingement e farle alternate aiuta a tenere immobile il busto.'
        ],
        commonMistakes: [
          'Dondolare col busto o darsi slancio con gambe/schiena ("cheating") usando manubri troppo pesanti.',
          'Alzare le spalle verso le orecchie facendo bruciare trapezio e collo invece dei deltoidi.',
          'Superare l\'altezza spalle nelle laterali, piegare troppo i gomiti a 90° nelle frontali o inarcare la schiena indietro.'
        ],
        detailedSections: [
          {
            title: 'PARTE 1: Alzate Laterali (Deltoide Laterale)',
            items: [
              'Piano scapolare: spingi in fuori leggermente in avanti (~20–30° rispetto al busto), non a 180° rigidi.',
              'Altezza & Polsi: fermati ad altezza spalle (gomito >= mano), manubri paralleli al suolo senza ruotare il pollice verso il basso.',
              'Controllo: niente slanci col busto, discesa frenata in 2–3 secondi senza scrollare i trapezi.'
            ]
          },
          {
            title: 'PARTE 2: Alzate Frontali (Deltoide Anteriore) & Segnali di Successo',
            items: [
              'Presa neutra (martello) consigliata: protegge i tendini anteriori; farle alternate aiuta a tenere il tronco immobile.',
              'Altezza occhi/spalle con gomiti appena morbidi (non piegati a 90° come un curl) e senza inarcare la schiena.',
              'Segnali OK: peso modesto ma bruciore intenso su lato e davanti della spalla, busto fermo allo specchio e zero fitte articolari.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/alzate_laterali_frontali.jpg',
            label: 'Alzate Laterali + Alzate Frontali — Piano Scapolare, Controllo & Altezza Spalle'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5BueWZFY3Co',
        videoTitle: 'Alzate Laterali & Alzate Frontali — Tutorial',
        extraVideos: [
          {
            title: 'Video 1 • Alzate Laterali',
            url: 'https://www.youtube-nocookie.com/embed/5BueWZFY3Co'
          },
          {
            title: 'Video 2 • Alzate Frontali',
            url: 'https://www.youtube-nocookie.com/embed/ZzrQW-_Cr3E'
          }
        ],
        illustrationKey: 'lateral_front_raises'
      },
      {
        id: 'g1_ex6',
        name: 'French Press',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale (Capo Lungo, Laterale e Mediale)'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultWeightKg: '5',
        weightNote: '5 kg (leggermente pesanti)',
        defaultRestSeconds: 75,
        gripType: 'Presa neutra con 2 manubri (palmi che si guardano): la più naturale per polsi e gomiti.',
        setupDescription: 'Sdraiati supino su una panca piana con glutei, schiena e nuca ben appoggiati e i piedi piantati saldi a terra. Porta i manubri in alto con braccia quasi perpendicolari al pavimento in presa neutra (palmi che si guardano).',
        executionSteps: [
          '1. Posizione di partenza: Supino su panca piana con piedi saldi a terra; porta i manubri in alto in presa neutra (palmi che si guardano).',
          '2. Fase di discesa (flessione 2–3 sec): Piega i gomiti in modo controllato portando i manubri ai lati della testa o leggermente verso fronte/tempie, mantenendo le braccia ferme nello spazio e il gomito come cardine.',
          '3. Fase di spinta (estensione): Spingi i manubri verso l\'alto contraendo i tricipiti fino a riportare le braccia su, lasciando i gomiti leggermente morbidi senza bloccarli a scatto.'
        ],
        keyTips: [
          'Usa la presa neutra (palmi che si guardano): riduce lo stress su polsi e gomiti e fa scendere comodi i manubri ai lati della testa.',
          'Tieni i gomiti puntati in alto e fermi nello spazio: non farli aprire all\'esterno né scappare verso i piedi.',
          'Frena la discesa in 2–3 secondi per allungare il tricipite sotto carico senza strappi.'
        ],
        commonMistakes: [
          'Muovere le spalle avanti e indietro come un pullover (sposti il lavoro su dorsali e petto anziché isolare il tricipite).',
          'Sbattere o bloccare bruscamente i gomiti a fine estensione.',
          'Usare un carico eccessivo perdendo il controllo della discesa o sentendo fitte dentro il gomito.'
        ],
        detailedSections: [
          {
            title: 'Trucchi & Accortezze Salva-Gomiti',
            items: [
              'Presa neutra (palmi verso l\'interno): protegge polsi e gomiti facendo scendere i manubri ai lati della testa.',
              'Gomiti puntati in alto come perni fissi: niente oscillazioni delle spalle stile pullover.',
              'Discesa frenata (2–3 sec) ed estensione morbida in cima senza sbattere l\'articolazione.'
            ]
          },
          {
            title: 'Come Capire se Sta Funzionando',
            items: [
              'Senti tendersi e bruciare la parte posteriore del braccio (tricipite) sia in basso che in spinta.',
              'Il punto del gomito resta fermo nello spazio mentre si muove solo l\'avambraccio.',
              'Zero fitte pungenti dentro il gomito o nella spalla.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/french_press.jpg',
            label: 'French Press con Manubri su Panca — Presa Neutra & Gomiti Fermi'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/0OmiH4PVxIs',
        videoTitle: 'French Press con Manubri — Esecuzione Corretta',
        illustrationKey: 'french_press'
      },
      {
        id: 'g1_ex7',
        name: 'Push Down Sbarra Diritta',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale (Capo Laterale e Capo Lungo)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 60,
        gripType: 'Presa prona (palmi verso il basso) sulla sbarra diritta a circa larghezza spalle; spingi attivamente anche col bordo esterno della mano (lato mignolo).',
        setupDescription: 'Carrucola alta sulla sbarra diritta. Posizionati a circa un passo dal cavo, piedi larghezza spalle, ginocchia leggermente sbloccate, busto inclinato in avanti di soli 10–15° con schiena dritta e addome compatto. Incolla i gomiti ai fianchi con sbarra all\'altezza del medio petto/sterno (gomiti a ~90°).',
        executionSteps: [
          '1. Set-up & Gomiti ai fianchi: Un passo dal cavo, busto inclinato di 10–15°, presa prona larghezza spalle. Blocca i gomiti ai fianchi con la sbarra all\'altezza del medio petto/sterno (gomiti ~90°).',
          '2. Fase di spinta (concentrica): Espira e spingi la sbarra dritta verso il pavimento estendendo completamente i gomiti fino alle cosce; mantieni 1 secondo in basso strizzando forte i tricipiti.',
          '3. Fase di risalita (eccentrica 2–3 sec): Inspira e frena lentamente la risalita fino all\'altezza del petto (~90°) senza far salire o staccare i gomiti dai fianchi e senza far sbattere le piastre.'
        ],
        keyTips: [
          'I gomiti sono perni inchiodati ai fianchi: si muove esclusivamente l\'avambraccio.',
          'Il trucco del mignolo: spingi attivamente sulla sbarra con il bordo esterno della mano (zona mignolo) per reclutare di più capo laterale e lungo.',
          'Spalle basse e collo lungo (scapole depresse) per non far intervenire trapezi o dorsali.'
        ],
        commonMistakes: [
          'Dondolare col busto buttandosi sopra la sbarra col petto ("cheating").',
          'Far salire i gomiti verso il mento in risalita o allargarli verso l\'esterno a "ali di pollo".',
          'Far crollare o sbattere le piastre perdendo l\'eccentrica di 2–3 secondi.'
        ],
        detailedSections: [
          {
            title: 'Trucchi del Mestiere per Isolare i Tricipiti',
            items: [
              'Gomiti inchiodati ai fianchi: niente movimenti avanti/indietro né aperture laterali ("ali di pollo").',
              'Il trucco del mignolo: spingi forte col lato esterno della mano per attivare al massimo il capo laterale e lungo.',
              'Spalle basse e busto immobile: se incassi il collo o dondoli, rubi lavoro ai tricipiti.'
            ]
          },
          {
            title: 'Come Capire se Sta Funzionando Bene',
            items: [
              'Bruciore profondo dietro le braccia soprattutto in estensione completa in basso.',
              'Di profilo allo specchio il gomito resta esattamente nello stesso punto dall\'inizio alla fine.',
              'Pump immediato, busto fermo e zero fastidi a gomiti o spalle.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/push_down.jpg',
            label: 'Push Down con Sbarra Diritta — Gomiti Bloccati ai Fianchi & Estensione Completa'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/fSauPZF25xQ',
        videoTitle: 'Push Down Sbarra Diritta — Tecnica & Trucco del Mignolo',
        illustrationKey: 'pushdown_bar'
      },
      {
        id: 'g1_ex8_pd1br',
        name: 'Push Down a un braccio ai cavi',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale (Target primario)', 'Core (Stabilità del tronco)', 'Deltoide / Scapole (Stabilizzazione)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 60,
        gripType: 'Maniglia singola alla carrucola alta (oppure cavo senza attacco se usi la presa neutra/mano diretta).',
        setupDescription: 'Mettiti di fronte alla carrucola alta con maniglia singola (o cavo senza attacco se usi la presa neutra/mano). Piedi alla larghezza delle spalle, ginocchia morbide, busto leggermente inclinato in avanti (10°–15°) e core compatto.',
        executionSteps: [
          'Set-up: Mettiti di fronte alla carrucola alta con maniglia singola (o cavo senza attacco se usi la presa neutra/mano). Piedi alla larghezza delle spalle, ginocchia morbide, busto leggermente inclinato in avanti (10°–15°) e core compatto.',
          'Partenza: Porta il gomito bloccato al fianco con l\'avambraccio flesso a circa 90°.',
          'Spinta: Estendi il braccio verso il basso fino quasi alla distensione completa, chiudendo con 1 secondo di squeeze sul tricipite.',
          'Ritorno: Frena la risalita in 2–3 secondi fino a 90°, senza far salire il gomito verso l\'alto o in avanti.'
        ],
        keyTips: [
          'Tieni il gomito come perno: deve restare nello stesso punto nello spazio tra partenza e arrivo.',
          'Usa un carico moderato (soprattutto se arriva dopo quello bilaterale): a un braccio l\'obiettivo è qualità, controllo e rifinitura, non forzare il PR.',
          'Cura la simmetria: se un braccio cede prima, non compensare ruotando il busto o alzando la spalla; fermati lì e pareggia con l\'altro lato.',
          'Mantieni le spalle basse: scapole stabili e collo libero, così il lavoro non scappa su trapezio o dorsali.'
        ],
        commonMistakes: [
          'Non ruotare o inclinare il busto per dare slancio alla maniglia.',
          'Non staccare il gomito dal fianco né aprirlo verso l\'esterno.',
          'Non bloccare il gomito a scatto in fondo o far sbattere il pacco pesi in risalita.',
          'Non esagerare col volume totale: se hai già fatto spinte/French Press e push down a due braccia, bastano poche serie mirate per non irritare gomiti e tendini.'
        ],
        detailedSections: [
          {
            title: '1. Come si fa a un braccio (Step-by-Step)',
            items: [
              'Set-up: Di fronte alla carrucola alta con maniglia singola (o cavo senza attacco per presa neutra/mano). Piedi alla larghezza delle spalle, ginocchia morbide, busto leggermente inclinato in avanti (10°–15°) e core compatto.',
              'Partenza: Gomito bloccato al fianco con avambraccio flesso a circa 90°.',
              'Spinta: Estendi il braccio verso il basso fino quasi alla distensione completa, chiudendo con 1 secondo di squeeze sul tricipite.',
              'Ritorno: Frena la risalita in 2–3 secondi fino a 90°, senza far salire il gomito verso l\'alto o in avanti.'
            ]
          },
          {
            title: '2. Come viene meglio (Trucchi e raccomandazioni)',
            items: [
              'Tieni il gomito come perno: deve restare nello stesso punto nello spazio tra partenza e arrivo.',
              'Usa un carico moderato (soprattutto dopo quello bilaterale): qualità, controllo e rifinitura, non forzare il PR.',
              'Cura la simmetria: se un braccio cede prima, non compensare ruotando il busto o alzando la spalla; fermati lì e pareggia con l\'altro lato.',
              'Mantieni le spalle basse: scapole stabili e collo libero, così il lavoro non scappa su trapezio o dorsali.'
            ]
          },
          {
            title: '3. Cosa evitare',
            items: [
              'Non ruotare o inclinare il busto per dare slancio alla maniglia.',
              'Non staccare il gomito dal fianco né aprirlo verso l\'esterno.',
              'Non bloccare il gomito a scatto in fondo o far sbattere il pacco pesi in risalita.',
              'Non esagerare col volume totale: dopo spinte/French Press e push down a due braccia, bastano poche serie mirate per non irritare gomiti e tendini.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/pushdown_un_braccio.jpg',
            label: 'Push Down a un braccio — Gomito al Fianco & Estensione Controllata'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/fSauPZF25xQ',
        videoTitle: 'Push Down a un braccio ai cavi — Tecnica & Controllo',
        illustrationKey: 'pushdown_bar'
      },
      {
        id: 'g1_ex9',
        name: 'Crunch su Panca Declinata (Torretta)',
        category: 'Addome',
        targetMuscles: ['Retto dell\'Addome (Target primario)', 'Obliqui (Stabilizzazione)', 'Flessori dell\'anca (Tenuta isometrica)'],
        prescription: '4x15',
        setsCount: 4,
        defaultReps: 15,
        defaultRestSeconds: 60,
        gripType: 'Braccia incrociate sul petto oppure dita che sfiorano appena le tempie/orecchie (MAI intrecciare dietro la nuca per non tirare il collo).',
        setupDescription: 'Panca declinata / torretta addominali regolata su inclinazione moderata (20–30°). Infila le gambe nei rulli: caviglie/piedi bloccati sotto i rulli inferiori e ginocchia piegate sopra i rulli superiori; sdraiati indietro tenendo una pallina immaginaria tra mento e sterno.',
        executionSteps: [
          '1. Incastro & Mani: Inclinazione 20–30°, caviglie bloccate sotto i rulli bassi e ginocchia sopra i rulli alti. Mani incrociate sul petto o sfiorando le tempie (mai dietro la nuca).',
          '2. Salita ad arrotolamento (30°–45°): Espira tutta l\'aria e arrotola la colonna staccando testa, spalle e scapole portando lo sterno verso il bacino (la zona lombare resta a contatto o appena accennata).',
          '3. Picco & Discesa lenta (2–3 sec): Stringi forte l\'addome per 1 secondo in alto, poi inspira srotolando lentamente verso il basso senza poggiare completamente la testa per mantenere tensione continua.'
        ],
        keyTips: [
          'Pensa a "chiudere una fisarmonica": avvicina le costole al bacino arrotolando la schiena, non sollevarti rigido come un Sit-up.',
          'Espira tutta l\'aria mentre sali fino a svuotare la pancia: permette al retto dell\'addome di contrarsi al 100%.',
          'Mento staccato dal petto (sguardo diagonale verso l\'alto o le ginocchia) e nessuna trazione con le gambe sui rulli.'
        ],
        commonMistakes: [
          'NON fare un Sit-up completo salendo fino alle ginocchia: oltre i 30–45° lavorano solo i flessori dell\'anca (ileopsoas) rischiando mal di schiena lombare.',
          'Tirare il collo con le mani dietro la nuca causando tensioni cervicali.',
          'Rimbalzare giù di colpo o tirarsi su agganciandosi di forza con cosce e polpacci ai rulli.'
        ],
        detailedSections: [
          {
            title: 'Trucchi per Isolare Solo l\'Addome',
            items: [
              'Chiudi a fisarmonica (30°–45°): stacca scapole e spalle mantenendo la zona lombare vicina alla panca (niente Sit-up fino alle ginocchia).',
              'Espira tutta l\'aria in salita per svuotare il diaframma e spremere il retto dell\'addome per 1 secondo in cima.',
              'Mento staccato dallo sterno ("pallina da tennis") e gambe rilassate sui rulli senza usarle per tirarti su.'
            ]
          },
          {
            title: 'Come Capire se Sta Funzionando',
            items: [
              'Bruciore concentrato sullo stomaco (retto dell\'addome dallo sterno fin sotto l\'ombelico) e addome che trema 1 sec in cima.',
              'Zero mal di schiena lombare (se tira la lombare, stai salendo troppo stile Sit-up o inarcando la schiena).',
              'Collo completamente rilassato a fine serie.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/crunch_panca_declinata.jpg',
            label: 'Crunch su Panca Declinata / Torretta — Incastro Rulli & Arrotolamento 30-45°'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/ZsqFuw_FYg8',
        videoTitle: 'Crunch su Panca Declinata (Torretta) — Tecnica Addome',
        illustrationKey: 'cable_crunch'
      },
      {
        id: 'g1_ex10',
        name: 'Cardio Finale: Camminata in Salita',
        category: 'Cardio',
        targetMuscles: ['Cardiovascolare', 'Glutei', 'Femorali', 'Polpacci', 'Dispendio Calorico'],
        prescription: "40' Camminata (Pend. 12)",
        isTimeBased: true,
        timeDurationSeconds: 2400, // 40 min
        setsCount: 1,
        defaultReps: '40 min',
        weightNote: '40 min • Pendenza 12%',
        defaultRestSeconds: 0,
        gripType: 'Braccia libere con oscillazione naturale (niente mani fisse sui corrimano per non togliere lavoro).',
        setupDescription: '40 minuti di camminata su tapis roulant con Pendenza 12% a velocità costante e sostenibile (es. 4.5–5.5 km/h) per chiudere l\'allenamento con alto dispendio calorico a basso impatto articolare.',
        executionSteps: [
          '1. Imposta la Pendenza al 12% e scegli una velocità costante che ti permetta di camminare in modo fluido per tutti i 40 minuti.',
          '2. Mantieni il busto leggermente proteso in avanti in modo naturale seguendo la salita, senza aggrapparti ai corrimano.',
          '3. Spingi attivamente con tutta la pianta del piede e il tallone attivando glutei e catena posteriore fino allo scadere dei 40 minuti.'
        ],
        keyTips: [
          'Camminare al 12% di pendenza brucia tantissimo senza stressare le ginocchia come la corsa.',
          'Non tenerti appeso ai corrimano davanti o di lato: dimezzi il consumo calorico e perdi postura.'
        ],
        commonMistakes: [
          'Aggrapparsi alle maniglie inclinati all\'indietro per reggere pendenza 12.',
          'Partire troppo veloce nei primi 5 minuti e non riuscire a tenere il passo fino a 40 minuti.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Camminata in Salita Tapis Roulant — Pendenza 12',
        illustrationKey: 'treadmill'
      }
    ]
  },
  {
    id: 2,
    dayName: 'Mercoledì',
    dayNumber: 3,
    title: 'Giorno 2: Pull, Bicipiti & Core',
    subtitle: 'Dorso, Bicipiti, Addome & Camminata Finale',
    estimatedDuration: '95 - 105 min',
    accentColor: '#3b82f6',
    exercises: [
      {
        id: 'g2_ex1',
        name: 'Riscaldamento: Tapis Roulant',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Mobilità globale'],
        prescription: "5' Tapis Roulant (Pend. 2)",
        isTimeBased: true,
        timeDurationSeconds: 300, // 5 min
        setsCount: 1,
        defaultReps: '5 min',
        weightNote: '5 min • Pendenza 2 graduale',
        defaultRestSeconds: 60,
        gripType: 'Nessuna impugnatura / Libera oscillazione braccia',
        setupDescription: '5 minuti di camminata su tapis roulant portando gradualmente la pendenza fino al 2%. Ottimale per preparare colonna vertebrale, spalle e circolazione alla sessione di tirata.',
        executionSteps: [
          '1. Parti in piano (pendenza 0-1%) per il primo minuto a passo leggero.',
          '2. Aumenta gradualmente la pendenza fino al 2% entro il 2°-3° minuto.',
          '3. Esegui qualche rotazione delle spalle all\'indietro durante la camminata fino al 5° minuto per scaldare scapole e cuffia dei rotatori.'
        ],
        keyTips: [
          '5 minuti con pendenza 2 graduale preparano corpo e articolazioni senza affaticare.',
          'Muovi bene le braccia per attivare anche scapole e dorso.'
        ],
        commonMistakes: [
          'Correre forte a freddo.',
          'Tenersi appesi al monitor chiudendo le spalle in avanti.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Tapis Roulant Riscaldamento',
        illustrationKey: 'treadmill'
      },
      {
        id: 'g2_ex2',
        name: 'Lat Machine Presa Larga + Lat Machine Presa Inversa',
        category: 'Dorso',
        targetMuscles: ['Gran Dorsale', 'Grande Rotondo', 'Romboidi', 'Bicipiti'],
        prescription: '10 + 8 (in Superset, 3 serie)',
        isSuperset: true,
        supersetNote: 'Esegui 10 reps a Presa Larga, poi cambia SUBITO presa a Presa Inversa (supina) senza cambiare assetto del tronco per altre 8 reps. Riposa 90" tra le serie.',
        setsCount: 3,
        defaultReps: '10 + 8',
        defaultWeightKg: '18',
        defaultRestSeconds: 90,
        gripType: '1) Presa Larga (Prona): se gli angoli piegati della sbarra sono troppo larghi e forzano il polso, stringi di qualche centimetro verso la parte piana. 2) Presa Inversa (Supina - palmi verso di te): larghezza spalle o un filo più stretta per proteggere i polsi.',
        setupDescription: 'Il gomito deve scendere verso il basso e leggermente avanti (sul piano della scapola), MAI indietro dietro la schiena. "Verso le tasche" indica le tasche laterali/anteriori dei pantaloni (non il sedere), per non sparare il gomito fuori come un\'ala. Blocca le cosce sotto i cuscinetti e abbassa sempre le spalle lontano dalle orecchie prima di piegare le braccia.',
        executionSteps: [
          '1. LAT MACHINE PRESA LARGA (Prona - busto inclinato 10-15°): Sul piano della scapola il braccio resta naturalmente un filo davanti alle spalle. Fai scendere i gomiti verso il basso e leggermente avanti (verso le tasche laterali/anteriori), seguendo la linea del busto inclinato fino a portare la sbarra sotto il mento / alle clavicole / petto alto.',
          '2. LAT MACHINE PRESA INVERSA (Supina - palmi verso di te): Nel superset NON cambiare assetto di tronco: cambia solo la presa (larghezza spalle o un filo più stretta) e stringi i gomiti vicini ai fianchi, guidandoli verso le tasche anteriori/laterali.',
          'ARRIVO & CONTROLLO: Porta sempre la sbarra alle clavicole / parte alta del petto (mai fino alla pancia). Chiudi bene il gomito verso il basso, spremi il dorsale 1 secondo e accompagna la risalita in ~2 secondi senza farti strappare dal peso.'
        ],
        keyTips: [
          'Test mentale rapido: a fine discesa la sbarra deve trovarsi sotto il mento / clavicole senza pizzicare davanti alla spalla. Se va verso lo stomaco o chiudi il gomito dietro, stai rubando.',
          'Attenzione agli angoli piegati della sbarra: se accorciano l\'escursione o forzano il polso, stringi leggermente verso la parte piana — il dorsale lavora meglio in allungamento che "aperto a croce".',
          'Nella presa inversa il bicipite partecipa di più per anatomia (non è un errore): usa le mani come ganci e guida coi gomiti stretti. Prova 2-3 rep leggere pensando solo a gomito che scende lungo la linea del busto inclinato.'
        ],
        commonMistakes: [
          'Mandare il gomito rigidamente indietro dietro la schiena (perdi tensione sul gran dorsale e rischi di impattare la spalla).',
          'Tenere le mani troppo larghe sugli angoli esterni della presa larga o nella presa inversa (dolore ai polsi).',
          'Scendere fino alla pancia/stomaco, dondolare col busto o incassare le spalle verso le orecchie.'
        ],
        detailedSections: [
          {
            title: '1. Lat Machine Presa Larga — Perché "tasche sì, indietro no"',
            items: [
              'Piano della scapola (leggermente avanti, non dietro): seduto con busto inclinato 10-15° indietro, il braccio sta naturalmente un filo davanti alla linea delle spalle. Mandare il gomito dietro toglie tensione al dorsale e stressa la spalla.',
              'Cosa significa davvero "verso le tasche": tasche laterali/anteriori dei pantaloni, NON il sedere. Curva morbida verso il basso coerente con il busto.',
              'E "lungo i fianchi"? Va bene anche lì, purché non sia un\'estensione rigida all\'indietro.',
              'Controllo sugli angoli piegati della sbarra: se forzano il polso o accorciano il ROM, stringi di qualche cm verso il piano (meglio allungamento che "aperto a croce").',
              'Test mentale in serie: sbarra sotto mento/clavicole e zero pizzicore davanti alla spalla = traiettoria giusta.'
            ]
          },
          {
            title: '2. Lat Machine Presa Inversa (Supina - palmi verso di te)',
            items: [
              'Larghezza mani: NON uguale alla presa larga — meglio larghezza spalle o un filo più stretta per salvare i polsi.',
              'Cosa cambia nella tirata: il bicipite partecipa di più per anatomia (non è un errore). Mani come ganci e gomiti stretti vicini ai fianchi verso le tasche anteriori/laterali.',
              'Arrivo e controllo: sempre clavicole / parte alta del petto (mai fino alla pancia), chiudi bene il gomito in basso e controlla la risalita senza strappi.',
              'Nel superset dopo la presa larga: NON cambiare assetto di tronco — cambia solo la presa e la stretta dei gomiti.'
            ]
          },
          {
            title: 'Le 3 Regole d\'Oro valide per TUTTI E DUE',
            items: [
              '1. Non tirare strappando coi bicipiti: usa le mani come ganci (o pollice sopra la sbarra / presa falsa) e spingi i gomiti in basso.',
              '2. Spalle sempre basse: mai incassare il collo né quando tiri né quando risali.',
              '3. Controlla la risalita (~2 sec): accompagna il peso senza darti slancio e senza "staccare" le spalle in alto.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/lat_guide_1.webp',
            label: 'Presa Larga — Coinvolgimento Muscolare'
          },
          {
            url: '/assets/exercises/lat_presa_larga_anatomia.jpg',
            label: 'Presa Larga (Prona) — Vista Posteriore & Piano della Scapola'
          },
          {
            url: '/assets/exercises/lat_guide_2.webp',
            label: 'Presa Inversa — Coinvolgimento Muscolare'
          },
          {
            url: '/assets/exercises/lat_presa_inversa_anatomia.jpg',
            label: 'Presa Inversa (Supina) — Partenza in Allungamento & Arrivo alle Clavicole'
          }
        ],
        progressionImages: [
          {
            url: '/assets/exercises/lat_prog_1.jpg',
            stepLabel: '1. Vista Laterale & Setup'
          },
          {
            url: '/assets/exercises/lat_prog_2.jpg',
            stepLabel: '2. Posizione in Basso'
          },
          {
            url: '/assets/exercises/lat_prog_3.jpg',
            stepLabel: '3. Traiettoria & Contrazione'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/jcGOUltPfmQ',
        videoTitle: 'Lat Machine Presa Larga vs Presa Inversa',
        extraVideos: [
          {
            title: 'Video 1 • Lat Machine & Tecnica',
            url: 'https://www.youtube-nocookie.com/embed/jcGOUltPfmQ'
          },
          {
            title: 'Video 2 • Presa Inversa & Dettagli',
            url: 'https://www.youtube-nocookie.com/embed/oAIbP1-e1xE'
          }
        ],
        illustrationKey: 'lat_machine'
      },
      {
        id: 'g2_ex3',
        name: 'Pulley Basso',
        category: 'Dorso',
        targetMuscles: ['Gran Dorsale (Spessore)', 'Romboidi', 'Trapezio Medio', 'Deltoide Posteriore'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultWeightKg: '20',
        defaultRestSeconds: 75,
        gripType: 'Maniglia triangolare stretta (presa neutra, palmi che si guardano), mani usate come ganci senza stritolarla.',
        setupDescription: 'Il supporto per le ginocchia + pedane va benissimo: basta che ti dia un appoggio stabile tenendo le gambe con un leggero margine di flessione (mai bloccate rigide). Busto verticale e quasi fermo, schiena neutra, petto aperto e spalle basse lontane dalle orecchie.',
        executionSteps: [
          '1. PARTENZA (Allungamento): Piedi saldi sulle pedane, ginocchia leggermente flesse, busto verticale, braccia distese e spalle basse.',
          '2. TIRATA LUNGO I FIANCHI: Guida i gomiti radenti ai fianchi verso le tasche dei pantaloni (niente gomiti sparati fuori come ali).',
          '3. ARRIVO (Basso sterno / bocca dello stomaco): Porta la maniglia un po\' più in alto dell\'ombelico — zona basso sterno / bocca dello stomaco (non sparata sul petto o sul collo). Apri il petto e chiudi/schiaccia le scapole indietro verso il centro per 1 secondo.',
          '4. ALLUNGO E RITORNO: Accompagna avanti distendendo le braccia in modo controllato, lasciando aprire appena il dorsale, poi riparti a tirare senza farti strappare dal peso.'
        ],
        keyTips: [
          'Attenzione a "allargo bello le spalle": OK aprire il petto e chiudere le scapole indietro/verso il centro; NO sparare i gomiti larghi fuori come ali o alzare le spalle verso le orecchie.',
          'Check veloce in 3 secondi: 1) Piedi e ginocchia fermi con leggera flessione; 2) Gomiti radenti ai fianchi verso le tasche; 3) Busto quasi fermo, niente dondolo a catapulta.',
          'Arrivo preciso appena sopra l\'ombelico (zona basso sterno / bocca dello stomaco).'
        ],
        commonMistakes: [
          'Dondolare avanti e indietro usando la schiena come una catapulta: il busto resta quasi fermo.',
          'Sparare i gomiti larghi fuori come ali o alzare le spalle verso le orecchie (carica il collo e toglie lavoro al dorsale).',
          'Tirare la maniglia troppo alta verso il petto o il collo oppure farsi strappare avanti nella fase di ritorno.'
        ],
        detailedSections: [
          {
            title: 'Check Veloce in 3 Secondi',
            items: [
              '1. Piedi e ginocchia: fermi sulle pedane/supporto, leggero margine di flessione (non bloccati rigidi).',
              '2. Gomiti: radenti ai fianchi verso le tasche (non sparati larghi come ali).',
              '3. Busto: quasi fermo, niente dondolo a catapulta.'
            ]
          },
          {
            title: 'Conferma Punto per Punto',
            items: [
              'Arrivo: un po\' più in alto dell\'ombelico (zona basso sterno / bocca dello stomaco), non su petto alto o collo.',
              'Allungo e ritorno: distendi controllato lasciando aprire appena il dorsale, poi torna a tirare senza farti strappare.',
              '"Allargo le spalle" nel modo giusto: apri il petto e schiaccia le scapole indietro/al centro, tenendo giù le spalle lontano dalle orecchie.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/pulley_basso.jpg',
            label: 'Pulley Basso — Vista Laterale & Traiettoria'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/J861onTUbVM',
        videoTitle: 'Pulley Basso (Seated Cable Row) — Esecuzione Corretta',
        illustrationKey: 'seated_cable_row'
      },
      {
        id: 'g2_ex4',
        name: 'Rematore Manubri',
        category: 'Dorso',
        targetMuscles: ['Gran Dorsale', 'Trapezio', 'Romboidi', 'Bicipiti'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultWeightKg: '5',
        weightNote: '5 kg (però aumenta appena te la senti)',
        defaultRestSeconds: 75,
        gripType: 'Presa neutra (a martello) salda sul manubrio; ginocchio e mano dello stesso lato sulla panca, piede dell\'altra gamba ben piantato a terra di lato.',
        setupDescription: 'Ginocchio e mano dello stesso lato sulla panca piana, piede dell\'altra gamba aperto lateralmente e ben piantato a terra. Schiena piatta e neutra, busto stabile. Non è una linea dritta dal pavimento alla spalla: la traiettoria del manubrio vista di lato è una mezza luna stretta (un arco all\'indietro) che segue la gabbia toracica.',
        executionSteps: [
          '1. FASE 1 — PARTENZA (Giù dritto): Braccio perpendicolare alla panca con presa neutra (a martello), spalla rilassata e dorsale in allungamento.',
          '2. FASE 2 — METÀ CORSA (Arco indietro): Il gomito non si apre fuori e non sale verso il collo; si sposta indietro e un filo verso l\'anca, facendo scorrere il manubrio lungo il fianco.',
          '3. FASE 3 — CHIUSURA (Arrivo al fianco/bacino): Manubrio vicino al fianco/bacino e gomito oltre la linea del busto, senza chiudere o alzare la spalla verso l\'orecchio e senza ruotare il busto.',
          '4. RITORNO LENTO: Scendi controllato seguendo lo stesso arco fino a riallungare il braccio, senza dondolare.'
        ],
        keyTips: [
          'Pensa a una "mezza luna stretta" vicino alla panca: scende dritto, curva indietro e risale verso l\'anca/bacino.',
          'Tieni la gamba a terra aperta di lato per una base solida senza torsioni.',
          'Gomito sempre vicino al fianco diretto verso l\'anca, spalla bassa lontana dall\'orecchio.'
        ],
        commonMistakes: [
          'Tirare dritto in verticale verso la spalla o il petto invece di disegnare l\'arco verso il fianco/bacino.',
          'Aprire il gomito verso l\'esterno o alzare la spalla verso l\'orecchio.',
          'Dondolare o ruotare il busto per strappare il peso in alto.'
        ],
        detailedSections: [
          {
            title: 'Sequenza ad Arco (da sinistra a destra)',
            items: [
              'Fase 1 (Partenza): braccio perpendicolare alla panca, spalla rilassata e dorsale in allungamento.',
              'Fase 2 (Metà corsa): gomito chiuso (non fuori, non verso il collo) che viaggia indietro e un filo verso l\'anca; il manubrio scorre lungo il fianco.',
              'Fase 3 (Chiusura): manubrio vicino al fianco/bacino e gomito oltre la linea del busto, senza chiudere né alzare la spalla verso l\'orecchio.',
              'Forma della traiettoria vista di lato: una mezza luna stretta vicino alla panca (scende dritto, curva indietro, risale verso l\'anca).'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/rematore_fasi_ita.jpg',
            label: '1. Partenza (Giù Dritto) & 2. Arrivo (Gomito Indietro verso il Fianco)'
          },
          {
            url: '/assets/exercises/rematore_sequenza_arco.jpg',
            label: 'Sequenza ad Arco (3 Fasi) — Mezza Luna dalla Partenza all\'Anca'
          },
          {
            url: '/assets/exercises/rematore_manubri.jpg',
            label: 'Rematore su Panca Piana — Schema Completo & Dettagli Tecnici'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/OUkE9itUMuE',
        videoTitle: 'Rematore con Manubrio su Panca Piana — Guida Completa',
        illustrationKey: 'dumbbell_row'
      },
      {
        id: 'g2_ex5',
        name: 'Curl Manubri',
        category: 'Bicipiti',
        targetMuscles: ['Bicipite Brachiale', 'Brachiale', 'Brachioradiale'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultWeightKg: '5',
        defaultRestSeconds: 60,
        gripType: 'Braccia lungo i fianchi con presa neutra (palmi all\'interno) o supina (palmi in avanti), polsi dritti e fermi.',
        setupDescription: 'Piedi larghezza spalle, ginocchia leggermente sbloccate, addome e glutei attivi, busto dritto e spalle basse. Non devi fare una chiusura "schiacciata in faccia", ma nemmeno fermarti a metà braccio: sfrutta tutto l\'arco utile tenendo il gomito inchiodato al fianco.',
        executionSteps: [
          '1. IN BASSO (Allungamento): Distendi il braccio quasi del tutto, lasciando solo un micro-margine di sicurezza (non spaccare l\'articolazione di scatto, ma NON fermarti a 90° o a mezzo braccio altrimenti perdi l\'allungamento del bicipite).',
          '2. SALITA (Gomito fermo al fianco): Il gomito resta inchiodato al fianco (niente pendolo avanti/indietro). Chiudi in modo netto e controllato portando i manubri verso la parte alta del petto/spalle.',
          '3. IN ALTO (Chiusura pulita): Non spingere il gomito in avanti (scarica sul deltoide anteriore) e non ruotare il manubrio fino a schiacciarlo contro faccia/collo perdendo tensione.',
          '4. DISCESA CONTROLLATA: Accompagna giù fino a quasi distendere completamente, poi riparti senza rimbalzare né dondolare.'
        ],
        keyTips: [
          'Regola d\'oro per il gomito: inchiodato ai fianchi dall\'inizio alla fine (niente pendolo avanti e indietro).',
          'Scendi quasi fino a distendere completamente il braccio (micro-margine articolare): è lì che il bicipite si allunga davvero.',
          'Se in alcune foto il braccio ti sembra più piegato/corto, spesso è solo l\'angolo della camera, un fermo immagine a metà rep o un curl a martello/concentrazione.'
        ],
        commonMistakes: [
          'Fermarsi a 90° o a mezzo braccio in discesa perdendo la parte di allungamento.',
          'Spingere il gomito in avanti in salita (il lavoro passa dal bicipite al deltoide anteriore).',
          'Ruotare il manubrio fino a schiacciarlo sul collo/faccia o dondolare con la schiena.'
        ],
        detailedSections: [
          {
            title: 'Quanto Scendere e Quanto Chiudere (senza confondersi)',
            items: [
              'In basso (allungamento): quasi del tutto disteso con un micro-margine di sicurezza — mai restare a 90° o mezzo braccio.',
              'In alto (chiusura): porta i manubri verso parte alta del petto/spalle chiudendo bene il gomito.',
              'Due errori da evitare in alto: 1) spingere il gomito in avanti (lavora il deltoide anteriore); 2) schiacciare il manubrio verso faccia/collo perdendo tensione.',
              'Regola d\'oro gomito: inchiodato ai fianchi (può muoversi impercettibilmente ma mai fare da pendolo).'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/curl_manubri.jpg',
            label: 'Curl Manubri in Piedi — Vista Laterale, Gomiti Fermi & Busto Immobile'
          },
          {
            url: '/assets/exercises/curl_manubri_anatomia.jpg',
            label: 'Curl Manubri — Allungamento Quasi Completo & Chiusura verso le Spalle'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/EelRU2r8qbM',
        videoTitle: 'Curl con Manubri — Esecuzione & Chiusura Completa',
        illustrationKey: 'dumbbell_curl'
      },
      {
        id: 'g2_ex6',
        name: 'Curl Cavo',
        category: 'Bicipiti',
        targetMuscles: ['Bicipite Brachiale (Tensione Continua)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultWeightKg: '23',
        defaultRestSeconds: 60,
        gripType: 'Barra corta dritta (o sagomata / corda) al cavo basso; polsi dritti e forti (non piegati all\'indietro).',
        setupDescription: 'Carrucola nel punto più basso, un piccolo passo indietro (30–50 cm) per avere leggera tensione già a braccia distese senza far sbattere le piastre. Attenzione al senso della tirata: NON devi "tirare verso di te" come un rematore (quello lavora la schiena); i gomiti restano incollati ai fianchi e l\'avambraccio ruota verso l\'alto a piccolo arco verso petto alto/spalle.',
        executionSteps: [
          '1. PARTENZA: Braccia giù quasi distese con leggera tensione continua sul cavo (le piastre non sbattono). Busto dritto, piedi saldi e addome attivo.',
          '2. SALITA (Verso l\'alto, NON verso l\'ombelico): Gomiti incollati ai fianchi. Fai ruotare l\'avambraccio verso l\'alto disegnando un piccolo arco verso la parte alta del petto/spalle.',
          '3. CHIUSURA: Fermati un attimo prima che il cavo perda tensione o che il polso si pieghi all\'indietro; strizza bene il bicipite.',
          '4. DISCESA LENTA (2-3 sec): Accompagna giù controllato tenendo il busto fermo, fino a quasi distendere le braccia prima di ripartire.'
        ],
        keyTips: [
          'Differenza chiave in 2 secondi: se tiri "verso di te" portando indietro i gomiti verso addome/fianco (stile rematore) lavora la schiena. Nel Curl cavo i gomiti restano fermi ai fianchi e ruota solo l\'avambraccio su verso petto/spalle.',
          'Se ti viene da "tirare verso te" col busto, di solito il carico è un pelo alto o sei troppo vicino/lontano dalla carrucola.',
          'Polsi saldi (mai spezzati indietro) e discesa frenata di 2-3 secondi per sfruttare la tensione continua.'
        ],
        commonMistakes: [
          'Tirare la barra verso addome/ombelico portando i gomiti indietro (diventa un rematore per la schiena).',
          'Spingere i gomiti in avanti verso la carrucola o usare il busto per darsi slancio.',
          'Stare troppo attaccati alla macchina lasciando sbattere le piastre o perdere tensione in alto piegando il polso indietro.'
        ],
        detailedSections: [
          {
            title: 'Verso l\'Alto vs "Tiro Verso di Me" (Come Capire Subito)',
            items: [
              'Se tiri "verso di te" (tipo rematore): gomiti indietro e peso verso addome/fianco -> lavora la schiena.',
              'Nel Curl al cavo: gomiti incollati ai fianchi (fermi) e avambraccio che ruota su a piccolo arco verso petto alto/spalle.',
              '1. Partenza: braccia quasi distese, leggera tensione sul cavo. 2. Salita: verso l\'alto, non ombelico e gomiti non in avanti.',
              '3. Chiusura: stop prima che il cavo perda tensione o il polso ceda indietro. 4. Discesa: lenta, busto fermo.',
              'Tip: se ti viene da tirare col busto, abbassa leggermente il peso o regola il passo di distanza dalla carrucola.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/curl_cavo.jpg',
            label: 'Curl al Cavo Basso — Tensione Continua & Passo Indietro'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/CYtje2eDVbU',
        videoTitle: 'Curl al Cavo Basso — Guida Completa',
        illustrationKey: 'cable_curl'
      },
      {
        id: 'g2_ex7',
        name: 'Crunch Classico + Crunch Inverso',
        category: 'Addome',
        targetMuscles: ['Retto dell\'Addome (Superiore e Inferiore)', 'Flessori dell\'anca'],
        prescription: '10 + 12 (in Superset, 3 serie)',
        isSuperset: true,
        supersetNote: 'Esegui 10 Crunch (classici o con salita parziale), poi SUBITO 12 Crunch Inversi a terra. Riposa 60" tra le serie.',
        setsCount: 3,
        defaultReps: '10 + 12',
        defaultRestSeconds: 60,
        gripType: 'Mani alle tempie/nuca senza tirare il collo (o incrociate sul petto) per il Crunch; braccia distese e palmi a terra ai fianchi per il Crunch Inverso.',
        setupDescription: 'Tappetino a terra. I due esercizi si compensano perfettamente: il Crunch chiude dall\'alto (costole verso il bacino) e il Crunch Inverso chiude dal basso (bacino verso le costole, staccando poco il sedere), senza bisogno di esagerare col ROM.',
        executionSteps: [
          'PARTE 1 — CRUNCH CLASSICO (x10): Nel crunch vero la bassa schiena resta sempre incollata a terra: stacchi solo testa e spalle (15–20 cm) arrotolando il petto verso il bacino ("costole verso l\'ombelico"). Espira salendo, stringi forte in cima per 1 secondo e scendi piano senza crollare col collo.',
          'OPZIONE SALITA PARZIALE (30–35 cm / ~45°): Se vuoi un po\' di salita in più per sentirlo più completo insieme al crunch inverso, sali fino a mezzo busto MA fermati appena senti che la bassa schiena sta per staccarsi o che dai uno strappo con collo/anche. Mai fare sit-up totale fino alle ginocchia!',
          'PARTE 2 — CRUNCH INVERSO (x12): Schiena piatta a terra, palmi giù ai fianchi, ginocchia piegate. Espira, stringi l\'addome e porta le ginocchia al petto arrotolando il bacino verso l\'alto (stacca il sedere 5–10 cm). Ritorna giù più lento controllando la discesa senza inarcare la bassa schiena.'
        ],
        keyTips: [
          'Crunch = poco movimento, tanta contrazione (è il contrario di alzarsi fino alle ginocchia come un sit-up).',
          'Equilibrio perfetto: Crunch chiude dall\'alto (costole -> bacino), Crunch Inverso chiude dal basso (bacino -> costole).',
          'Espira mentre sali in entrambi gli esercizi, stringi forte un attimo in cima e non tirare mai il collo con le mani.'
        ],
        commonMistakes: [
          'Fare un sit-up completo fino alle ginocchia: oltre il crunch lavorano quasi solo i flessori dell\'anca dando fastidio alla bassa schiena.',
          'Tirare la testa con le mani forzando la cervicale o crollare giù di colpo col collo.',
          'Nel crunch inverso: darsi slancio/calci con le gambe o inarcare la zona lombare in discesa.'
        ],
        detailedSections: [
          {
            title: 'Crunch Classico vs Salita Parziale (NO Sit-Up Totale)',
            items: [
              'Crunch vero (massimo isolamento): bassa schiena SEMPRE incollata a terra, stacchi solo testa e spalle (15–20 cm) chiudendo le costole verso l\'ombelico.',
              'Salita parziale consentita (se non dà fastidio lombare): puoi arrivare a ~30–35 cm (circa 45°), ma fermati PRIMA che la bassa schiena si stacchi o che devi strappare con collo/anche.',
              'Perché NON salire fino alle ginocchia: quello è un sit-up, dove gli addominali smettono di accorciarsi e lavorano quasi solo i flessori dell\'anca.',
              'Respiro: butta fuori l\'aria mentre sali, stringi forte un attimo in cima, scendi piano senza crollare.'
            ]
          },
          {
            title: 'Equilibrio con il Crunch Inverso',
            items: [
              'Crunch (classico o parziale): chiude dall\'alto (costole verso il bacino).',
              'Crunch inverso: chiude dal basso (bacino verso le costole, staccando il sedere 5–10 cm).',
              'Insieme lavorano tutto il retto dell\'addome in modo completo senza esagerare con l\'escursione della schiena.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/crunch_salita_parziale.jpg',
            label: 'Parte 1 • Crunch con Salita Parziale (circa 45°, NO Sit-Up Totale)'
          },
          {
            url: '/assets/exercises/crunch_gambe_alzate.jpg',
            label: 'Variante Crunch Corto — Massima Isolazione Addome Alto (Lombare a Terra)'
          },
          {
            url: '/assets/exercises/crunch_inverso.jpg',
            label: 'Parte 2 • Crunch Inverso — Partenza, Bacino Alto (5–10 cm) & Discesa Lenta'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/Xyd_fa5zoEU',
        videoTitle: 'Standard Crunch & Reverse Crunch Form',
        illustrationKey: 'crunch_superset'
      },
      {
        id: 'g2_ex8',
        name: 'Plank',
        category: 'Addome',
        targetMuscles: ['Trasverso dell\'Addome', 'Retto Addominale', 'Quadrato dei lombi', 'Glutei'],
        prescription: '30"',
        isTimeBased: true,
        timeDurationSeconds: 30,
        setsCount: 1,
        defaultReps: '30 sec',
        defaultRestSeconds: 60,
        gripType: 'Appoggio su avambracci (o mani) e punte dei piedi, con i gomiti esattamente sotto le spalle.',
        setupDescription: 'Nel plank classico il corpo deve restare in una linea dritta e compatta dalle spalle ai talloni: né con i glutei sparati in alto a piramide, né lasciando cadere il bacino facendo cedere e inarcare la zona lombare. Glutei attivati e contratti, non molli e non alzati a picco.',
        executionSteps: [
          '1. Appoggio e allineamento: Appoggia avambracci (o mani) e punte dei piedi, con i gomiti sotto le spalle.',
          '2. Glutei contratti e chiusura del bacino: Stringi i glutei e porta leggermente in dentro l\'ombelico ("chiudendo" il bacino in leggera retroversione), formando una tavola dritta e rigida dalle spalle ai talloni.',
          '3. Spinta e tenuta pulita: Devi sentire una forte tenuta su addome e glutei e una spinta stabile sugli appoggi, con respiro fluido.',
          '4. Stop al momento giusto: Appena senti che la bassa schiena sta per cedere o che perdi la linea dritta, ferma la serie (vale molto di più fare 20–30 secondi perfetti che 1 minuto con la schiena che cede).'
        ],
        keyTips: [
          'Glutei contratti, non alzati in alto: stringerli tiene il bacino neutro evitando che la pancia cada in giù o che il sedere sporga indietro.',
          'Se inizi a sentire fastidio nella zona lombare, stringi di più glutei e addome e accorcia un po\' il tempo mantenendo la forma pulita.',
          'Meglio 20–30 secondi perfetti che 1 minuto con la schiena che cede.'
        ],
        commonMistakes: [
          'Lasciare cadere il bacino verso il pavimento: la zona lombare si inarca e senti tirare o schiacciare la bassa schiena.',
          'Alzare troppo i glutei a piramide: toglie tensione all\'addome e carica di più le spalle.',
          'Continuare la serie quando la bassa schiena ha ormai perso compattezza.'
        ],
        referenceImages: [
          {
            url: '/assets/exercises/plank.jpg',
            label: 'Plank — Linea Dritta, Glutei & Bacino Neutro'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/ASdvN_XEl_c',
        videoTitle: 'How to Hold a Perfect Plank',
        illustrationKey: 'plank'
      },
      {
        id: 'g2_ex9',
        name: 'Cardio Finale: Camminata in Salita',
        category: 'Cardio',
        targetMuscles: ['Cardiovascolare', 'Glutei', 'Femorali', 'Polpacci', 'Dispendio Calorico'],
        prescription: "40' Camminata (Pend. 12)",
        isTimeBased: true,
        timeDurationSeconds: 2400, // 40 min
        setsCount: 1,
        defaultReps: '40 min',
        weightNote: '40 min • Pendenza 12%',
        defaultRestSeconds: 0,
        gripType: 'Braccia libere con oscillazione naturale (evita di tenerti appeso ai corrimano).',
        setupDescription: '40 minuti di camminata su tapis roulant a Pendenza 12% e velocità costante sostenibile (es. 4.5–5.5 km/h) per concludere la giornata di dorso e bicipiti con ottimo consumo calorico.',
        executionSteps: [
          '1. Imposta la Pendenza al 12% e regola una velocità fluida e gestibile per 40 minuti continui.',
          '2. Cammina con appoggio completo del piede e oscillazione naturale delle braccia, senza reggerti alle maniglie.',
          '3. Mantieni un respiro regolare fino al termine dei 40 minuti.'
        ],
        keyTips: [
          'Ottima chiusura aerobica a basso impatto dopo dorso, bicipiti e core.',
          'Se senti i polpacci stanchi nei primi minuti, regola leggermente la velocità tenendo fissa la Pendenza 12%.'
        ],
        commonMistakes: [
          'Appoggiarsi con tutto il peso alle maniglie annullando lo sforzo della salita.',
          'Impostare una velocità troppo alta che ti costringe a fermarti prima dei 40 minuti.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Camminata in Salita Tapis Roulant — Pendenza 12',
        illustrationKey: 'treadmill'
      }
    ]
  },
  {
    id: 3,
    dayName: 'Venerdì',
    dayNumber: 5,
    title: 'Giorno 3: Gambe, Glutei & Polpacci',
    subtitle: 'Quadricipiti, Ischiocrurali, Glutei & Camminata Finale',
    estimatedDuration: '95 - 105 min',
    accentColor: '#10b981',
    exercises: [
      {
        id: 'g3_ex1',
        name: 'Riscaldamento: Tapis Roulant',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe e Glutei', 'Mobilità bacino e caviglie'],
        prescription: "5' Tapis Roulant (Pend. 2)",
        isTimeBased: true,
        timeDurationSeconds: 300, // 5 min
        setsCount: 1,
        defaultReps: '5 min',
        weightNote: '5 min • Pendenza 2 graduale',
        defaultRestSeconds: 60,
        gripType: 'Nessuna / Braccia libere',
        setupDescription: '5 minuti di camminata su tapis roulant portando gradualmente la pendenza fino al 2% per irrorare quadricipiti, femorali, glutei e polpacci senza affaticarli prima dei pesi.',
        executionSteps: [
          '1. Inizia in piano (pendenza 0-1%) nel primo minuto a passo scioglievole.',
          '2. Sali gradualmente fino al 2% di pendenza entro il 2°-3° minuto.',
          '3. Completa i 5 minuti con passi decisi e appoggio pieno della pianta del piede.'
        ],
        keyTips: [
          '5 minuti con pendenza 2 graduale preparano ginocchia, caviglie e anche prima di Leg Press e Affondi.',
          'Non stancarti nel riscaldamento: conserva energia per i carichi sulle gambe.'
        ],
        commonMistakes: [
          'Tenersi saldamente al monitor alterando la postura.',
          'Fare un riscaldamento troppo lungo o intenso prima dell\'allenamento gambe.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Leg Day Warmup Treadmill',
        illustrationKey: 'treadmill'
      },
      {
        id: 'g3_ex2',
        name: 'Leg Press',
        category: 'Gambe',
        targetMuscles: ['Quadricipiti', 'Glutei', 'Femorali', 'Adduttori'],
        prescription: '3x8',
        setsCount: 3,
        defaultReps: 8,
        defaultRestSeconds: 90,
        gripType: 'Mani salde sulle maniglie laterali per ancorare bacino e glutei allo schienale.',
        setupDescription: 'La posizione migliore in assoluto da cui partire e da tenere come base è la n. 1 STANDARD (CENTRO PEDANA): appoggia i piedi al centro esatto della pedana, alla larghezza delle spalle, con punte ruotate leggermente verso l\'esterno (~10-15°). Schiena e glutei sempre completamente incollati al sedile.',
        executionSteps: [
          '1. Posizione Standard (n. 1 — Centro Pedana): Appoggia i piedi al centro esatto della pedana alla larghezza delle spalle e ruota le punte di 10-15° verso l\'esterno seguendo la naturale apertura delle ginocchia.',
          '2. Discesa controllata (~90°): Sblocca le sicure e scendi controllato inspirando finché le cosce raggiungono circa 90° (senza mai staccare glutei e zona lombare dallo schienale).',
          '3. Spinta su tutta la pianta: Espira e spingi mantenendo tutta la pianta del piede incollata alla pedana, concentrando la pressione sul tallone e sul centro del piede (mai sulle punte).',
          '4. Ginocchia morbide in cima: Fermati un attimo prima di bloccare a scatto le ginocchia per proteggere l\'articolazione e mantenere tensione costante.'
        ],
        keyTips: [
          'Posizione n. 1 Standard (Centro Pedana): è la scelta ideale perché offre lavoro equilibrato su quadricipiti e glutei, massima sicurezza per ginocchia/caviglie e spinta stabile su tutta la pianta.',
          'Varianti specializzate solo per obiettivi specifici: n. 2 (Piedi Alti) per dare priorità a glutei/femorali o ridurre la pressione sulla rotula; n. 4 (Piedi Larghi / Sumo) per interno coscia (adduttori) e glutei.',
          'Concentra sempre la spinta su tallone e centro del piede tenendo i talloni al 100% incollati alla pedana.'
        ],
        commonMistakes: [
          '⚠️ Attenzione alla n. 3 (Piedi Bassi): sposta il carico sui quadricipiti ma richiede molta mobilità di caviglia; scendendo troppo i talloni rischiano di staccarsi generando forte stress sulle ginocchia.',
          'Staccare glutei e zona lombare dal sedile a fine discesa ("butt wink") o chiudere le ginocchia verso l\'interno.',
          'Spingere sulle punte dei piedi o bloccare completamente le ginocchia in estensione.'
        ],
        detailedSections: [
          {
            title: 'Perché scegliere la n. 1 STANDARD (Centro Pedana)',
            items: [
              'Lavoro completo ed equilibrato: coinvolge quadricipiti e glutei in modo bilanciato senza sovraccaricare un solo distretto.',
              'Massima sicurezza articolare: ginocchio e caviglia si muovono lungo la traiettoria più naturale.',
              'Stabilità ottimale: piedi a larghezza spalle al centro garantiscono la base più solida per spingere forte su tutta la pianta.'
            ]
          },
          {
            title: 'Quando usare le altre varianti (Obiettivi Specifici)',
            items: [
              'n. 2 PIEDI ALTI (Bordo Superiore): per dare priorità a glutei e femorali o ridurre la pressione sulla rotula in caso di fastidio alle ginocchia.',
              'n. 4 PIEDI LARGI / SUMO: per concentrarsi sull\'interno coscia (adduttori) e sui glutei.',
              '⚠️ Attenzione alla n. 3 PIEDI BASSI: più rischiosa perché richiede tanta mobilità di caviglia; se i talloni si alzano, stressi molto le ginocchia.'
            ]
          },
          {
            title: 'Setup pratico in 3 mosse per il tuo allenamento',
            items: [
              '1. Piedi al centro esatto della pedana, alla larghezza delle spalle.',
              '2. Punte leggermente ruotate verso l\'esterno (~10-15°) seguendo le ginocchia.',
              '3. Tutta la pianta incollata: pressione su tallone e centro del piede, mai solo sulle punte.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/leg_press_1.jpg',
            label: 'Leg Press a 45° — Partenza & Discesa Controllata (90°)'
          },
          {
            url: '/assets/exercises/leg_press_2.jpg',
            label: 'Posizione dei Piedi — Le 4 Varianti sulla Pedana'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/bt1MdHmpFBk',
        videoTitle: 'Leg Press — Posizione Piedi & Esecuzione Corretta',
        illustrationKey: 'leg_press'
      },
      {
        id: 'g3_ex3',
        name: 'Leg Extension',
        category: 'Gambe',
        targetMuscles: ['Quadricipiti (Retto Femorale e Vasti)'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultRestSeconds: 75,
        gripType: 'Mani ben salde sulle maniglie laterali tirando verso il basso e verso l\'interno per ancorare glutei e bacino.',
        setupDescription: 'Quando vuoi spingere carichi alti alla Leg Extension, il segreto non è "strappare" il peso con slanci, ma bloccare il corpo alla macchina così tutta la forza va nei quadricipiti senza far lavorare l\'articolazione a vuoto o sovraccaricare la bassa schiena. Schienale a 100-110°, ginocchio allineato al perno rotante e rullo basso appena sopra la caviglia.',
        executionSteps: [
          '1. Setup & Allineamento: Centro del ginocchio in linea esatta con il perno rotante della macchina; rullo sulla parte bassa della tibia appena sopra la caviglia (mai su collo del piede o dita). Schienale intorno a 100-110° con lombare, scapole e glutei incollati.',
          '2. Ancoraggio & Pre-tensione: Afferra le maniglie e tirati verso il basso/interno per bloccare il bacino al sedile. Appoggia leggermente gli stinchi sul rullo creando 2-3 secondi di pre-tensione prima di partire.',
          '3. Spinta pulita (senza slanci): Espira ed estendi le gambe con forza controllata senza strappare il peso né staccare il sedere. Arriva a estensione completa senza "sbattere" l\'articolazione a fine corsa.',
          '4. Discesa controllata: Inspira e scendi lentamente (almeno 2 secondi) sentendo i quadricipiti trattenere il carico fino al ritorno completo.'
        ],
        keyTips: [
          'La tibia è una leva passiva, la spinta reale nasce dal quadricipite: tieni il piede neutro o leggermente a martello e non calciare di scatto.',
          'Trucco delle maniglie per carichi pesanti: tira con le braccia verso il basso/interno creando contropressione che incolla glutei e schiena al sedile.',
          'Fai sempre 1-2 serie di riscaldamento leggero prima di caricare pesante per lubrificare il ginocchio e sentire la linea di forza.'
        ],
        commonMistakes: [
          'Perno del ginocchio disallineato o schienale troppo avanti/indietro: con peso alto crea subito fastidio o tensione anomala dentro il ginocchio.',
          'Sollevare i glutei o piegare il busto in avanti per aiutarsi col peso (carica la bassa schiena e riduce la leva del quadricipite).',
          'Strappare alla partenza o lasciare cadere il pacco pesi in discesa invece di controllare 2 secondi l\'eccentrica.'
        ],
        detailedSections: [
          {
            title: '1. Setup & Ancoraggio per Carichi Alti',
            items: [
              'Perno del ginocchio allineato: il centro del ginocchio deve coincidere col perno rotante (retro del ginocchio a filo sedile, ~2 dita di spazio).',
              'Rullo sulla parte bassa della tibia: appena sopra la caviglia, MAI sul collo del piede o sulle dita.',
              'Ancoraggio con le mani: afferra le maniglie laterali e tirati leggermente verso il basso/interno per inchiodare glutei e bacino al sedile.',
              'Piede neutro o leggermente a martello: evita di puntare o iperestendere il piede.'
            ]
          },
          {
            title: '2. Trucchi per Spingere il Massimo Peso in Sicurezza',
            items: [
              'Parti controllato, niente slancio iniziale: non strappare il carico.',
              'Respirazione: espira spingendo verso l\'alto, inspira controllando la discesa.',
              'Controlla sempre la discesa (almeno 2 secondi): è fondamentale per proteggere le ginocchia e stimolare il muscolo.',
              'Estensione completa e pulita: arriva in cima ma senza "sbattere" le ginocchia a fine corsa.',
              'Riscaldamento mirato: 1-2 serie leggere prima di spingere carichi alti.'
            ]
          },
          {
            title: '3. Perché la Tibia non fa da Leva & Posizione Schiena (100°-110°)',
            items: [
              'La tibia trasferisce solo il movimento: la forza nasce nel quadricipite. Pre-tendi gli stinchi contro il rullo per 2-3 sec prima di iniziare la prima rep.',
              'Inclinazione schienale ideale 100-110° (leggermente reclinato): troppo steso perdi stabilità, troppo verticale comprimi l\'anca.',
              'Zona lombare, scapole e glutei completamente incollati: mai sollevare il sedere né piegarsi in avanti sotto carico.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/leg_extension.jpg',
            label: 'Leg Extension — Perno Ginocchio, Rullo Basso, Schienale & Blocco Bacino'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/bt1MdHmpFBk',
        videoTitle: 'Leg Extension — Setup & Tecnica Carichi Alti',
        illustrationKey: 'leg_extension'
      },
      {
        id: 'g3_ex4',
        name: 'Leg Curl',
        category: 'Gambe',
        targetMuscles: ['Ischiocrurali (Bicipite Femorale, Semitendinoso, Semimembranoso)', 'Gastrocnemio (assistente)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 75,
        gripType: 'Mani salde sulle impugnature laterali o anteriori per bloccare il busto; cuscino fermacosce stretto sopra il ginocchio.',
        setupDescription: 'Seated Leg Curl (da seduto): siediti con schiena ben aderente allo schienale e ginocchia allineate con il perno rotante della macchina. Blocca il cuscinetto fermacosce sopra le ginocchia (non sulla rotula) e posiziona il rullo posteriore dietro la parte bassa delle caviglie / tendine d\'Achille.',
        executionSteps: [
          '1. Setup & Ancoraggio: Schiena aderente, ginocchio in linea con il perno rotante, cuscinetto cosce sopra il ginocchio (non sulla rotula) e rullo dietro la caviglia/Achille. Afferra le maniglie, attiva addome e glutei.',
          '2. Fase concentrica (Flessione): Espira e fletti le ginocchia tirando i talloni verso il basso e indietro sotto il sedile (piede a martello / neutro).',
          '3. Contrazione di picco (1 sec): A fine corsa spremi forte i femorali mantenendo bacino incollato e busto fermo.',
          '4. Fase eccentrica controllata (2-3 sec): Inspira e torna lentamente alla posizione iniziale estendendo quasi completamente le gambe senza far sbattere i pesi e senza iperestendere il ginocchio.'
        ],
        keyTips: [
          'Pensa a "tirare i talloni indietro e sotto il sedile", non semplicemente a piegare le gambe.',
          'Tieni la caviglia neutra o leggermente a martello: aiuta a concentrare il lavoro sui femorali limitando i crampi ai polpacci.',
          'Blocca bene il cuscino fermacosce e il bacino prima di partire: se ti alzi dal sedile, stai usando troppo peso.'
        ],
        commonMistakes: [
          'Posizionare il rullo sopra la tibia o troppo in alto sul polpaccio, oppure lasciare che il sedere si sollevi durante la spinta.',
          'Far rimbalzare il carico in cima tornando subito su con uno scatto.',
          'Iperestendere di colpo le ginocchia a fine discesa facendo toccare rumorosamente il pacco pesi.'
        ],
        detailedSections: [
          {
            title: 'Esecuzione Passo Passo (Seated Leg Curl)',
            items: [
              'Setup: schienale aderente, ginocchia in linea col perno, fermacosce sopra il ginocchio (mai sulla rotula) e rullo dietro caviglia / Achille.',
              'Trazione: impugna le maniglie, attiva core e glutei e tira i talloni in basso e indietro sotto il sedile.',
              'Contrazione & Ritorno: spremi 1 secondo in basso, poi controlla la risalita in 2-3 secondi fermandoti poco prima del blocco totale.'
            ]
          },
          {
            title: 'Trucchi, Accortezze & Muscoli Coinvolti',
            items: [
              'Muscoli principali: Ischiocrurali / Femorali (bicipite femorale, semitendinoso, semimembranoso).',
              'Secondari e stabilizzatori: Polpacci (gastrocnemio assiste la flessione) + Core e Glutei statici per bloccare bacino e busto.',
              'Trucco caviglia: piede neutro o leggermente a martello per evitare crampi al polpaccio e isolare meglio i femorali.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/leg_curl_1.jpg',
            label: 'Seated Leg Curl — Traiettoria & Posizionamento Rulli'
          },
          {
            url: '/assets/exercises/leg_curl_2.jpg',
            label: 'Seated Leg Curl — Muscoli Coinvolti (Femorali & Polpacci)'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/Om95-_CEhQA',
        videoTitle: 'Seated Leg Curl — Esecuzione Corretta',
        illustrationKey: 'leg_curl'
      },
      {
        id: 'g3_ex5',
        name: 'Affondi con Manubri',
        category: 'Gambe',
        targetMuscles: ['Quadricipiti', 'Glutei', 'Femorali e Adduttori', 'Core e Avambracci (Presa)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 90,
        gripType: 'Due manubri lungo i fianchi con presa neutra salda, spalle aperte e braccia tese ma rilassate.',
        setupDescription: 'Consiglio esecuzione: meglio fare prima tutte le ripetizioni con una gamba, riposare 10-15 secondi per riprendere fiato e poi fare l\'altra gamba (massima tensione continua, pulizia tecnica e stabilità). In piedi dritto con manubri lungo i fianchi, petto aperto e piedi alla larghezza delle anche (su due binari, non allineati su una fune).',
        executionSteps: [
          '1. Partenza stabile: In piedi dritto, petto aperto, spalle basse, piedi alla larghezza delle anche su due binari paralleli (non uno dietro l\'altro in linea retta).',
          '2. Passo lungo in avanti: Fai un passo ampio e deciso in avanti appoggiando bene tutta la pianta del piede.',
          '3. Discesa controllata (~90°): Piega entrambe le ginocchia portando il ginocchio posteriore verso il pavimento senza sbatterlo. Il ginocchio anteriore resta in linea con caviglia e punta (senza cedere all\'interno).',
          '4. Spinta dal tallone/pianta: Spingi forte con tutto il piede anteriore (tallone e centro piede) per tornare su, contraendo quadricipite e gluteo davanti. Completa tutte le reps di una gamba, breve pausa e poi l\'altra.'
        ],
        keyTips: [
          'Prima una gamba poi l\'altra (con 10-15 sec di respiro tra i lati) mantiene maggiore tensione sul muscolo e migliore equilibrio rispetto agli alternati.',
          'Passo lungo e stabile: evita passi corti che spostano troppo stress sul ginocchio anteriore.',
          'Core attivo e sguardo fisso davanti a te per tenere il busto verticale e stabile senza dondolare coi manubri.'
        ],
        commonMistakes: [
          'Fare un passo troppo corto o mettere i piedi su una sola linea stretta ("camminata sul filo"), perdendo equilibrio.',
          'Far collassare il ginocchio anteriore verso l\'interno o sbattere il ginocchio posteriore sul pavimento per risalire di rimbalzo.',
          'Inclinare troppo il busto in avanti anziché scendere verticalmente tra le due gambe.'
        ],
        detailedSections: [
          {
            title: 'Prima una Gamba poi l\'Altra vs Alternati',
            items: [
              'Consigliato (un lato per volta): fai tutte le 12 ripetizioni con una gamba, riposa 10-15 secondi per riprendere fiato e poi esegui l\'altra gamba.',
              'Vantaggi: maggiore tensione continua su quadricipite e gluteo, migliore stabilità di passo e tecnica più pulita dalla prima all\'ultima ripetizione.',
              'Alternati: restano comunque una buona opzione cardio-metabolica, ma spezzano un po\' l\'affaticamento continuo sul singolo arto.'
            ]
          },
          {
            title: 'Trucchi, Accortezze & Muscoli Coinvolti',
            items: [
              'Larghezza bacino: immagina di camminare su due binari paralleli, mai su una fune.',
              'Spinta decisa: premi con tutta la pianta (tallone + centro piede) del piede davanti contraendo forte gluteo e quadricipite in risalita.',
              'Muscoli coinvolti: Quadricipiti e Glutei (principali), Femorali e Adduttori (assistenza e stabilità), Core e Presa/Avambracci (tenuta manubri).'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/affondi_manubri.jpg',
            label: 'Affondi con Manubri — Partenza, Passo Lungo & Allineamento Ginocchio'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5Jjr2CCrVZA',
        videoTitle: 'Affondi con Manubri — Tecnica & Equilibrio',
        illustrationKey: 'lunges'
      },
      {
        id: 'g3_ex6',
        name: 'Squat Sumo con Manubrio',
        category: 'Gambe',
        targetMuscles: ['Adduttori (Interno Coscia)', 'Glutei', 'Quadricipiti', 'Femorali e Core'],
        prescription: '3x15',
        setsCount: 3,
        defaultReps: 15,
        defaultRestSeconds: 75,
        gripType: 'Manubrio tenuto al petto in verticale con entrambe le mani "a coppa" sotto la testa superiore (palmi verso l\'alto), gomiti chiusi verso il basso.',
        setupDescription: 'Variante con manubrio al petto: permette di tenere il busto molto più verticale e controllato rispetto al manubrio sospeso tra le gambe. Piedi ben più larghi delle spalle con punte ruotate a 30-45° verso l\'esterno, manubrio incollato al petto, addome contratto e schiena neutra.',
        executionSteps: [
          '1. Apertura & Presa a coppa: Piedi ampi oltre la larghezza delle spalle con punte a 30-45° verso l\'esterno. Tieni il manubrio fermo e attaccato al petto con entrambe le mani "a coppa" sotto il disco superiore e gomiti rivolti in basso.',
          '2. Accosciata controllata (~2 sec): Spingi le ginocchia verso l\'esterno seguendo la linea delle punte e scendi con il bacino dritto "tra le gambe", mantenendo il busto più verticale possibile e la schiena neutra.',
          '3. Profondità pulita: Scendi almeno fino a cosce parallele al pavimento (o finché la mobilità mantiene talloni a terra e lombare neutra senza arrotondare).',
          '4. Risalita & Chiusura: Spingi forte su tutto il piede e sui talloni per risalire, stringendo glutei e adduttori in cima senza bloccare bruscamente le ginocchia.'
        ],
        keyTips: [
          'Tieni il manubrio incollato al petto: se lo lasci allontanare in avanti, ti sbilanci e carichi inutilmente la bassa schiena.',
          'Posizionare le mani sotto la testa superiore del manubrio ("a coppa", palmi in su) evita che avambracci e polsi si stanchino prima delle gambe.',
          'Ginocchia sempre spinte verso l\'esterno lungo le punte dei piedi in discesa e in risalita.'
        ],
        commonMistakes: [
          'Arrotondare la bassa schiena in buca ("butt wink"): se inizi a curvare la lombare, fermati un centimetro prima.',
          'Lasciar cedere le ginocchia verso l\'interno durante la risalita.',
          'Allontanare il manubrio dal petto piegando il busto in avanti come un inchino.'
        ],
        detailedSections: [
          {
            title: 'Vantaggi della Presa a Coppa al Petto',
            items: [
              'Busto più verticale: tiene il baricentro centrato riducendo lo stress sulla zona lombare rispetto alla presa bassa tra le gambe.',
              'Presa comoda per polsi e avambracci: reggendo il manubrio sotto la testa superiore a coppa puoi concentrarti al 100% su gambe e glutei.',
              'Controllo ottimale: discesa fluida (~2 secondi) e spinta decisa dal pavimento.'
            ]
          },
          {
            title: 'Trucchi & Muscoli che Lavorano',
            items: [
              'Muscoli principali: Adduttori (interno coscia molto sollecitato dall\'apertura ampia) e Glutei (massimo lavoro in buca e chiusura).',
              'Secondari: Quadricipiti (estensione ginocchio), Femorali e Core (tenuta busto verticale e schiena neutra).',
              'Accortezza chiave: niente "butt wink" in basso e manubrio sempre aderente allo sterno.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/squat_sumo.jpg',
            label: 'Squat Sumo con Manubrio — Presa al Petto, Apertura 30-45° & Busto Dritto'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/9ZuDXYJ6B0c',
        videoTitle: 'Sumo Goblet Squat Tutorial',
        illustrationKey: 'sumo_squat'
      },
      {
        id: 'g3_ex7',
        name: 'Calf alla Macchina Squat',
        category: 'Polpacci',
        targetMuscles: ['Gastrocnemio (Capo principale)', 'Soleo (In profondità)', 'Stabili di Caviglia & Piede'],
        prescription: '4x15',
        setsCount: 4,
        defaultReps: 15,
        defaultRestSeconds: 60,
        gripType: 'Spalle ben salde sotto le imbottiture e mani sulle maniglie; solo gli avampiedi appoggiati sul bordo del gradino.',
        setupDescription: 'Posiziona solo gli avampiedi (circa 1/3 anteriore del piede) sul bordo della pedana/rialzo, lasciando arco plantare e talloni completamente liberi nel vuoto a mezz\'aria. Ginocchia quasi completamente distese ma leggermente sbloccate (non iperestese, né piegate a squat), busto dritto con addome e glutei attivi.',
        executionSteps: [
          '1. Setup sul bordo: Appoggia solo l\'avampiede sul rialzo con entrambi i talloni completamente sospesi nel vuoto a mezz\'aria. Spalle stabili sotto i cuscini, schiena dritta e ginocchia quasi tese ma sbloccate.',
          '2. Discesa & Allungamento (~2 sec): Fai scendere lentamente i talloni verso il basso sotto il livello del gradino fino a sentire un allungamento pieno di polpaccio e tendine d\'Achille (senza dolore acuto).',
          '3. Stop anti-rimbalzo: Fermati 1 istante in basso nel vuoto (zero rimbalzi!) così non usi l\'elasticità del tendine d\'Achille.',
          '4. Spinta massima in alto: Spingi forte sugli avampiedi salendo più in alto possibile sulle punte e mantieni 1 secondo di contrazione piena in cima prima di ridiscendere.'
        ],
        keyTips: [
          'I talloni restano nel vuoto a mezz\'aria per tutta la serie: né in basso né in alto devono appoggiarsi sulla pedana.',
          'Niente rimbalzi in basso! Una brevissima pausa in allungamento obbliga il gastrocnemio a generare tutta la forza.',
          'Tieni le ginocchia ferme e il busto stabile: deve muoversi quasi esclusivamente l\'articolazione della caviglia.'
        ],
        commonMistakes: [
          'Mettere i piedi troppo avanti sulla pedana (blocca la discesa dei talloni) o troppo in punta (rischio scivolamento).',
          'Rimbalzare velocemente su e giù sfruttando il tendine d\'Achille invece del muscolo.',
          'Piegare le ginocchia o oscillare con spalle e busto per aiutarsi a sollevare il peso.'
        ],
        detailedSections: [
          {
            title: 'Posizione Piede & Esecuzione Pulita',
            items: [
              'Avampiede sul bordo (~1/3 del piede): arco plantare e tallone restano sempre sospesi nel vuoto a mezz\'aria.',
              'Ginocchia sbloccate (quasi distese): evita sia di iperestenderle a blocco che di piegarle come uno squat.',
              'Ritmo ideale: ~2 secondi in discesa lenta sotto il gradino -> breve pausa senza rimbalzo -> salita esplosiva e 1 sec di picco sulle punte.'
            ]
          },
          {
            title: 'Trucchi & Muscoli che Lavorano',
            items: [
              'Gastrocnemio: è il muscolo principale che dà volume e forma al polpaccio lavorando a ginocchio quasi esteso.',
              'Soleo: lavora in profondità sotto il gastrocnemio supportando la spinta completa sulle punte.',
              'Stabilità: mantieni spalle ferme, addome attivo e caviglie controllate senza dondolare.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/calf_squat_machine.jpg',
            label: 'Calf alla Macchina — Avampiedi sul Bordo & Talloni a Mezz\'aria'
          }
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/gwLzBJYoWlI',
        videoTitle: 'Standing Calf Raise Proper Technique',
        illustrationKey: 'calf_machine'
      },
      {
        id: 'g3_ex8',
        name: 'Cardio Finale: Camminata in Salita',
        category: 'Cardio',
        targetMuscles: ['Cardiovascolare', 'Glutei', 'Femorali', 'Polpacci', 'Dispendio Calorico'],
        prescription: "40' Camminata (Pend. 12)",
        isTimeBased: true,
        timeDurationSeconds: 2400, // 40 min
        setsCount: 1,
        defaultReps: '40 min',
        weightNote: '40 min • Pendenza 12%',
        defaultRestSeconds: 0,
        gripType: 'Braccia libere con oscillazione naturale (niente mani fisse sui corrimano).',
        setupDescription: '40 minuti di camminata su tapis roulant con Pendenza 12% a velocità costante e gestibile dopo l\'allenamento gambe per massimo dispendio calorico a zero impatto articolare.',
        executionSteps: [
          '1. Imposta la Pendenza al 12% scegliendo una velocità sostenibile dopo gli esercizi gambe (es. 4.0–5.0 km/h).',
          '2. Mantieni passo regolare su tutta la pianta senza appoggiarti ai corrimano.',
          '3. Completa tutti i 40 minuti mantenendo respiro fluido e postura stabile.'
        ],
        keyTips: [
          'Dopo la giornata gambe, tieni una velocità comoda lasciando la Pendenza al 12%: così completi i 40 minuti senza sovraccaricare le ginocchia.',
          'Idratati a piccoli sorsi durante o subito dopo la camminata.'
        ],
        commonMistakes: [
          'Partire a velocità troppo alta con le gambe già stanche da Press e Affondi.',
          'Appendersi alle maniglie davanti piegando la schiena.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Camminata in Salita Tapis Roulant — Pendenza 12',
        illustrationKey: 'treadmill'
      }
    ]
  }
];

export function getTodayWorkoutDayId(): DayOfWeekId {
  const day = new Date().getDay(); // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
  if (day === 1) return 1; // Lunedì
  if (day === 3) return 2; // Mercoledì
  if (day === 5) return 3; // Venerdì
  // If today is a rest day (Tuesday, Thursday, Saturday, Sunday), default to closest or Monday
  if (day === 2) return 2; // Martedì -> prossimo è Mercoledì
  if (day === 4) return 3; // Giovedì -> prossimo è Venerdì
  return 1; // Sabato/Domenica/Altro -> prossimo è Lunedì
}

export function isActualWorkoutDay(): { isWorkoutDay: boolean; dayName: string; workoutDayId?: DayOfWeekId } {
  const day = new Date().getDay();
  const dayNames = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
  const currentDayName = dayNames[day];
  
  if (day === 1) return { isWorkoutDay: true, dayName: currentDayName, workoutDayId: 1 };
  if (day === 3) return { isWorkoutDay: true, dayName: currentDayName, workoutDayId: 2 };
  if (day === 5) return { isWorkoutDay: true, dayName: currentDayName, workoutDayId: 3 };

  return { isWorkoutDay: false, dayName: currentDayName };
}
