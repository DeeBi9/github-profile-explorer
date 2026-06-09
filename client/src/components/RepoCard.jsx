import RepoDetails from './RepoDetails';

export default function RepoCard({ repo, isExpanded, loadingDetails, onExpand, onCollapse }) {
  const updated = new Date(repo.updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  function handleClick() {
    if (isExpanded) {
      onCollapse();
    } else {
      onExpand(repo.name);
    }
  }

  return (
    <div className={`repo-card${isExpanded ? ' repo-card--expanded' : ''}`} onClick={handleClick}>
      <div className="repo-header">
        <span className="repo-name">{repo.name}</span>
      </div>
      {repo.description && <p className="repo-description">{repo.description}</p>}
      <div className="repo-meta">
        {repo.language && (
          <span className="repo-language">
            <span className="language-dot" /> {repo.language}
          </span>
        )}
        <span className="repo-stars">&#9733; {repo.stargazers_count.toLocaleString()}</span>
        <span className="repo-forks">&#2442; {repo.forks_count.toLocaleString()}</span>
        <span className="repo-updated">Updated {updated}</span>
      </div>
      {isExpanded && (
        <RepoDetails details={repo.details} loading={loadingDetails} />
      )}
    </div>
  );
}
