export default function ProfileCard({ user }) {
  if (!user) return null;

  return (
    <div className="profile-card">
      <img className="profile-avatar" src={user.avatar_url} alt={`${user.login}'s avatar`} />
      <div className="profile-info">
        <h2 className="profile-name">{user.name || user.login}</h2>
        <p className="profile-login">@{user.login}</p>
        {user.bio && <p className="profile-bio">{user.bio}</p>}
        <div className="profile-stats">
          <div className="stat">
            <span className="stat-value">{user.public_repos}</span>
            <span className="stat-label">Repos</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.following}</span>
            <span className="stat-label">Following</span>
          </div>
        </div>
      </div>
    </div>
  );
}
