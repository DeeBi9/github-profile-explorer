import { useState, useCallback, useMemo } from 'react';
import { fetchUser, fetchRepoDetails } from '../services/api';

const initialState = {
  user: null,
  repos: [],
  loading: false,
  error: null,
  sortKey: 'stars',
  sortOrder: 'desc',
  expandedRepoName: null,
  expandedRepoData: null,
  loadingDetails: false,
  displayCount: 10,
};

export default function useGithub() {
  const [state, setState] = useState(initialState);

  const searchUser = useCallback(async (username) => {
    if (!username.trim()) return;
    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
      expandedRepoName: null,
      expandedRepoData: null,
      displayCount: 10,
    }));

    try {
      const data = await fetchUser(username);
      setState((prev) => ({ ...prev, user: data.user, repos: data.repos, loading: false }));
    } catch (err) {
      const error = normalizeError(err);
      setState((prev) => ({
        ...prev,
        user: null,
        repos: [],
        loading: false,
        error,
        expandedRepoName: null,
        expandedRepoData: null,
      }));
    }
  }, []);

  const setSortKey = useCallback((key) => {
    setState((prev) => ({ ...prev, sortKey: key }));
  }, []);

  const setSortOrder = useCallback((order) => {
    setState((prev) => ({ ...prev, sortOrder: order }));
  }, []);

  const expandRepo = useCallback(async (repoName) => {
    if (!state.user) return;
    setState((prev) => ({
      ...prev,
      expandedRepoName: repoName,
      expandedRepoData: null,
      loadingDetails: true,
      error: null,
    }));
    try {
      const data = await fetchRepoDetails(state.user.login, repoName);
      setState((prev) => {
        const updatedRepos = prev.repos.map((r) =>
          r.name === repoName ? { ...r, details: data, languages: data.languages } : r
        );
        return { ...prev, repos: updatedRepos, expandedRepoData: data, loadingDetails: false };
      });
    } catch (err) {
      setState((prev) => ({ ...prev, loadingDetails: false, error: normalizeError(err) }));
    }
  }, [state.user]);

  const collapseRepo = useCallback(() => {
    setState((prev) => ({ ...prev, expandedRepoName: null, expandedRepoData: null }));
  }, []);

  const loadMore = useCallback(() => {
    setState((prev) => ({ ...prev, displayCount: prev.displayCount + 10 }));
  }, []);

  const sortedRepos = useMemo(() => {
    const sorted = [...state.repos];
    const { sortKey, sortOrder } = state;
    sorted.sort((a, b) => {
      let cmp;
      if (sortKey === 'stars') {
        cmp = a.stargazers_count - b.stargazers_count;
      } else if (sortKey === 'name') {
        cmp = a.name.localeCompare(b.name);
      } else {
        cmp = new Date(a.updated_at) - new Date(b.updated_at);
      }
      return sortOrder === 'desc' ? -cmp : cmp;
    });
    return sorted;
  }, [state.repos, state.sortKey, state.sortOrder]);

  const displayedRepos = useMemo(
    () => sortedRepos.slice(0, state.displayCount),
    [sortedRepos, state.displayCount]
  );

  const hasMore = state.displayCount < state.repos.length;

  return {
    user: state.user,
    repos: state.repos,
    sortedRepos,
    displayedRepos,
    hasMore,
    loading: state.loading,
    error: state.error,
    sortKey: state.sortKey,
    sortOrder: state.sortOrder,
    expandedRepoName: state.expandedRepoName,
    expandedRepoData: state.expandedRepoData,
    loadingDetails: state.loadingDetails,
    searchUser,
    setSortKey,
    setSortOrder,
    expandRepo,
    collapseRepo,
    loadMore,
  };
}

function normalizeError(err) {
  if (err.response) {
    const { status, data } = err.response;

    if (status === 404) {
      return { message: 'User not found', type: 'NOT_FOUND', status: 404 };
    }

    if (status === 403) {
      const retryAfter = data.retryAfterMinutes;
      const message = retryAfter
        ? `Rate limit exceeded. Try again in approximately ${retryAfter} minutes.`
        : 'Rate limit exceeded. Please try again later.';
      return { message, type: 'RATE_LIMITED', status: 403 };
    }

    if (status === 502 || status === 504) {
      return {
        message: 'GitHub API is temporarily unavailable. Please try again later.',
        type: 'NETWORK_ERROR',
        status,
      };
    }

    return { message: data.error || 'Something went wrong', type: 'UNKNOWN', status };
  }

  if (err.request) {
    return {
      message: 'Cannot reach the server. Check your connection.',
      type: 'NETWORK_ERROR',
      status: 0,
    };
  }

  return { message: 'Something went wrong', type: 'UNKNOWN', status: 0 };
}
