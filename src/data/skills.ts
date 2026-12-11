export interface SkillItem {
  name: string;
  note: string;
  projectSlugs: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: 'violet' | 'cyan';
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    accent: 'violet',
    items: [
      { name: 'Java', note: 'Spring Boot microservices, OOP, and DSA', projectSlugs: ['stayfinder'] },
      {
        name: 'Python',
        note: 'Quantum ML, FastAPI/Flask APIs, neuro-fuzzy systems & Raspberry Pi IoT',
        projectSlugs: ['quantaweather', 'drunk-driving-detection', 'antiquachain', 'soft-computing'],
      },
      {
        name: 'JavaScript',
        note: 'NASA environmental analytics, D3.js dashboards & web apps',
        projectSlugs: ['greenhouse-gas', 'quantaweather'],
      },
      {
        name: 'TypeScript',
        note: 'Typed React, Angular, Next.js & Express applications',
        projectSlugs: ['stayfinder', 'nutriguide', 'borgir', 'antiquachain'],
      },
      {
        name: 'SQL',
        note: 'Relational schemas & queries on MySQL and PostgreSQL/Supabase',
        projectSlugs: ['stayfinder', 'nutriguide', 'antiquachain'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'cyan',
    items: [
      { name: 'Spring Boot', note: 'Spring Boot 3.4 microservices & Spring Security', projectSlugs: ['stayfinder'] },
      { name: 'Microservices', note: 'Eureka discovery, API Gateway, OpenFeign & RabbitMQ', projectSlugs: ['stayfinder'] },
      {
        name: 'RESTful APIs',
        note: 'API design, Swagger docs & Postman verification',
        projectSlugs: ['stayfinder', 'quantaweather', 'greenhouse-gas', 'antiquachain'],
      },
      { name: 'Node.js', note: 'Express + Prisma + Socket.io backend services', projectSlugs: ['antiquachain'] },
      { name: 'FastAPI', note: 'High-speed Python ML & OpenEnv inference APIs', projectSlugs: ['quantaweather', 'antiquachain'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'violet',
    items: [
      { name: 'Angular', note: 'Angular 21 Material client with JWT auth interceptor', projectSlugs: ['stayfinder'] },
      {
        name: 'React.js',
        note: 'SPAs, Next.js dashboards, PWA & geospatial interfaces',
        projectSlugs: ['quantaweather', 'nutriguide', 'greenhouse-gas', 'borgir', 'antiquachain'],
      },
      { name: 'HTML5 & CSS3', note: 'Semantic layouts, Tailwind CSS & multi-hub pages', projectSlugs: ['blogging-website', 'borgir', 'greenhouse-gas'] },
      { name: 'D3.js', note: 'Interactive environmental & climate data visualizations', projectSlugs: ['greenhouse-gas', 'quantaweather'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    accent: 'cyan',
    items: [
      { name: 'MySQL', note: 'Per-service relational persistence in StayFinder', projectSlugs: ['stayfinder'] },
      { name: 'MongoDB', note: 'Structured climate data storage & NoSQL document modeling', projectSlugs: ['quantaweather'] },
      { name: 'Supabase', note: 'PostgreSQL persistence & authentication in NutriGuide', projectSlugs: ['nutriguide'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & Quantum',
    accent: 'violet',
    items: [
      {
        name: 'Machine Learning',
        note: 'Model training, evaluation & neuro-fuzzy risk classification',
        projectSlugs: ['quantaweather', 'soft-computing', 'drunk-driving-detection'],
      },
      { name: 'PyTorch', note: 'Deep learning baseline & hybrid model development', projectSlugs: ['quantaweather'] },
      { name: 'Qiskit & Cirq', note: 'Variational quantum circuits for weather modeling', projectSlugs: ['quantaweather'] },
      { name: 'PennyLane', note: 'Quantum machine learning workflow experimentation', projectSlugs: ['quantaweather'] },
    ],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Tools',
    accent: 'cyan',
    items: [
      { name: 'AWS', note: 'Cloud deployment & uptime management', projectSlugs: ['quantaweather'] },
      { name: 'Git & GitHub', note: 'Version control across 15 public repositories', projectSlugs: ['stayfinder', 'nutriguide', 'quantaweather'] },
      { name: 'Postman', note: 'End-to-end REST API testing & collections', projectSlugs: ['stayfinder'] },
      { name: 'GitHub Copilot & Cursor', note: 'AI-accelerated engineering & debugging workflows', projectSlugs: ['stayfinder', 'antiquachain'] },
    ],
  },
];

export const CORE_CONCEPTS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming (OOP)',
  'SDLC & Agile',
  'API Integration',
  'Debugging',
  'Performance Optimization',
];
