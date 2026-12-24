export interface ProfileStat {
  label: string;
  value: string;
  detail: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Competition' | 'Certification';
  highlight?: string;
  description: string;
  relatedProjectSlug?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export const PROFILE = {
  name: 'Syed Abdullah Hussaini',
  monogram: 'SAH',
  headlineTitle: 'Software Engineer',
  roleLine: 'Software Engineer · Full Stack Developer · Java, Spring Boot, Angular, React.js',
  heroTagline: 'Engineering Beyond Boundaries.',
  heroIntro:
    'Computer Science graduate (B.Tech, 2026) with full-stack internship experience at Capgemini and SuprMentr Technologies—building scalable systems with Java, Spring Boot, Microservices, Angular, React.js, Node.js, AWS, and applied AI/ML.',
  aboutParagraphs: [
    'I build end-to-end software across Java Spring Boot microservices, MySQL, Angular, React.js, and Node.js—grounded in strong Data Structures & Algorithms, OOP, RESTful APIs, and Agile SDLC.',
    'Beyond full-stack web engineering, I explore applied AI/ML, quantum-enhanced climate modeling, and IoT systems—focused on clean architecture, performance optimization, and practical impact.',
  ],
  availability: 'Open to Software Engineer & Full Stack Roles',
  location: 'Bangalore, India',
  email: 'syedabdullah.h34@gmail.com',
  phone: '+91-6360854399',
  githubUsername: 'Izumiiiii17',
  githubUrl: 'https://github.com/Izumiiiii17',
  linkedinUrl: 'https://www.linkedin.com/in/syed-abdullah-hussaini-/',
  resumePath: `${import.meta.env.BASE_URL}Syed_Abdullah_Hussaini_Resume.pdf`,
  resumeFilename: 'Syed_Abdullah_Hussaini_Resume.pdf',
  heroFloatingLabels: ['JAVA', 'SPRING BOOT', 'ANGULAR', 'REACT', 'AWS'],
  stats: [
    {
      label: 'Full-Stack Internships',
      value: '2',
      detail: 'Capgemini (A4) & SuprMentr Technologies',
    },
    {
      label: 'Public GitHub Repos',
      value: '15',
      detail: 'Synced live via GitHub REST API',
    },
    {
      label: 'Core Domains',
      value: '6+',
      detail: 'Microservices, Web, AI/ML, Quantum & IoT',
    },
    {
      label: 'B.Tech CSE (IoT)',
      value: '2026',
      detail: 'Presidency University, Bangalore',
    },
  ] as ProfileStat[],
  education: [
    {
      institution: 'Presidency University',
      degree: 'B.Tech in Computer Science Engineering (IoT Specialization)',
      period: '08/2022 – 07/2026',
      location: 'Bangalore, India',
    },
    {
      institution: 'Vignan Independent PU College',
      degree: 'Senior Secondary (Class XII)',
      period: '06/2020 – 05/2022',
      location: 'Hospet, India',
    },
  ] as EducationItem[],
  achievements: [
    {
      id: 'nasa-space-apps-2024',
      title: 'Galactic Problem Solver',
      issuer: 'NASA International Space Apps Challenge 2024',
      year: '2024',
      category: 'Competition',
      highlight: 'Global Recognition',
      description:
        'Awarded for "Uncover the Role of Greenhouse Gases in Your Neighborhood!" — built using NASA APIs for atmospheric fire and plume analytics.',
      relatedProjectSlug: 'greenhouse-gas',
    },
    {
      id: 'microsoft-linkedin-genai',
      title: 'Career Essentials in Data Analysis & Generative AI',
      issuer: 'Microsoft / LinkedIn',
      year: '2024',
      category: 'Certification',
      description: 'Applied Generative AI and analytical data workflows.',
    },
    {
      id: 'codechef-java-dsa',
      title: 'Data Structures and Algorithms using Java',
      issuer: 'CodeChef',
      year: '2024',
      category: 'Certification',
      description: 'Algorithmic problem-solving and complexity optimization in Java.',
    },
  ] as Achievement[],
};
