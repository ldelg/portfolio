import type { Dictionary } from './en';

export const es: Dictionary = {
  meta: {
    cvTitle: 'Luca Del Grosso · CV',
    title: 'Luca Del Grosso · Senior Software Engineer (Angular)',
    description:
      'Ingeniero full stack en España. Angular, TypeScript y Java Spring, desde plataformas de pago enterprise hasta productos propios.',
    cardTitle: 'Luca Del Grosso · Tarjeta de visita',
    cardDescription:
      'Tarjeta de visita digital de Luca Del Grosso. Guarda el contacto o escanea el código QR.',
    locale: 'es_ES',
  },
  nav: {
    label: 'Secciones',
    journey: 'Trayectoria',
    projects: 'Proyectos',
    skills: 'Habilidades',
    credentials: 'Formación',
    reviews: 'Recomendaciones',
    contact: 'Contacto',
    language: 'Idioma',
    theme: 'Cambiar modo oscuro',
    skip: 'Ir al contenido',
    home: 'Inicio',
  },
  hero: {
    open: 'Abierto a nuevas oportunidades',
    cv: 'Descargar CV',
    role: 'Senior Software Engineer · Full Stack (Angular)',
    location: 'Con base en España',
    lead: 'Desarrollo front ends en Angular rápidos y mantenibles, y los servicios que hay detrás: desde plataformas de pago enterprise hasta productos que gestiono yo mismo.',
    story:
      'Llegué por el camino largo: cuatro años en hoteles de Londres, un año de atención al cliente en fintech y, después, el código.',
    work: 'Ver proyectos',
    contact: 'Hablemos',
    card: 'Tarjeta de visita',
    route: 'El camino hasta hoy',
    stops: [
      { year: '2016', place: 'Londres', what: 'Hoteles' },
      { year: '2020', place: 'Viena', what: 'Bitpanda · Atención al cliente' },
      { year: '2021', place: 'Barcelona', what: 'Bitpanda · Desarrollador Angular' },
      { year: '2024', place: 'En remoto', what: 'Capgemini · Senior web dev' },
      { year: '2026', place: 'Hoy', what: 'NTT DATA · Full stack' },
    ],
    stats: [
      { value: '5+', label: 'años trabajando con Angular' },
      { value: '30+', label: 'mercados en la plataforma de pagos en la que trabajo' },
      { value: '3', label: 'idiomas de trabajo' },
    ],
  },
  journey: {
    eyebrow: 'Cambio de carrera',
    title: 'De la recepción al full stack',
    intro: 'Cinco paradas entre el vestíbulo de un hotel londinense y el software enterprise.',
    tip: 'La flecha indica un ascenso dentro del mismo hotel.',
    now: 'Hoy',
    stages: {
      hospitality: {
        period: '2016 – 2020',
        place: 'Londres, Reino Unido',
        role: 'Hostelería',
        org: 'Hoteles de lujo y clubs privados',
        text: 'Turnos de noche, recepción y reservas en algunas de las direcciones más conocidas de Londres.',
        points: [
          'Reservations Agent · Soho House & Co · abr 2019 – ago 2020',
          'Receptionist → Night Manager · 11 Cadogan Gardens · jul 2018 – mar 2019',
          'Night Receptionist · Egerton House Hotel · jul 2017 – may 2018',
          'Night Porter → Receptionist · DoubleTree by Hilton Chelsea · jul 2016 – jul 2017',
        ],
      },
      care: {
        period: 'ago 2020 – may 2021',
        place: 'Viena, Austria',
        role: 'Customer Care Specialist',
        org: 'Bitpanda',
        text: 'Atención a clientes de una plataforma de inversión europea: el paso de la hostelería a la tecnología.',
        points: [],
      },
      bitpanda: {
        period: 'may 2021 – jun 2024',
        place: 'Barcelona, España · híbrido',
        role: 'Web Developer (Angular)',
        org: 'Bitpanda',
        text: 'Mi primer puesto como desarrollador, en un equipo Scrum en inglés.',
        points: [
          'Patrón facade y features con lazy loading',
          'Interfaces mobile first',
          'Tests unitarios con Jest',
        ],
      },
      capgemini: {
        period: 'jun 2024 – may 2026',
        place: 'En remoto',
        role: 'Web Developer',
        org: 'Capgemini',
        text: 'Aplicaciones Angular 19/20 para clientes públicos y privados, en equipos internacionales y con plazos ajustados.',
        points: [
          'Clean architecture y micro-frontends',
          'Librería de componentes UI propia del cliente',
          'NgRx, RxJS y Jest',
          'Refactorizaciones a componentes standalone, signals y Signal Store',
        ],
      },
      ntt: {
        period: 'may 2026 – actualidad',
        place: 'Consultor externo',
        role: 'Full Stack Engineer',
        org: 'NTT DATA',
        text: 'Plataforma enterprise de orquestación de pagos para un gran grupo asegurador, activa en más de 30 mercados.',
        points: [
          'Funcionalidades de pago end-to-end en un backend multi-repo',
          'Depuración de integraciones con PSP y alta de cuentas',
          'Angular 21, Java Spring MVC & Cloud Config, JPA/Hibernate, MySQL, ActiveMQ',
          'AWS EKS, Jenkins, GitLab, SonarQube y Splunk en un entorno PCI-DSS',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Lo que construyo y mantengo',
    intro:
      'Productos que llevo de principio a fin: arquitectura, front end, back end, pipelines de datos, CI y usuarios reales.',
    visit: 'Visitar web',
    source: 'Código fuente',
    play: 'Google Play',
    more: 'Proyectos más pequeños',
    items: {
      assets: {
        name: 'Assets Scanner',
        kind: 'SaaS · Full stack',
        pitch:
          'Un escáner de tendencias por suscripción para 1.600 criptos, acciones y ETF que he diseñado, desarrollado y gestiono de principio a fin.',
        story:
          'Me ocupo de todas las capas: la app Angular, la base de datos y el back end serverless, la pipeline de datos en Python, los pagos, las notificaciones push y las releases. Los usuarios tienen escáner, gráficos, alertas, scripts propios y un conector de IA en un solo plan.',
        highlights: [
          {
            lead: 'En directo donde importa',
            text: 'Los precios cripto llegan en tiempo real desde los exchanges. Todo lo demás se actualiza solo cada 4 horas con tareas programadas, y avisa si alguna ejecución falla.',
          },
          {
            lead: 'Protegido por CI',
            text: 'Cada cambio pasa tests unitarios, de base de datos y de back end, flujos end-to-end en el navegador sobre el esquema real y análisis de seguridad antes de publicarse.',
          },
          {
            lead: 'Bajo demanda en todo el stack',
            text: 'Páginas, filas de las listas y datos de los gráficos se cargan solo cuando hacen falta, y los gráficos quedan en caché por ciclo de escaneo: reabrirlos no cuesta llamadas al servidor.',
          },
          {
            lead: 'Listo para producción',
            text: 'Suscripciones, acceso en dos pasos, cinco idiomas y un conector de IA público en el registro oficial de MCP.',
          },
        ],
      },
      fiestavia: {
        name: 'Fiestavia',
        kind: 'Plataforma web · Full stack',
        pitch:
          'Todas las fiestas y eventos de la Costa Blanca en un solo sitio, en 7 idiomas, pensada para aparecer en Google y en las respuestas de IA.',
        story:
          'Construí el front end, el catálogo de eventos y su base de datos, la lógica en el edge y la automatización que lo mantiene al día. La visibilidad en buscadores e IA fue un objetivo desde el primer día.',
        highlights: [
          {
            lead: 'SEO a escala',
            text: 'Más de 1.600 páginas prerenderizadas en 7 idiomas, cada una con sus títulos, enlaces hreflang y datos estructurados de eventos.',
          },
          {
            lead: 'GEO para búsqueda con IA',
            text: 'Una guía llms.txt y reglas en el edge que permiten a los motores de respuesta de IA verificados leer y citar la web, y dejan fuera a crawlers de entrenamiento y scrapers.',
          },
          {
            lead: 'Bajo demanda',
            text: 'Cada página descarga solo los eventos que muestra y las fotos se cargan en lazy loading como WebP optimizados desde una caché de larga duración.',
          },
          {
            lead: 'Funciona sola',
            text: 'Los tests protegen cada despliegue, un proceso nocturno retira los eventos pasados y vuelve a publicar, y un barrido de locales propone eventos nuevos para revisar.',
          },
        ],
      },
      smartnotes: {
        name: 'SmartNotes',
        kind: 'App Android · Open source',
        pitch:
          'Notas de voz privadas, transcritas y traducidas en el móvil. Sin cuenta y sin nube.',
        story:
          'La llevé de la idea a Google Play yo solo: la app, los modelos en el dispositivo, la pipeline de releases y todo el proceso de publicación de Google.',
        highlights: [
          {
            lead: 'IA offline',
            text: 'El speech-to-text Whisper funciona en el dispositivo mediante ONNX, con traducción en el dispositivo. Nada sale del móvil.',
          },
          {
            lead: 'Todo el proceso de Google',
            text: 'Superó el closed test obligatorio de Play Console con 20 testers, y después la ficha de la tienda y la revisión de políticas para pasar a producción.',
          },
          {
            lead: 'Publicada como un producto',
            text: 'Las etiquetas de versión generan releases firmadas en CI. Ya va por la v1.7.0 tras varias releases, disponible en 178 países.',
          },
        ],
      },
      site: {
        name: 'Esta web',
        kind: 'Open source · Portfolio',
        pitch:
          'La página que estás leyendo: una app Angular 22 ligera y rápida, prerenderizada en tres idiomas y alojada gratis.',
        story:
          'Un código pequeño a propósito, para mostrar cómo me gusta trabajar: Angular moderno, tipado estricto y nada innecesario.',
        highlights: [
          {
            lead: 'Angular moderno',
            text: 'Change detection zoneless, signals y signal forms, sin librería de UI.',
          },
          {
            lead: 'Prerenderizada',
            text: 'Páginas estáticas en EN, IT y ES con hreflang, Open Graph y datos estructurados.',
          },
          {
            lead: 'Recomendaciones moderadas',
            text: 'Las reglas de la base de datos permiten enviar una recomendación, pero nunca publicarla.',
          },
        ],
      },
      realestate: {
        name: 'Front end inmobiliario',
        kind: 'Demo',
        pitch:
          'App inmobiliaria responsive con datos simulados, Signal Store, lazy loading y Angular Material.',
        story: '',
        highlights: [],
      },
    },
  },
  skills: {
    eyebrow: 'Habilidades',
    title: 'Con qué trabajo',
    groups: {
      frontend: 'Front end',
      architecture: 'Arquitectura',
      backend: 'Back end y datos',
      delivery: 'Calidad y entrega',
    },
  },
  credentials: {
    eyebrow: 'Formación',
    title: 'Certificaciones, estudios e idiomas',
    certsTitle: 'Certificaciones',
    certs: [
      { name: 'Professional Scrum Master I', issuer: 'Scrum.org', date: 'feb 2026' },
      { name: 'React: De Cero a Experto', issuer: 'Udemy', date: 'ene 2026' },
      { name: 'C1 Advanced (CAE)', issuer: 'Cambridge English', date: 'sep 2019' },
    ],
    educationTitle: 'Estudios',
    education: {
      school: 'I.T.I.S. Luigi Di Savoia',
      degree: 'Bachillerato técnico en Informática',
      years: '2009 – 2014',
    },
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Inglés', level: 'Nativo / bilingüe' },
      { name: 'Italiano', level: 'Nativo / bilingüe' },
      { name: 'Español', level: 'Competencia profesional' },
    ],
  },
  reviews: {
    eyebrow: 'Recomendaciones',
    title: '¿Hemos trabajado juntos?',
    intro: 'Palabras de personas con las que he trabajado.',
    emptyTitle: 'Todavía no hay recomendaciones',
    emptyText: 'Si hemos trabajado juntos, puedes ser la primera persona.',
    loading: 'Cargando recomendaciones…',
    formTitle: 'Deja una recomendación',
    formTip: 'Reviso cada recomendación antes de publicarla. No aparece nada hasta que la apruebo.',
    name: 'Nombre',
    role: 'Puesto y empresa',
    body: 'Recomendación',
    linkedin: 'Perfil de LinkedIn',
    linkedinTip: 'Opcional. Aparece como enlace en tu tarjeta para que se sepa quién la escribió.',
    optional: 'opcional',
    submit: 'Enviar recomendación',
    sent: '¡Gracias! Tu recomendación aparecerá cuando la haya aprobado.',
    failed: 'Algo ha fallado. Inténtalo de nuevo más tarde.',
    closed: 'Las recomendaciones aún no están abiertas. Mientras tanto, escríbeme por LinkedIn.',
    profile: 'Perfil de LinkedIn de',
    errors: {
      required: 'Este campo es obligatorio.',
      minLength: 'Escribe un poco más (mínimo 30 caracteres).',
      maxLength: 'El texto es demasiado largo.',
      pattern: 'Usa un enlace como https://www.linkedin.com/in/tu-nombre',
    },
  },
  contact: {
    github: 'GitHub',
    eyebrow: 'Contacto',
    title: 'Hablemos',
    text: 'Abierto a puestos interesantes, proyectos freelance y una buena conversación sobre Angular. El email es la forma más rápida de contactarme.',
    linkedin: 'Conecta en LinkedIn',
    card: 'Tarjeta de visita digital',
  },
  cv: {
    summaryTitle: 'Perfil',
    summary:
      'Senior Software Engineer con más de 5 años de Angular en producción, ahora full stack en una plataforma de pagos enterprise activa en más de 30 mercados. Llevo mis propios productos de principio a fin, desde la arquitectura y las pipelines de datos hasta la CI, el SEO y los usuarios reales. Me pasé al software tras cuatro años en hostelería en Londres y trabajo con soltura en inglés, italiano y español.',
    experienceTitle: 'Experiencia',
    projectsTitle: 'Proyectos destacados',
    site: {
      name: 'Portfolio',
      pitch:
        'Mi web de CV: una app Angular 22 ligera, prerenderizada en tres idiomas, con este PDF generado a partir de los mismos datos.',
    },
  },
  card: {
    title: 'Tarjeta de visita',
    intro: 'Escanea el código o guarda mi contacto directamente en tu móvil.',
    save: 'Guardar contacto',
    print: 'Imprimir tarjeta',
    printTip:
      'Imprime una tarjeta de 85 × 55 mm. Ajusta la escala al 100 % y desactiva encabezados y pies de página.',
    scan: 'Escanea para visitar',
    back: 'Volver al portfolio',
  },
  root: { pick: 'Elige tu idioma' },
  footer: { source: 'Código en GitHub' },
};
