export type RepoCategory =
  | 'Featured'
  | 'Full Stack & AI'
  | 'Web3 & Fintech'
  | 'Academic & Prototypes'
  | 'Hackathon Fork'
  | 'Setup / Empty';

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  verifiedSummary: string;
  category: RepoCategory;
  caseStudySlug?: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  fork: boolean;
  default_branch: string;
  size: number;
}

export interface GithubUserSummary {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface RawGithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  fork: boolean;
  default_branch: string;
  size: number;
}

const USERNAME = 'Izumiiiii17';
const CACHE_KEY = 'sah_github_repos_v1';
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

const REPO_METADATA_MAP: Record<
  string,
  { summary: string; category: RepoCategory; caseStudySlug?: string }
> = {
  StayFinder: {
    summary:
      '8-service Spring Boot 3.4 & Spring Cloud hotel booking microservices system with Eureka, API Gateway, RabbitMQ, MySQL, and Angular 21 frontend.',
    category: 'Featured',
    caseStudySlug: 'stayfinder',
  },
  QuantaWeather: {
    summary:
      'Quantum-enhanced climate forecasting platform pairing a 4-qubit Cirq variational forecaster & Python REST API with a React + Mapbox/Leaflet frontend.',
    category: 'Featured',
    caseStudySlug: 'quantaweather',
  },
  'CIT-28-Capstone-Project': {
    summary:
      'NutriGuide: AI-powered nutrition & fitness planner for athletes (React, TypeScript, Tailwind, Supabase, Recharts, Zod, PWA) aligned with UN SDGs 2 & 3.',
    category: 'Featured',
    caseStudySlug: 'nutriguide',
  },
  'greenhouse-gas': {
    summary:
      'NASA Space Apps Challenge 2024 team project ("Uncover the Role of Greenhouse Gases") with Next.js 14, fire/plume detection, and NASA datasets.',
    category: 'Hackathon Fork',
    caseStudySlug: 'greenhouse-gas',
  },
  Borgir: {
    summary:
      'Responsive food discovery and ordering SPA built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.',
    category: 'Featured',
    caseStudySlug: 'borgir',
  },
  'Blogging-website': {
    summary:
      'Multi-hub static editorial blog UI design (Tech, Fitness, Food, Money hubs, reader & writer layouts) built with HTML5, CSS3, and Parcel.',
    category: 'Featured',
    caseStudySlug: 'blogging-website',
  },
  antiquachain: {
    summary:
      'Full-stack Web3 antique marketplace (Next.js 14, Express, Prisma, Socket.io, Solidity) + OpenEnv FastAPI RL agent negotiation environment.',
    category: 'Full Stack & AI',
    caseStudySlug: 'antiquachain',
  },
  'Soft-Computing': {
    summary:
      'Neuro-Fuzzy ICU Patient Risk Assessment System combining a 20-rule Mamdani fuzzy inference engine (scikit-fuzzy) and MLP ANN (scikit-learn) in Streamlit.',
    category: 'Full Stack & AI',
    caseStudySlug: 'soft-computing',
  },
  Meme: {
    summary:
      'Cross-chain Web3 token swap and gamified achievement interface using React, TypeScript, wagmi, viem, ethers, and Router Protocol SDK.',
    category: 'Web3 & Fintech',
  },
  SwiggyLite: {
    summary:
      'Early multi-page HTML/CSS food delivery UI prototype featuring restaurant listings, cart layout, and sign-in screens.',
    category: 'Academic & Prototypes',
  },
  'AI-ML': {
    summary:
      'Academic Jupyter Notebook repository containing AI/ML laboratory experiments (Labsheets 1–9).',
    category: 'Academic & Prototypes',
  },
  Portfolio: {
    summary:
      'Early foundational personal portfolio built using semantic HTML5 and custom CSS3.',
    category: 'Academic & Prototypes',
  },
  'restaurant-website': {
    summary:
      'Early static HTML/CSS restaurant showcase and menu gallery landing page.',
    category: 'Academic & Prototypes',
  },
  'Quanta-W': {
    summary: 'Initial empty repository created during QuantaWeather project setup.',
    category: 'Setup / Empty',
  },
  Quanta: {
    summary: 'Initial empty repository created during QuantaWeather project setup.',
    category: 'Setup / Empty',
  },
};

export const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 1,
    name: 'StayFinder',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.StayFinder.summary,
    category: 'Featured',
    caseStudySlug: 'stayfinder',
    html_url: 'https://github.com/Izumiiiii17/StayFinder',
    homepage: null,
    language: 'TypeScript',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-06-22T15:47:53Z',
    updated_at: '2026-06-22T16:09:39Z',
    fork: false,
    default_branch: 'main',
    size: 1024,
  },
  {
    id: 2,
    name: 'Soft-Computing',
    description: 'ICU Patient Risk Assessment System using Fuzzy Logic and Artificial Neural Networks',
    verifiedSummary: REPO_METADATA_MAP['Soft-Computing'].summary,
    category: 'Full Stack & AI',
    caseStudySlug: 'soft-computing',
    html_url: 'https://github.com/Izumiiiii17/Soft-Computing',
    homepage: null,
    language: 'Python',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-04-22T14:39:04Z',
    updated_at: '2026-04-22T14:41:15Z',
    fork: false,
    default_branch: 'main',
    size: 420,
  },
  {
    id: 3,
    name: 'antiquachain',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.antiquachain.summary,
    category: 'Full Stack & AI',
    caseStudySlug: 'antiquachain',
    html_url: 'https://github.com/Izumiiiii17/antiquachain',
    homepage: 'https://huggingface.co/spaces/SyedABD/antiquachain',
    language: 'HTML',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2026-03-30T06:13:53Z',
    updated_at: '2026-03-30T06:58:34Z',
    fork: false,
    default_branch: 'main',
    size: 2400,
  },
  {
    id: 4,
    name: 'CIT-28-Capstone-Project',
    description: 'AI-powered nutrition planner syncing diet with fitness for healthier lifestyles.',
    verifiedSummary: REPO_METADATA_MAP['CIT-28-Capstone-Project'].summary,
    category: 'Featured',
    caseStudySlug: 'nutriguide',
    html_url: 'https://github.com/Izumiiiii17/CIT-28-Capstone-Project',
    homepage: null,
    language: 'TypeScript',
    topics: [],
    stargazers_count: 1,
    forks_count: 1,
    created_at: '2025-08-19T04:26:08Z',
    updated_at: '2025-12-11T05:00:35Z',
    fork: false,
    default_branch: 'main',
    size: 8500,
  },
  {
    id: 5,
    name: 'Borgir',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.Borgir.summary,
    category: 'Featured',
    caseStudySlug: 'borgir',
    html_url: 'https://github.com/Izumiiiii17/Borgir',
    homepage: 'https://borgir-theta.vercel.app',
    language: 'TypeScript',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-11-26T17:29:28Z',
    updated_at: '2024-12-08T16:36:23Z',
    fork: false,
    default_branch: 'main',
    size: 512,
  },
  {
    id: 6,
    name: 'Meme',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.Meme.summary,
    category: 'Web3 & Fintech',
    html_url: 'https://github.com/Izumiiiii17/Meme',
    homepage: null,
    language: 'TypeScript',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-12-01T15:33:48Z',
    updated_at: '2024-12-01T15:38:25Z',
    fork: false,
    default_branch: 'main',
    size: 320,
  },
  {
    id: 7,
    name: 'SwiggyLite',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.SwiggyLite.summary,
    category: 'Academic & Prototypes',
    html_url: 'https://github.com/Izumiiiii17/SwiggyLite',
    homepage: null,
    language: 'HTML',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-11-18T05:41:27Z',
    updated_at: '2024-11-18T05:42:39Z',
    fork: false,
    default_branch: 'main',
    size: 180,
  },
  {
    id: 8,
    name: 'QuantaWeather',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.QuantaWeather.summary,
    category: 'Featured',
    caseStudySlug: 'quantaweather',
    html_url: 'https://github.com/Izumiiiii17/QuantaWeather',
    homepage: 'https://quanta-weather.vercel.app',
    language: 'Python',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-11-15T22:21:04Z',
    updated_at: '2024-11-15T22:52:36Z',
    fork: false,
    default_branch: 'main',
    size: 15000,
  },
  {
    id: 9,
    name: 'Quanta-W',
    description: null,
    verifiedSummary: REPO_METADATA_MAP['Quanta-W'].summary,
    category: 'Setup / Empty',
    html_url: 'https://github.com/Izumiiiii17/Quanta-W',
    homepage: null,
    language: null,
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-11-15T22:47:37Z',
    updated_at: '2024-11-15T22:47:38Z',
    fork: false,
    default_branch: 'main',
    size: 0,
  },
  {
    id: 10,
    name: 'Quanta',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.Quanta.summary,
    category: 'Setup / Empty',
    html_url: 'https://github.com/Izumiiiii17/Quanta',
    homepage: null,
    language: null,
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-11-15T22:45:19Z',
    updated_at: '2024-11-15T22:45:19Z',
    fork: false,
    default_branch: 'main',
    size: 0,
  },
  {
    id: 11,
    name: 'AI-ML',
    description: null,
    verifiedSummary: REPO_METADATA_MAP['AI-ML'].summary,
    category: 'Academic & Prototypes',
    html_url: 'https://github.com/Izumiiiii17/AI-ML',
    homepage: null,
    language: 'Jupyter Notebook',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-09-05T16:18:36Z',
    updated_at: '2024-10-25T05:06:36Z',
    fork: false,
    default_branch: 'main',
    size: 400,
  },
  {
    id: 12,
    name: 'Portfolio',
    description: null,
    verifiedSummary: REPO_METADATA_MAP.Portfolio.summary,
    category: 'Academic & Prototypes',
    html_url: 'https://github.com/Izumiiiii17/Portfolio',
    homepage: null,
    language: 'HTML',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-10-13T18:19:08Z',
    updated_at: '2024-10-13T18:19:48Z',
    fork: false,
    default_branch: 'main',
    size: 40,
  },
  {
    id: 13,
    name: 'restaurant-website',
    description: null,
    verifiedSummary: REPO_METADATA_MAP['restaurant-website'].summary,
    category: 'Academic & Prototypes',
    html_url: 'https://github.com/Izumiiiii17/restaurant-website',
    homepage: null,
    language: 'HTML',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-10-13T18:17:42Z',
    updated_at: '2024-10-13T18:18:27Z',
    fork: false,
    default_branch: 'main',
    size: 200,
  },
  {
    id: 14,
    name: 'Blogging-website',
    description: null,
    verifiedSummary: REPO_METADATA_MAP['Blogging-website'].summary,
    category: 'Featured',
    caseStudySlug: 'blogging-website',
    html_url: 'https://github.com/Izumiiiii17/Blogging-website',
    homepage: null,
    language: 'CSS',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-10-13T18:14:00Z',
    updated_at: '2024-10-13T18:16:56Z',
    fork: false,
    default_branch: 'main',
    size: 210,
  },
  {
    id: 15,
    name: 'greenhouse-gas',
    description: null,
    verifiedSummary: REPO_METADATA_MAP['greenhouse-gas'].summary,
    category: 'Hackathon Fork',
    caseStudySlug: 'greenhouse-gas',
    html_url: 'https://github.com/Izumiiiii17/greenhouse-gas',
    homepage: null,
    language: 'JavaScript',
    topics: [],
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-10-05T13:29:58Z',
    updated_at: '2024-10-06T07:09:19Z',
    fork: true,
    default_branch: 'main',
    size: 4200,
  },
];

function enrichRepo(raw: RawGithubRepo): GithubRepo {
  const mapped = REPO_METADATA_MAP[raw.name];
  const fallbackCategory: RepoCategory = raw.fork
    ? 'Hackathon Fork'
    : raw.size === 0
      ? 'Setup / Empty'
      : 'Academic & Prototypes';

  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    verifiedSummary:
      mapped?.summary ||
      raw.description ||
      `Public ${raw.language ?? 'software'} repository by ${USERNAME}.`,
    category: mapped?.category ?? fallbackCategory,
    caseStudySlug: mapped?.caseStudySlug,
    html_url: raw.html_url,
    homepage: raw.homepage || null,
    language: raw.language,
    topics: raw.topics ?? [],
    stargazers_count: raw.stargazers_count,
    forks_count: raw.forks_count,
    created_at: raw.created_at,
    updated_at: raw.updated_at,
    fork: raw.fork,
    default_branch: raw.default_branch || 'main',
    size: raw.size,
  };
}

export async function fetchAllPublicRepos(): Promise<{
  repos: GithubRepo[];
  source: 'live' | 'cache' | 'fallback';
  fetchedAt: string;
}> {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw) as { repos: GithubRepo[]; timestamp: number };
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.repos.length > 0) {
        return {
          repos: parsed.repos,
          source: 'cache',
          fetchedAt: new Date(parsed.timestamp).toISOString(),
        };
      }
    }
  } catch {
    // ignore sessionStorage errors
  }

  const allRaw: RawGithubRepo[] = [];
  let page = 1;
  const perPage = 100;

  try {
    while (page <= 5) {
      const res = await fetch(
        `https://api.github.com/users/${USERNAME}/repos?per_page=${perPage}&page=${page}&sort=updated`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );

      if (!res.ok) {
        throw new Error(`GitHub API HTTP ${res.status}`);
      }

      const batch = (await res.json()) as RawGithubRepo[];
      allRaw.push(...batch);
      if (batch.length < perPage) break;
      page += 1;
    }

    const enriched = allRaw.map(enrichRepo);
    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ repos: enriched, timestamp: Date.now() })
      );
    } catch {
      // ignore storage quota
    }

    return {
      repos: enriched,
      source: 'live',
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {
      repos: FALLBACK_REPOS,
      source: 'fallback',
      fetchedAt: new Date().toISOString(),
    };
  }
}

export async function fetchRepoReadmeRaw(repoName: string, branch = 'main'): Promise<string | null> {
  // raw.githubusercontent.com avoids consuming the unauthenticated 60 req/hr REST API quota
  const candidates = ['README.md', 'readme.md', 'icu_risk_assessment/README.md'];
  for (const path of candidates) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${USERNAME}/${encodeURIComponent(repoName)}/${encodeURIComponent(branch)}/${path}`
      );
      if (res.ok) {
        const text = await res.text();
        if (text.trim().length > 0) return text;
      }
    } catch {
      // try next
    }
  }
  return null;
}
