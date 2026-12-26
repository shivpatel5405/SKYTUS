import { useState, useEffect, useCallback, useRef } from 'react';
import { Trash2, X } from 'lucide-react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TodoForm from './components/TodoForm';
import FilterTabs from './components/FilterTabs';
import TodoList from './components/TodoList';
import Toast from './components/Toast';
import { loadTasksFromStorage, saveTasksToStorage } from './utils/storage';
import './App.css';

/**
 * Generates a reliable unique ID for each new task.
 */
function generateTaskId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * App Component (Root Container)
 * ------------------------------
 * Central source of truth for TaskFlow state.
 * Whenever any state variable changes (tasks, filter, editingId, deleteTarget),
 * React re-renders only the affected parts of the Virtual DOM and automatically
 * updates the real browser DOM — no manual DOM manipulation is performed.
 */
function App() {
  // Load saved tasks once during initial mount using a lazy state initializer.
  // This prevents overwriting existing LocalStorage data with an empty array [].
  const [tasks, setTasks] = useState(() => loadTasksFromStorage().tasks);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [notifications, setNotifications] = useState(() => {
    const { error } = loadTasksFromStorage();
    if (!error) return [];
    return [
      {
        id: 'initial-storage-warning',
        type: 'error',
        message: error,
      },
    ];
  });

  // Track active toast timeout IDs so we can clean them up on unmount
  const toastTimersRef = useRef(new Map());

  const dismissNotification = useCallback((id) => {
    const timerId = toastTimersRef.current.get(id);
    if (timerId) {
      clearTimeout(timerId);
      toastTimersRef.current.delete(id);
    }
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showNotification = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setNotifications((prev) => [...prev.slice(-2), { id, message, type }]);

      const timerId = setTimeout(() => {
        dismissNotification(id);
      }, 3600);
      toastTimersRef.current.set(id, timerId);
    },
    [dismissNotification]
  );

  // Clean up any pending toast timers if App unmounts
  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  // LOCALSTORAGE SYNC:
  // Whenever the `tasks` state changes, persist the updated list to LocalStorage.
  useEffect(() => {
    const result = saveTasksToStorage(tasks);
    if (!result.success && result.error) {
      console.warn(result.error);
    }
  }, [tasks]);

  // Allow closing the delete confirmation modal with the Escape key
  useEffect(() => {
    if (!taskToDelete) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setTaskToDelete(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [taskToDelete]);

  // CREATE: Add a new task object and update state (React updates the DOM)
  function handleAddTask(title) {
    const newTask = {
      id: generateTaskId(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
    showNotification('Task added successfully.', 'success');
  }

  // UPDATE (Status): Toggle completed/pending using .map()
  function handleToggleTask(taskId) {
    let toggledToCompleted = false;

    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;
        toggledToCompleted = !task.completed;
        return { ...task, completed: !task.completed };
      })
    );

    showNotification(
      toggledToCompleted ? 'Task marked as completed!' : 'Task moved back to pending.',
      'info'
    );
  }

  // UPDATE (Title): Enter inline edit mode for a task (triggered via Event Delegation)
  function handleStartEdit(taskId) {
    setEditingId(taskId);
  }

  // UPDATE (Title): Save edited title using .map()
  function handleSaveEdit(taskId, newTitle) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    );
    setEditingId(null);
    showNotification('Task updated successfully.', 'success');
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  // DELETE (Step 1): Open confirmation modal (triggered via Event Delegation)
  function handleRequestDelete(taskId) {
    const target = tasks.find((task) => task.id === taskId);
    if (target) {
      setTaskToDelete(target);
    }
  }

  // DELETE (Step 2): Remove task from state using .filter() after confirmation
  function handleConfirmDelete() {
    if (!taskToDelete) return;

    const deletedId = taskToDelete.id;
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== deletedId));

    if (editingId === deletedId) {
      setEditingId(null);
    }
    setTaskToDelete(null);
    showNotification('Task deleted.', 'info');
  }

  function handleCancelDelete() {
    setTaskToDelete(null);
  }

  // DELETE (Bulk): Remove all completed tasks using .filter()
  function handleClearCompleted() {
    const completedCount = tasks.filter((task) => task.completed).length;
    if (completedCount === 0) return;

    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
    setEditingId(null);
    showNotification(
      `Cleared ${completedCount} completed ${completedCount === 1 ? 'task' : 'tasks'}.`,
      'info'
    );
  }

  // Derive dashboard counts dynamically from current state
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // Derive filtered task list using .filter()
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const filterCounts = {
    all: totalTasks,
    pending: pendingTasks,
    completed: completedTasks,
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />

        <main className="app-main">
          <Dashboard
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
          />

          <TodoForm onAddTask={handleAddTask} />

          <section className="workspace-card" aria-label="Task management">
            <FilterTabs
              currentFilter={filter}
              onFilterChange={setFilter}
              counts={filterCounts}
              onClearCompleted={handleClearCompleted}
            />

            <TodoList
              tasks={filteredTasks}
              currentFilter={filter}
              editingId={editingId}
              onToggleTask={handleToggleTask}
              onStartEdit={handleStartEdit}
              onSaveEdit={handleSaveEdit}
              onCancelEdit={handleCancelEdit}
              onRequestDelete={handleRequestDelete}
            />
          </section>
        </main>

        <footer className="app-footer">
          <p>
            TaskFlow &middot; Built with ReactJS &amp; LocalStorage &middot;{' '}
            <span>State-driven DOM &amp; Event Delegation</span>
          </p>
        </footer>
      </div>

      {/* Conditional rendering: Delete confirmation modal */}
      {taskToDelete && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          aria-describedby="delete-modal-desc"
          onClick={handleCancelDelete}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-icon-danger" aria-hidden="true">
                <Trash2 size={20} strokeWidth={2.2} />
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleCancelDelete}
                aria-label="Close confirmation dialog"
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <h2 id="delete-modal-title" className="modal-title">
              Delete this task?
            </h2>
            <p id="delete-modal-desc" className="modal-desc">
              Are you sure you want to remove{' '}
              <strong>&ldquo;{taskToDelete.title}&rdquo;</strong>? This action
              cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleConfirmDelete}
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast notifications={notifications} onDismiss={dismissNotification} />
    </div>
  );
}

export default App;
