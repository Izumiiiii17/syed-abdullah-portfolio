import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FALLBACK_REPOS,
  fetchAllPublicRepos,
  type GithubRepo,
} from '../services/githubService';

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#8B7CFF',
  Python: '#36D6C5',
  JavaScript: '#F7DF1E',
  HTML: '#E34C26',
  CSS: '#563D7C',
  'Jupyter Notebook': '#F37626',
  Java: '#F89820',
  Other: '#9299A6',
};

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState<boolean>(true);
  const [source, setSource] = useState<'live' | 'cache' | 'fallback'>('cache');
  const [fetchedAt, setFetchedAt] = useState<string>('');

  const load = useCallback(async (bypassCache = false) => {
    setLoading(true);
    if (bypassCache) {
      try {
        sessionStorage.removeItem('sah_github_repos_v1');
      } catch {
        // ignore
      }
    }
    const result = await fetchAllPublicRepos();
    setRepos(result.repos);
    setSource(result.source);
    setFetchedAt(result.fetchedAt);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const stats = useMemo(() => {
    const totalRepos = repos.length;
    const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);
    const totalForks = repos.reduce((acc, r) => acc + r.forks_count, 0);
    const originalCount = repos.filter((r) => !r.fork).length;
    const forkCount = repos.filter((r) => r.fork).length;

    const langCounts = new Map<string, number>();
    for (const r of repos) {
      const lang = r.language ?? 'Unassigned';
      langCounts.set(lang, (langCounts.get(lang) ?? 0) + 1);
    }

    const languages: LanguageStat[] = Array.from(langCounts.entries())
      .map(([language, count]) => ({
        language,
        count,
        percentage: Math.round((count / Math.max(totalRepos, 1)) * 100),
        color: LANGUAGE_COLORS[language] ?? LANGUAGE_COLORS.Other,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      totalRepos,
      totalStars,
      totalForks,
      originalCount,
      forkCount,
      languages,
    };
  }, [repos]);

  return {
    repos,
    loading,
    source,
    fetchedAt,
    stats,
    refresh: () => load(true),
  };
}
