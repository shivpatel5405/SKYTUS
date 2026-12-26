import { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';

/**
 * TodoForm Component
 * ------------------
 * Demonstrates:
 *  - Controlled input using useState() and onChange event
 *  - Form submission using onSubmit with event.preventDefault()
 *  - Both Add button click and Enter key submit naturally inside <form>
 *  - Input validation with visible error messages that auto-clear on typing
 */
function TodoForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  // CHANGE EVENT: Updates controlled input state and clears prior error
  function handleInputChange(event) {
    setTitle(event.target.value);
    if (error && event.target.value.trim().length > 0) {
      setError('');
    }
  }

  // SUBMIT EVENT: Handles both clicking "Add Task" and pressing Enter
  function handleSubmit(event) {
    event.preventDefault(); // Prevent default full-page reload

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Please enter a task title before adding.');
      return;
    }

    onAddTask(trimmedTitle);
    setTitle('');
    setError('');
  }

  return (
    <section className="form-card" aria-label="Add new task">
      <form onSubmit={handleSubmit} noValidate className="todo-form">
        <div className="input-wrapper">
          <label htmlFor="new-task-input" className="sr-only">
            New task title
          </label>
          <input
            id="new-task-input"
            type="text"
            className={`task-input ${error ? 'has-error' : ''}`}
            placeholder="What needs to be done today? (e.g., Submit React assignment)"
            value={title}
            onChange={handleInputChange}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'new-task-error' : undefined}
            maxLength={140}
            autoComplete="off"
          />
          <button type="submit" className="btn-add-task">
            <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </div>

        {/* Conditional rendering: Error alert only appears when validation fails */}
        {error && (
          <p id="new-task-error" className="form-error" role="alert">
            <AlertCircle size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </form>
    </section>
  );
}

export default TodoForm;
