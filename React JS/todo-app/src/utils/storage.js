/**
 * LocalStorage Utility for TaskFlow
 * ---------------------------------
 * Centralizes all browser LocalStorage reads and writes with:
 *  - JSON.parse() / JSON.stringify() serialization
 *  - Validation of parsed task objects
 *  - Graceful error handling for empty, corrupted, or inaccessible storage
 */

export const STORAGE_KEY = 'taskflow_tasks_v1';

/**
 * Validates that an unknown value has the expected task structure.
 * Prevents unexpected or manually tampered LocalStorage data from crashing React.
 */
function isValidTask(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    (typeof item.id === 'string' || typeof item.id === 'number') &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    typeof item.completed === 'boolean' &&
    typeof item.createdAt === 'string'
  );
}

/**
 * Loads tasks from LocalStorage safely.
 * Returns { tasks: Array, error: string | null } so the UI can notify
 * the user if corrupted data was found and safely ignored.
 */
export function loadTasksFromStorage() {
  try {
    const rawData = window.localStorage.getItem(STORAGE_KEY);

    // Case 1: Empty LocalStorage (first visit or cleared storage)
    if (!rawData) {
      return { tasks: [], error: null };
    }

    // Case 2: Parse stored JSON string
    const parsedData = JSON.parse(rawData);

    // Case 3: Parsed data is not an array (e.g., string, number, object)
    if (!Array.isArray(parsedData)) {
      return {
        tasks: [],
        error: 'Saved task data had an invalid format and was reset.',
      };
    }

    // Case 4: Filter out any malformed task records
    const validTasks = parsedData.filter(isValidTask).map((task) => ({
      id: String(task.id),
      title: task.title.trim(),
      completed: task.completed,
      createdAt: task.createdAt,
    }));

    const hadCorruptedItems = validTasks.length !== parsedData.length;

    return {
      tasks: validTasks,
      error: hadCorruptedItems
        ? 'Some corrupted task entries were skipped while loading your list.'
        : null,
    };
  } catch (err) {
    // Handles invalid JSON (SyntaxError) or blocked storage (SecurityError)
    console.error('TaskFlow LocalStorage load error:', err);
    return {
      tasks: [],
      error: 'Could not read saved tasks from LocalStorage. Corrupted data was safely ignored.',
    };
  }
}

/**
 * Saves the current tasks array to LocalStorage safely.
 * Returns { success: boolean, error: string | null }.
 */
export function saveTasksToStorage(tasks) {
  try {
    const serialized = JSON.stringify(tasks);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return { success: true, error: null };
  } catch (err) {
    // Handles QuotaExceededError or disabled LocalStorage
    console.error('TaskFlow LocalStorage save error:', err);
    return {
      success: false,
      error: 'Could not save tasks to LocalStorage. Check your browser storage settings.',
    };
  }
}
