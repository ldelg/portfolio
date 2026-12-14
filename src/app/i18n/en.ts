export const en = {
  meta: {
    cvTitle: 'Luca Del Grosso · CV',
    title: 'Luca Del Grosso · Senior Software Engineer (Angular)',
    description:
      'Full-stack engineer based in Spain. Angular, TypeScript and Java Spring, from enterprise payment platforms to products I run myself.',
    cardTitle: 'Luca Del Grosso · Business card',
    cardDescription:
      'Digital business card of Luca Del Grosso. Save the contact or scan the QR code.',
    locale: 'en_GB',
  },
  nav: {
    label: 'Sections',
    journey: 'Journey',
    projects: 'Projects',
    skills: 'Skills',
    credentials: 'Background',
    reviews: 'Recommendations',
    contact: 'Contact',
    language: 'Language',
    theme: 'Toggle dark mode',
    skip: 'Skip to content',
    home: 'Home',
  },
  hero: {
    open: 'Open to opportunities',
    cv: 'Download CV',
    role: 'Senior Software Engineer · Full Stack (Angular)',
    location: 'Based in Spain',
    lead: 'I build fast, maintainable Angular front ends and the services behind them, from enterprise payment platforms to products I run myself.',
    story:
      'I got here the long way: four years in London hotels, a year in fintech customer care, then code.',
    work: 'See my work',
    contact: 'Get in touch',
    card: 'Business card',
    route: 'The route so far',
    stops: [
      { year: '2016', place: 'London', what: 'Hotels' },
      { year: '2020', place: 'Vienna', what: 'Bitpanda · Customer care' },
      { year: '2021', place: 'Barcelona', what: 'Bitpanda · Angular dev' },
      { year: '2024', place: 'Remote', what: 'Capgemini · Senior web dev' },
      { year: '2026', place: 'Today', what: 'NTT DATA · Full stack' },
    ],
    stats: [
      { value: '5+', label: 'years shipping Angular' },
      { value: '30+', label: 'markets on the payments platform I work on' },
      { value: '3', label: 'working languages' },
    ],
  },
  journey: {
    eyebrow: 'Career switch',
    title: 'From the front desk to full stack',
    intro: 'Five stops between a London hotel lobby and enterprise software.',
    tip: 'An arrow marks a promotion within the same hotel.',
    now: 'Now',
    stages: {
      hospitality: {
        period: '2016 – 2020',
        place: 'London, UK',
        role: 'Hospitality',
        org: 'Luxury hotels & members’ clubs',
        text: 'Night shifts, front desks and reservations at some of London’s best-known addresses.',
        points: [
          'Reservations Agent · Soho House & Co · Apr 2019 – Aug 2020',
          'Receptionist → Night Manager · 11 Cadogan Gardens · Jul 2018 – Mar 2019',
          'Night Receptionist · Egerton House Hotel · Jul 2017 – May 2018',
          'Night Porter → Receptionist · DoubleTree by Hilton Chelsea · Jul 2016 – Jul 2017',
        ],
      },
      care: {
        period: 'Aug 2020 – May 2021',
        place: 'Vienna, Austria',
        role: 'Customer Care Specialist',
        org: 'Bitpanda',
        text: 'Supporting customers of a European investment platform: the step from hospitality into tech.',
        points: [] as string[],
      },
      bitpanda: {
        period: 'May 2021 – Jun 2024',
        place: 'Barcelona, Spain · hybrid',
        role: 'Web Developer (Angular)',
        org: 'Bitpanda',
        text: 'My first engineering role, in an English-speaking Scrum team.',
        points: [
          'Facade pattern and lazy-loaded features',
          'Mobile-first interfaces',
          'Unit tests with Jest',
        ],
      },
      capgemini: {
        period: 'Jun 2024 – May 2026',
        place: 'Remote',
        role: 'Web Developer',
        org: 'Capgemini',
        text: 'Angular 19/20 apps for public and private sector clients, with international teams and tight deadlines.',
        points: [
          'Clean architecture and micro-frontends',
          'Proprietary UI component library',
          'NgRx, RxJS and Jest',
          'Refactors to standalone components, signals and Signal Store',
        ],
      },
      ntt: {
        period: 'May 2026 – present',
        place: 'External consultant',
        role: 'Full Stack Engineer',
        org: 'NTT DATA',
        text: 'Enterprise payment orchestration platform for a major insurance group, live in 30+ markets.',
        points: [
          'End-to-end payment features across a multi-repo backend',
          'PSP integration debugging and account provisioning',
          'Angular 21, Java Spring MVC & Cloud Config, JPA/Hibernate, MySQL, ActiveMQ',
          'AWS EKS, Jenkins, GitLab, SonarQube and Splunk in a PCI-DSS environment',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Things I build and run',
    intro:
      'Products I own end to end: architecture, front end, back end, data pipelines, CI and real users.',
    visit: 'Visit site',
    source: 'Source code',
    play: 'Google Play',
    more: 'Smaller projects',
    items: {
      assets: {
        name: 'Assets Scanner',
        kind: 'SaaS · Full stack',
        pitch:
          'A subscription trend scanner for 1,600 crypto assets, stocks and ETFs that I designed, built and run end to end.',
        story:
          'I own every layer: the Angular app, the database and serverless back end, the Python data pipeline, billing, push alerts and releases. Users get a scanner, charts, alerts, their own scripts and an AI connector in one plan.',
        highlights: [
          {
            lead: 'Live where it matters',
            text: 'Crypto prices stream in real time from the exchanges. Everything else refreshes automatically every 4 hours through scheduled jobs, with an alert if a run ever fails.',
          },
          {
            lead: 'Guarded by CI',
            text: 'Every change runs unit, database and back-end tests, end-to-end browser flows against the real schema, and security scans before it can ship.',
          },
          {
            lead: 'On demand across the stack',
            text: 'Pages, list rows and chart data load only when needed, and charts are cached per scan cycle, so reopening one costs no server call.',
          },
          {
            lead: 'Production grade',
            text: 'Subscriptions, two-factor sign-in, five languages and a public AI connector listed in the official MCP Registry.',
          },
        ],
      },
      fiestavia: {
        name: 'Fiestavia',
        kind: 'Web platform · Full stack',
        pitch:
          'Every fiesta and event on the Costa Blanca in one place, in 7 languages, built to be found on Google and in AI answers.',
        story:
          'I built the front end, the event catalogue and its database, the edge logic and the automation that keeps it current. Search and AI visibility were design goals from day one, not an afterthought.',
        highlights: [
          {
            lead: 'SEO at scale',
            text: 'Over 1,600 prerendered pages across 7 languages, each with its own titles, hreflang links and structured event data.',
          },
          {
            lead: 'GEO for AI search',
            text: 'An llms.txt guide and edge rules that let verified AI answer engines read and cite the site, while training crawlers and scrapers stay out.',
          },
          {
            lead: 'On demand',
            text: 'Each page fetches only the events it shows, and photos load lazily as optimised WebP from a long-lived cache.',
          },
          {
            lead: 'Runs itself',
            text: 'Tests gate every deploy, a nightly job retires past events and republishes, and a venue sweep proposes new events for review.',
          },
        ],
      },
      smartnotes: {
        name: 'SmartNotes',
        kind: 'Android app · Open source',
        pitch:
          'Private voice notes, transcribed and translated on the phone. No account, no cloud.',
        story:
          'I took it from idea to Google Play on my own: the app, the on-device models, the release pipeline and Google’s full publishing process.',
        highlights: [
          {
            lead: 'Offline AI',
            text: 'Whisper speech-to-text runs on the device through ONNX, with on-device translation. Nothing leaves the phone.',
          },
          {
            lead: 'Through Google’s process',
            text: 'Passed the mandatory Play Console closed test with 20 testers, then store listing and policy review for production access.',
          },
          {
            lead: 'Shipped like a product',
            text: 'Version tags build signed releases in CI. Now on v1.7.0 after repeated releases, available in 178 countries.',
          },
        ],
      },
      site: {
        name: 'This site',
        kind: 'Open source · Portfolio',
        pitch:
          'The page you are reading: a lean, fast Angular 22 app, prerendered in three languages and hosted for free.',
        story:
          'A small codebase on purpose, to show how I like to build: modern Angular, strict types and nothing that is not needed.',
        highlights: [
          {
            lead: 'Modern Angular',
            text: 'Zoneless change detection, signals and signal forms, with no UI library.',
          },
          {
            lead: 'Prerendered',
            text: 'Static EN, IT and ES pages with hreflang, Open Graph and structured data.',
          },
          {
            lead: 'Moderated reviews',
            text: 'Database rules let visitors submit a recommendation but never publish one.',
          },
        ],
      },
      realestate: {
        name: 'Real-estate front end',
        kind: 'Demo',
        pitch:
          'Responsive property app on mocked data, with Signal Store, lazy loading and Angular Material.',
        story: '',
        highlights: [] as { lead: string; text: string }[],
      },
    },
  },
  skills: {
    eyebrow: 'Skills',
    title: 'What I work with',
    groups: {
      frontend: 'Front end',
      architecture: 'Architecture',
      backend: 'Back end & data',
      delivery: 'Quality & delivery',
    },
  },
  credentials: {
    eyebrow: 'Background',
    title: 'Certifications, education & languages',
    certsTitle: 'Certifications',
    certs: [
      { name: 'Professional Scrum Master I', issuer: 'Scrum.org', date: 'Feb 2026' },
      { name: 'React: De Cero a Experto', issuer: 'Udemy', date: 'Jan 2026' },
      { name: 'C1 Advanced (CAE)', issuer: 'Cambridge English', date: 'Sep 2019' },
    ],
    educationTitle: 'Education',
    education: {
      school: 'I.T.I.S. Luigi Di Savoia',
      degree: 'High school diploma, Information Technology',
      years: '2009 – 2014',
    },
    languagesTitle: 'Languages',
    languages: [
      { name: 'English', level: 'Native / bilingual' },
      { name: 'Italian', level: 'Native / bilingual' },
      { name: 'Spanish', level: 'Professional working' },
    ],
  },
  reviews: {
    eyebrow: 'Recommendations',
    title: 'Worked with me?',
    intro: 'Words from people I have worked with.',
    emptyTitle: 'No recommendations yet',
    emptyText: 'If we have worked together, you could be the first.',
    loading: 'Loading recommendations…',
    formTitle: 'Leave a recommendation',
    formTip:
      'Every recommendation is reviewed before it is published. Nothing appears until I approve it.',
    name: 'Name',
    role: 'Role & company',
    body: 'Recommendation',
    linkedin: 'LinkedIn profile',
    linkedinTip: 'Optional. Shown as a link on your card so readers can see who wrote it.',
    optional: 'optional',
    submit: 'Send recommendation',
    sent: 'Thank you! Your recommendation will appear once it has been approved.',
    failed: 'Something went wrong. Please try again later.',
    closed: 'Recommendations are not open yet. Please reach me on LinkedIn in the meantime.',
    profile: 'LinkedIn profile of',
    errors: {
      required: 'This field is required.',
      minLength: 'Please write a little more (30 characters minimum).',
      maxLength: 'That is a bit too long.',
      pattern: 'Use a link like https://www.linkedin.com/in/your-name',
    } as Record<string, string>,
  },
  contact: {
    github: 'GitHub',
    eyebrow: 'Contact',
    title: 'Let’s talk',
    text: 'Open to interesting roles, freelance work and a good conversation about Angular. Email is the quickest way to reach me.',
    linkedin: 'Connect on LinkedIn',
    card: 'Digital business card',
  },
  cv: {
    summaryTitle: 'Profile',
    summary:
      'Senior Software Engineer with 5+ years of Angular in production, now full stack on an enterprise payment platform live in 30+ markets. I own my own products end to end, from architecture and data pipelines to CI, SEO and real users. I moved into software after four years in London hospitality and work fluently in English, Italian and Spanish.',
    experienceTitle: 'Experience',
    projectsTitle: 'Selected projects',
    site: {
      name: 'Portfolio',
      pitch:
        'My CV site: a lean Angular 22 app, prerendered in three languages, with this PDF generated from the same data.',
    },
  },
  card: {
    title: 'Business card',
    intro: 'Scan the code or save my contact straight to your phone.',
    save: 'Save contact',
    print: 'Print card',
    printTip: 'Prints one 85 × 55 mm card. Set the scale to 100% and turn off headers and footers.',
    scan: 'Scan to visit',
    back: 'Back to portfolio',
  },
  root: { pick: 'Choose your language' },
  footer: { source: 'Source on GitHub' },
};

export type Dictionary = typeof en;
