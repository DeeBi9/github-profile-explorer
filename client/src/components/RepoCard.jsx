export default function RepoCard({ repo }) {
  const updated = new Date(repo.updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="repo-card">
      <div className="repo-header">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-name">
          {repo.name}
        </a>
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
    </div>
  );
}
