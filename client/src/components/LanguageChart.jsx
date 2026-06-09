import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = [
  '#3178C6', '#F7DF1E', '#E34F26', '#56347C', '#3572A5',
  '#00ADD8', '#A31F34', '#555555', '#178600', '#F05032',
  '#E0234E', '#6E4C13',
];

export default function LanguageChart({ repos }) {
  const data = buildChartData(repos);

  if (data.length === 0) {
    return (
      <div className="language-chart">
        <h3 className="language-chart-title">Language Distribution</h3>
        <p className="language-chart-empty">
          Expand repositories to see language data.
        </p>
      </div>
    );
  }

  return (
    <div className="language-chart">
      <h3 className="language-chart-title">Language Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percent }) =>
              percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : ''
            }
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [value.toLocaleString(), name]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function buildChartData(repos) {
  const totals = {};
  for (const repo of repos) {
    if (!repo.languages) continue;
    for (const [lang, bytes] of Object.entries(repo.languages)) {
      totals[lang] = (totals[lang] || 0) + bytes;
    }
  }

  return Object.entries(totals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
