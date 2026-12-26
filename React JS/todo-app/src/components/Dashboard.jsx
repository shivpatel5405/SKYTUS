import { ListTodo, CheckCircle2, Clock } from 'lucide-react';
import ProgressBar from './ProgressBar';

/**
 * Dashboard Component
 * -------------------
 * Renders the three dynamic statistics cards (Total, Completed, Pending)
 * and the completion ProgressBar. All counts are derived directly from
 * React state passed down via props from App.jsx.
 */
function Dashboard({ totalTasks, completedTasks, pendingTasks }) {
  // Using .map() over a configuration array keeps the cards clean and reusable
  const stats = [
    {
      id: 'total',
      label: 'Total Tasks',
      value: totalTasks,
      description: 'All tasks in workspace',
      icon: ListTodo,
      accentClass: 'stat-card--indigo',
    },
    {
      id: 'completed',
      label: 'Completed Tasks',
      value: completedTasks,
      description: 'Finished and checked off',
      icon: CheckCircle2,
      accentClass: 'stat-card--emerald',
    },
    {
      id: 'pending',
      label: 'Pending Tasks',
      value: pendingTasks,
      description: 'Waiting for action',
      icon: Clock,
      accentClass: 'stat-card--amber',
    },
  ];

  return (
    <section className="dashboard-section" aria-label="Task statistics">
      <div className="stats-grid">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <article
              key={stat.id}
              className={`stat-card ${stat.accentClass}`}
            >
              <div className="stat-card-top">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-icon" aria-hidden="true">
                  <IconComponent size={18} strokeWidth={2.2} />
                </span>
              </div>
              <div className="stat-value">{stat.value}</div>
              <p className="stat-description">{stat.description}</p>
            </article>
          );
        })}
      </div>

      <ProgressBar completedTasks={completedTasks} totalTasks={totalTasks} />
    </section>
  );
}

export default Dashboard;
