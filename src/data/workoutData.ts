import { WorkoutDay, DayOfWeekId } from '../types/workout';

export const WORKOUT_DAYS: WorkoutDay[] = [
  {
    id: 1,
    dayName: 'Lunedì',
    dayNumber: 1,
    title: 'Giorno 1: Push, Spalle & Core',
    subtitle: 'Petto, Deltoidi, Tricipiti, Addome & Cardio',
    estimatedDuration: '65 - 75 min',
    accentColor: '#ef4444',
    exercises: [
      {
        id: 'g1_ex1',
        name: 'Riscaldamento: Tapis Roulant (Tapiluran)',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Mobilità generale'],
        prescription: "10:30 Tapis Roulant",
        isTimeBased: true,
        timeDurationSeconds: 630, // 10 min 30 sec
        setsCount: 1,
        defaultReps: '10:30 min',
        weightNote: '10 min • Pendenza 4 • Vel. 8.5 (Resistenza 7:30, poi rallenta e riparte fino a 10:30)',
        defaultRestSeconds: 60,
        gripType: 'Nessuna / Appoggio leggero sui corrimano se necessario',
        setupDescription: '10 minuti con pendenza 4 e velocità 8.5 km/h. Fine resistenza a 7:30 per ora, poi leggero rallentamento e ripartenza fino a 10:30 minuti.',
        executionSteps: [
          'Sali sul tapis roulant, imposta Pendenza 4 e Velocità 8.5 km/h per i primi 10 minuti.',
          'Mantieni la resistenza costante fino al minuto 7:30.',
          'Al minuto 7:30 rallenta leggermente il passo per rifiatare brevemente.',
          'Riparti e completa la sessione continuando fino al minuto 10:30.'
        ],
        keyTips: ['Pendenza 4 e velocità 8.5: riscaldamento attivo ed efficace.', 'Gestisci il rallentamento a 7:30 e riparti deciso fino a 10:30.'],
        commonMistakes: ['Iniziare subito a correre a freddo.', 'Busto inclinato in avanti a guardare lo smartphone.', 'Passo troppo lungo che batte sul tallone.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/5UMCR8-hQJk',
        videoTitle: 'Tutorial Riscaldamento Tapis Roulant',
        illustrationKey: 'treadmill'
      },
      {
        id: 'g1_ex2',
        name: 'Chest Press',
        category: 'Petto',
        targetMuscles: ['Gran Pettorale', 'Deltoide Anteriore', 'Tricipiti'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultRestSeconds: 90,
        gripType: 'Presa prona salda con pollici avvolgenti. Impugnatura all\'altezza della parte media/bassa del petto.',
        setupDescription: 'Regola l\'altezza del sedile in modo che le impugnature orizzontali si trovino a livello della linea dei capezzoli. Schiena, glutei e nuca ben appoggiati allo schienale.',
        executionSteps: [
          'Adotta l\'assetto: deprimi e adduci le scapole ("spalle lontane dalle orecchie e schiena compatta").',
          'Afferra le maniglie con i polsi dritti (non iperestesi all\'indietro).',
          'Spingi in avanti espirando, focalizzandoti sulla spinta con i pettorali senza staccare le spalle dallo schienale.',
          'Fermati poco prima del blocco articolare completo dei gomiti.',
          'Controlla la fase eccentrica (discesa di 2-3 secondi) inspirando, sentendo il petto che si apre prima di ripartire.'
        ],
        keyTips: ['Mantieni sempre il petto "in fuori" (petto aperto).', 'Non lasciare che i gomiti salgano sopra l\'altezza delle spalle (angolo di circa 45-60° col busto).'],
        commonMistakes: ['Far scattare le spalle in avanti al massimo della spinta.', 'Polsi piegati che subiscono il peso.', 'Rimbalzo del pacco pesi a fine corsa.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/sqOw2Y68ecY',
        videoTitle: 'Chest Press Machine Form & Tutorial',
        illustrationKey: 'chest_press'
      },
      {
        id: 'g1_ex3',
        name: 'Pec Fly (Pectoral Machine)',
        category: 'Petto',
        targetMuscles: ['Pettorale (fasci sternocostali)', 'Deltoide Anteriore (stabilizzatore)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 75,
        gripType: 'Presa neutra o appoggio avambracci sui cuscinetti (gomiti all\'altezza della metà del torace).',
        setupDescription: 'Regola il sedile per avere i gomiti e le mani alla stessa altezza del centro del petto. Piedi piantati a terra per massimizzare la stabilità.',
        executionSteps: [
          'Siediti con schiena aderente e scapole addotte.',
          'Con i gomiti leggermente flessi (e angolo fisso durante tutto il movimento), chiudi le braccia davanti a te.',
          'Nel punto di massima chiusura, contrai volontariamente il petto per 1 secondo pieno ("squeeze").',
          'Apri lentamente e con controllo, fermandoti quando senti un buon allungamento del pettorale senza stressare la capsula della spalla.'
        ],
        keyTips: ['Immagina di abbracciare una grande botte o un albero.', 'Il movimento parte dal petto, non dalle mani o dalle spalle.'],
        commonMistakes: ['Piegare ed estendere i gomiti trasformando l\'esercizio in una distensione.', 'Iper-allungare le braccia all\'indietro rischiando traumi alla cuffia dei rotatori.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/eGjt4lkGeZ4',
        videoTitle: 'Pec Fly Machine Esecuzione Perfetta',
        illustrationKey: 'pec_fly'
      },
      {
        id: 'g1_ex4',
        name: 'Shoulder Press',
        category: 'Spalle',
        targetMuscles: ['Deltoide Anteriore', 'Deltoide Laterale', 'Tricipiti', 'Trapezio superiore'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultRestSeconds: 90,
        gripType: 'Presa prona o semi-neutra, poco più larga della larghezza spalle. Polsi allineati con gli avambracci.',
        setupDescription: 'Regola il sedile in modo che le maniglie partano approssimativamente all\'altezza delle orecchie o della parte alta del mento.',
        executionSteps: [
          'Addome contratto e schiena aderente allo schienale.',
          'Spingi verso l\'alto espirando fino a distendere le braccia quasi completamente sopra la testa.',
          'Non serrare i gomiti violentemente.',
          'Ritorna lentamente in basso inspirando, arrivando all\'altezza degli occhi/orecchie prima della ripetizione successiva.'
        ],
        keyTips: ['Mantieni i gomiti leggermente proiettati in avanti rispetto al piano frontale (piano scapolare a 30°).', 'Non inarcare eccessivamente la zona lombare.'],
        commonMistakes: ['Spingere con la testa in avanti.', 'Inarcare la schiena staccando la zona lombare.', 'Gomiti troppo aperti verso l\'esterno a 90°.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/WvLMauqrnK8',
        videoTitle: 'Shoulder Press Machine Tutorial',
        illustrationKey: 'shoulder_press'
      },
      {
        id: 'g1_ex5',
        name: 'Alzate Laterali + Alzate Frontali',
        category: 'Spalle',
        targetMuscles: ['Deltoide Laterale (Alzate Laterali)', 'Deltoide Anteriore (Alzate Frontali)'],
        prescription: '12 + 12 (in Superset, 3 serie)',
        isSuperset: true,
        supersetNote: 'Esegui subito 12 Alzate Laterali, poi SENZA pausa 12 Alzate Frontali con manubri. Poi recupera 90".',
        setsCount: 3,
        defaultReps: '12 + 12',
        defaultWeightKg: '5',
        weightNote: 'Attuale: 5 kg (un po’ pesanti)',
        defaultRestSeconds: 90,
        gripType: 'Presa prona o neutra con manubri leggeri/medi. Impugnatura morbida senza stringere convulsamente.',
        setupDescription: 'In piedi, piedi larghezza spalle, ginocchia morbide, addome compatto. Manubri ai fianchi per le laterali, poi davanti alle cosce per le frontali.',
        executionSteps: [
          'PARTE A (Alzate Laterali x12): Solleva i manubri verso l\'esterno fino all\'altezza delle spalle, guidando il movimento con i gomiti ("versa l\'acqua da una brocca"). Gomiti leggermente piegati. Discesa controllata.',
          'IMMEDIATAMENTE DOPO (Alzate Frontali x12): Porta i manubri davanti alle cosce, sollevali dritti in avanti fino all\'altezza del mento o degli occhi senza oscillare con la schiena.',
          'Discesa lenta di 2 secondi, controllo costante della tensione continua.'
        ],
        keyTips: ['Non usare carichi eccessivi che ti costringano a darti slancio con il bacino.', 'Tieni le spalle basse e lontane dal collo (non contrarre il trapezio).'],
        commonMistakes: ['Slancio lombare all\'indietro durante la salita.', 'Alzare le braccia ben oltre le spalle stressando l\'articolazione acromion-claveare.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/3VcKaXpzqRo',
        videoTitle: 'Dumbbell Lateral & Front Raises Form',
        illustrationKey: 'lateral_front_raises'
      },
      {
        id: 'g1_ex6',
        name: 'French Press',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale (Capo Lungo e Mediale)'],
        prescription: '3x10',
        setsCount: 3,
        defaultReps: 10,
        defaultWeightKg: '5',
        weightNote: '5 kg (leggermente pesanti)',
        defaultRestSeconds: 75,
        gripType: 'Presa prona su bilanciere EZ o neutra con 2 manubri. Mani distanziate a circa 20-25 cm.',
        setupDescription: 'Sdraiati sulla panca piana, piedi stabili a terra. Porta il carico sopra il petto con braccia inclinate di circa 70-80° indietro verso la testa (non a 90° perpendicolari, per mantenere tensione costante).',
        executionSteps: [
          'Blocca i gomiti nello spazio: i gomiti devono fungere da cerniera fissa.',
          'Fletti gli avambracci portando il bilanciere/manubri verso la fronte o appena sopra la sommità del capo.',
          'Senti l\'allungamento profondo del capo lungo del tricipite.',
          'Estendi le braccia tornando alla posizione iniziale contraendo i tricipiti ed espirando.'
        ],
        keyTips: ['Gomiti stretti, evita che si allarghino a campana verso l\'esterno.', 'Controllo millimetrico della discesa per proteggere fronte e gomiti.'],
        commonMistakes: ['Muovere le spalle avanti e indietro trasformando l\'esercizio in un pullover.', 'Gomiti che sbandano verso l\'esterno.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/d_KZxkY_0cM',
        videoTitle: 'French Press EZ Bar Guida Esecuzione',
        illustrationKey: 'french_press'
      },
      {
        id: 'g1_ex7',
        name: 'Push Down Sbarra Diritta',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale (Capo Laterale e Mediale)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 60,
        gripType: 'Presa prona con palmi verso il basso sulla sbarra diritta, larghezza poco inferiore a quella delle spalle.',
        setupDescription: 'Cavo alto. Posizionati a mezzo passo dal cavo, busto leggermente inclinato in avanti (10-15°), ginocchia sbloccate, gomiti incollati ai fianchi.',
        executionSteps: [
          'Parti con gli avambracci paralleli al pavimento o appena sopra i 90° (massimo allungamento senza muovere il gomito).',
          'Spingi la sbarra verso il basso fino a distendere completamente le braccia.',
          'Schiaccia i tricipiti in contrazione di picco per 1 secondo.',
          'Risali controllando la sbarra fino a 90° inspirando, senza permettere ai gomiti di staccarsi dai fianchi.'
        ],
        keyTips: ['I gomiti sono inchiodati ai lati della cassa toracica.', 'Non caricare troppo peso da doverti buttare con il petto sopra la sbarra.'],
        commonMistakes: ['Gomiti che avanzano e indietreggiano durante ogni ripetizione.', 'Aiutarsi dondolando con la schiena.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/2-LAMcpzODU',
        videoTitle: 'Triceps Straight Bar Pushdown Tutorial',
        illustrationKey: 'pushdown_bar'
      },
      {
        id: 'g1_ex8',
        name: 'Dips su Panca',
        category: 'Tricipiti',
        targetMuscles: ['Tricipite Brachiale', 'Deltoide Anteriore', 'Pettorale (fasci inferiori)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultWeightKg: 'Corpo libero',
        defaultRestSeconds: 60,
        gripType: 'Palmi appoggiati sul bordo della panca a lato dei fianchi, dita rivolte in avanti verso i piedi.',
        setupDescription: 'Siediti sul bordo della panca con le mani vicino ai glutei. Porta il bacino in avanti appena fuori dalla panca mantenendo la schiena vicina al bordo, gambe distese o con ginocchia leggermente flesse.',
        executionSteps: [
          'Fletti i gomiti all\'indietro scendendo con il bacino in verticale finché le braccia non formano un angolo di circa 90° al gomito.',
          'Mantieni le spalle basse e lontane dalle orecchie, senza lasciarle insaccare.',
          'Spingi con forza verso il basso facendo leva sui palmi delle mani per distendere le braccia ed espirando.',
          'Contrai i tricipiti nel punto più alto per 1 secondo senza bloccare a scatto le articolazioni.'
        ],
        keyTips: [
          'Tieni la schiena vicinissima al bordo della panca durante tutta la discesa per non stressare le spalle.',
          'Gomiti paralleli che puntano indietro, non lasciarli aprire verso l\'esterno.',
          'Per aumentare l\'intensità puoi appoggiare i piedi su un\'altra panca o poggiare un disco sulle cosce.'
        ],
        commonMistakes: [
          'Allontanare troppo il bacino dalla panca sovraccaricando la capsula anteriore della spalla.',
          'Scendere eccessivamente in profondità oltre i 90° forzando l\'articolazione scapolo-omerale.',
          'Spalle chiuse in avanti verso il collo.'
        ],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/0326dy_-CzM',
        videoTitle: 'Bench Dips Tutorial - Esecuzione Perfetta Dips su Panca',
        illustrationKey: 'bench_dips'
      },
      {
        id: 'g1_ex9',
        name: 'Crunch alla Torretta',
        category: 'Addome',
        targetMuscles: ['Retto dell\'Addome', 'Obliqui (stabilizzazione)'],
        prescription: '4x15',
        setsCount: 4,
        defaultReps: 15,
        defaultRestSeconds: 60,
        gripType: 'Presa neutra con la corda al cavo alto. Corde posizionate ai lati della testa/tempie o clavicole.',
        setupDescription: 'In ginocchio sotto il cavo alto, bacino bloccato e sedere fermo a mezza via (non sederti sui talloni). Corde afferrate saldamente vicino alle orecchie.',
        executionSteps: [
          'Fletti la colonna vertebrale "arrotolando" il torace verso il bacino (immagina di voler toccare le ginocchia con la fronte).',
          'Espira tutta l\'aria nei polmoni comprimendo fortemente gli addominali.',
          'Mantieni il bacino fermo: il movimento deve avvenire a livello della spina dorsale, non dell\'anca.',
          'Risali srotolando lentamente la schiena senza iperestenderla.'
        ],
        keyTips: ['Non tirare con le braccia o con i tricipiti: le braccia servono solo come gancio fisso.', 'Pensa ad accorciare la distanza tra sterno e pube.'],
        commonMistakes: ['Flettere le anche sedendosi sui talloni invece di arrotolare la spina dorsale.', 'Tirare la corda con le braccia come se fosse un pushdown.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/2fOROqkJpCA',
        videoTitle: 'Kneeling Cable Crunch Tutorial',
        illustrationKey: 'cable_crunch'
      },
      {
        id: 'g1_ex10',
        name: 'Defaticamento: Cyclette',
        category: 'Defaticamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Recupero attivo'],
        prescription: "10:30 Cyclette",
        isTimeBased: true,
        timeDurationSeconds: 630, // 10 min 30 sec
        setsCount: 1,
        defaultReps: '10:30 min',
        weightNote: '10:30 min • Livello 3 (ultimi minuti Livello 4)',
        defaultRestSeconds: 0,
        gripType: 'Appoggio leggero sul manubrio con spalle rilassate.',
        setupDescription: '10:30 minuti: pedalata a Livello 3 e negli ultimi minuti salita a Livello 4 per completare il defaticamento.',
        executionSteps: [
          'Pedala a cadenza costante (75-85 RPM) impostando la resistenza su Livello 3.',
          'Mantieni il ritmo fluido favorendo il recupero muscolare.',
          'Negli ultimi minuti di pedalata aumenta la resistenza a Livello 4 fino al completamento dei 10:30 minuti.',
          'Focalizzati sul respiro profondo e rilassato per abbassare il battito cardiaco.'
        ],
        keyTips: ['Livello 3 nei primi minuti e Livello 4 per chiudere in progressione.', 'Ottimo smaltimento metabolico e recupero gambe.'],
        commonMistakes: ['Sella troppo bassa che affatica le rotule.', 'Spingere a ritmi massimali vanificando l\'effetto defaticante.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/q3mZ45xMYKQ',
        videoTitle: 'Cool Down Stationary Bike Session',
        illustrationKey: 'bike'
      }
    ]
  },
  {
    id: 2,
    dayName: 'Mercoledì',
    dayNumber: 3,
    title: 'Giorno 2: Pull, Bicipiti & Core',
    subtitle: 'Dorso, Bicipiti, Addome & Cardio Finale',
    estimatedDuration: '65 - 75 min',
    accentColor: '#3b82f6',
    exercises: [
      {
        id: 'g2_ex1',
        name: 'Riscaldamento: Tappeto',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Mobilità globale'],
        prescription: "10' Tappeto",
        isTimeBased: true,
        timeDurationSeconds: 600,
        setsCount: 1,
        defaultReps: '10 min',
        defaultRestSeconds: 60,
        gripType: 'Nessuna impugnatura / Libera oscillazione braccia',
        setupDescription: '10 minuti di camminata a passo spedito su tapis roulant con pendenza graduale. Ottimale per preparare la colonna vertebrale e la catena cinetica posteriore alla trazione.',
        executionSteps: [
          'Inizia a 5.0 km/h, aumentando fino a 6.0 km/h al 2-3% di pendenza.',
          'Cammina con portamento fiero, spalle aperte.',
          'Esegui qualche rotazione delle spalle all\'indietro durante la camminata per scaldare cuffia dei rotatori e scapole.'
        ],
        keyTips: ['Riscalda anche le articolazioni superiori muovendo le braccia.', 'Idratati con piccoli sorsi d\'acqua.'],
        commonMistakes: ['Correre forte a freddo.', 'Piedi che sbattono pesantemente sul nastro.'],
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
        supersetNote: 'Esegui 10 reps a Presa Larga, poi cambia SUBITO presa a Presa Inversa (supina) per altre 8 reps. Riposa 90" tra le serie.',
        setsCount: 3,
        defaultReps: '10 + 8',
        defaultWeightKg: '18',
        defaultRestSeconds: 90,
        gripType: '1) Presa Larga (Prona - palmi in avanti): poco più larga delle spalle (~1,5x). 2) Presa Inversa (Supina - palmi verso di te): larghezza spalle (o un filo più stretta per proteggere i polsi).',
        setupDescription: 'Il trucco mentale è lo stesso per entrambi: non pensare di tirare la sbarra con le mani, ma usa le mani come semplici ganci e pensa a spingere i gomiti verso il basso (verso le tasche dei pantaloni). Blocca le cosce sotto i cuscinetti e abbassa sempre le spalle lontano dalle orecchie prima di piegare le braccia.',
        executionSteps: [
          '1. LAT MACHINE PRESA LARGA (Prona - ampiezza a "V"): Mani ~1,5x larghezza spalle. Busto leggermente inclinato indietro (10-15°), petto ben aperto in fuori senza dondolare. Abbassa le spalle e spingi i gomiti verso i fianchi / tasche laterali (leggermente in avanti rispetto al busto), portando la sbarra fino alle clavicole / parte alta del petto.',
          '2. LAT MACHINE PRESA INVERSA (Supina - spessore dorsale basso + bicipite): Mani alla larghezza delle spalle (palmi verso di te). Busto quasi dritto (inclinazione minima), addome contratto e petto alto. Fai scivolare i gomiti stretti lungo i fianchi puntando dritti verso le tasche davanti/laterali.',
          'ARRIVO & CONTRAZIONE: Scendi sempre fino alle clavicole / petto alto (non fino allo stomaco, altrimenti i gomiti vanno dietro e il dorsale perde tensione). Spremi bene i dorsali in basso per 1 secondo prima di risalire lentamente in ~2 secondi.'
        ],
        keyTips: [
          'Non tirare con i bicipiti: usa le mani come ganci (prova anche il pollice sopra la sbarra / presa falsa) e guida coi gomiti verso il basso.',
          'Spalle sempre basse: non incassare mai il collo nelle spalle, né quando tiri né quando risali.',
          'Controlla la risalita (fase negativa): accompagna il peso su per ~2 secondi fino a stendere quasi completamente le braccia senza "staccare" le spalle.'
        ],
        commonMistakes: [
          'Esagerare con l\'apertura nella presa larga accorciando il movimento e stressando le spalle, oppure tenere la presa inversa troppo larga facendo male ai polsi.',
          'Dondolare col busto per darsi slancio o portare i gomiti indietro dietro la schiena.',
          'Scendere fino allo stomaco nella presa inversa o lasciare che il peso ti strappi su di colpo.'
        ],
        detailedSections: [
          {
            title: '1. Lat Machine Presa Larga (Prona - palmi in avanti)',
            items: [
              'Obiettivo: ampiezza alla schiena (effetto a "V", gran dorsale e grande rotondo).',
              'Larghezza mani: poco più larghe delle spalle (circa 1,5 volte). Non esagerare con l\'apertura.',
              'Gomiti: verso i fianchi / tasche laterali, leggermente in avanti rispetto al busto (non dietro la schiena).',
              'Busto: inclinato 10-15° indietro, petto aperto che va incontro alla sbarra senza dondolare.',
              'Arrivo e Focus: fino alle clavicole / parte alta del petto; prima abbassa le spalle lontano dalle orecchie, poi tira giù i gomiti.'
            ]
          },
          {
            title: '2. Lat Machine Presa Inversa (Supina - palmi verso di te)',
            items: [
              'Obiettivo: allungamento e contrazione bassa del dorsale (spessore e profondità parte bassa schiena + bicipite).',
              'Larghezza mani: esattamente larghezza spalle (o un filo più stretta per non stressare i polsi).',
              'Gomiti: scivolano stretti lungo i fianchi puntando dritti verso le tasche davanti/laterali.',
              'Busto e Arrivo: quasi dritto (inclinazione minima), arrivo sempre alle clavicole / petto alto (mai allo stomaco).',
              'Focus: tieni i gomiti stretti vicini al corpo e spremi i dorsali in basso per 1 secondo prima di risalire lentamente.'
            ]
          },
          {
            title: 'Le 3 Regole d\'Oro valide per TUTTI E DUE',
            items: [
              '1. Non tirare con i bicipiti: mani come ganci (eventualmente pollice sopra la sbarra / presa falsa), spingi i gomiti in basso.',
              '2. Spalle sempre basse: mai incassare il collo né in tirata né in risalita.',
              '3. Controlla la risalita (~2 sec): non farti trascinare dal peso e non "staccare" le spalle in alto.'
            ]
          }
        ],
        referenceImages: [
          {
            url: '/assets/exercises/lat_guide_1.webp',
            label: 'Presa Larga — Coinvolgimento Muscolare'
          },
          {
            url: '/assets/exercises/lat_guide_2.webp',
            label: 'Presa Inversa — Coinvolgimento Muscolare'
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
        gripType: 'Maniglia triangolare stretta (presa neutra, palmi che si guardano), tenuta salda senza stritolarla con i polsi.',
        setupDescription: 'Piedi sulle pedane con ginocchia leggermente flesse (mai completamente bloccate o tese, per non stressare la bassa schiena). Busto verticale, schiena dritta con le sue curve naturali, addome contratto, petto ben aperto in fuori (inclinazione max 5-10° indietro senza dondolare). Braccia tese, spalle basse e lontane dalle orecchie.',
        executionSteps: [
          '1. PARTENZA (Allungamento): Busto verticale, braccia tese, spalle basse, ginocchia leggermente flesse e piedi saldi sulle pedane.',
          '2. BRACCIA & GOMITI LUNGO I FIANCHI: Usa le mani come ganci e guida i gomiti indietro e verso il basso (verso le tasche dei pantaloni), scivolando lungo i fianchi quasi sfiorando le costole (niente "ali di pollo").',
          '3. CONTRAZIONE (Arrivo in basso): Porta la maniglia verso la parte bassa dello sterno / bocca dello stomaco (appena sopra l\'ombelico), con petto alto e aperto e scapole chiuse e addotte per 1 secondo, mantenendo il busto fermo.',
          '4. RITORNO (Allungamento): Stendi le braccia in avanti lento e controllato lasciando aprire leggermente le scapole per allungare il dorsale, senza incurvare la zona lombare.'
        ],
        keyTips: [
          'Gomiti verso le tasche e aderenti ai fianchi quasi sfiorando le costole (mai larghi ad "ali di pollo").',
          'Schiaccia le scapole tra loro (come schiacciare una noce al centro della schiena) tenendo il petto alto e aperto.',
          'Traiettoria bassa verso la bocca dello stomaco / basso sterno (appena sopra l\'ombelico).'
        ],
        commonMistakes: [
          'Dondolare avanti e indietro usando la schiena come una catapulta: il busto resta quasi fermo, si muovono braccia e scapole.',
          'Alzare le spalle verso le orecchie mentre tiri, scaricando il lavoro sul trapezio superiore (collo).',
          'Tirare la maniglia troppo in alto verso il petto o il collo perdendo il focus sui dorsali.'
        ],
        detailedSections: [
          {
            title: 'Pulley Basso — Vista Laterale & Esecuzione Corretta',
            items: [
              '1. PARTENZA (Allungamento): Busto verticale, braccia tese, spalle basse, ginocchia leggermente flesse, piedi ben saldi sulle pedane.',
              '2. TRAIETTORIA: Gomiti lungo i fianchi verso le tasche dei pantaloni, maniglia diretta alla bocca dello stomaco.',
              '3. CONTRAZIONE (Arrivo in basso): Petto alto e aperto, scapole chiuse e addotte (1 sec), busto fermo senza dondolare indietro.'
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
        gripType: 'Presa neutra salda sul manubrio; ginocchio e mano dello stesso lato sulla panca, altra gamba aperta lateralmente a terra.',
        setupDescription: 'Metti sulla panca piana il ginocchio e la mano dello stesso lato (es. ginocchio dx e mano dx), mentre l\'altra gamba resta aperta lateralmente con il piede ben piantato a terra (non paralleli stretti sotto la panca) per una base larga e stabile. Glutei e bacino all\'altezza naturale con schiena piatta, neutra e parallela alla panca, contraendo leggermente addome e glutei. Spalla d\'appoggio ferma e non incassata, sguardo verso la panca/basso.',
        executionSteps: [
          '1. Avvio spalla e scapola: All\'inizio della tirata richiama la spalla leggermente indietro e in basso (chiudendo la scapola verso la colonna), tenendola lontana dall\'orecchio.',
          '2. Gomito verso l\'anca / tasca: Continua guidando il gomito indietro e verso il fianco / tasca posteriore tenendolo vicino al busto, senza spararlo largo verso l\'esterno.',
          '3. Arrivo del manubrio: Porta il manubrio verso il fianco / bacino (non verso il petto o il collo), mantenendo la scapola chiusa senza ruotare né dondolare il busto.',
          '4. Ritorno controllato: Riporta giù il manubrio lento e controllato fino a distendere il braccio, lasciando riaprire leggermente la scapola senza far salire la spalla verso l\'orecchio e mantenendo schiena, glutei e bacino fermi.'
        ],
        keyTips: [
          'Base larga e stabile: tieni la gamba a terra aperta lateralmente, non allineata stretta sotto la panca.',
          'Glutei e bacino ad altezza naturale (non alzare i glutei e non sederti indietro), con leggera attivazione di addome e glutei.',
          'Avvia la tirata portando la spalla indietro e in basso prima di guidare il gomito verso la tasca posteriore.'
        ],
        commonMistakes: [
          'Tenere le gambe/ginocchia troppo chiuse o parallele perdendo equilibrio e dondolando quando tiri.',
          'Alzare troppo i glutei (rischio di incurvare la lombare) o abbassarli come per sederti perdendo l\'angolazione.',
          'Far salire la spalla verso l\'orecchio (ruba lavoro col trapezio superiore), ruotare/strappare col busto o allargare il gomito verso il petto.'
        ],
        referenceImages: [
          {
            url: '/assets/exercises/rematore_manubri.jpg',
            label: 'Rematore con Manubrio su Panca Piana — Setup & Traiettoria'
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
        setupDescription: 'Piedi alla larghezza delle spalle, ginocchia leggermente sbloccate (non rigide), addome e glutei leggermente contratti per dare stabilità. Busto dritto e fermo, spalle basse e lontane dalle orecchie.',
        executionSteps: [
          '1. Gomiti fermi ai fianchi: Tieni i gomiti fermi e aderenti ai fianchi durante tutta la salita, senza mandarli in avanti né allargarli verso l\'esterno.',
          '2. Flessione completa fino alla spalla: Fletti gli avambracci chiudendo completamente il gomito e portando il manubrio fin verso l\'altezza della spalla (ruotando il polso in supinazione se parti in presa neutra), contraendo bene il bicipite.',
          '3. Spalla ferma in chiusura: Anche quando chiudi tutto il gomito verso la spalla, tieni la spalla ferma e bassa senza farla salire verso l\'orecchio per aiutare l\'ultima parte.',
          '4. Discesa controllata: Riporta giù i manubri in modo lento e controllato fino a distendere quasi del tutto il braccio, senza far rimbalzare il peso né dondolare con la schiena.'
        ],
        keyTips: [
          'Chiusura completa del gomito portando il manubrio fino all\'altezza della spalla, tenendo il gomito fermo al fianco.',
          'Spalla sempre bassa e immobile anche in cima alla chiusura.',
          'Polsi dritti e allineati con l\'avambraccio per tutta la ripetizione.'
        ],
        commonMistakes: [
          'Spostare i gomiti in avanti durante la chiusura (la spalla anteriore ruba lavoro al bicipite).',
          'Alzare la spalla verso l\'orecchio in cima per chiudere il movimento.',
          'Dondolare col busto usando lo slancio o piegare/spezzare il polso.'
        ],
        referenceImages: [
          {
            url: '/assets/exercises/curl_manubri.jpg',
            label: 'Curl con Manubri — Chiusura Completa & Postura'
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
        gripType: 'Barra corta dritta (o sagomata / corda) agganciata alla carrucola nel punto più basso (cavo basso), polsi forti e neutri/leggermente flessi verso di te.',
        setupDescription: 'Carrucola nel punto più basso possibile. Posizionati di fronte alla macchina facendo un piccolo passo indietro (circa 30–50 cm) affinché il cavo sia già in leggera tensione inclinato in avanti a braccia distese, senza che le piastre tocchino il pacco pesi. Piedi larghezza spalle, ginocchia sbloccate, addome e glutei compatti.',
        executionSteps: [
          '1. Gomito bloccato al fianco: Mantieni i gomiti fermi e aderenti ai lati del busto (immaginali avvitati ai fianchi) senza farli avanzare verso la carrucola.',
          '2. Flessione completa fino alla spalla: Tira la sbarra verso l\'alto piegando completamente il gomito fino a fine corsa, chiudendo del tutto l\'avambraccio contro il bicipite fino all\'altezza della spalla.',
          '3. Picco di contrazione: In cima alla chiusura strizza volontariamente il bicipite per 1 secondo sfruttando la tensione continua del cavo.',
          '4. Ritorno controllato (2-3 sec): Ridiscendi frenando il carico lentamente (fase eccentrica), distendendo completamente il braccio prima di ripartire.'
        ],
        keyTips: [
          'Trucco del passo indietro (30-50 cm): il cavo leggermente inclinato in avanti mette sotto forte tensione il bicipite già dal primo centimetro.',
          'Non cedere i polsi all\'indietro sotto il carico della sbarra; tieni le spalle sempre basse (depresse).',
          'Sfrutta la discesa lenta (2-3 secondi): è lì che stimoli maggiormente crescita e forza.'
        ],
        commonMistakes: [
          'Stare troppo attaccati alla carrucola lasciando toccare le piastre o perdendo tensione iniziale.',
          'Far avanzare o staccare i gomiti dai fianchi, o alzare le spalle in cima usando il trapezio.',
          'Piegare i polsi all\'indietro o lasciare risalire/scendere il cavo senza controllare la fase negativa.'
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
        supersetNote: 'Esegui 10 Crunch Classici, poi SUBITO 12 Crunch Inversi a terra. Riposa 60" tra le serie.',
        setsCount: 3,
        defaultReps: '10 + 12',
        defaultRestSeconds: 60,
        gripType: 'Mani alle tempie (senza tirare il collo) o braccia incrociate al petto per il classico; mani lungo i fianchi per l\'inverso.',
        setupDescription: 'Tappetino a terra. Per il classico, ginocchia piegate e piedi al suolo. Per l\'inverso, gambe sollevate a tavolino con ginocchia a 90°.',
        executionSteps: [
          'PARTE 1 (Crunch Classico x10): Espira e solleva le scapole dal suolo arricciando la gabbia toracica verso il bacino. Mantieni la zona lombare incollata al pavimento. Scendi sfiorando il tappetino.',
          'PARTE 2 (Crunch Inverso x12): Braccia ai fianchi a terra. Solleva il bacino di 5-10 cm dal suolo portando le ginocchia verso il petto con la forza dell\'addome inferiore, senza darti slancio con le gambe.',
          'Scendi lentamente con il bacino sul pavimento prima della ripetizione successiva.'
        ],
        keyTips: ['Non tirare assolutamente la testa con le mani per evitare contratture cervicali.', 'Nel crunch inverso il movimento è un rotolamento del bacino, non un calcio in aria.'],
        commonMistakes: ['Tirare il collo forzando il mento contro lo sterno.', 'Inarcare la schiena e staccare la zona lombare dal pavimento.'],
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
        name: 'Cardio: Ellittica',
        category: 'Cardio',
        targetMuscles: ['Cardiovascolare', 'Gambe e Glutei', 'Spalle e Braccia'],
        prescription: "5' Ellittica",
        isTimeBased: true,
        timeDurationSeconds: 300,
        setsCount: 1,
        defaultReps: '5 min',
        defaultRestSeconds: 30,
        gripType: 'Impugnatura salda sui manubri mobili sincronizzata con la pedalata.',
        setupDescription: 'Pedane ellittiche. Ottimo esercizio cardio a basso impatto articolare dopo il lavoro di schiena e core.',
        executionSteps: [
          'Posiziona i piedi al centro delle pedane con il peso distribuito sull\'intera pianta.',
          'Inizia la pedalata con movimento fluido spingendo e tirando i manubri.',
          'Mantieni un ritmo costante (120-140 passi al minuto) a intensità aerobica moderata per 5 minuti.'
        ],
        keyTips: ['Non staccare i talloni dalle pedane durante il movimento.', 'Usa attivamente le braccia per coinvolgere la parte superiore.'],
        commonMistakes: ['Appoggiarsi con tutto il peso sui manubri fissi.', 'Pedalare all\'indietro senza controllo.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/pEwZzZ042C0',
        videoTitle: 'Elliptical Trainer Workout Guide',
        illustrationKey: 'elliptical'
      },
      {
        id: 'g2_ex10',
        name: 'Cardio: Vogatore (Rowing)',
        category: 'Cardio',
        targetMuscles: ['Cardiovascolare', 'Catena Posteriore', 'Dorsali', 'Gambe e Core'],
        prescription: "5' Vogatore",
        isTimeBased: true,
        timeDurationSeconds: 300,
        setsCount: 1,
        defaultReps: '5 min',
        defaultRestSeconds: 0,
        gripType: 'Presa prona salda sull\'impugnatura, polsi rilassati e dritti.',
        setupDescription: 'Cinghie fermapiedi regolate sul collo del piede. Schiena dritta, resistenza su livello medio (4-6 sul damper del Concept2).',
        executionSteps: [
          'Sequenza di spinta ("Drive"): Gambe -> Busto (inclinazione a ore 1) -> Braccia (tira la barra al costato).',
          'Sequenza di ritorno ("Recovery"): Braccia distese -> Busto in avanti (ore 11) -> Gambe che flettono verso il carrello.',
          'Mantieni un colpo fluido e potente sulle gambe (il 60% della potenza viene dalle gambe!).'
        ],
        keyTips: ['Pensa: Gambe - Busto - Braccia in spinta; Braccia - Busto - Gambe in ritorno.', 'Ottima chiusura full-body per la giornata dorso/bicipiti.'],
        commonMistakes: ['Piegare le ginocchia prima che la sbarra abbia superato le ginocchia nel ritorno.', 'Tirare solo con le braccia senza usare le gambe.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/H0r_ZGSzN4Y',
        videoTitle: 'Rowing Machine Technique Guide',
        illustrationKey: 'rower'
      }
    ]
  },
  {
    id: 3,
    dayName: 'Venerdì',
    dayNumber: 5,
    title: 'Giorno 3: Gambe, Glutei & Polpacci',
    subtitle: 'Quadricipiti, Ischiocrurali, Glutei & Defaticamento',
    estimatedDuration: '65 - 75 min',
    accentColor: '#10b981',
    exercises: [
      {
        id: 'g3_ex1',
        name: 'Riscaldamento: Tappeto',
        category: 'Riscaldamento',
        targetMuscles: ['Cardiovascolare', 'Gambe e Glutei', 'Mobilità bacino e caviglie'],
        prescription: "10' Tappeto",
        isTimeBased: true,
        timeDurationSeconds: 600,
        setsCount: 1,
        defaultReps: '10 min',
        defaultRestSeconds: 60,
        gripType: 'Nessuna / Braccia libere',
        setupDescription: '10 minuti di camminata a passo spedito con pendenza progressiva (3-6%) per irrorare le grandi masse muscolari delle gambe (quadricipiti, femorali e polpacci).',
        executionSteps: [
          'Inizia a pendenza 1% e velocità 5 km/h.',
          'Dal 3° minuto aumenta la pendenza al 4-5% per stimolare glutei e polpacci.',
          'Esegui passi decisi con appoggio sicuro della pianta del piede.'
        ],
        keyTips: ['Camminare in salita attiva glutei e ischiocrurali senza impatto traumatico sulle ginocchia.', 'Prepara la mente all\'allenamento gambe.'],
        commonMistakes: ['Tenersi saldamente al monitor alterando la postura.', 'Pendenza troppo elevata con passo ciondolante.'],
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
        gripType: 'Mani sulle maniglie laterali per ancorare saldamente il bacino e i glutei allo schienale.',
        setupDescription: 'Posiziona i piedi a larghezza spalle al centro della pedana, punte leggermente aperte a 15-30°. Schiena e glutei completamente incollati al sedile.',
        executionSteps: [
          'Sblocca la sicura con le gambe estese (senza serrare le ginocchia a blocco articolare).',
          'Scendi con controllo inspirando fino a portare le cosce ad almeno 90° rispetto alle ginocchia (o poco più giù, finché il bacino non tende a staccarsi dallo schienale).',
          'Spingi via la pedana premendo con tutta la pianta del piede ed espirando con forza.',
          'Fermati poco prima del blocco totale delle ginocchia per mantenere la tensione costante sul quadricipite.'
        ],
        keyTips: ['MAI bloccare a scatto le ginocchia a fine corsa per non gravare sulle articolazioni.', 'Non staccare mai l\'osso sacro dallo schienale (evita il "butt wink").'],
        commonMistakes: ['Ginocchia che collassano verso l\'interno (valgismo) durante la spinta.', 'Scendere troppo poco (mezze ripetizioni) o staccare il sedere dal sedile.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/IZxyjW7MPJQ',
        videoTitle: 'Leg Press Technique & Common Mistakes',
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
        gripType: 'Mani sulle maniglie laterali, tirando verso l\'alto per bloccare i glutei sul sedile.',
        setupDescription: 'Regola lo schienale in modo che il punto di rotazione del macchinario coincida con l\'articolazione del ginocchio. Il cuscinetto deve poggiare sulla parte bassa dello stinco, appena sopra le caviglie.',
        executionSteps: [
          'Siediti con schiena aderente e impugna saldamente le maniglie laterali.',
          'Estendi le gambe fino alla completa estensione, contraendo al massimo i quadricipiti.',
          'Mantieni la contrazione di picco per 1 secondo pieno in alto.',
          'Scendi lentamente in 2-3 secondi controllando il carico prima che il pacco pesi tocchi il fondo.'
        ],
        keyTips: ['Punta i piedi leggermente a martello per una tensione ottimale sui quadricipiti.', 'Controlla la discesa: non far cadere il peso.'],
        commonMistakes: ['Darsi lo slancio sollevando il bacino dalla seduta.', 'Regolazione errata con il cuscinetto sopra il piede o a metà tibia.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/YyvSfVjQeL0',
        videoTitle: 'Leg Extension Proper Form Tutorial',
        illustrationKey: 'leg_extension'
      },
      {
        id: 'g3_ex4',
        name: 'Leg Curl',
        category: 'Gambe',
        targetMuscles: ['Ischiocrurali (Bicipite Femorale, Semitendinoso, Semimembranoso)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 75,
        gripType: 'Mani sulle impugnature dedicate per stabilizzare il corpo.',
        setupDescription: 'Da sdraiato (o seduto a seconda della macchina in palestra). Cuscinetto posizionato subito sotto i polpacci/sopra il tendine d\'Achille.',
        executionSteps: [
          'Ginocchia allineate con l\'asse di rotazione della macchina.',
          'Fletti le gambe portando i talloni verso i glutei con decisione.',
          'Strizza i femorali a fine corsa per 1 secondo.',
          'Ritorna lentamente alla posizione distesa, fermandoti prima di perdere la tensione muscolare.'
        ],
        keyTips: ['Mantieni il bacino ben premuto contro il cuscino (evita di inarcare la schiena se sei sul leg curl sdraiato).', 'Movimento fluido e controllato.'],
        commonMistakes: ['Sollevare il bacino dalla panca con colpo di reni.', 'Movimento troppo rapido con rimbalzo del carico.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/1Tq3QdYUuHs',
        videoTitle: 'Lying / Seated Leg Curl Guide',
        illustrationKey: 'leg_curl'
      },
      {
        id: 'g3_ex5',
        name: 'Affondi con Manubri',
        category: 'Gambe',
        targetMuscles: ['Quadricipiti', 'Glutei', 'Polpacci e Core (Equilibrio)'],
        prescription: '3x12',
        setsCount: 3,
        defaultReps: 12,
        defaultRestSeconds: 90,
        gripType: 'Due manubri lungo i fianchi con presa neutra salda.',
        setupDescription: 'In piedi con postura eretta, manubri lungo i fianchi, piedi alla larghezza delle anche. Spazio libero davanti o sul posto.',
        executionSteps: [
          'Fai un passo lungo in avanti appoggiando bene il tallone.',
          'Scendi flettendo entrambe le ginocchia fino a circa 90°: il ginocchio posteriore deve quasi sfiorare il pavimento.',
          'Il ginocchio anteriore deve rimanere in linea con la caviglia e il secondo dito del piede (non collassare all\'interno).',
          'Spingi con il tallone anteriore per risalire alla posizione iniziale ed esegui con l\'altra gamba (12 reps totali o per gamba).'
        ],
        keyTips: ['Busto perpendicolare al pavimento con addome attivo per mantenere l\'equilibrio.', 'Non fare passi troppo corti per non sovraccaricare il tendine rotuleo.'],
        commonMistakes: ['Ginocchio anteriore che va troppo avanti oltre la punta con tallone sollevato.', 'Perdita di equilibrio per piedi troppo allineati su una fune anziché su due binari.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/D7KaRcUTQeE',
        videoTitle: 'Dumbbell Walking / Stationary Lunges',
        illustrationKey: 'lunges'
      },
      {
        id: 'g3_ex6',
        name: 'Squat Sumo con Manubrio',
        category: 'Gambe',
        targetMuscles: ['Glutei', 'Adduttori (Interno Coscia)', 'Quadricipiti', 'Femorali'],
        prescription: '3x15',
        setsCount: 3,
        defaultReps: 15,
        defaultRestSeconds: 75,
        gripType: 'Unico manubrio pesante tenuto a due mani per la testa superiore o con presa a coppa ("Goblet/Sumo").',
        setupDescription: 'Stance molto larga (circa 1.5 volte la larghezza spalle), punte dei piedi ruotate verso l\'esterno a 45°. Manubrio tenuto sospeso tra le gambe.',
        executionSteps: [
          'Inizia il movimento aprendo le ginocchia in direzione delle punte dei piedi.',
          'Scendi spingendo il bacino indietro e verso il basso, mantenendo il torace aperto e fiero.',
          'Scendi finché il manubrio non sfiora quasi il suolo (o fino a cosce parallele al pavimento).',
          'Spingi con i talloni e l\'interno coscia contraendo energicamente i glutei quando torni in posizione eretta.'
        ],
        keyTips: ['Mantieni sempre le ginocchia orientate verso l\'esterno lungo la direzione delle dita dei piedi.', 'La schiena rimane compatta con petto alto.'],
        commonMistakes: ['Chiudere le ginocchia verso l\'interno nella risalita.', 'Piegare la schiena in avanti anziché flettere le anche e le ginocchia.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/9ZuDXYJ6B0c',
        videoTitle: 'Sumo Goblet Squat Tutorial',
        illustrationKey: 'sumo_squat'
      },
      {
        id: 'g3_ex7',
        name: 'Calf alla Macchina Squat',
        category: 'Polpacci',
        targetMuscles: ['Gastrocnemio (Gemelli)', 'Soleo'],
        prescription: '4x15',
        setsCount: 4,
        defaultReps: 15,
        defaultRestSeconds: 60,
        gripType: 'Cuscini sulle spalle (alla Calf machine in piedi o alla multipower/squat machine).',
        setupDescription: 'Avampiedi posizionati sul bordo del gradino/pedana con i talloni liberi nel vuoto. Ginocchia quasi completamente estese (non flesse).',
        executionSteps: [
          'Scendi lentamente con i talloni sotto il livello del gradino per ottenere il massimo allungamento del polpaccio.',
          'Mantieni l\'allungamento per 1 secondo in basso.',
          'Spingi con l\'avampiede sollevandoti sulla punta delle dita il più in alto possibile.',
          'Trattieni la massima contrazione in cima per 1 secondo pieno prima di ridiscendere.'
        ],
        keyTips: ['Evita il rimbalzo elastico: la pausa in basso e in alto costringe il muscolo a lavorare senza l\'aiuto del tendine d\'Achille.', 'Spinta centrata tra alluce e secondo dito.'],
        commonMistakes: ['Rimbalzare velocemente usando il riflesso tendineo anziché la contrazione muscolare.', 'Piegare le ginocchia trasformando il movimento in uno squat.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/gwLzBJYoWlI',
        videoTitle: 'Standing Calf Raise Proper Technique',
        illustrationKey: 'calf_machine'
      },
      {
        id: 'g3_ex8',
        name: 'Defaticamento: Cyclette',
        category: 'Defaticamento',
        targetMuscles: ['Cardiovascolare', 'Gambe', 'Recupero e smaltimento metabolico'],
        prescription: "10' Cyclette",
        isTimeBased: true,
        timeDurationSeconds: 600,
        setsCount: 1,
        defaultReps: '10 min',
        defaultRestSeconds: 0,
        gripType: 'Mani rilassate sul manubrio con spalle morbide.',
        setupDescription: '10 minuti di pedalata fluida per favorire il recupero muscolare dopo gli esercizi delle gambe e facilitare il ritorno venoso.',
        executionSteps: [
          'Pedala a resistenza minima con cadenza agile (80-90 giri al minuto).',
          'Rilassa la muscolatura delle gambe ad ogni pedalata.',
          'Termina con respirazioni lente e profonde per completare l\'allenamento.'
        ],
        keyTips: ['Pedalata agile e sciolta: l\'obiettivo è il recupero attivo, non affaticare ulteriormente le gambe.', 'Bevi acqua a piccoli sorsi per reidratarti.'],
        commonMistakes: ['Pedalare a resistenza dura.', 'Fermarsi all\'improvviso senza fase di raffreddamento.'],
        videoTutorialUrl: 'https://www.youtube-nocookie.com/embed/q3mZ45xMYKQ',
        videoTitle: 'Leg Day Cool Down Bike Routine',
        illustrationKey: 'bike'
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
