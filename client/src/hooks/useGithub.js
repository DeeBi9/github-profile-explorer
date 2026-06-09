import { useState, useCallback } from 'react';
import { fetchUser } from '../services/api';

const initialState = {
  user: null,
  repos: [],
  loading: false,
  error: null,
};

export default function useGithub() {
  const [state, setState] = useState(initialState);

  const searchUser = useCallback(async (username) => {
    if (!username.trim()) return;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const data = await fetchUser(username);
      setState({ user: data.user, repos: data.repos, loading: false, error: null });
    } catch (err) {
      const error = normalizeError(err);
      setState({ user: null, repos: [], loading: false, error });
    }
  }, []);

  return {
    ...state,
    searchUser,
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
      return { message: 'GitHub API is temporarily unavailable. Please try again later.', type: 'NETWORK_ERROR', status };
    }

    return { message: data.error || 'Something went wrong', type: 'UNKNOWN', status };
  }

  if (err.request) {
    return { message: 'Cannot reach the server. Check your connection.', type: 'NETWORK_ERROR', status: 0 };
  }

  return { message: 'Something went wrong', type: 'UNKNOWN', status: 0 };
}
