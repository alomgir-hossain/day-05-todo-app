# Todo App

A todo list built with plain HTML, CSS, and JavaScript. Add tasks, mark them done, filter them, and delete them. Everything is saved in the browser with `localStorage`, so your tasks are still there after a refresh.

**Live demo:** https://alomgir-hossain.github.io/day-05-todo-app/

**Code:** https://github.com/alomgir-hossain/day-05-todo-app

![Todo app](screenshots/todo.png)

## Features
- Add tasks with the form or the Enter key
- Mark tasks as done, or undo them
- Delete a task, or clear all completed tasks at once
- Filter by All, Active, or Done, with live counts on each filter
- Numbered tasks (01, 02, 03) and the date each task was added
- Input validation for empty tasks and duplicates, with a clear message
- Tasks are saved in `localStorage` and restored on reload
- Safe handling of missing or broken saved data
- Dark theme with a single orange accent color
- Responsive layout that works on phones
- Keyboard accessible, with visible focus styles, labels, and `aria-pressed` on the filters

## How it works
The array is the source of truth, and the page is just a picture of it.

1. Tasks live in an array of objects: `{ id, text, done, createdAt }`.
2. Every action (add, toggle, delete, clear) changes the array, saves it to `localStorage`, and calls `render()`.
3. `render()` clears the list and rebuilds it from the array, applying the current filter.
4. One click listener on the list handles every button, using event delegation.

## Run it locally
No install is needed. Clone the repository and open `index.html` in your browser.

```bash
git clone https://github.com/alomgir-hossain/day-05-todo-app.git
cd day-05-todo-app
```

## Project structure
```
day-05-todo-app/
├── index.html
├── style.css
├── script.js
├── screenshots/
│   └── todo.png
└── README.md
```

## Challenges and fixes

Replace these with the real problems you hit. Keep the format: problem, fix, lesson.

**1. (Write your first problem here)**
- Problem:
- Fix:
- Lesson:

**2. (Write your second problem here)**
- Problem:
- Fix:
- Lesson:

## What I learned
- Storing data as an array of objects
- Rendering the page from data instead of editing the page by hand
- Array methods: `map`, `filter`, `some`, and `forEach`
- Event delegation with `closest`
- Saving and loading with `localStorage`, `JSON.stringify`, and `JSON.parse`
- Handling bad or missing data with `try` and `catch`
- Using `textContent` instead of `innerHTML` for user text, to avoid XSS
- Basic accessibility: labels, focus styles, and `aria-pressed`
- Building a consistent dark theme with CSS variables

## Built with
HTML, CSS, JavaScript