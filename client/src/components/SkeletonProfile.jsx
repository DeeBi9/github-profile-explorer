export default function SkeletonProfile() {
  return (
    <div className="skeleton skeleton-profile">
      <div className="skeleton-avatar" />
      <div className="skeleton-profile-info">
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--subtitle" />
        <div className="skeleton-line skeleton-line--text" />
        <div className="skeleton-stats">
          <div className="skeleton-stat" />
          <div className="skeleton-stat" />
          <div className="skeleton-stat" />
        </div>
      </div>
    </div>
  );
}
