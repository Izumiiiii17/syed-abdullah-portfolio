export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: 'Work Experience' | 'Leadership & Extracurricular';
  period: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'capgemini',
    role: 'Software Engineer Analyst Intern (A4)',
    company: 'Capgemini',
    type: 'Work Experience',
    period: '06/2026 – 08/2026',
    location: 'Bangalore, India',
    highlights: [
      'Developed and enhanced full-stack application features using Java, Spring Boot Microservices, MySQL, and Angular within an Agile SDLC.',
      'Integrated the Angular frontend, Spring Boot RESTful APIs, and MySQL database to deliver end-to-end functionality.',
      'Debugged and resolved defects across frontend, backend, and database layers, supporting integration across services.',
    ],
    technologies: ['Java', 'Spring Boot', 'Microservices', 'Angular', 'MySQL', 'RESTful APIs', 'Agile'],
  },
  {
    id: 'suprmentr',
    role: 'Full Stack Web Development Intern',
    company: 'SuprMentr Technologies Pvt Ltd',
    type: 'Work Experience',
    period: '01/2026 – 04/2026',
    location: 'Bangalore, India',
    highlights: [
      'Contributed to 3+ live web projects, implementing frontend and backend features in Agile development workflows.',
      'Debugged and enhanced existing applications to deliver scalable web solutions on schedule.',
    ],
    technologies: ['React.js', 'TypeScript', 'Node.js', 'RESTful APIs', 'Agile'],
  },
  {
    id: 'under-25',
    role: 'Hustler (Marketing, Sales & Logistics)',
    company: 'Under 25',
    type: 'Leadership & Extracurricular',
    period: '12/2022 – 03/2023',
    location: 'Bangalore, India',
    highlights: [
      'Managed marketing, sales, and logistics for a youth festival with 35,000+ attendees, coordinating 7 stages and 500+ sessions; secured 5+ sponsorships.',
    ],
    technologies: ['Operations', 'Sponsorships', 'Cross-Team Coordination'],
  },
];
