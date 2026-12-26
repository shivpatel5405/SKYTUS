/**
 * ProgressBar Component
 * ---------------------
 * Visualizes task completion percentage dynamically using React props.
 * Whenever tasks state updates in App.jsx, React re-renders this bar smoothly.
 */
function ProgressBar({ completedTasks, totalTasks }) {
  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Contextual status message chosen via conditional logic
  let statusText = 'Add your first task to start tracking progress.';
  if (totalTasks > 0 && percentage === 0) {
    statusText = 'Ready to begin — knock out your first task!';
  } else if (percentage > 0 && percentage < 50) {
    statusText = 'Good momentum! Keep checking tasks off.';
  } else if (percentage >= 50 && percentage < 100) {
    statusText = 'Over halfway there — strong focus today.';
  } else if (totalTasks > 0 && percentage === 100) {
    statusText = 'All tasks completed. Great work today!';
  }

  return (
    <div className="progress-card">
      <div className="progress-header">
        <div>
          <span className="progress-label">Daily Completion Progress</span>
          <p className="progress-subtitle">{statusText}</p>
        </div>
        <span className="progress-percentage">{percentage}%</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Task completion progress"
      >
        <div
          className={`progress-fill ${percentage === 100 && totalTasks > 0 ? 'is-complete' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="progress-meta">
        <span>
          <strong>{completedTasks}</strong> of <strong>{totalTasks}</strong>{' '}
          {totalTasks === 1 ? 'task' : 'tasks'} done
        </span>
        <span>{totalTasks - completedTasks} remaining</span>
      </div>
    </div>
  );
}

export default ProgressBar;
