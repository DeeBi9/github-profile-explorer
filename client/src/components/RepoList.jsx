import RepoCard from './RepoCard';

export default function RepoList({
  repos,
  allRepos,
  hasMore,
  sortKey,
  sortOrder,
  onSortKeyChange,
  onSortOrderChange,
  onLoadMore,
  expandedRepoName,
  loadingDetails,
  onExpand,
  onCollapse,
}) {
  if (allRepos.length === 0) {
    return <p className="empty-repos">No repositories found.</p>;
  }

  function handleSort(key) {
    if (sortKey === key) {
      onSortOrderChange(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      onSortKeyChange(key);
      onSortOrderChange('desc');
    }
  }

  function sortLabel(key) {
    const labels = { stars: 'Stars', name: 'Name', updated: 'Updated' };
    const arrow = sortKey === key ? (sortOrder === 'desc' ? ' \u25BC' : ' \u25B2') : '';
    return labels[key] + arrow;
  }

  return (
    <div className="repo-list">
      <div className="repo-list-header">
        <h3 className="repo-list-title">Repositories ({allRepos.length})</h3>
        <div className="sort-controls">
          <span className="sort-label">Sort:</span>
          {['stars', 'name', 'updated'].map((key) => (
            <button
              key={key}
              className={`sort-button${sortKey === key ? ' sort-button--active' : ''}`}
              onClick={() => handleSort(key)}
            >
              {sortLabel(key)}
            </button>
          ))}
        </div>
      </div>
      <div className="repo-grid">
        {repos.map((repo) => (
          <RepoCard
            key={repo.id}
            repo={repo}
            isExpanded={expandedRepoName === repo.name}
            loadingDetails={loadingDetails && expandedRepoName === repo.name}
            onExpand={onExpand}
            onCollapse={onCollapse}
          />
        ))}
      </div>
      {hasMore && (
        <button className="load-more-button" onClick={onLoadMore}>
          Load More ({allRepos.length - repos.length} remaining)
        </button>
      )}
    </div>
  );
}
