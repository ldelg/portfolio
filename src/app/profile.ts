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

export const projects = [
  {
    id: 'assets',
    url: 'https://assetsscanner.com',
    repo: '',
    stack: ['Angular 21', 'Python', 'Supabase', 'MCP'],
  },
  {
    id: 'fiestavia',
    url: 'https://fiestavia.com',
    repo: '',
    stack: ['React 19', 'Cloudflare', 'D1'],
  },
  {
    id: 'smartnotes',
    url: '',
    repo: 'https://github.com/ldelg/Smart-Offline-Notes-Ionic-MobileApp',
    stack: ['Ionic', 'Angular', 'ONNX'],
  },
] as const;

export const smallProjects = [
  {
    id: 'realestate',
    repo: 'https://github.com/ldelg/Real-Estate-FrontEnd-Angular20',
    stack: ['Angular 20', 'Signal Store', 'Material'],
  },
  {
    id: 'site',
    repo: 'https://github.com/ldelg/portfolio',
    stack: ['Angular 22', 'Supabase', 'Cloudflare'],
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
    ],
  },
  {
    id: 'backend',
    items: [
      'Java Spring',
      'JPA / Hibernate',
      'MySQL',
      'ActiveMQ',
      'Supabase',
      'Python',
      'Cloudflare Pages & D1',
    ],
  },
  {
    id: 'delivery',
    items: ['Jest', 'Karma', 'SonarQube', 'Git', 'GitLab', 'Jenkins', 'AWS EKS', 'Splunk', 'Scrum'],
  },
] as const;
