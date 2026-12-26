# TaskFlow — Academic Assignment Documentation

## 1. Project Introduction

**TaskFlow** is a complete, responsive, client-side Todo application built with **ReactJS**, **JavaScript (ES6+)**, **HTML5**, **CSS3**, and browser **LocalStorage**.

It is designed as a clean SaaS-style productivity dashboard while clearly demonstrating the ReactJS equivalents of core JavaScript concepts required for this assignment:
- State-driven DOM manipulation (instead of manual DOM APIs)
- Event handling, event bubbling, and parent-level **event delegation**
- Persistent client-side storage using **LocalStorage**
- Robust **validation and error handling**
- Modular, reusable **component-based architecture**

---

## 2. Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **ReactJS (v19)** | Component-based UI rendering and state management |
| **Vite** | Fast development server and production bundler |
| **JavaScript (ES6+)** | Application logic, array methods (`.map()`, `.filter()`), destructuring, arrow functions |
| **HTML5** | Semantic markup (`<header>`, `<main>`, `<section>`, `<form>`, `<ul>`, `<li>`, ARIA attributes) |
| **CSS3** | Custom properties (design tokens), Flexbox, CSS Grid, transitions, responsive media queries |
| **React Hooks** | `useState`, `useEffect`, `useCallback`, `useRef` |
| **Browser LocalStorage** | Persistent client-side storage (`getItem`, `setItem`, `JSON.parse`, `JSON.stringify`) |
| **Lucide React** | Crisp, modern SVG icons |

No backend, database, authentication, Firebase, Redux, or heavy UI framework is used.

---

## 3. Explanation of Each React Component & Utility

```text
todo-app/
├── index.html
├── package.json
├── ASSIGNMENT_DOCUMENTATION.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    ├── utils/
    │   └── storage.js
    └── components/
        ├── Header.jsx
        ├── Dashboard.jsx
        ├── ProgressBar.jsx
        ├── TodoForm.jsx
        ├── FilterTabs.jsx
        ├── TodoList.jsx
        ├── TodoItem.jsx
        └── Toast.jsx
```

1. **`src/App.jsx` (`App`)**  
   Root component and single source of truth for application state: `tasks`, `filter`, `editingId`, `taskToDelete`, and `notifications`. Coordinates LocalStorage loading/saving, CRUD operations, filtering, confirmation modal rendering, and toast notifications.

2. **`src/components/Header.jsx` (`Header`)**  
   Displays the TaskFlow brand logo, application name, tagline (*"Organize your day, one task at a time."*), and the dynamically formatted current date.

3. **`src/components/Dashboard.jsx` (`Dashboard`)**  
   Renders the three live statistic cards (**Total Tasks**, **Completed Tasks**, and **Pending Tasks**) by mapping over a configuration array, and embeds the `ProgressBar` component.

4. **`src/components/ProgressBar.jsx` (`ProgressBar`)**  
   Calculates the completion percentage (`Math.round((completedTasks / totalTasks) * 100)`), renders an animated progress bar with accessible ARIA attributes, and shows a contextual status message.

5. **`src/components/TodoForm.jsx` (`TodoForm`)**  
   Controlled form component for creating new tasks. Supports both the **Add Task** button and pressing **Enter**, validates against empty/whitespace-only input, displays an inline error alert, and clears errors automatically when the user types.

6. **`src/components/FilterTabs.jsx` (`FilterTabs`)**  
   Provides dynamic filtering (**All**, **Pending**, **Completed**) with live count badges, a mobile-friendly `<select>` dropdown using `onChange`, and a **Clear Completed** button (disabled when there are no completed tasks).

7. **`src/components/TodoList.jsx` (`TodoList`)**  
   Renders the task list using `.map()`, displays tailored empty states via conditional rendering, and hosts the **single delegated `onClick` handler** (`handleTaskListClick`) for Edit and Delete actions.

8. **`src/components/TodoItem.jsx` (`TodoItem` & `TodoEditRow`)**  
   Renders an individual task row with a custom accessible checkbox (`onChange`), task title, status badge (`Completed` / `Pending`), creation date, and Edit/Delete buttons carrying `data-action` and `data-id` attributes (with no individual `onClick` handlers). Uses the inner `TodoEditRow` component for inline editing mode with validation and `Escape` key cancellation.

9. **`src/components/Toast.jsx` (`Toast`)**  
   Displays auto-dismissing success, info, and error notifications with manual dismiss buttons.

10. **`src/utils/storage.js`**  
    Utility module encapsulating `loadTasksFromStorage()`, `saveTasksToStorage()`, and `isValidTask()` so LocalStorage parsing, validation, and error handling remain isolated and easy to maintain.

---

## 4. DOM Manipulation Using React

In vanilla JavaScript, developers manually manipulate the DOM using `document.createElement()`, `appendChild()`, and `remove()`. In **TaskFlow**, React manages the actual DOM declaratively through state-driven rendering:

- **Creating tasks dynamically:** `handleAddTask()` in `src/App.jsx` adds a new task object to the `tasks` state array using `setTasks((prevTasks) => [newTask, ...prevTasks])`.
- **Rendering task lists with `.map()`:** `TodoList` in `src/components/TodoList.jsx` maps over `tasks` and returns `<TodoItem key={task.id} ... />`.
- **Removing tasks with `.filter()`:**
  - `handleConfirmDelete()` removes a single task via `prevTasks.filter((task) => task.id !== deletedId)`.
  - `handleClearCompleted()` removes all completed tasks via `prevTasks.filter((task) => !task.completed)`.
- **Updating task status and title with `.map()`:**
  - `handleToggleTask()` toggles `task.completed` immutably.
  - `handleSaveEdit()` updates `task.title` immutably.
- **Conditional rendering:** Used for empty states (`TodoList.jsx`), inline edit mode (`TodoItem.jsx`), validation errors (`TodoForm.jsx`, `TodoItem.jsx`), delete confirmation modal (`App.jsx`), and toast notifications (`Toast.jsx`).

Whenever state changes, React computes the difference in its Virtual DOM and automatically updates only the necessary nodes in the real DOM.

---

## 5. Event Handling and Event Bubbling

TaskFlow implements all three required event types:

1. **Click Events (`onClick`)**
   - Filter tab selection (`FilterTabs.jsx`)
   - Clear Completed button (`FilterTabs.jsx`)
   - Modal Confirm / Cancel buttons (`App.jsx`)
   - Toast dismiss button (`Toast.jsx`)
   - Delegated Edit and Delete actions on the parent `<ul>` (`TodoList.jsx`)

2. **Submit Events (`onSubmit`)**
   - `handleSubmit(event)` in `TodoForm.jsx` calls `event.preventDefault()` to stop page reloads and validates the new task.
   - `handleEditSubmit(event)` in `TodoItem.jsx` calls `event.preventDefault()` and validates the edited title.

3. **Change Events (`onChange`)**
   - `handleInputChange(event)` in `TodoForm.jsx` updates the controlled task input state.
   - `handleEditInputChange(event)` in `TodoItem.jsx` updates the controlled edit input state.
   - Checkbox `onChange={() => onToggleTask(task.id)}` in `TodoItem.jsx` toggles task completion status.
   - `handleSelectChange(event)` in `FilterTabs.jsx` updates the active filter on compact mobile viewports.

**Event Bubbling:** When a user clicks an Edit or Delete button (or the SVG icon nested inside it), the browser fires the click event on that innermost element and **bubbles** it upward through its ancestor elements (`<svg>` → `<button>` → `<div class="todo-actions">` → `<li class="todo-item">` → `<ul class="todo-list">`).

---

## 6. Event Delegation (Mandatory Requirement)

Instead of attaching separate `onClick` listeners to every task's Edit and Delete buttons:

- In `src/components/TodoItem.jsx`, the Edit and Delete buttons **have no `onClick` prop**. They declare data attributes:
  ```jsx
  <button type="button" data-action="edit" data-id={task.id} ... />
  <button type="button" data-action="delete" data-id={task.id} ... />
  ```
- In `src/components/TodoList.jsx`, a **single parent-level click handler** is attached to the `<ul className="todo-list" onClick={handleTaskListClick}>` container.
- Inside `handleTaskListClick(event)`:
  ```js
  const actionButton = event.target.closest('button[data-action]');
  if (!actionButton || !event.currentTarget.contains(actionButton)) return;

  const action = actionButton.dataset.action;
  const taskId = actionButton.dataset.id;

  if (action === 'edit') {
    onStartEdit(taskId);
  } else if (action === 'delete') {
    onRequestDelete(taskId);
  }
  ```
- Using `event.target.closest('button[data-action]')` guarantees the click is handled accurately even when the user clicks directly on the nested Lucide SVG icon inside the button.
- No `event.stopPropagation()` is called on Edit/Delete buttons, so event propagation works cleanly.

---

## 7. LocalStorage Implementation

Persistence is implemented using `src/utils/storage.js` and synchronized in `src/App.jsx`:

- **Storage key:** `taskflow_tasks_v1`
- **Task schema:** `{ id: string, title: string, completed: boolean, createdAt: string }`
- **Loading on startup (lazy initialization):**  
  `useState(() => loadTasksFromStorage().tasks)` reads LocalStorage **before** the first render completes, ensuring existing saved tasks are never overwritten by an empty array.
- **Saving on state change:**  
  `useEffect(() => { saveTasksToStorage(tasks); }, [tasks])` writes the serialized JSON array via `JSON.stringify()` and `window.localStorage.setItem()` every time `tasks` changes.
- **Handling empty storage:** When `localStorage.getItem()` returns `null`, `loadTasksFromStorage()` returns `{ tasks: [], error: null }`.
- **Handling corrupted JSON & unexpected formats:** `JSON.parse()` is wrapped in `try/catch`. If parsing fails, or if the parsed value is not an array, or if individual items fail `isValidTask()`, the app safely ignores invalid data without crashing and displays an error toast notification.

---

## 8. Error Handling & Validation

| Scenario | How It Is Handled |
| :--- | :--- |
| Empty or whitespace-only new task | Blocked in `handleSubmit()` (`TodoForm.jsx`); inline alert displayed |
| Empty or whitespace-only edited task | Blocked in `handleEditSubmit()` (`TodoItem.jsx`); inline alert displayed |
| Auto-clearing validation errors | Cleared automatically inside `handleInputChange()` and `handleEditInputChange()` when non-whitespace text is typed |
| Corrupted LocalStorage JSON | Caught by `try/catch` in `loadTasksFromStorage()` (`storage.js`); resets safely and warns user |
| Non-array or malformed task objects in storage | Validated with `Array.isArray()` and `isValidTask()` (`storage.js`) |
| LocalStorage write error (quota / blocked) | Caught by `try/catch` in `saveTasksToStorage()` (`storage.js`) |
| Accidental task deletion | Prevented by custom React confirmation modal (`handleRequestDelete` / `handleConfirmDelete` in `App.jsx`) |

---

## 9. Requirement-to-Code Mapping

| Mandatory Requirement | File | Function / Symbol |
| :--- | :--- | :--- |
| Dynamic list rendering (`.map()`) | `src/components/TodoList.jsx` | `TodoList` |
| Dynamic task creation (`useState`) | `src/App.jsx` | `handleAddTask`, `tasks` |
| Dynamic task removal (`.filter()`) | `src/App.jsx` | `handleConfirmDelete`, `handleClearCompleted` |
| Task status & title updates (`.map()`) | `src/App.jsx` | `handleToggleTask`, `handleSaveEdit` |
| Conditional rendering (empty/edit/modal/toast) | `TodoList.jsx`, `TodoItem.jsx`, `App.jsx`, `Toast.jsx` | Conditional JSX blocks |
| Click events (`onClick`) | `FilterTabs.jsx`, `App.jsx`, `Toast.jsx`, `TodoList.jsx` | `onFilterChange`, `onClearCompleted`, `handleTaskListClick` |
| Submit events (`onSubmit` + `preventDefault`) | `TodoForm.jsx`, `TodoItem.jsx` | `handleSubmit`, `handleEditSubmit` |
| Change events (`onChange`) | `TodoForm.jsx`, `TodoItem.jsx`, `FilterTabs.jsx` | `handleInputChange`, `handleEditInputChange`, `handleSelectChange` |
| Event delegation (`closest`, `data-action`, `data-id`) | `src/components/TodoList.jsx`, `src/components/TodoItem.jsx` | `handleTaskListClick` |
| LocalStorage load & save (`useEffect`) | `src/utils/storage.js`, `src/App.jsx` | `loadTasksFromStorage`, `saveTasksToStorage` |
| Corrupted JSON handling | `src/utils/storage.js` | `loadTasksFromStorage`, `isValidTask` |
| Delete confirmation modal | `src/App.jsx` | `handleRequestDelete`, `handleConfirmDelete`, `handleCancelDelete` |
| Live statistics & progress bar | `src/components/Dashboard.jsx`, `src/components/ProgressBar.jsx` | `Dashboard`, `ProgressBar` |

---

## 10. How to Run the Project

1. Open a terminal inside the project directory:
   ```bash
   cd todo-app
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the local URL printed in the terminal (usually `http://localhost:5173`).
5. Optional checks:
   - Lint code: `npm run lint`
   - Build for production: `npm run build`
   - Preview production build: `npm run preview`
