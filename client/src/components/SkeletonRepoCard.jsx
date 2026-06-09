export default function SkeletonRepoCard() {
  return (
    <div className="skeleton skeleton-repo-card">
      <div className="skeleton-line skeleton-line--title" />
      <div className="skeleton-line skeleton-line--text" />
      <div className="skeleton-meta">
        <div className="skeleton-line skeleton-line--tag" />
        <div className="skeleton-line skeleton-line--tag" />
        <div className="skeleton-line skeleton-line--tag" />
      </div>
    </div>
  );
}
