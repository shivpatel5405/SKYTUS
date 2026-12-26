import { useState, useEffect, useRef } from 'react';
import {
  Pencil,
  Trash2,
  Check,
  X,
  CalendarDays,
  AlertCircle,
} from 'lucide-react';

/**
 * Formats an ISO date string into a friendly short date.
 */
function formatCreatedDate(isoString) {
  try {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Today';
  }
}

/**
 * Inline Edit Row
 * ---------------
 * Mounted only while a task is in edit mode, so local input state initializes
 * cleanly from `task.title` without needing setState() inside useEffect().
 */
function TodoEditRow({ task, onSaveEdit, onCancelEdit }) {
  const [editTitle, setEditTitle] = useState(task.title);
  const [editError, setEditError] = useState('');
  const editInputRef = useRef(null);

  // Focus and select text once the edit input mounts
  useEffect(() => {
    if (editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, []);

  // CHANGE EVENT: Track edits and automatically clear validation error
  function handleEditInputChange(event) {
    setEditTitle(event.target.value);
    if (editError && event.target.value.trim().length > 0) {
      setEditError('');
    }
  }

  // SUBMIT EVENT: Validate and persist the edited task title
  function handleEditSubmit(event) {
    event.preventDefault();
    const trimmed = editTitle.trim();

    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      return;
    }

    onSaveEdit(task.id, trimmed);
    setEditError('');
  }

  // Support Escape key to cancel inline editing smoothly
  function handleEditKeyDown(event) {
    if (event.key === 'Escape') {
      setEditError('');
      onCancelEdit();
    }
  }

  return (
    <li className="todo-item is-editing">
      <form onSubmit={handleEditSubmit} className="edit-form" noValidate>
        <div className="edit-row">
          <label htmlFor={`edit-task-${task.id}`} className="sr-only">
            Edit task title
          </label>
          <input
            ref={editInputRef}
            id={`edit-task-${task.id}`}
            type="text"
            className={`edit-input ${editError ? 'has-error' : ''}`}
            value={editTitle}
            onChange={handleEditInputChange}
            onKeyDown={handleEditKeyDown}
            maxLength={140}
            aria-invalid={Boolean(editError)}
            aria-describedby={editError ? `edit-error-${task.id}` : undefined}
          />
          <div className="edit-actions">
            <button
              type="submit"
              className="btn-icon btn-icon--save"
              title="Save changes"
              aria-label="Save changes"
            >
              <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              <span className="btn-icon-label">Save</span>
            </button>
            <button
              type="button"
              className="btn-icon btn-icon--cancel"
              onClick={onCancelEdit}
              title="Cancel editing"
              aria-label="Cancel editing"
            >
              <X size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {editError && (
          <p
            id={`edit-error-${task.id}`}
            className="form-error edit-error"
            role="alert"
          >
            <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{editError}</span>
          </p>
        )}
      </form>
    </li>
  );
}

/**
 * TodoItem Component
 * ------------------
 * Represents a single task row rendered dynamically by TodoList via .map().
 *
 * IMPORTANT — EVENT DELEGATION:
 * Notice that the Edit and Delete buttons do NOT have individual onClick handlers.
 * Instead, they carry `data-action="edit"` / `data-action="delete"` and `data-id={task.id}`.
 * When a user clicks either button, the click event BUBBLES UP to the parent <ul>
 * inside TodoList.jsx, where a single delegated click handler inspects
 * `event.target.closest('button[data-action]')` and performs the requested action.
 */
function TodoItem({
  task,
  isEditing,
  onToggleTask,
  onSaveEdit,
  onCancelEdit,
}) {
  // Conditional rendering for inline Edit Mode
  if (isEditing) {
    return (
      <TodoEditRow
        task={task}
        onSaveEdit={onSaveEdit}
        onCancelEdit={onCancelEdit}
      />
    );
  }

  return (
    <li className={`todo-item ${task.completed ? 'is-completed' : ''}`}>
      <div className="todo-main">
        {/* CHANGE EVENT: Checkbox toggles task completion state */}
        <label className="checkbox-wrapper" aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}>
          <input
            type="checkbox"
            className="todo-checkbox"
            checked={task.completed}
            onChange={() => onToggleTask(task.id)}
          />
          <span className="custom-checkbox" aria-hidden="true">
            {task.completed && <Check size={13} strokeWidth={3} />}
          </span>
        </label>

        <div className="todo-content">
          <span className="todo-title">{task.title}</span>
          <div className="todo-meta">
            <span
              className={`status-badge ${
                task.completed ? 'status-badge--done' : 'status-badge--pending'
              }`}
            >
              {task.completed ? 'Completed' : 'Pending'}
            </span>
            <span className="meta-date">
              <CalendarDays size={12} strokeWidth={2} aria-hidden="true" />
              <span>{formatCreatedDate(task.createdAt)}</span>
            </span>
          </div>
        </div>
      </div>

      {/*
        NO individual onClick handlers here!
        These buttons use data-action and data-id so clicks bubble up
        to the single delegated handler on the parent <ul> in TodoList.jsx.
      */}
      <div className="todo-actions">
        <button
          type="button"
          className="btn-icon btn-icon--edit"
          data-action="edit"
          data-id={task.id}
          title="Edit task"
          aria-label={`Edit task: ${task.title}`}
        >
          <Pencil size={16} strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="btn-icon btn-icon--delete"
          data-action="delete"
          data-id={task.id}
          title="Delete task"
          aria-label={`Delete task: ${task.title}`}
        >
          <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
