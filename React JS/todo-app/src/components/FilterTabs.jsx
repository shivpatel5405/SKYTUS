import { Trash2 } from 'lucide-react';

/**
 * FilterTabs Component
 * --------------------
 * Renders dynamic filter controls (All, Pending, Completed) with live counts
 * and a Clear Completed button.
 *
 * Includes both:
 *  - Click-based segmented tab buttons (desktop & tablet)
 *  - Accessible <select> dropdown with onChange (compact mobile view)
 */
const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
];

function FilterTabs({
  currentFilter,
  onFilterChange,
  counts,
  onClearCompleted,
}) {
  // CHANGE EVENT: Supports filter selection via dropdown on small screens
  function handleSelectChange(event) {
    onFilterChange(event.target.value);
  }

  return (
    <div className="toolbar">
      {/* Desktop / Tablet Segmented Filter Tabs */}
      <div
        className="filter-tabs"
        role="tablist"
        aria-label="Filter tasks by status"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = currentFilter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => onFilterChange(option.id)}
            >
              <span>{option.label}</span>
              <span className="filter-count">{counts[option.id]}</span>
            </button>
          );
        })}
      </div>

      {/* Compact Mobile Filter Dropdown (Change Event) */}
      <div className="filter-select-wrapper">
        <label htmlFor="mobile-filter-select" className="sr-only">
          Filter tasks
        </label>
        <select
          id="mobile-filter-select"
          className="filter-select"
          value={currentFilter}
          onChange={handleSelectChange}
        >
          {FILTER_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label} ({counts[option.id]})
            </option>
          ))}
        </select>
      </div>

      {/* Conditional rendering / disabled state for Clear Completed */}
      <button
        type="button"
        className="btn-clear-completed"
        onClick={onClearCompleted}
        disabled={counts.completed === 0}
        title={
          counts.completed === 0
            ? 'No completed tasks to clear'
            : `Remove ${counts.completed} completed task(s)`
        }
      >
        <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
        <span>Clear Completed</span>
      </button>
    </div>
  );
}

export default FilterTabs;
