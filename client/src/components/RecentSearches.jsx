export default function RecentSearches({ searches, onSelect, onClear }) {
  if (searches.length === 0) return null;

  return (
    <div className="recent-searches">
      <span className="recent-searches-label">Recent:</span>
      <div className="recent-searches-list">
        {searches.map((username) => (
          <button
            key={username}
            className="recent-search-chip"
            onClick={() => onSelect(username)}
          >
            {username}
          </button>
        ))}
      </div>
      <button className="recent-searches-clear" onClick={onClear}>
        Clear
      </button>
    </div>
  );
}
