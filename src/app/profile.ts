export const profile = {
  name: 'Luca Del Grosso',
  title: 'Senior Software Engineer',
  email: 'ldelg@proton.me',
  linkedin: 'https://www.linkedin.com/in/luca-del-grosso-432a201a0/',
  github: 'https://github.com/ldelg',
  repo: 'https://github.com/ldelg/portfolio',
};

export const stages = [
  { id: 'ntt', stack: ['Angular 21', 'Java Spring', 'AWS EKS'] },
  { id: 'capgemini', stack: ['Angular 19/20', 'NgRx', 'Micro-frontends'] },
  { id: 'bitpanda', stack: ['Angular', 'Jest', 'Scrum'] },
  { id: 'care', stack: [] },
  { id: 'hospitality', stack: [] },
] as const;

export const featured = [
  {
    id: 'assets',
    links: [{ kind: 'visit', href: 'https://assetsscanner.com' }],
    stack: [
      'Angular 21',
      'TypeScript',
      'PostgreSQL',
      'Serverless functions',
      'Python',
      'CI / E2E tests',
    ],
  },
  {
    id: 'fiestavia',
    links: [{ kind: 'visit', href: 'https://fiestavia.com' }],
    stack: ['React 19', 'TypeScript', 'Vite', 'Edge functions', 'SQL', 'SEO & GEO', 'Playwright'],
  },
] as const;

export const projects = [
  {
    id: 'smartnotes',
    links: [
      {
        kind: 'play',
        href: 'https://play.google.com/store/apps/details?id=io.ldelg.smartofflinenotes',
      },
      { kind: 'source', href: 'https://github.com/ldelg/Smart-Offline-Notes-Ionic-MobileApp' },
    ],
    stack: ['Angular 20', 'Ionic', 'Capacitor', 'ONNX / Whisper', 'CI releases'],
  },
  {
    id: 'site',
    links: [{ kind: 'source', href: 'https://github.com/ldelg/portfolio' }],
    stack: ['Angular 22', 'TypeScript', 'Signals', 'Prerendering', 'Row-level security'],
  },
] as const;

export const smallProjects = [
  {
    id: 'realestate',
    href: 'https://github.com/ldelg/Real-Estate-FrontEnd-Angular20',
    stack: ['Angular 20', 'Signal Store', 'Material'],
  },
] as const;

export const skills = [
  {
    id: 'frontend',
    items: [
      'Angular',
      'Signals & Signal Store',
      'NgRx',
      'RxJS',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS / SCSS',
      'Angular Material',
      'Bootstrap',
      'React 19',
      'Redux Toolkit',
      'TanStack',
      'Lit / Web Components',
      'Storybook',
      'Ionic',
    ],
  },
  {
    id: 'architecture',
    items: [
      'Micro-frontends',
      'Clean architecture',
      'Facade pattern',
      'Lazy loading',
      'Mobile first',
      'REST APIs',
      'SEO & GEO',
    ],
  },
  {
    id: 'backend',
    items: [
      'Java Spring',
      'JPA / Hibernate',
      'MySQL',
      'ActiveMQ',
      'Python',
      'PostgreSQL',
      'Serverless & edge functions',
    ],
  },
  {
    id: 'delivery',
    items: [
      'Jest',
      'Vitest',
      'Playwright',
      'Karma',
      'SonarQube',
      'Git',
      'GitLab',
      'Jenkins',
      'AWS EKS',
      'Splunk',
      'GitHub Actions',
      'Scrum',
    ],
  },
] as const;
