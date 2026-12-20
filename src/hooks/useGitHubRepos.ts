import { useCallback, useEffect, useState } from 'react';
import type { Repo } from '../data/portfolio';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'empty';

interface Result {
  status: Status;
  repos: Repo[];
  error?: string;
}

const GITHUB_API = 'https://api.github.com';

export function useGitHubRepos(username: string) {
  const [result, setResult] = useState<Result>({ status: username ? 'loading' : 'idle', repos: [] });

  useEffect(() => {
    if (!username || username === 'YOUR_GITHUB_USERNAME') {
      setResult({ status: 'empty', repos: [] });
      return;
    }

    let cancelled = false;
    setResult({ status: 'loading', repos: [] });

    fetch(`${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (res.status === 404) throw new Error('GitHub profile not found. Check the username in the site settings.');
        if (res.status === 403) throw new Error('GitHub rate limit reached. Please try again in a little while.');
        if (!res.ok) throw new Error('Could not reach GitHub right now. Please try again later.');
        const data = (await res.json()) as Repo[];
        if (!Array.isArray(data)) throw new Error('Unexpected response from GitHub.');
        return data;
      })
      .then((repos) => {
        if (cancelled) return;
        setResult({ status: repos.length === 0 ? 'empty' : 'success', repos });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setResult({
          status: 'error',
          repos: [],
          error: err instanceof Error ? err.message : 'Something went wrong while loading repositories.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const retry = useCallback(() => {
    setResult({ status: 'loading', repos: [] });
    // Re-trigger the effect by nudging state through a key reset in the caller
    // is avoided; instead we simply re-run fetch logic via username dependency.
    setResult((prev) => ({ ...prev, status: 'loading' }));
    fetch(`${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (res.status === 404) throw new Error('GitHub profile not found. Check the username in the site settings.');
        if (res.status === 403) throw new Error('GitHub rate limit reached. Please try again in a little while.');
        if (!res.ok) throw new Error('Could not reach GitHub right now. Please try again later.');
        const data = (await res.json()) as Repo[];
        if (!Array.isArray(data)) throw new Error('Unexpected response from GitHub.');
        return data;
      })
      .then((repos) => {
        setResult({ status: repos.length === 0 ? 'empty' : 'success', repos });
      })
      .catch((err: unknown) => {
        setResult({
          status: 'error',
          repos: [],
          error: err instanceof Error ? err.message : 'Something went wrong while loading repositories.',
        });
      });
  }, [username]);

  return { ...result, retry };
}
