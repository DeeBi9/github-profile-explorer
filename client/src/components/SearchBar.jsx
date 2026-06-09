import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [username, setUsername] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username.trim());
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Enter a GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        disabled={loading}
      />
      <button type="submit" className="search-button" disabled={loading || !username.trim()}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
