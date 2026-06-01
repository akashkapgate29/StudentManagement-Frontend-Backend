import React from 'react';

const StatsBar = ({ students }) => {
  const total = students.length;
  const avg = total > 0
    ? (students.reduce((s, x) => s + x.grade, 0) / total).toFixed(1)
    : '—';
  const top = total > 0 ? Math.max(...students.map((s) => s.grade)) : '—';
  const courses = new Set(students.map((s) => s.course)).size;

  const stats = [
    { label: 'Total Students', value: total },
    { label: 'Average Grade', value: avg },
    { label: 'Top Grade', value: top },
    { label: 'Courses', value: courses },
  ];

  return (
    <div className="stats-row">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
