import type { Dictionary } from './en';

export const it: Dictionary = {
  meta: {
    cvTitle: 'Luca Del Grosso · CV',
    title: 'Luca Del Grosso · Senior Software Engineer (Angular)',
    description:
      'Full stack engineer in Spagna. Angular, TypeScript e Java Spring, dalle piattaforme di pagamento enterprise ai prodotti che gestisco in prima persona.',
    cardTitle: 'Luca Del Grosso · Biglietto da visita',
    cardDescription:
      'Biglietto da visita digitale di Luca Del Grosso. Salva il contatto o scansiona il codice QR.',
    locale: 'it_IT',
  },
  nav: {
    label: 'Sezioni',
    journey: 'Percorso',
    projects: 'Progetti',
    skills: 'Competenze',
    credentials: 'Formazione',
    reviews: 'Referenze',
    contact: 'Contatti',
    language: 'Lingua',
    theme: 'Attiva/disattiva tema scuro',
    skip: 'Vai al contenuto',
    home: 'Home',
  },
  hero: {
    open: 'Aperto a nuove opportunità',
    cv: 'Scarica il CV',
    role: 'Senior Software Engineer · Full Stack (Angular)',
    location: 'Vivo in Spagna',
    lead: 'Sviluppo front end Angular veloci e manutenibili e i servizi che ci stanno dietro: dalle piattaforme di pagamento enterprise ai prodotti che gestisco in prima persona.',
    story:
      'Ci sono arrivato per la strada lunga: quattro anni negli hotel di Londra, un anno di customer care nel fintech, poi il codice.',
    work: 'Guarda i progetti',
    contact: 'Contattami',
    card: 'Biglietto da visita',
    route: 'Il percorso finora',
    stops: [
      { year: '2016', place: 'Londra', what: 'Hotel' },
      { year: '2020', place: 'Vienna', what: 'Bitpanda · Customer care' },
      { year: '2021', place: 'Barcellona', what: 'Bitpanda · Sviluppatore Angular' },
      { year: '2024', place: 'Da remoto', what: 'Capgemini · Senior web dev' },
      { year: '2026', place: 'Oggi', what: 'NTT DATA · Full stack' },
    ],
    stats: [
      { value: '5+', label: 'anni di Angular in produzione' },
      { value: '30+', label: 'mercati sulla piattaforma di pagamenti su cui lavoro' },
      { value: '3', label: 'lingue di lavoro' },
    ],
  },
  journey: {
    eyebrow: 'Cambio di carriera',
    title: 'Dalla reception al full stack',
    intro: 'Cinque tappe tra la hall di un hotel londinese e il software enterprise.',
    tip: 'La freccia indica una promozione nello stesso hotel.',
    now: 'Oggi',
    stages: {
      hospitality: {
        period: '2016 – 2020',
        place: 'Londra, Regno Unito',
        role: 'Hotellerie',
        org: 'Hotel di lusso e members’ club',
        text: 'Turni di notte, reception e prenotazioni in alcuni degli indirizzi più noti di Londra.',
        points: [
          'Reservations Agent · Soho House & Co · apr 2019 – ago 2020',
          'Receptionist → Night Manager · 11 Cadogan Gardens · lug 2018 – mar 2019',
          'Night Receptionist · Egerton House Hotel · lug 2017 – mag 2018',
          'Night Porter → Receptionist · DoubleTree by Hilton Chelsea · lug 2016 – lug 2017',
        ],
      },
      care: {
        period: 'ago 2020 – mag 2021',
        place: 'Vienna, Austria',
        role: 'Customer Care Specialist',
        org: 'Bitpanda',
        text: 'Assistenza ai clienti di una piattaforma di investimento europea: il passaggio dall’hotellerie al tech.',
        points: [],
      },
      bitpanda: {
        period: 'mag 2021 – giu 2024',
        place: 'Barcellona, Spagna · ibrido',
        role: 'Web Developer (Angular)',
        org: 'Bitpanda',
        text: 'Il mio primo ruolo da sviluppatore, in un team Scrum in inglese.',
        points: [
          'Facade pattern e feature in lazy loading',
          'Interfacce mobile first',
          'Test unitari con Jest',
        ],
      },
      capgemini: {
        period: 'giu 2024 – mag 2026',
        place: 'Da remoto',
        role: 'Web Developer',
        org: 'Capgemini',
        text: 'App Angular 19/20 per clienti pubblici e privati, in team internazionali e con scadenze strette.',
        points: [
          'Clean architecture e micro-frontend',
          'Libreria di componenti UI proprietaria',
          'NgRx, RxJS e Jest',
          'Refactoring verso componenti standalone, signals e Signal Store',
        ],
      },
      ntt: {
        period: 'mag 2026 – oggi',
        place: 'Consulente esterno',
        role: 'Full Stack Engineer',
        org: 'NTT DATA',
        text: 'Piattaforma enterprise di orchestrazione dei pagamenti per un grande gruppo assicurativo, attiva in oltre 30 mercati.',
        points: [
          'Funzionalità di pagamento end-to-end su un backend multi-repo',
          'Debug delle integrazioni PSP e provisioning degli account',
          'Angular 21, Java Spring MVC & Cloud Config, JPA/Hibernate, MySQL, ActiveMQ',
          'AWS EKS, Jenkins, GitLab, SonarQube e Splunk in un ambiente PCI-DSS',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Progetti',
    title: 'Cose che costruisco e gestisco',
    intro:
      'Prodotti che seguo dall’inizio alla fine: architettura, front end, back end, pipeline di dati, CI e utenti reali.',
    visit: 'Visita il sito',
    source: 'Codice sorgente',
    play: 'Google Play',
    more: 'Progetti più piccoli',
    items: {
      assets: {
        name: 'Assets Scanner',
        kind: 'SaaS · Full stack',
        pitch:
          'Uno scanner di trend in abbonamento per 1.600 tra crypto, azioni ed ETF, che ho progettato, sviluppato e gestisco dall’inizio alla fine.',
        story:
          'Seguo ogni livello: l’app Angular, il database e il back end serverless, la pipeline di dati in Python, i pagamenti, le notifiche push e i rilasci. Gli utenti hanno scanner, grafici, alert, script personali e un connettore AI in un unico piano.',
        highlights: [
          {
            lead: 'In tempo reale dove serve',
            text: 'I prezzi crypto arrivano in diretta dagli exchange. Tutto il resto si aggiorna da solo ogni 4 ore con job pianificati, con un avviso se un’esecuzione fallisce.',
          },
          {
            lead: 'Protetto dalla CI',
            text: 'Ogni modifica passa test unitari, di database e di back end, flussi end-to-end nel browser sullo schema reale e controlli di sicurezza prima del rilascio.',
          },
          {
            lead: 'On demand su tutto lo stack',
            text: 'Pagine, righe delle liste e dati dei grafici si caricano solo quando servono, e i grafici restano in cache per ogni ciclo di scansione: riaprirli non costa chiamate al server.',
          },
          {
            lead: 'Pronto per la produzione',
            text: 'Abbonamenti, accesso a due fattori, cinque lingue e un connettore AI pubblico nel registro ufficiale MCP.',
          },
        ],
      },
      fiestavia: {
        name: 'Fiestavia',
        kind: 'Piattaforma web · Full stack',
        pitch:
          'Tutte le feste e gli eventi della Costa Blanca in un solo posto, in 7 lingue, pensato per farsi trovare su Google e nelle risposte AI.',
        story:
          'Ho costruito il front end, il catalogo eventi e il suo database, la logica edge e l’automazione che lo tiene aggiornato. La visibilità su ricerca e AI è stata un obiettivo fin dal primo giorno.',
        highlights: [
          {
            lead: 'SEO su larga scala',
            text: 'Oltre 1.600 pagine prerenderizzate in 7 lingue, ognuna con titoli, hreflang e dati strutturati degli eventi.',
          },
          {
            lead: 'GEO per la ricerca AI',
            text: 'Una guida llms.txt e regole edge che permettono ai motori di risposta AI verificati di leggere e citare il sito, tenendo fuori crawler di addestramento e scraper.',
          },
          {
            lead: 'On demand',
            text: 'Ogni pagina scarica solo gli eventi che mostra e le foto si caricano in lazy loading come WebP ottimizzati da una cache a lunga durata.',
          },
          {
            lead: 'Va da solo',
            text: 'I test fanno da cancello a ogni deploy, un job notturno rimuove gli eventi passati e ripubblica, e una scansione dei locali propone nuovi eventi da rivedere.',
          },
        ],
      },
      smartnotes: {
        name: 'SmartNotes',
        kind: 'App Android · Open source',
        pitch:
          'Note vocali private, trascritte e tradotte sul telefono. Niente account, niente cloud.',
        story:
          'L’ho portata dall’idea a Google Play da solo: l’app, i modelli sul dispositivo, la pipeline di rilascio e l’intero processo di pubblicazione di Google.',
        highlights: [
          {
            lead: 'AI offline',
            text: 'Lo speech-to-text Whisper gira sul dispositivo tramite ONNX, con traduzione sul dispositivo. Nulla lascia il telefono.',
          },
          {
            lead: 'Tutto il processo di Google',
            text: 'Superato il closed test obbligatorio di Play Console con 20 tester, poi scheda dello store e revisione delle policy per l’accesso alla produzione.',
          },
          {
            lead: 'Pubblicata come un prodotto',
            text: 'I tag di versione generano release firmate in CI. Oggi alla v1.7.0 dopo vari rilasci, disponibile in 178 paesi.',
          },
        ],
      },
      site: {
        name: 'Questo sito',
        kind: 'Open source · Portfolio',
        pitch:
          'La pagina che stai leggendo: un’app Angular 22 essenziale e veloce, prerenderizzata in tre lingue e ospitata gratis.',
        story:
          'Un codice volutamente piccolo, per mostrare come mi piace lavorare: Angular moderno, tipi rigorosi e niente di superfluo.',
        highlights: [
          {
            lead: 'Angular moderno',
            text: 'Change detection zoneless, signals e signal forms, senza librerie UI.',
          },
          {
            lead: 'Prerenderizzato',
            text: 'Pagine statiche in EN, IT ed ES con hreflang, Open Graph e dati strutturati.',
          },
          {
            lead: 'Referenze moderate',
            text: 'Le regole del database permettono di inviare una referenza ma mai di pubblicarla.',
          },
        ],
      },
      realestate: {
        name: 'Front end immobiliare',
        kind: 'Demo',
        pitch:
          'App immobiliare responsive con dati simulati, Signal Store, lazy loading e Angular Material.',
        story: '',
        highlights: [],
      },
    },
  },
  skills: {
    eyebrow: 'Competenze',
    title: 'Con cosa lavoro',
    groups: {
      frontend: 'Front end',
      architecture: 'Architettura',
      backend: 'Back end e dati',
      delivery: 'Qualità e delivery',
    },
  },
  credentials: {
    eyebrow: 'Formazione',
    title: 'Certificazioni, studi e lingue',
    certsTitle: 'Certificazioni',
    certs: [
      { name: 'Professional Scrum Master I', issuer: 'Scrum.org', date: 'feb 2026' },
      { name: 'React: De Cero a Experto', issuer: 'Udemy', date: 'gen 2026' },
      { name: 'C1 Advanced (CAE)', issuer: 'Cambridge English', date: 'set 2019' },
    ],
    educationTitle: 'Studi',
    education: {
      school: 'I.T.I.S. Luigi Di Savoia',
      degree: 'Diploma di perito informatico',
      years: '2009 – 2014',
    },
    languagesTitle: 'Lingue',
    languages: [
      { name: 'Inglese', level: 'Madrelingua / bilingue' },
      { name: 'Italiano', level: 'Madrelingua / bilingue' },
      { name: 'Spagnolo', level: 'Professionale' },
    ],
  },
  reviews: {
    eyebrow: 'Referenze',
    title: 'Abbiamo lavorato insieme?',
    intro: 'Parole di persone con cui ho lavorato.',
    emptyTitle: 'Ancora nessuna referenza',
    emptyText: 'Se abbiamo lavorato insieme, potresti essere il primo.',
    loading: 'Caricamento delle referenze…',
    formTitle: 'Lascia una referenza',
    formTip:
      'Ogni referenza viene controllata prima della pubblicazione. Non compare nulla finché non la approvo.',
    name: 'Nome',
    role: 'Ruolo e azienda',
    body: 'Referenza',
    linkedin: 'Profilo LinkedIn',
    linkedinTip:
      'Facoltativo. Compare come link sulla tua scheda, così chi legge sa chi l’ha scritta.',
    optional: 'facoltativo',
    submit: 'Invia referenza',
    sent: 'Grazie! La tua referenza comparirà dopo l’approvazione.',
    failed: 'Qualcosa è andato storto. Riprova più tardi.',
    closed: 'Le referenze non sono ancora aperte. Nel frattempo scrivimi su LinkedIn.',
    profile: 'Profilo LinkedIn di',
    errors: {
      required: 'Campo obbligatorio.',
      minLength: 'Scrivi qualcosa in più (minimo 30 caratteri).',
      maxLength: 'Il testo è un po’ troppo lungo.',
      pattern: 'Usa un link come https://www.linkedin.com/in/il-tuo-nome',
    },
  },
  contact: {
    github: 'GitHub',
    eyebrow: 'Contatti',
    title: 'Parliamone',
    text: 'Aperto a ruoli interessanti, collaborazioni freelance e a una bella chiacchierata su Angular. L’email è il modo più veloce per raggiungermi.',
    linkedin: 'Collegati su LinkedIn',
    card: 'Biglietto da visita digitale',
  },
  cv: {
    summaryTitle: 'Profilo',
    summary:
      'Senior Software Engineer con oltre 5 anni di Angular in produzione, oggi full stack su una piattaforma di pagamenti enterprise attiva in oltre 30 mercati. Seguo i miei prodotti dall’inizio alla fine, dall’architettura e dalle pipeline di dati alla CI, alla SEO e agli utenti reali. Sono passato al software dopo quattro anni nell’hotellerie a Londra e lavoro in inglese, italiano e spagnolo.',
    experienceTitle: 'Esperienza',
    projectsTitle: 'Progetti principali',
    site: {
      name: 'Portfolio',
      pitch:
        'Il mio sito CV: un’app Angular 22 essenziale, prerenderizzata in tre lingue, con questo PDF generato dagli stessi dati.',
    },
  },
  card: {
    title: 'Biglietto da visita',
    intro: 'Scansiona il codice o salva il mio contatto direttamente sul telefono.',
    save: 'Salva contatto',
    print: 'Stampa biglietto',
    printTip:
      'Stampa un biglietto da 85 × 55 mm. Imposta la scala al 100% e disattiva intestazioni e piè di pagina.',
    scan: 'Scansiona per visitare',
    back: 'Torna al portfolio',
  },
  root: { pick: 'Scegli la lingua' },
  footer: { source: 'Codice su GitHub' },
};
