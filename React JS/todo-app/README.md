# TaskFlow — React Todo Application

> **Organize your day, one task at a time.**

TaskFlow is a modern, responsive, client-side Todo application built with **ReactJS**, **Vite**, **JavaScript (ES6+)**, **HTML5**, **CSS3**, and browser **LocalStorage**.

It features a clean SaaS-inspired dashboard while demonstrating core ReactJS and JavaScript concepts including state-driven DOM updates, event handling & **event delegation**, persistent LocalStorage synchronization, and robust input/storage error handling.

---

## Features

- **Add Tasks** via button click or `Enter` key with empty/whitespace validation
- **Edit Tasks** inline with `Save` / `Cancel`, `Escape` key support, and empty-input validation
- **Delete Tasks** with an accessible confirmation modal (no native `window.confirm`)
- **Mark Completed / Pending** with live visual status badges and strikethrough styling
- **Dashboard Statistics** showing live **Total**, **Completed**, and **Pending** task counts
- **Completion Progress Bar** displaying dynamic percentage and status message
- **Dynamic Filters** (`All`, `Pending`, `Completed`) with live counts, mobile dropdown, and **Clear Completed**
- **Persistent LocalStorage** that survives browser refreshes and safely ignores corrupted JSON
- **Toast Notifications** for success, info, and error feedback
- **Responsive Design** tailored for desktop, tablet, and mobile viewports

---

## Concepts Demonstrated

| Concept | Implementation |
| :--- | :--- |
| **State-Driven DOM Manipulation** | `useState`, `.map()`, `.filter()`, and conditional rendering replace manual `document.createElement()` / `remove()` calls |
| **Events & Event Bubbling** | Handles `click`, `submit` (`event.preventDefault()`), and `change` events across components |
| **Event Delegation** | Single parent `onClick` handler on `<ul>` in `src/components/TodoList.jsx` using `event.target.closest('button[data-action]')` with `data-action` and `data-id` attributes on Edit/Delete buttons |
| **LocalStorage Persistence** | Lazy `useState` initialization + `useEffect` sync in `src/App.jsx` backed by `src/utils/storage.js` |
| **Error Handling & Validation** | Inline `role="alert"` messages for empty/whitespace inputs plus `try/catch` and schema validation for corrupted LocalStorage data |

For a detailed academic breakdown and requirement-to-code mapping, see [ASSIGNMENT_DOCUMENTATION.md](./ASSIGNMENT_DOCUMENTATION.md).

---

## Tech Stack

- **React 19** (`useState`, `useEffect`, `useCallback`, `useRef`)
- **Vite**
- **JavaScript (ES6+)**
- **HTML5 & CSS3** (custom properties, Flexbox, CSS Grid, responsive media queries)
- **Lucide React** icons
- **Browser LocalStorage**

---

## Project Structure

```text
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── TodoForm.jsx
│   │   ├── FilterTabs.jsx
│   │   ├── TodoList.jsx
│   │   ├── TodoItem.jsx
│   │   └── Toast.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── ASSIGNMENT_DOCUMENTATION.md
├── index.html
├── package.json
└── README.md
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (usually `http://localhost:5173`).

3. **Available scripts:**
   - `npm run dev` — Start Vite dev server with hot reload
   - `npm run lint` — Run ESLint checks
   - `npm run build` — Build for production into `dist/`
   - `npm run preview` — Preview the production build locally
