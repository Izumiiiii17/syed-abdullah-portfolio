import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useGithubRepos } from '../../hooks/useGithubRepos';
import {
  fetchRepoReadmeRaw,
  type GithubRepo,
  type RepoCategory,
} from '../../services/githubService';
import { PROFILE } from '../../data/profile';
import { SectionHeader } from '../common/SectionHeader';

const CATEGORIES: ('All' | RepoCategory)[] = [
  'All',
  'Featured',
  'Full Stack & AI',
  'Web3 & Fintech',
  'Academic & Prototypes',
  'Hackathon Fork',
  'Setup / Empty',
];

export function GithubSection() {
  const { repos, loading, source, stats, refresh } = useGithubRepos();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | RepoCategory>('All');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');

  const [inspectingRepo, setInspectingRepo] = useState<GithubRepo | null>(null);
  const [readmeContent, setReadmeContent] = useState<string | null>(null);
  const [readmeLoading, setReadmeLoading] = useState(false);

  const languageOptions = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach((r) => langs.add(r.language ?? 'Unassigned'));
    return ['All', ...Array.from(langs).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = repos.filter((r) => {
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.verifiedSummary.toLowerCase().includes(q) ||
        (r.description ?? '').toLowerCase().includes(q);
      const matchesLang =
        selectedLang === 'All' || (r.language ?? 'Unassigned') === selectedLang;
      const matchesCat =
        selectedCategory === 'All' || r.category === selectedCategory;
      return matchesSearch && matchesLang && matchesCat;
    });

    list.sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });

    return list;
  }, [repos, searchQuery, selectedLang, selectedCategory, sortBy]);

  const openReadmeInspector = async (repo: GithubRepo) => {
    setInspectingRepo(repo);
    setReadmeContent(null);
    setReadmeLoading(true);
    const text = await fetchRepoReadmeRaw(repo.name, repo.default_branch);
    setReadmeContent(text);
    setReadmeLoading(false);
  };

  return (
    <section id="github" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="GitHub Observatory"
          title="Public Repository Explorer"
          description={`Live repository feed from github.com/${PROFILE.githubUsername}.`}
          action={
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
                <span className="text-cyan">
                  {source === 'live'
                    ? 'Live API'
                    : source === 'cache'
                      ? 'Cached'
                      : 'Snapshot'}
                </span>
              </span>
              <button
                type="button"
                onClick={refresh}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-violet/60 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 text-violet ${loading ? 'animate-spin' : ''}`} />
                <span>Sync</span>
              </button>
            </div>
          }
        />

        {/* Aligned KPI + Language Distribution */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5">
              <div className="font-mono text-xs text-muted">Repositories</div>
              <div className="mt-2 font-display text-3xl font-bold text-ink">
                {stats.totalRepos}
              </div>
              <div className="mt-1 font-mono text-[11px] text-cyan">
                {stats.originalCount} original · {stats.forkCount} fork
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5">
              <div className="font-mono text-xs text-muted">Stars</div>
              <div className="mt-2 font-display text-3xl font-bold text-ink">
                {stats.totalStars}
              </div>
              <div className="mt-1 font-mono text-[11px] text-muted">Public total</div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5">
              <div className="font-mono text-xs text-muted">Forks</div>
              <div className="mt-2 font-display text-3xl font-bold text-ink">
                {stats.totalForks}
              </div>
              <div className="mt-1 font-mono text-[11px] text-muted">Community</div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5">
              <div className="font-mono text-xs text-muted">Primary</div>
              <div className="mt-2 font-display text-2xl font-bold text-violet">
                TS · Python
              </div>
              <div className="mt-1 font-mono text-[11px] text-muted">+ Java</div>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 lg:col-span-5">
            <div className="h-32 w-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.languages}
                    dataKey="count"
                    nameKey="language"
                    innerRadius={32}
                    outerRadius={52}
                    paddingAngle={3}
                  >
                    {stats.languages.map((entry) => (
                      <Cell key={entry.language} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#08090D',
                      borderColor: '#252936',
                      fontSize: '12px',
                      color: '#F5F5F5',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Languages
              </div>
              {stats.languages.slice(0, 5).map((lang) => (
                <div key={lang.language} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-ink">{lang.language}</span>
                  </div>
                  <span className="font-mono text-muted">
                    {lang.count} ({lang.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Search GitHub repositories"
              className="w-full rounded-xl border border-line bg-void py-2 pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-violet focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              aria-label="Filter repositories by language"
              className="rounded-xl border border-line bg-void px-3 py-2 text-xs text-ink focus:border-violet focus:outline-none"
            >
              {languageOptions.map((lang) => (
                <option key={lang} value={lang}>
                  Language: {lang}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars' | 'name')}
              aria-label="Sort repositories"
              className="rounded-xl border border-line bg-void px-3 py-2 text-xs text-ink focus:border-violet focus:outline-none"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="stars">Sort: Most Stars</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedCategory === cat
                  ? 'border-cyan bg-cyan/15 text-ink'
                  : 'border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Equal-height 3-column repo grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => (
            <article
              key={repo.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/60"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Github className="h-4 w-4 shrink-0 text-violet" />
                      <h3 className="truncate font-display text-base font-semibold text-ink">
                        {repo.name}
                      </h3>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-void px-2 py-0.5 font-mono text-[10px] text-cyan">
                        {repo.category}
                      </span>
                      {repo.fork && (
                        <span className="rounded border border-line bg-void px-2 py-0.5 font-mono text-[10px] text-muted">
                          Fork
                        </span>
                      )}
                    </div>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${repo.name} on GitHub`}
                    className="rounded-lg border border-line bg-void p-2 text-muted transition-colors hover:border-cyan/60 hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
                  {repo.verifiedSummary}
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-3">
                <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                  <span>{repo.language ?? 'Unassigned'}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-violet" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3 text-cyan" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => void openReadmeInspector(repo)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-void px-2.5 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-violet/60"
                  >
                    <BookOpen className="h-3 w-3 text-cyan" />
                    <span>README</span>
                  </button>

                  {repo.caseStudySlug ? (
                    <Link
                      to={`/projects/${repo.caseStudySlug}`}
                      className="font-mono text-[11px] text-violet hover:underline"
                    >
                      Case Study →
                    </Link>
                  ) : repo.homepage ? (
                    <a
                      href={projectHomepage(repo.homepage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-cyan hover:underline"
                    >
                      Live Site ↗
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] text-muted">
                      {new Date(repo.updated_at).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* README Inspector Modal */}
        {inspectingRepo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`README preview for ${inspectingRepo.name}`}
          >
            <div className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-violet">
                    Repository README
                  </span>
                  <h4 className="font-display text-lg font-semibold text-ink">
                    {inspectingRepo.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectingRepo(null)}
                  className="rounded-lg border border-line bg-void p-2 text-muted hover:text-ink"
                  aria-label="Close README inspector"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-5">
                {readmeLoading ? (
                  <p className="font-mono text-xs text-cyan">Fetching README...</p>
                ) : readmeContent ? (
                  <pre className="whitespace-pre-wrap break-words rounded-xl border border-line bg-void p-4 font-mono text-xs leading-relaxed text-muted">
                    {readmeContent}
                  </pre>
                ) : (
                  <div className="rounded-xl border border-dashed border-line bg-void p-5 text-sm text-muted">
                    No README file published in <span className="text-ink">{inspectingRepo.name}</span>.
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-line px-5 py-3">
                <span className="font-mono text-xs text-muted">
                  Branch: {inspectingRepo.default_branch}
                </span>
                <a
                  href={inspectingRepo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet px-3.5 py-2 text-xs font-semibold text-void"
                >
                  <span>Open on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function projectHomepage(url: string) {
  return url.startsWith('http') ? url : `https://${url}`;
}
