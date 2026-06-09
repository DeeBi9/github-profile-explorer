import RepoCard from './RepoCard';

export default function RepoList({ repos }) {
  if (repos.length === 0) {
    return <p className="empty-repos">No repositories found.</p>;
  }

  return (
    <div className="repo-list">
      <h3 className="repo-list-title">Repositories ({repos.length})</h3>
      <div className="repo-grid">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}
