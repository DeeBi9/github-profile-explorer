export default function RepoDetails({ details, loading }) {
  if (loading) {
    return (
      <div className="repo-details">
        <div className="repo-details-spinner" />
      </div>
    );
  }

  if (!details) return null;

  return (
    <div className="repo-details">
      <div className="repo-details-grid">
        <div className="repo-detail-item">
          <span className="repo-detail-label">Default Branch</span>
          <span className="repo-detail-value">{details.default_branch}</span>
        </div>
        <div className="repo-detail-item">
          <span className="repo-detail-label">Open Issues</span>
          <span className="repo-detail-value">{details.open_issues_count.toLocaleString()}</span>
        </div>
        <div className="repo-detail-item">
          <span className="repo-detail-label">Watchers</span>
          <span className="repo-detail-value">{details.watchers_count.toLocaleString()}</span>
        </div>
        <div className="repo-detail-item">
          <span className="repo-detail-label">Forks</span>
          <span className="repo-detail-value">{details.forks_count.toLocaleString()}</span>
        </div>
      </div>
      {Object.keys(details.languages || {}).length > 0 && (
        <div className="repo-detail-languages">
          <h4 className="repo-detail-languages-title">Languages</h4>
          <div className="repo-detail-languages-bar">
            {getLanguageBar(details.languages)}
          </div>
        </div>
      )}
    </div>
  );
}

function getLanguageBar(languages) {
  const total = Object.values(languages).reduce((sum, v) => sum + v, 0);
  const colors = [
    '#3178C6', '#F7DF1E', '#E34F26', '#56347C', '#3572A5',
    '#00ADD8', '#A31F34', '#555555', '#178600', '#F05032',
    '#E0234E', '#6E4C13',
  ];

  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);

  return entries.map(([lang, bytes], i) => {
    const pct = ((bytes / total) * 100).toFixed(1);
    return (
      <div
        key={lang}
        className="repo-detail-lang-segment"
        style={{
          width: `${pct}%`,
          backgroundColor: colors[i % colors.length],
          minWidth: '4px',
        }}
        title={`${lang}: ${pct}%`}
      />
    );
  });
}
