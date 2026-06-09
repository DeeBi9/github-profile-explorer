import { useState, useCallback } from 'react';

const STORAGE_KEY = 'recent-searches';
const MAX_ENTRIES = 10;

function loadSearches() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export default function useRecentSearches() {
  const [searches, setSearches] = useState(loadSearches);

  const addSearch = useCallback((username) => {
    setSearches((prev) => {
      const filtered = prev.filter((s) => s !== username);
      const updated = [username, ...filtered].slice(0, MAX_ENTRIES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearSearches = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSearches([]);
  }, []);

  return [searches, addSearch, clearSearches];
}
