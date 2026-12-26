import { ClipboardList, PartyPopper, SearchX } from 'lucide-react';
import TodoItem from './TodoItem';

/**
 * TodoList Component
 * ------------------
 * Demonstrates two core assignment requirements:
 *
 * 1. STATE-DRIVEN DOM RENDERING:
 *    Uses `.map()` to dynamically render a <TodoItem /> component for every task
 *    in the filtered list, and conditional rendering for empty states.
 *    React automatically updates the real DOM whenever state changes — no manual
 *    document.createElement(), appendChild(), or remove() calls are needed.
 *
 * 2. EVENT DELEGATION (MANDATORY):
 *    Attaches ONE parent-level onClick handler (`handleTaskListClick`) on the
 *    <ul> container instead of separate click handlers on every Edit/Delete button.
 *    Because click events bubble up the DOM tree (Event Bubbling), clicking any
 *    child Edit or Delete button triggers this parent listener. We then use
 *    `event.target.closest('button[data-action]')` to identify which button and
 *    which task ID were clicked.
 */
function TodoList({
  tasks,
  currentFilter,
  editingId,
  onToggleTask,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onRequestDelete,
}) {
  // Single delegated click handler for all Edit & Delete buttons inside the list
  function handleTaskListClick(event) {
    // Walk up from the exact clicked element (e.g., an <svg> icon inside the button)
    // to find the nearest button with a data-action attribute.
    const actionButton = event.target.closest('button[data-action]');

    // Ignore clicks that did not originate from an Edit or Delete action button
    if (!actionButton || !event.currentTarget.contains(actionButton)) {
      return;
    }

    const action = actionButton.dataset.action;
    const taskId = actionButton.dataset.id;

    if (!taskId) return;

    if (action === 'edit') {
      onStartEdit(taskId);
    } else if (action === 'delete') {
      onRequestDelete(taskId);
    }
  }

  // Conditional rendering for attractive empty states per active filter
  if (tasks.length === 0) {
    let icon = <ClipboardList size={34} strokeWidth={1.6} />;
    let heading = 'No tasks yet';
    let message =
      'Add your first task above to start organizing your day with TaskFlow.';

    if (currentFilter === 'pending') {
      icon = <PartyPopper size={34} strokeWidth={1.6} />;
      heading = 'All caught up!';
      message = 'You have no pending tasks right now. Enjoy your clear schedule.';
    } else if (currentFilter === 'completed') {
      icon = <SearchX size={34} strokeWidth={1.6} />;
      heading = 'No completed tasks yet';
      message =
        'Check off a task from your list and it will appear here automatically.';
    }

    return (
      <div className="empty-state" role="status">
        <div className="empty-icon" aria-hidden="true">
          {icon}
        </div>
        <h3 className="empty-title">{heading}</h3>
        <p className="empty-message">{message}</p>
      </div>
    );
  }

  return (
    /* Parent container hosting the single delegated click handler */
    <ul
      className="todo-list"
      onClick={handleTaskListClick}
      aria-label="Task list"
    >
      {/* React renders each task dynamically using .map() */}
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          isEditing={editingId === task.id}
          onToggleTask={onToggleTask}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
